// 起動データ(Firebaseの設定と最新データ)を Worker から受け取る
import { WORKER_BASE_URL, useInitialTime } from "./servertime";

export interface BootConfig {
    firebase: Record<string, string>;
    recaptchaSiteKey: string;
}

export interface BootData {
    config: BootConfig;
    docs: Record<string, any>;
    time?: { received: number; sent: number };
}

const CONFIG_KEY = "huntBootConfig";
const FIRST_TIMEOUT_MS = 3000;
const ATTEMPTS_WITH_STORED_CONFIG = 2;

function readStoredConfig(): BootConfig | null {
    try {
        const value = JSON.parse(localStorage.getItem(CONFIG_KEY) || "null");
        return value?.firebase?.apiKey && value?.recaptchaSiteKey ? value : null;
    } catch {
        return null;
    }
}

const storedConfig = readStoredConfig();

async function requestBoot(): Promise<BootData | null> {
    let delay = 1000;
    // 保存済みの設定がなければ、受け取れるまで繰り返す
    for (let attempt = 1; !storedConfig || attempt <= ATTEMPTS_WITH_STORED_CONFIG; attempt++) {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), Math.min(FIRST_TIMEOUT_MS * attempt, 15000));
        try {
            // index.html の先頭で始めた要求があれば使う(失敗していたら取り直す)
            const early: Response | null | undefined = attempt === 1 ? await (window as any).__huntBoot : null;
            const res = early || await fetch(`${WORKER_BASE_URL}boot`, { cache: "no-store", signal: ctrl.signal });
            const data = res.ok ? await res.json() : null;
            if (data?.success) {
                try { localStorage.setItem(CONFIG_KEY, JSON.stringify(data.config)); } catch { /* 保存できなくても続行 */ }
                return data as BootData;
            }
        } catch (e) {
            console.warn("起動データの取得に失敗:", e);
        } finally {
            clearTimeout(timer);
        }
        await new Promise(resolve => setTimeout(resolve, delay));
        delay = Math.min(delay * 2, 15000);
    }
    return null;
}

export const bootRequest: Promise<BootData | null> = requestBoot();

// /boot の時刻情報と通信記録から、端末の時計のずれを求める(求められなければ null)
function bootOffset(time: BootData["time"]): number | null {
    const entry = performance.getEntriesByName(`${WORKER_BASE_URL}boot`).pop() as PerformanceResourceTiming | undefined;
    if (!time || !entry?.requestStart || !entry.responseStart) return null;
    if (entry.responseStart - entry.requestStart - (time.sent - time.received) > 1000) return null;
    const base = Date.now() - performance.now();
    return ((time.received - (base + entry.requestStart)) + (time.sent - (base + entry.responseStart))) / 2;
}

useInitialTime(bootRequest.then(async data => {
    await new Promise(resolve => setTimeout(resolve, 0));
    return data ? bootOffset(data.time) : null;
}));

export const configReady: Promise<BootConfig> = storedConfig
    ? Promise.resolve(storedConfig)
    : bootRequest.then(data => data!.config);
