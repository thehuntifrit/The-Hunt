import { AppState } from "./types/state";
import { Mob, RepopInfo } from "./types/mob";
import { getState, RANKS } from "./dataManager";
import { filterMobsByRankAndArea } from "./sidebar";

const EMPTY_INFO = {
  isMaintenanceStop: false,
  isBlockedByMaintenance: false,
  isInConditionWindow: false,
  status: "Unknown",
  maxRepop: 0,
  minRepop: 0,
  elapsedPercent: 0
} as unknown as RepopInfo;

export function getGroupKey(mob: Mob): "MAINTENANCE" | "MAX_OVER" | "WINDOW" | "NEXT" {
  const info = mob.repopInfo || EMPTY_INFO;
  if (info.isMaintenanceStop || info.isBlockedByMaintenance) return "MAINTENANCE";
  if (info.status === "MaxOver") return "MAX_OVER";
  if (info.status === "PopWindow" || info.status === "ConditionActive" || info.status === "NextCondition") return "WINDOW";
  return "NEXT";
}

export const GROUP_LABELS = {
  MAX_OVER: "Over",
  WINDOW: "Open",
  NEXT: "Cooldown",
  MAINTENANCE: "Maintenance"
};

let filterCacheVersion = -1;
let cachedMobsRef: Mob[] | null = null;
let cachedFilteredMobs: Mob[] | null = null;
let cachedSortedMobs: Mob[] | null = null;
let sortCacheValid = false;

interface MobSortSig {
  status: string;
  flags: number;
  pct: number;
  min: number;
  max: number;
}

const mobSortSignatureCache = new Map<number, MobSortSig>();
const scratchSig: MobSortSig = { status: "", flags: 0, pct: 0, min: 0, max: 0 };

function readSortSig(mob: Mob, out: MobSortSig): MobSortSig {
  const info = mob.repopInfo;
  out.status = info?.status ?? "Unknown";
  out.flags =
    (info?.isMaintenanceStop ? 1 : 0) |
    (info?.isBlockedByMaintenance ? 2 : 0) |
    (info?.isInConditionWindow ? 4 : 0);
  out.pct = Math.floor(info?.elapsedPercent || 0);
  out.min = info?.minRepop || 0;
  out.max = info?.maxRepop || 0;
  return out;
}

export function hasMobSortKeyChanged(mob: Mob): boolean {
  const previous = mobSortSignatureCache.get(mob.No);

  if (previous === undefined) {
    mobSortSignatureCache.set(mob.No, readSortSig(mob, { status: "", flags: 0, pct: 0, min: 0, max: 0 }));
    return false;
  }

  const next = readSortSig(mob, scratchSig);
  return previous.status !== next.status ||
    previous.flags !== next.flags ||
    previous.pct !== next.pct ||
    previous.min !== next.min ||
    previous.max !== next.max;
}

export function rememberMobSortKeys(mobs: Mob[]): void {
  for (const mob of mobs) {
    let sig = mobSortSignatureCache.get(mob.No);
    if (!sig) {
      sig = { status: "", flags: 0, pct: 0, min: 0, max: 0 };
      mobSortSignatureCache.set(mob.No, sig);
    }
    readSortSig(mob, sig);
  }
}

export function getFilteredMobs(): Mob[] {
  const state = getState() as AppState;
  const version = state._filterVersion || 0;

  if (filterCacheVersion === version && cachedMobsRef === state.mobs && cachedFilteredMobs) {
    return cachedFilteredMobs;
  }

  filterCacheVersion = version;
  cachedMobsRef = state.mobs;
  cachedFilteredMobs = filterMobsByRankAndArea(state.mobs);
  sortCacheValid = false;
  return cachedFilteredMobs;
}

export function getSortedFilteredMobs(): Mob[] {
  if (sortCacheValid && cachedSortedMobs) {
    return cachedSortedMobs;
  }
  cachedSortedMobs = getFilteredMobs().slice().sort(allTabComparator);
  sortCacheValid = true;
  return cachedSortedMobs;
}

export function invalidateFilterCache(): void {
  filterCacheVersion = -1;
  cachedMobsRef = null;
  cachedFilteredMobs = null;
  cachedSortedMobs = null;
  sortCacheValid = false;
}

export function invalidateSortCache(): void {
  sortCacheValid = false;
  cachedSortedMobs = null;
}

export function rankPriority(rank: string): number {
  switch (rank) {
    case RANKS.S: return 0;
    case RANKS.A: return 1;
    case RANKS.F: return 2;
    default: return 99;
  }
}

export function parseMobIdParts(no: number): { mobNo: number; instance: number } {
  return {
    mobNo: Math.floor(no / 10) % 1000,
    instance: no % 10
  };
}

function percentKey(info: { elapsedPercent?: number | null }): number {
  return Math.floor(info.elapsedPercent || 0);
}

