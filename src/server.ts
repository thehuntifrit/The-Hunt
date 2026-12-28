import { getState, DOM, CONFIG, handleAppError, applyLocalReport } from "./dataManager";
import { closeReportModal } from "./modal";
import { getMaintenanceRepop } from "./cal";
import { now, WORKER_BASE_URL } from "./servertime";
import { Mob } from "./types/mob";
import { bootRequest, configReady, BootConfig } from "./boot";

type Sdk = typeof import("./firebaseSdk");

export let sdk: Sdk;
let db: ReturnType<Sdk["initializeFirestore"]>;
let auth: ReturnType<Sdk["initializeAuth"]>;
export let appCheck: ReturnType<Sdk["initializeAppCheck"]>;

// 設定を待たずに、読み込みだけ先に始める
const sdkRequest = import("./firebaseSdk");

function initFirebase(config: BootConfig): void {
    const { initializeApp, initializeFirestore, persistentLocalCache, persistentMultipleTabManager, initializeAuth: initFirebaseAuth, indexedDBLocalPersistence, browserLocalPersistence, initializeAppCheck, ReCaptchaEnterpriseProvider } = sdk;
    const app = initializeApp(config.firebase);
    db = initializeFirestore(app, {
        localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() })
    });
    auth = initFirebaseAuth(app, { persistence: [indexedDBLocalPersistence, browserLocalPersistence] });

    if (location.hostname === "localhost" || location.hostname === "127.0.0.1") {
        (self as any).FIREBASE_APPCHECK_DEBUG_TOKEN = true;
    }

    appCheck = initializeAppCheck(app, {
        provider: new ReCaptchaEnterpriseProvider(config.recaptchaSiteKey),
        isTokenAutoRefreshEnabled: true
    });
}

export const firebaseReady: Promise<void> = Promise.all([sdkRequest, configReady]).then(([module, config]) => {
    sdk = module;
    initFirebase(config);
});

let anonymousSignInPromise: Promise<string | null> | null = null;
export let lastAuthFatalError: string | null = null;

export async function initializeAuth(): Promise<string | null> {
    lastAuthFatalError = null;
    await firebaseReady;
    return new Promise((resolve) => {
        let settled = false;
        let timer: ReturnType<typeof setTimeout> | null = null;
        const finish = (uid: string | null) => {
            if (settled) return;
            settled = true;
            if (timer) clearTimeout(timer);
            unsubscribe();
            resolve(uid);
        };
        const unsubscribe = sdk.onAuthStateChanged(auth, (user: any) => {
            if (user) {
                finish(user.uid);
            } else {
                if (!anonymousSignInPromise) {
                    anonymousSignInPromise = sdk.signInAnonymously(auth)
                        .then((cred) => cred.user?.uid ?? null)
                        .catch((error: any) => {
                            const code = String(error?.code || "");
                            if (code.includes("permission-denied") || code.includes("operation-not-allowed")) {
                                lastAuthFatalError = code;
                                console.warn("Anonymous sign-in rejected:", code);
                            } else {
                                console.warn("Anonymous sign-in failed:", error);
                            }
                            return null;
                        })
                        .finally(() => { anonymousSignInPromise = null; });
                }
                void anonymousSignInPromise.then((uid) => {
                    if (!uid && !settled) finish(null);
                });
            }
        });
        timer = setTimeout(() => finish(auth.currentUser ? auth.currentUser.uid : null), CONFIG.AUTH_TIMEOUT);
    });
}

export async function getUserData(uid: string): Promise<any | null> {
    const user = auth.currentUser;
    if (!user || user.uid !== uid) throw new Error("ログイン中のユーザーが一致しません");
    const result = await user.getIdTokenResult();
    const c = result.claims as any;
    if (c.verified === true && c.lid) {
        return { lodestone_id: String(c.lid), character_name: c.cname ? String(c.cname) : "" };
    }
    return null;
}

