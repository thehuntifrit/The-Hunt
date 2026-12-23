import { initializeApp } from "firebase/app";
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager, collection, onSnapshot, doc, setDoc, Timestamp } from "firebase/firestore";
import { initializeAuth as initFirebaseAuth, indexedDBLocalPersistence, browserLocalPersistence, onAuthStateChanged, signInAnonymously } from "firebase/auth";
import { initializeAppCheck, ReCaptchaEnterpriseProvider, getToken as getAppCheckToken } from "firebase/app-check";

import { getState, DOM, CONFIG, handleAppError } from "./dataManager";
import { closeReportModal } from "./modal";
import { getMaintenanceRepop } from "./cal";
import { now, WORKER_BASE_URL } from "./servertime";
import { Mob, getRankFromNo } from "./types/mob";

const FIREBASE_CONFIG = {
    apiKey: "AIzaSyBikwjGsjL_PVFhx3Vj-OeJCocKA_hQOgU",
    authDomain: "the-hunt-ifrit.firebaseapp.com",
    projectId: "the-hunt-ifrit",
    storageBucket: "the-hunt-ifrit.firebasestorage.app",
    messagingSenderId: "285578581189",
    appId: "1:285578581189:web:4d9826ee3f988a7519ccac"
};

const app = initializeApp(FIREBASE_CONFIG);
const db = initializeFirestore(app, {
    localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() })
});
const auth = initFirebaseAuth(app, { persistence: [indexedDBLocalPersistence, browserLocalPersistence] });

if (location.hostname === "localhost" || location.hostname === "127.0.0.1") {
    (self as any).FIREBASE_APPCHECK_DEBUG_TOKEN = true;
}

export const appCheck = initializeAppCheck(app, {
    provider: new ReCaptchaEnterpriseProvider('6LeFtbYsAAAAAJETFxeUWd2IOe92slrZcYcZFHeT'),
    isTokenAutoRefreshEnabled: true
});

let anonymousSignInPromise: Promise<string | null> | null = null;
export let lastAuthFatalError: string | null = null;