const GROUP_ORDER: Record<string, number> = { MAX_OVER: 0, WINDOW: 1, NEXT: 2, MAINTENANCE: 3 };

export function allTabComparator(a: Mob, b: Mob): number {
  const aInfo = a.repopInfo || EMPTY_INFO;
  const bInfo = b.repopInfo || EMPTY_INFO;
  const aStatus = aInfo.status;
  const bStatus = bInfo.status;

  const aIsAfterMaintenance =
    aInfo.isMaintenanceStop || aInfo.isBlockedByMaintenance;
  const bIsAfterMaintenance =
    bInfo.isMaintenanceStop || bInfo.isBlockedByMaintenance;

  if (aIsAfterMaintenance && !bIsAfterMaintenance) return 1;
  if (!aIsAfterMaintenance && bIsAfterMaintenance) return -1;

  const groupA = GROUP_ORDER[getGroupKey(a)];
  const groupB = GROUP_ORDER[getGroupKey(b)];
  if (groupA !== groupB) return groupA - groupB;

  const isAMaxOver = aStatus === "MaxOver";
  const isBMaxOver = bStatus === "MaxOver";

  if (isAMaxOver && !isBMaxOver) return -1;
  if (!isAMaxOver && isBMaxOver) return 1;

  if (isAMaxOver && isBMaxOver) {
    const aActive = aInfo.isInConditionWindow;
    const bActive = bInfo.isInConditionWindow;

    if (a.rank !== RANKS.A && b.rank !== RANKS.A) {
      if (aActive && !bActive) return -1;
      if (!aActive && bActive) return 1;

      const at = aInfo.maxRepop || 0;
      const bt = bInfo.maxRepop || 0;
      if (at !== bt) return at - bt;
    }

    const getMaxOverRankPriority = (r: string) => {
      if (r === RANKS.S) return 0;
      if (r === RANKS.F) return 1;
      if (r === RANKS.A) return 2;
      return 99;
    };

    const rankDiff = getMaxOverRankPriority(a.rank) - getMaxOverRankPriority(b.rank);
    if (rankDiff !== 0) return rankDiff;

    if (a.ExpansionId !== b.ExpansionId && a.ExpansionId !== undefined && b.ExpansionId !== undefined) {
      return b.ExpansionId - a.ExpansionId;
    }

    const pa = parseMobIdParts(a.No);
    const pb = parseMobIdParts(b.No);
    if (pa.instance !== pb.instance) return pa.instance - pb.instance;
    return pa.mobNo - pb.mobNo;
  }

  const isAConditionActive = !!aInfo.isInConditionWindow;
  const isBConditionActive = !!bInfo.isInConditionWindow;

  if (isAConditionActive && !isBConditionActive) return -1;
  if (!isAConditionActive && isBConditionActive) return 1;

  const gA = getGroupKey(a);
  const gB = getGroupKey(b);

  if ((gA === "NEXT" || gA === "MAINTENANCE") && gA === gB) {
    const at = aInfo.minRepop || Infinity;
    const bt = bInfo.minRepop || Infinity;
    if (at !== bt) return at - bt;
  }

  if (gA === "WINDOW" && gB === "WINDOW") {
    const aPct = percentKey(aInfo);
    const bPct = percentKey(bInfo);
    if (aPct !== bPct) return bPct - aPct;

    const aMax = aInfo.maxRepop || Infinity;
    const bMax = bInfo.maxRepop || Infinity;
    if (aMax !== bMax) return aMax - bMax;

    const rankDiff = rankPriority(a.rank) - rankPriority(b.rank);
    if (rankDiff !== 0) return rankDiff;
    if (a.ExpansionId !== b.ExpansionId && a.ExpansionId !== undefined && b.ExpansionId !== undefined) {
      return b.ExpansionId - a.ExpansionId;
    }
    const pa = parseMobIdParts(a.No);
    const pb = parseMobIdParts(b.No);
    if (pa.instance !== pb.instance) return pa.instance - pb.instance;
    return pa.mobNo - pb.mobNo;
  }

  const aPercent = percentKey(aInfo);
  const bPercent = percentKey(bInfo);

  if (aPercent !== bPercent) {
    return bPercent - aPercent;
  }

  const rankDiff = rankPriority(a.rank) - rankPriority(b.rank);
  if (rankDiff !== 0) return rankDiff;

  if (a.ExpansionId !== b.ExpansionId && a.ExpansionId !== undefined && b.ExpansionId !== undefined) {
    return b.ExpansionId - a.ExpansionId;
  }

  const pa = parseMobIdParts(a.No);
  const pb = parseMobIdParts(b.No);
  if (pa.instance !== pb.instance) return pa.instance - pb.instance;
  return pa.mobNo - pb.mobNo;
}