function listenWithRetry(
    attach: (onOk: () => void, onError: (err: any) => void) => () => void
): () => void {
    let stopped = false;
    let attempt = 0;
    let retryTimer: any = null;
    let unsub: (() => void) | null = null;
    const MAX_ATTEMPTS = 8;

    const start = () => {
        if (stopped) return;
        unsub = attach(
            () => { attempt = 0; },
            (err) => {
                if (unsub) { try { unsub(); } catch (e) { } unsub = null; }
                if (stopped) return;

                attempt++;
                if (attempt > MAX_ATTEMPTS) {
                    handleAppError(err, "サーバー接続に失敗しました。ページを再読み込みしてください", true);
                    return;
                }
                const base = err?.code === "resource-exhausted" ? 60000 : 1000;
                const delay = Math.min(300000, base * 2 ** (attempt - 1)) * (0.5 + Math.random());
                retryTimer = setTimeout(start, delay);
            }
        );
    };
    firebaseReady.then(start).catch(err => handleAppError(err, "Firebaseの初期化失敗", false));

    return () => {
        stopped = true;
        clearTimeout(retryTimer);
        if (unsub) unsub();
    };
}

const realtimeOk = { status: false, memo: false, maintenance: false, locations: false };

// /boot で最新データを受け取れた項目
const bootOk = { status: false, maintenance: false };
let subscribeGeneration = 0;

export function isPrimaryRealtimeConnected(): boolean {
    return (realtimeOk.status || bootOk.status) && (realtimeOk.maintenance || bootOk.maintenance);
}

// /boot の結果は、起動直後の購読にだけ使う
function applyBoot(apply: (docs: Record<string, any>) => void): () => void {
    let cancelled = false;
    if (subscribeGeneration === 1) {
        void bootRequest.then(data => { if (data && !cancelled) apply(data.docs); });
    }
    return () => { cancelled = true; };
}

// サーバーの値が届く前の端末キャッシュは使わない(オフライン時と、自分の書き込みは除く)
function isStaleCache(snap: any, serverSeen: boolean, booted: boolean): boolean {
    return !serverSeen && !!snap.metadata?.fromCache && !snap.metadata?.hasPendingWrites && (booted || navigator.onLine);
}

export function isRealtimeConnected(): boolean {
    return realtimeOk.status && realtimeOk.memo && realtimeOk.maintenance && realtimeOk.locations;
}

export function resetRealtimeStatus(): void {
    realtimeOk.status = false;
    realtimeOk.memo = false;
    realtimeOk.maintenance = false;
    realtimeOk.locations = false;
    bootOk.status = false;
    bootOk.maintenance = false;
    subscribeGeneration++;
}

export function subscribeMobStatusDocs(onUpdate: (data: any, isAllLoaded: boolean) => void): () => void {
    const docIds = ["s_latest", "a_latest", "f_latest"];
    const mobStatusDataMap: Record<string, any> = {};
    const receivedIds = new Set<string>();
    const serverIds = new Set<string>();
    let booted = false;
    const cancelBoot = applyBoot(docs => {
        booted = true;
        docIds.forEach(id => {
            if (serverIds.has(id)) return;
            receivedIds.add(id);
            if (docs[id]) mobStatusDataMap[id] = docs[id];
        });
        bootOk.status = true;
        onUpdate(mobStatusDataMap, receivedIds.size === docIds.length);
    });
    const unsubs = docIds.map(id =>
        listenWithRetry((onOk, onError) =>
            sdk.onSnapshot(sdk.doc(db, "mob_status", id), { includeMetadataChanges: true }, (snap: any) => {
                onOk();
                if (isStaleCache(snap, serverIds.has(id), booted)) return;
                receivedIds.add(id);
                if (!snap.metadata?.fromCache) serverIds.add(id);
                if (serverIds.size === docIds.length) realtimeOk.status = true;
                const data = snap.data();
                if (data) mobStatusDataMap[id] = data;
                onUpdate(mobStatusDataMap, receivedIds.size === docIds.length);
            }, onError)
        )
    );
    return () => {
        cancelBoot();
        unsubs.forEach(u => u());
    };
}

export function subscribeMobMemos(onUpdate: (data: any) => void): () => void {
    let booted = false;
    const cancelBoot = applyBoot(docs => {
        if (realtimeOk.memo) return;
        booted = true;
        onUpdate(docs.memo || {});
    });
    const unsubscribe = listenWithRetry((onOk, onError) =>
        sdk.onSnapshot(sdk.doc(db, "shared_data", "memo"), { includeMetadataChanges: true }, (snap: any) => {
            onOk();
            if (isStaleCache(snap, realtimeOk.memo, booted)) return;
            if (!snap.metadata?.fromCache) realtimeOk.memo = true;
            onUpdate(snap.data() || {});
        }, onError)
    );
    return () => {
        cancelBoot();
        unsubscribe();
    };
}

