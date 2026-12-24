import init, { find_next_spawn } from "./wasm/hunt_core";
import type { Mob } from "./types/mob";

let ready = false;
init()
  .then(() => { ready = true; })
  .catch(e => console.warn("Rust版の読み込みに失敗。TypeScript版で計算します", e));

// undefined = Rust版が使えない(呼び出し側でTypeScript版を使う)
export function findNextSpawnWasm(mob: Mob, pointSec: number, searchLimit: number, nowSec: number): { start: number; end: number } | null | undefined {
  if (!ready) return undefined;
  try {
    const r = find_next_spawn(mob, pointSec, searchLimit, nowSec);
    return r.length === 2 ? { start: r[0], end: r[1] } : null;
  } catch (e) {
    console.warn("Rust版の計算に失敗", mob.No, e);
    return undefined;
  }
}
