// Rust UI の試作。URL に ?rustui を付けたときだけ読み込む
type InfoArgs = [maintenance: string, hasMaintenance: boolean, telop: string];

let enabled = location.search.includes("rustui");
let ui: typeof import("./wasm-ui/hunt_ui") | null = null;
let loading = false;
let latest: InfoArgs | null = null;

async function load(fallback: () => void): Promise<void> {
    const startedAt = performance.now();
    try {
        const module = await import("./wasm-ui/hunt_ui");
        await module.default();
        module.mount_info();
        ui = module;
        if (latest) ui.update_info(...latest);
        console.info(`Rust UI 読み込み: ${((performance.now() - startedAt) / 1000).toFixed(2)}秒`);
    } catch (e) {
        console.warn("Rust UI の読み込みに失敗:", e);
        enabled = false;
        fallback();
    }
}

// Rust 側で描画するときは true。false なら、呼び出し元が今までどおり描画する
export function renderInfoWithRust(args: InfoArgs, fallback: () => void): boolean {
    if (!enabled) return false;
    latest = args;
    if (ui) {
        ui.update_info(...args);
    } else if (!loading) {
        loading = true;
        void load(fallback);
    }
    return true;
}