export function subscribeMaintenance(onUpdate: (data: any) => void): () => void {
    let booted = false;
    const cancelBoot = applyBoot(docs => {
        if (realtimeOk.maintenance || !docs.maintenance) return;
        booted = true;
        bootOk.maintenance = true;
        onUpdate(docs.maintenance);
    });
    const unsubscribe = listenWithRetry((onOk, onError) =>
        sdk.onSnapshot(sdk.doc(db, "shared_data", "maintenance"), { includeMetadataChanges: true }, (snap: any) => {
            onOk();
            if (isStaleCache(snap, realtimeOk.maintenance, booted)) return;
            if (!snap.metadata?.fromCache) realtimeOk.maintenance = true;
            onUpdate(snap.data() || null);
        }, (err: any) => {
            onUpdate(null);
            onError(err);
        })
    );
    return () => {
        cancelBoot();
        unsubscribe();
    };
}

// 湧き潰しの状態を、サーバーから一度でも受け取ったか
let locationsReceived = false;

export function hasServerLocations(): boolean {
    return locationsReceived || !navigator.onLine;
}

export function subscribeMobLocations(onUpdate: (data: any) => void): () => void {
    const map: Record<string, any> = {};
    return listenWithRetry((onOk, onError) => {
        for (const k of Object.keys(map)) delete map[k];
        return sdk.onSnapshot(sdk.collection(db, "mob_locations"), { includeMetadataChanges: true }, (snapshot: any) => {
            onOk();
            if (!snapshot.metadata?.fromCache) {
                realtimeOk.locations = true;
                locationsReceived = true;
            }
            snapshot.docChanges().forEach((change: any) => {
                if (change.type === "removed") {
                    delete map[change.doc.id];
                } else {
                    map[change.doc.id] = normalizePoints(change.doc.data());
                }
            });
            onUpdate({ ...map });
        }, onError);
    });
}

const UNSAFE_KEYS = new Set(["__proto__", "constructor", "prototype"]);

function normalizePoints(data: any): Record<string, any> {
    const result: Record<string, any> = Object.create(null);
    if (!data || typeof data !== "object") return result;
    for (const [key, value] of Object.entries(data)) {
        if (key.startsWith("points.")) {
            const [, locId, field] = key.split(".");
            if (!locId || !field || UNSAFE_KEYS.has(locId) || UNSAFE_KEYS.has(field)) continue;
            if (!Object.prototype.hasOwnProperty.call(result, locId)) result[locId] = Object.create(null);
            result[locId][field] = value;
        }
        else if (key === "points" && typeof value === "object" && value !== null) {
            for (const [locId, locData] of Object.entries(value)) {
                if (!locId || UNSAFE_KEYS.has(locId) || typeof locData !== "object" || locData === null) continue;
                if (!Object.prototype.hasOwnProperty.call(result, locId)) result[locId] = Object.create(null);
                for (const [field, fieldVal] of Object.entries(locData)) {
                    if (!field || UNSAFE_KEYS.has(field)) continue;
                    result[locId][field] = fieldVal;
                }
            }
        }
    }
    return result;
}

function ensureAuth(): { lodestoneId: string; userId: string; mobs: Mob[] } | null {
    const { isVerified, lodestoneId, userId, mobs } = getState();
    if (!isVerified || !lodestoneId || !userId) return null;
    return { lodestoneId, userId, mobs };
}

interface ReportResult {
    success: boolean;
    error?: string;
    code?: string;
}

const WRITE_TIMEOUT_MS = 10000;

const WRITE_ERROR_MESSAGES: Record<string, string> = {
    invalid_mob: "Mobデータが正しくありません。",
    invalid_time: "討伐日時が正しくありません。",
    future_time: "現在時刻より10分以上未来の時刻は報告できません。",
    memo_too_long: "メモは30文字以内で入力してください",
    invalid_location: "スポーン位置が正しくありません。",
    not_verified: "認証が必要です。",
    blocked: "現在、この操作はご利用いただけません。",
    unauthorized: "認証エラーが発生しました。ページを再読み込みして試してください。",
    appcheck: "アプリの正当性を確認できませんでした。ページを再読み込みして試してください。",
    region: "日本国外からは書き込みできません。"
};

