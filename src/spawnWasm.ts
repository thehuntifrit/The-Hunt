import init, { find_next_spawn, calculate_state } from "./wasm/hunt_core";
import type { Mob, RepopInfo } from "./types/mob";
import { formatDurationColon } from "./cal";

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

// URL に ?nowasm を付けると、判定をTypeScript版に切り替える(見比べ用)
const useStateWasm = !location.search.includes("nowasm");

// 時刻はすべて秒。undefined = 呼び出し側でTypeScript版を使う
export function calcStateWasm(mob: Mob, lastKill: number, maintStart: number, serverUp: number, now: number): RepopInfo | undefined {
  if (!ready || !useStateWasm) return undefined;
  try {
    const r: any = calculate_state(mob, lastKill, maintStart, serverUp, now, mob._spawnCache ?? null);
    if (r.hasCondition) mob._spawnCache = r.cache ?? null;
    return {
      minRepop: r.minRepop,
      maxRepop: r.maxRepop,
      elapsedPercent: r.elapsedPercent,
      timeRemaining: formatDurationColon(r.remainingSec),
      status: r.status,
      nextConditionSpawnDate: r.condStart != null ? new Date(r.condStart * 1000) : null,
      conditionWindowEnd: r.condEnd != null ? new Date(r.condEnd * 1000) : null,
      isInConditionWindow: r.isInConditionWindow,
      isMaintenanceStop: r.isMaintenanceStop,
      isBlockedByMaintenance: r.isBlockedByMaintenance,
      nextBoundarySec: r.nextBoundarySec
    };
  } catch (e) {
    console.warn("Rust版の判定に失敗", mob.No, e);
    return undefined;
  }
}
