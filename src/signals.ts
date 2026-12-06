import { Mob } from "./types/mob";

export interface Signal<T> {
  get(): T;
  set(next: T): void;
  notify(): void;
  subscribe(fn: (value: T) => void): () => void;
}

export interface Channel<T = void> {
  emit(payload: T): void;
  on(fn: (payload: T) => void): () => void;
}

export function createSignal<T>(initialValue: T): Signal<T> {
  let value = initialValue;
  const listeners = new Set<(v: T) => void>();

  return {
    get: () => value,
    set: (next: T) => {
      if (Object.is(value, next)) return;
      value = next;
      listeners.forEach(fn => fn(value));
    },
    notify: () => {
      listeners.forEach(fn => fn(value));
    },
    subscribe: (fn: (v: T) => void) => {
      listeners.add(fn);
      return () => { listeners.delete(fn); };
    }
  };
}

export function createChannel<T = void>(): Channel<T> {
  const listeners = new Set<(payload: T) => void>();

  return {
    emit: (payload: T) => {
      listeners.forEach(fn => fn(payload));
    },
    on: (fn: (payload: T) => void) => {
      listeners.add(fn);
      return () => { listeners.delete(fn); };
    }
  };
}

// ─── アプリ共通のリアクティブ状態・通知チャネル ───
export const maintenanceSignal = createSignal<any>(null);
export const characterNameSignal = createSignal<string | null>(null);
export const notificationEnabledSignal = createSignal<boolean>(
  typeof localStorage !== "undefined" && localStorage.getItem("huntNotificationEnabled") === "true"
);
export const filterSignal = createSignal<number>(0);
export const locationsSignal = createSignal<number>(0);

export const initialDataLoadedChannel = createChannel<void>();
export const criticalDataErrorChannel = createChannel<string>();
export const mobUpdatedChannel = createChannel<{ mobNo: number; mob: Mob }>();
export const mobsBatchUpdatedChannel = createChannel<{
  mobNos: number[];
  updateType: "status" | "location" | "memo";
}>();
export const mobsTickChannel = createChannel<void>();
export const appNotifyChannel = createChannel<{
  message: string;
  type?: "error" | "success" | "info";
}>();