async function postWrite(path: string, payload: Record<string, unknown>): Promise<ReportResult> {
    const response = await workerFetch(path, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(WRITE_TIMEOUT_MS)
    });
    let data: any = null;
    try { data = await response.json(); } catch { /* JSON以外のレスポンス */ }
    if (response.ok && data?.success) return { success: true };

    const reason = data?.reason;
    return {
        success: false,
        error: WRITE_ERROR_MESSAGES[reason] || `送信に失敗しました。(${response.status})`,
        code: reason === "not_verified" || reason === "unauthorized" ? "permission-denied" : reason
    };
}

export const submitReport = async (mobNo: number, timeISO: string): Promise<ReportResult> => {
    const authData = ensureAuth();
    if (!authData) return { success: false, error: "認証エラー" };

    const { mobs } = authData;
    const mob = mobs.find(m => m.No === mobNo);
    if (!mob) return { success: false, error: "Mobデータが見つかりません" };

    const nowMs = now();
    let killTimeDate = new Date(timeISO || nowMs);
    if (isNaN(killTimeDate.getTime())) killTimeDate = new Date(nowMs);

    const modalStatusEl = DOM.modalStatus;
    const isForceSubmit = DOM.modalForceSubmit?.checked ?? false;

    if (killTimeDate.getTime() > nowMs + CONFIG.REPORT_FUTURE_THRESHOLD) {
        if (modalStatusEl) {
            modalStatusEl.textContent = "現在時刻より10分以上未来の時刻は報告できません。";
            modalStatusEl.classList.add("text-error");
        }
        return { success: false, error: "現在時刻より10分以上未来の時刻は報告できません。" };
    }

    if (!isForceSubmit && mob.last_kill_time) {
        const { minRepop } = getMaintenanceRepop(mob, mob.last_kill_time, getState().maintenance, nowMs / 1000);
        const allowedTimeMs = minRepop * 1000 - CONFIG.REPORT_EARLY_THRESHOLD;

        if (killTimeDate.getTime() < allowedTimeMs) {
            const timeStr = new Date(allowedTimeMs).toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' });

            if (modalStatusEl) {
                modalStatusEl.textContent = `まだ湧き時間になっていません。\n最短でも ${timeStr} 以降である必要があります。\n(強制送信する場合はチェックを入れてください)`;
                modalStatusEl.classList.add("text-error", "whitespace-pre-wrap");
            }
            return { success: false, error: `最短でも ${timeStr} 以降の時刻で報告してください。` };
        }
    }

    closeReportModal();

    const undo = applyLocalReport(mobNo, Math.floor(killTimeDate.getTime() / 1000));
    try {
        const result = await postWrite('report', { mobNo, killTime: killTimeDate.getTime() });
        if (!result.success) undo();
        return result;

    } catch (error: any) {
        undo();
        handleAppError(error, "報告送信失敗");
        return { success: false, error: error.message || "通信失敗" };
    }
};

export const submitMemo = async (mobNo: number, memoText: string): Promise<ReportResult> => {
    const authData = ensureAuth();
    if (!authData) return { success: false, error: "認証エラー" };

    const { mobs } = authData;
    const mob = mobs.find(m => m.No === mobNo);
    if (!mob) return { success: false, error: "Mobデータエラー" };

    const cleanMemo = memoText ? memoText.replace(/[\r\n]/g, '').trim() : "";
    if (cleanMemo && cleanMemo.length > CONFIG.MEMO_MAX_LENGTH) {
        return { success: false, error: "メモは30文字以内で入力してください" };
    }

    try {
        const result = await postWrite('memo', { mobNo, text: cleanMemo });
        if (!result.success) handleAppError(new Error(result.error), "メモ保存失敗");
        return result;

    } catch (error: any) {
        handleAppError(error, "メモ保存失敗");
        return { success: false, error: error.message || "通信または認証に失敗しました。" };
    }
};