export async function initializeAuth(): Promise<string | null> {
    lastAuthFatalError = null;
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
        const unsubscribe = onAuthStateChanged(auth, (user: any) => {
            if (user) {
                finish(user.uid);
            } else {
                if (!anonymousSignInPromise) {
                    anonymousSignInPromise = signInAnonymously(auth)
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
    start();

    return () => {
        stopped = true;
        clearTimeout(retryTimer);
        if (unsub) unsub();
    };
}

const realtimeOk = { status: false, memo: false, maintenance: false, locations: false };

export function isPrimaryRealtimeConnected(): boolean {
    return realtimeOk.status && realtimeOk.maintenance;
}

export function isRealtimeConnected(): boolean {
    return realtimeOk.status && realtimeOk.memo && realtimeOk.maintenance && realtimeOk.locations;
}

export function resetRealtimeStatus(): void {
    realtimeOk.status = false;
    realtimeOk.memo = false;
    realtimeOk.maintenance = false;
    realtimeOk.locations = false;
}

const REST_BASE = `https://firestore.googleapis.com/v1/projects/${FIREBASE_CONFIG.projectId}/databases/(default)/documents`;

function fromRestValue(v: any): any {
    if ("mapValue" in v) return fromRestFields(v.mapValue.fields);
    if ("arrayValue" in v) return (v.arrayValue.values || []).map(fromRestValue);
    if ("timestampValue" in v) {
        const ms = Date.parse(v.timestampValue);
        return { seconds: Math.floor(ms / 1000), toMillis: () => ms };
    }
    if ("integerValue" in v) return Number(v.integerValue);
    if ("nullValue" in v) return null;
    return Object.values(v)[0];
}

function fromRestFields(fields: any = {}): Record<string, any> {
    return Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, fromRestValue(v)]));
}

async function readDocDirect(path: string): Promise<Record<string, any> | null> {
    try {
        const token = await getAppCheckToken(appCheck, false).catch(() => null);
        const res = await fetch(`${REST_BASE}/${path}?key=${FIREBASE_CONFIG.apiKey}`, {
            cache: "no-store",
            headers: token ? { "X-Firebase-AppCheck": token.token } : undefined
        });
        if (!res.ok) return null;
        return fromRestFields((await res.json()).fields);
    } catch {
        return null;
    }
}

export function subscribeMobStatusDocs(onUpdate: (data: any, isAllLoaded: boolean) => void): () => void {
    const docIds = ["s_latest", "a_latest", "f_latest"];
    const mobStatusDataMap: Record<string, any> = {};
    const receivedIds = new Set<string>();
    const serverIds = new Set<string>();
    const liveIds = new Set<string>();
    let stopped = false;

    const apply = (id: string, data: any, fromServer: boolean) => {
        receivedIds.add(id);
        if (fromServer) serverIds.add(id);
        if (serverIds.size === docIds.length) realtimeOk.status = true;
        if (data) mobStatusDataMap[id] = data;
        onUpdate(mobStatusDataMap, receivedIds.size === docIds.length);
    };

    docIds.forEach(id => {
        void readDocDirect(`mob_status/${id}`).then(data => {
            if (data && !stopped && !liveIds.has(id)) apply(id, data, true);
        });
    });

    const unsubs = docIds.map(id =>
        listenWithRetry((onOk, onError) =>
            onSnapshot(doc(db, "mob_status", id), { includeMetadataChanges: true }, (snap: any) => {
                onOk();
                const fromCache = !!snap.metadata?.fromCache;
                // 直接読んだ最新値を、後から届く古いキャッシュで上書きしない
                if (fromCache && !snap.metadata?.hasPendingWrites && serverIds.has(id) && !liveIds.has(id)) return;
                if (!fromCache) liveIds.add(id);
                apply(id, snap.data(), !fromCache);
            }, onError)
        )
    );
    return () => {
        stopped = true;
        unsubs.forEach(u => u());
    };
}

export function subscribeMobMemos(onUpdate: (data: any) => void): () => void {
    const memoDocRef = doc(db, "shared_data", "memo");
    return listenWithRetry((onOk, onError) =>
        onSnapshot(memoDocRef, { includeMetadataChanges: true }, (snap: any) => {
            onOk();
            if (!snap.metadata?.fromCache) realtimeOk.memo = true;
            onUpdate(snap.data() || {});
        }, onError)
    );
}

export function subscribeMaintenance(onUpdate: (data: any) => void): () => void {
    const maintenanceDocRef = doc(db, "shared_data", "maintenance");
    let stopped = false;
    let direct = false;
    let live = false;

    void readDocDirect("shared_data/maintenance").then(data => {
        if (!data || stopped || live) return;
        direct = true;
        realtimeOk.maintenance = true;
        onUpdate(data);
    });

    const unsub = listenWithRetry((onOk, onError) =>
        onSnapshot(maintenanceDocRef, { includeMetadataChanges: true }, (snap: any) => {
            onOk();
            const fromCache = !!snap.metadata?.fromCache;
            if (fromCache && direct && !live) return;
            if (!fromCache) {
                live = true;
                realtimeOk.maintenance = true;
            }
            onUpdate(snap.data() || null);
        }, (err: any) => {
            onUpdate(null);
            onError(err);
        })
    );
    return () => {
        stopped = true;
        unsub();
    };
}

export function subscribeMobLocations(onUpdate: (data: any) => void): () => void {
    const map: Record<string, any> = {};
    return listenWithRetry((onOk, onError) => {
        for (const k of Object.keys(map)) delete map[k];
        return onSnapshot(collection(db, "mob_locations"), { includeMetadataChanges: true }, (snapshot: any) => {
            onOk();
            if (!snapshot.metadata?.fromCache) realtimeOk.locations = true;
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

function normalizePoints(data: any): Record<string, any> {
    const result: Record<string, any> = {};
    for (const [key, value] of Object.entries(data)) {
        if (key.startsWith("points.")) {
            const [, locId, field] = key.split(".");
            if (!result[locId]) result[locId] = {};
            result[locId][field] = value;
        }
        else if (key === "points" && typeof value === "object" && value !== null) {
            for (const [locId, locData] of Object.entries(value)) {
                if (!result[locId]) result[locId] = {};
                Object.assign(result[locId], locData!);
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

export const submitReport = async (mobNo: number, timeISO: string): Promise<ReportResult> => {
    const authData = ensureAuth();
    if (!authData) return { success: false, error: "認証エラー" };

    const { lodestoneId, mobs } = authData;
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

    try {
        const rank = getRankFromNo(mob.No);
        let collectionSuffix = "s_latest";
        if (rank === "A") collectionSuffix = "a_latest";
        else if (rank === "F") collectionSuffix = "f_latest";

        const docRef = doc(db, "mob_status", collectionSuffix);

        const prevTimeSeconds = mob.last_kill_time || 0;
        const prevTimestamp = prevTimeSeconds > 0
            ? Timestamp.fromMillis(prevTimeSeconds * 1000)
            : null;

        const newData = {
            [mobNo]: {
                last_kill_time: Timestamp.fromDate(killTimeDate),
                prev_kill_time: prevTimestamp,
                reporter_id: lodestoneId
            }
        };

        await setDoc(docRef, newData, { merge: true });
        return { success: true };

    } catch (error: any) {
        handleAppError(error, "報告送信失敗");
        return {
            success: false,
            error: error.message || "通信失敗",
            code: error.code || (error.message.includes("permission") ? "permission-denied" : "unknown")
        };
    }
};

export const submitMemo = async (mobNo: number, memoText: string): Promise<ReportResult> => {
    const authData = ensureAuth();
    if (!authData) return { success: false, error: "認証エラー" };

    const { lodestoneId, mobs } = authData;
    const mob = mobs.find(m => m.No === mobNo);
    if (!mob) return { success: false, error: "Mobデータエラー" };

    const cleanMemo = memoText ? memoText.replace(/[\r\n]/g, '').trim() : "";
    if (cleanMemo && cleanMemo.length > CONFIG.MEMO_MAX_LENGTH) {
        return { success: false, error: "メモは30文字以内で入力してください" };
    }

    try {
        const docRef = doc(db, "shared_data", "memo");

        if (!cleanMemo) {
            await setDoc(docRef, {
                [mobNo]: []
            }, { merge: true });
            return { success: true };
        }

        const memoData = {
            memo_text: cleanMemo,
            created_at: Timestamp.fromMillis(now()),
            reporter_id: lodestoneId
        };

        await setDoc(docRef, {
            [mobNo]: [memoData]
        }, { merge: true });

        return { success: true };

    } catch (error: any) {
        handleAppError(error, "メモ保存失敗");
        return { success: false, error: error.message || "通信または認証に失敗しました。" };
    }
};

export const toggleCrushStatus = async (mobNo: number, area: string, locationId: string, nextCulled: boolean): Promise<{ success: boolean }> => {
    const authData = ensureAuth();
    if (!authData) return { success: false };

    const { lodestoneId } = authData;
    if (!area) return { success: false };

    try {
        const instance = mobNo % 10;
        const docRef = doc(db, "mob_locations", `${area}_${instance}`);
        const fieldName = nextCulled ? "culled_at" : "uncull_at";
        const updateKey = `points.${locationId}.${fieldName}`;

        const updatePayload = {
            [updateKey]: Timestamp.fromMillis(now()),
            [`points.${locationId}.reporter_id`]: lodestoneId
        };

        await setDoc(docRef, updatePayload, { merge: true });
        return { success: true };
    } catch (error) {
        handleAppError(error, "スポーン状態更新失敗", false);
        return { success: false };
    }
};

async function workerFetch(path: string, init: RequestInit = {}): Promise<Response> {
    let user = auth.currentUser;
    if (!user) {
        await initializeAuth();
        user = auth.currentUser;
    }
    if (!user) throw new Error("Firebase Auth user could not be initialized.");

    const [idToken, appCheckToken] = await Promise.all([
        user.getIdToken(),
        getAppCheckToken(appCheck, false).catch((e: any) => {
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