export const toggleCrushStatus = async (mobNo: number, area: string, locationId: string, nextCulled: boolean): Promise<{ success: boolean }> => {
    const authData = ensureAuth();
    if (!authData) return { success: false };

    if (!area) return { success: false };

    try {
        const result = await postWrite('cull', { mobNo, locationId, culled: nextCulled });
        if (!result.success) console.warn("スポーン状態更新失敗:", result.error);
        return { success: result.success };
    } catch (error) {
        handleAppError(error, "スポーン状態更新失敗", false);
        return { success: false };
    }
};

async function workerFetch(path: string, init: RequestInit = {}): Promise<Response> {
    await firebaseReady;
    let user = auth.currentUser;
    if (!user) {
        await initializeAuth();
        user = auth.currentUser;
    }
    if (!user) throw new Error("Firebase Auth user could not be initialized.");

    const [idToken, appCheckToken] = await Promise.all([
        user.getIdToken(),
        sdk.getToken(appCheck, false).catch((e: any) => {
            console.warn("App Check token unavailable:", e);
            return null;
        })
    ]);

    const headers: Record<string, string> = {
        ...(init.headers as Record<string, string> | undefined),
        'Authorization': `Bearer ${idToken}`
    };
    if (appCheckToken) headers['X-Firebase-AppCheck'] = appCheckToken.token;
    return fetch(`${WORKER_BASE_URL}${path}`, { ...init, headers });
}

export async function fetchVerificationCode(): Promise<string | null> {
    try {
        const response = await workerFetch('code');
        if (!response.ok) return null;
        const data = await response.json();
        return typeof data?.code === 'string' ? data.code : null;
    } catch (error) {
        handleAppError(error, "認証コード取得失敗", false);
        return null;
    }
}

const VERIFY_ERROR_MESSAGES: Record<string, string> = {
    invalid_id: "ロードストーンのIDが正しくありません。",
    unauthorized: "認証エラーが発生しました。ページを再読み込みして試してください。",
    forbidden: "アクセスが拒否されました。",
    region: "アクセスが拒否されました。日本国外からのアクセス、またはプロキシ利用は制限されています。",
    appcheck: "アプリの正当性を確認できませんでした。ページを再読み込みして試してください。",
    not_found: "キャラクターが見つかりませんでした。",
    code_not_found: "検証コードが自己紹介文に見つかりませんでした。保存から反映まで最大5分程度かかる場合があります。また、言語設定が日本語(JP)であることを確認してください。",
    not_eligible: "申し訳ありません。このキャラクターは現在、登録の対象外です。",
    rate_limited: "試行回数が多すぎます。しばらく待ってからやり直してください。",
    upstream: "ロードストーンに接続できませんでした。しばらくしてからやり直してください。",
    parse_failed: "ロードストーンのページを解析できませんでした。管理者に連絡してください。",
    claims_failed: "認証情報の登録に失敗しました。しばらくしてからやり直してください。",
    server_config: "サーバーの設定に問題があります。管理者に連絡してください。"
};

export async function verifyLodestoneCharacter(lodestoneId: string): Promise<{ success: boolean; characterName?: string; error?: string }> {
    if (!WORKER_BASE_URL) {
        return { success: false, error: "認証プロキシのURLが設定されていません。管理者に連絡してください。" };
    }

    try {
        const response = await workerFetch('verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ lodestoneId })
        });

        let data: any = null;
        try { data = await response.json(); } catch { /* JSON以外のレスポンス */ }

        if (response.ok && data?.success) {
            const user = auth.currentUser;
            if (!user) throw new Error("Firebase Auth user is missing.");
            await user.getIdToken(true);
            const claims = (await user.getIdTokenResult()).claims as any;
            if (claims.verified !== true) {
                return { success: false, error: "認証情報の反映に失敗しました。ページを再読み込みして試してください。" };
            }
            return { success: true, characterName: data.characterName };
        }

        const message = VERIFY_ERROR_MESSAGES[data?.reason] || `認証に失敗しました。(${response.status})`;
        return { success: false, error: message };
    } catch (error: any) {
        handleAppError(error, "Lodestone認証失敗");
        return { success: false, error: `認証に失敗しました。(${error.message || "Unknown Error"})` };
    }
}
