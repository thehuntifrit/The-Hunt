import { getState, loadBaseMobData, startRealtime, setOpenMobCardNo, setUserId, setLodestoneId, setCharacterName, setVerified, isAuthChecked, setAuthChecked, CONFIG, DOM, handleAppError, recalcIfStale } from "./dataManager";
import { calculateRepop, formatDurationColon, formatMMDDHHmm, debounce, getEorzeaTime, getEorzeaMoonInfo, EORZEA_MINUTE_MS } from "./cal";
import { createMobCard, updateProgressBar, updateProgressText, updateExpandablePanel, updateMemoIcon, updateMobCount, updateMapOverlay, createSimpleMobItem, updateSimpleMobItem, initGlobalMagnifier, adjustMemoHeight, preloadMapImages, computeTimeLabel } from "./mobCard";
import { getGroupKey, GROUP_LABELS, getSortedFilteredMobs, getFilteredMobs, invalidateFilterCache, invalidateSortCache, hasMobSortKeyChanged, rememberMobSortKeys } from "./mobSorter";
import { closeReportModal, openAuthModal, openReportModal, initModal } from "./modal";
import { handleAreaFilterClick, initAppNav, togglePanel, closePanel, setActiveNavItem, checkAndNotify, updateErrorPanel, dismissSearch } from "./sidebar";
import { initializeAuth, getUserData, submitReport, submitMemo, toggleCrushStatus, isRealtimeConnected } from "./server";
import { now as serverNow, startTimeSync, onTimeSynced } from "./servertime";
import { Mob, RepopInfo } from "./types/mob";

// 定数
export const cardCache = new Map<string, Set<HTMLElement>>();

const visibleCards = new Set<string>();

const CULLED_CLASS_MAP: Record<string, string> = {
  "color-b1": "color-b1-culled",
  "color-b2": "color-b2-culled",
};

const UNCULLED_CLASS_MAP: Record<string, string> = {
  "color-b1-culled": "color-b1",
  "color-b2-culled": "color-b2",
};

let lastClickTime = 0;
let lastClickLocationId: string | null = null;
let locationEventsAttached = false;
let needsCatchUp = false;   // 裏のタブで更新を見送ったか。戻ったときにまとめて更新する

// ─── 起動時の接続(認証・基礎データ)とローディング表示 ─────────────
const CONNECTION_NOTICE_TEXT = "情報の取得に時間がかかっています。再接続しています";
let connectionMonitorTimer: number | null = null;
let connectionNoticeEl: HTMLElement | null = null;

// 指定時間待つ。回線が戻った(online)ら、その時点で待ちを終える
function waitOrOnline(ms: number): Promise<void> {
  return new Promise(resolve => {
    const done = () => {
      window.clearTimeout(timer);
      window.removeEventListener("online", done);
      resolve();
    };
    const timer = window.setTimeout(done, ms);
    window.addEventListener("online", done, { once: true });
  });
}

// 認証の結果を画面の状態に反映する。順番に意味がある(名前の更新イベントは、認証済みの状態で出す)
function applyUserData(userData: { lodestone_id: string; character_name: string } | null): void {
  if (userData && userData.lodestone_id) {
    setLodestoneId(userData.lodestone_id);
    setVerified(true);
    setCharacterName(userData.character_name || null);
  } else {
    setVerified(false);
    setLodestoneId(null);
    setCharacterName(null);
  }
}

// 認証: 成功するまで、間隔を延ばしながらやり直す。保存した認証情報は使わず、毎回トークンから読む
async function authenticateWithRetry(): Promise<void> {
  let delay = 1000;
  for (; ;) {
    try {
      const userId = await initializeAuth();
      if (userId) {
        setUserId(userId);
        applyUserData(await getUserData(userId));
        setAuthChecked(true);
        return;
      }
    } catch (err) {
      handleAppError(err, "認証確認失敗(再接続します)", false);
    }
    await waitOrOnline(delay);
    delay = Math.min(delay * 2, 30000);
  }
}

// 基礎データ: 成功するまで、間隔を延ばしながらやり直す
async function loadBaseWithRetry(): Promise<void> {
  let delay = 1000;
  for (let attempt = 0; ; attempt++) {
    const result = await loadBaseMobData(attempt);
    if (result === "ok") {
      preloadMapImages(getState().mobs);
      return;
    }
    if (result === "fatal") return;
    await waitOrOnline(delay);
    delay = Math.min(delay * 2, 15000);
  }
}

// 認証・基礎データ・Firestore のどれかが、まだ終わっていないか
function isConnectionPending(): boolean {
  return !isAuthChecked() || getState().mobs.length === 0 || !isRealtimeConnected();
}

function setConnectionNotice(show: boolean): void {
  if (show && !connectionNoticeEl) {
    connectionNoticeEl = document.createElement("div");
    connectionNoticeEl.id = "connection-notice";
    connectionNoticeEl.setAttribute("role", "status");
    connectionNoticeEl.textContent = CONNECTION_NOTICE_TEXT;
    document.body.appendChild(connectionNoticeEl);
  }
  connectionNoticeEl?.classList.toggle("hidden", !show);
}

// 終わっていなくても、ローディング画面を閉じて、今あるデータで一覧を出す
function endLoadingScreen(): void {
  const overlay = DOM.loadingOverlay;
  if (!overlay || overlay.classList.contains("hidden")) return;
  console.warn("Loading timeout: Forcing UI display.");
  if (!getState().initialLoadComplete) {
    window.dispatchEvent(new CustomEvent('initialDataLoaded'));
  }
  overlay.classList.add("hidden");
}

function stopConnectionMonitor(): void {
  if (connectionMonitorTimer !== null) {
    window.clearInterval(connectionMonitorTimer);
    connectionMonitorTimer = null;
  }
}

// ローディング画面の飾りと、進み具合の表示(認証 / 基礎データ / 同期)
const LOADING_STEPS: Array<{ id: string; label: string; done: () => boolean }> = [
  { id: "base", label: "基礎データ", done: () => getState().mobs.length > 0 },
  { id: "auth", label: "サーバー認証", done: () => isAuthChecked() }
];
const loadingStepEls: Record<string, HTMLElement> = {};

function buildLoadingDecor(): void {
  const overlay = DOM.loadingOverlay;
  if (!overlay || overlay.querySelector(".loading-gem")) return;

  const gem = document.createElement("div");
  gem.className = "loading-gem";
  overlay.insertBefore(gem, overlay.firstChild);

  const list = document.createElement("ul");
  list.className = "loading-steps";
  for (const step of LOADING_STEPS) {
    const li = document.createElement("li");
    li.className = "loading-step";
    const mark = document.createElement("span");
    mark.className = "loading-step-mark";
    const label = document.createElement("span");
    label.textContent = step.label;
    li.append(mark, label);
    list.appendChild(li);
    loadingStepEls[step.id] = li;
  }
  overlay.appendChild(list);
}

function updateLoadingSteps(): void {
  for (const step of LOADING_STEPS) {
    const li = loadingStepEls[step.id];
    if (li && !li.classList.contains("is-done") && step.done()) li.classList.add("is-done");
  }
}

// ローディング画面を閉じる(閉じる直前に、最後のチェックを付ける。画面は0.38秒かけて薄れる)
function hideLoadingOverlay(): void {
  updateLoadingSteps();
  DOM.loadingOverlay?.classList.add("hidden");
}

// 同期の状態を、エラーのボタンのアイコンと、パネルの見出しに出す
type SyncState = "connecting" | "synced" | "offline";
const SYNC_LABELS: Record<SyncState, string> = { connecting: "サーバー接続中…", synced: "サーバー同期済み", offline: "オフライン" };
let lastSyncState: SyncState | null = null;

function updateSyncStatus(): void {
  const s: SyncState = !navigator.onLine ? "offline" : (isRealtimeConnected() ? "synced" : "connecting");
  if (s === lastSyncState) return;
  lastSyncState = s;
  document.querySelectorAll<HTMLElement>('.appnav-btn[data-nav-id="error"]').forEach(btn => { btn.dataset.sync = s; });
  document.querySelectorAll<HTMLElement>(".js-sync-status").forEach(el => {
    el.textContent = SYNC_LABELS[s];
    el.dataset.sync = s;
  });
}

// 3秒でローディング画面に案内を出し、5秒でローディングを終える。案内は、接続が完了するまで出し続ける
function startConnectionMonitor(): void {
  buildLoadingDecor();
  updateSyncStatus();
  window.addEventListener("online", updateSyncStatus);
  window.addEventListener("offline", updateSyncStatus);

  const startedAt = performance.now();
  connectionMonitorTimer = window.setInterval(() => {
    updateLoadingSteps();
    updateSyncStatus();

    // 基礎データと認証の確認が、そろったら、ローディング画面を閉じる
    if (getState().initialLoadComplete && isAuthChecked()) hideLoadingOverlay();

    if (!isConnectionPending()) {
      setConnectionNotice(false);
      stopConnectionMonitor();
      return;
    }

    const elapsed = performance.now() - startedAt;
    if (elapsed >= CONFIG.LOADING_FORCE_END_MS) endLoadingScreen();

    if (elapsed >= CONFIG.CONNECTION_NOTICE_MS) {
      const overlay = DOM.loadingOverlay;
      if (!overlay || overlay.classList.contains("hidden")) {
        setConnectionNotice(true);
      } else {
        const text = overlay.querySelector(".loading-text");
        if (text && text.textContent !== CONNECTION_NOTICE_TEXT) text.textContent = CONNECTION_NOTICE_TEXT;
      }
    }
  }, 250);
}

// スクロールバー幅計測
function updateScrollbarWidthVar(): void {
  const probe = document.createElement("div");
  probe.style.cssText = "position:absolute;top:-9999px;width:100px;height:100px;overflow:scroll;scrollbar-width:thin;";
  document.body.appendChild(probe);
  const width = probe.offsetWidth - probe.clientWidth;
  probe.remove();
  document.documentElement.style.setProperty("--sbw", `${width}px`);
}

// 初期化
let isAppInitialized = false;

async function initApp(): Promise<void> {
  if (isAppInitialized || (window as any).__theHuntInitialized) {
    return;
  }
  isAppInitialized = true;
  (window as any).__theHuntInitialized = true;

  try {
    updateScrollbarWidthVar();
    window.addEventListener("resize", debounce(updateScrollbarWidthVar, 200));   // ズームの変更などに追従
    initAppEventListeners();
    attachMobCardEvents();
    initGlobalMagnifier();

    onTimeSynced(() => { updateHeaderTime(); scheduleHeaderClock(); });
    startTimeSync();

    void loadBaseWithRetry();
    void authenticateWithRetry();

    startRealtime();
    setOpenMobCardNo(null);
    initModal();
    updateHeaderTime();
    scheduleHeaderClock();
    initAppNav();
    initMoonTooltip();
    attachLocationEvents();
    attachGlobalEventListeners();
    (window as any).renderMaintenanceStatus = renderMaintenanceStatus;

    startConnectionMonitor();

  } catch (e) {
    handleAppError(e, "アプリ初期化致命的エラー");
    DOM.loadingOverlay?.classList.add("hidden");
  }
}

// メンテナンス表示
interface MaintStatus {
  is_active: boolean;
  scheduled: boolean;
  ended?: boolean;
  start_time?: string;
  end_time?: string;
  message: string;
}

function getMaintenanceStatus(): MaintStatus {
  const state = getState();
  const maintenance = state.maintenance;

  if (!maintenance || !maintenance.start || !maintenance.end) {
    return {
      is_active: false,
      scheduled: false,
      message: maintenance ? maintenance.message : ""
    };
  }

  const now = new Date(serverNow());
  const start = new Date(maintenance.start);
  const end = new Date(maintenance.end);
  const showFrom = new Date(start.getTime() - CONFIG.MAINTENANCE_SHOW_BEFORE_MS);
  const showUntil = new Date(end.getTime() + CONFIG.MAINTENANCE_SHOW_AFTER_MS);

  const isWithinDisplayWindow = now >= showFrom && now <= showUntil;

  const status: MaintStatus = {
    is_active: false,
    scheduled: false,
    start_time: maintenance.start,
    end_time: maintenance.end,
    message: maintenance.message || ""
  };

  if (isWithinDisplayWindow) {
    if (now >= start && now <= end) {
      status.is_active = true;
    } else if (now < start) {
      status.scheduled = true;
    } else {
      status.ended = true;
    }
  }

  return status;
}

export function renderMaintenanceStatus(): void {
  const state = getState();
  const maintenance = getMaintenanceStatus();

  const maintPanels = document.querySelectorAll(".js-maintenance-content");
  const telopPanels = document.querySelectorAll(".js-telop-content");

  let hasMaintenance = false;

  if (maintenance && (maintenance.is_active || maintenance.scheduled || maintenance.ended)) {
    hasMaintenance = true;
  }

  maintPanels.forEach(p => {
    p.innerHTML = "";
    p.classList.toggle("is-maint-time", hasMaintenance);
    p.classList.toggle("is-maint-empty", !hasMaintenance);
    if (!hasMaintenance) {
      p.textContent = "現在予定されているメンテナンスはありません";
      return;
    }
    const start = formatMMDDHHmm(maintenance.start_time);
    const end = maintenance.end_time ? formatMMDDHHmm(maintenance.end_time) : "";
    p.textContent = end ? `${start} ～ ${end}` : `${start} ～`;
  });

  const telopMsg = (maintenance && maintenance.message && maintenance.message.trim() !== "") ? maintenance.message : "";

  const nameToDisplay = (state.isVerified && state.characterName) ? state.characterName : "名無しさん";

  const welcomeArea = document.getElementById("sidebar-welcome-area");
  if (welcomeArea) {
    welcomeArea.textContent = "";
    const welcome = document.createElement("div");
    welcome.className = "sidebar-welcome-msg";

    const nameSpan = document.createElement("span");
    nameSpan.className = "sidebar-welcome-name";
    nameSpan.textContent = nameToDisplay;
    welcome.appendChild(nameSpan);

    welcomeArea.appendChild(welcome);
  }

  telopPanels.forEach(p => {
    p.textContent = "";
    const msgSpan = document.createElement("span");
    if (telopMsg) {
      const parts = telopMsg.split(/\/\/|<br>/i);
      parts.forEach((part, i) => {
        msgSpan.appendChild(document.createTextNode(part));
        if (i < parts.length - 1) {
          msgSpan.appendChild(document.createElement('br'));
        }
      });
    } else {
      msgSpan.textContent = "メッセージはありません。";
    }
    p.appendChild(msgSpan);
  });

  document.querySelectorAll(`.appnav-btn[data-nav-id="maintenance"]`)
    .forEach(btn => btn.classList.toggle("has-alert", hasMaintenance));

  document.querySelectorAll(`.appnav-btn[data-nav-id="telop"]`)
    .forEach(btn => btn.classList.toggle("has-alert", state.hasUnreadTelop));

  const errorLogCount = (window as any).errorLog ? (window as any).errorLog.length : 0;
  const hasError = errorLogCount > 0;
  document.querySelectorAll(`.appnav-btn[data-nav-id="error"]`)
    .forEach(btn => btn.classList.toggle("has-alert", hasError));

  document.querySelectorAll(`.appnav-btn[data-nav-id="rank"]`)
    .forEach(btn => btn.classList.remove("has-alert"));
}

// ヘッダー時刻
let headerClocks: { lt: Element[]; et: Element[]; moon: HTMLElement[]; moonTooltip: HTMLElement[] } | null = null;
let lastLtStr = "";
let lastEtStr = "";
let lastMoonIcon = "";
let lastMoonName = "";

// PC用: ツールチップをマウスの右側に表示する
function positionTooltipAtMouse(tip: HTMLElement, e: MouseEvent): void {
  const OFFSET = 14;
  tip.style.position = 'fixed';
  tip.style.right = 'auto';
  tip.style.bottom = 'auto';
  tip.style.transform = 'none';
  tip.style.pointerEvents = 'none'; // ツールチップ自体がマウスを受けないようにする

  let left = e.clientX + OFFSET;
  let top = e.clientY - tip.offsetHeight / 2;

  // 画面の右端からはみ出す場合だけ、マウスの左側に出す
  if (left + tip.offsetWidth > window.innerWidth - 8) {
    left = e.clientX - OFFSET - tip.offsetWidth;
  }
  top = Math.max(8, Math.min(top, window.innerHeight - tip.offsetHeight - 8));

  tip.style.left = `${left}px`;
  tip.style.top = `${top}px`;
}

function initMoonTooltip(): void {
  const btns = document.querySelectorAll<HTMLElement>('.js-moon-clock');
  const tooltips = document.querySelectorAll<HTMLElement>('.js-moon-tooltip');
  if (btns.length === 0 || tooltips.length === 0) return;

  const closeAll = () => {
    tooltips.forEach(t => t.classList.remove('is-open'));
  };

  const canHover = window.matchMedia('(hover: hover)');

  btns.forEach(btn => {
    const wrap = btn.closest('.mobile-clock-moon-wrap');
    const tip = wrap?.querySelector<HTMLElement>('.js-moon-tooltip');
    if (!tip) return;

    // PC: マウスを乗せている間だけ、マウスの右側に表示して追従させる
    btn.addEventListener('mouseenter', (e) => {
      if (!canHover.matches) return;
      closeAll();
      tip.classList.add('is-open');
      positionTooltipAtMouse(tip, e);
    });
    btn.addEventListener('mousemove', (e) => {
      if (!canHover.matches || !tip.classList.contains('is-open')) return;
      positionTooltipAtMouse(tip, e);
    });
    btn.addEventListener('mouseleave', () => {
      if (!canHover.matches) return;
      tip.classList.remove('is-open');
    });

    // スマホ: 従来どおりタップで開閉
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (canHover.matches) return;
      const willOpen = !tip.classList.contains('is-open');
      closeAll();
      if (willOpen) tip.classList.add('is-open');
    });
  });

  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    if (!target.closest('.mobile-clock-moon-wrap')) {
      closeAll();
    }
  });
}

// ヘッダー時計を、LT/ETの「分」が切り替わる瞬間に合わせて更新する
const ET_MINUTE_MS_EXACT = 175000 / 60;
let headerTimer: ReturnType<typeof setTimeout> | null = null;

function scheduleHeaderClock(): void {
  if (headerTimer !== null) clearTimeout(headerTimer);
  const t = serverNow();
  const toNextLt = 60000 - (t % 60000);
  const toNextEt = ET_MINUTE_MS_EXACT - (t % ET_MINUTE_MS_EXACT);
  // 境界ちょうどだと早発火で前の表示のままになることがあるので、少し後ろにずらす
  const delay = Math.min(toNextLt, toNextEt) + 5;
  headerTimer = setTimeout(() => {
    updateHeaderTime();
    scheduleHeaderClock();
  }, delay);
}

function setClockText(el: Element, str: string): void {
  if (el.textContent === str) return;
  el.textContent = "";
  const [a, b] = str.split(":");
  el.append(a);
  const colon = document.createElement("span");
  colon.className = "clock-colon";
  colon.textContent = ":";
  el.append(colon, b);
}

export function updateHeaderTime(): void {
  if (document.visibilityState === 'hidden') return;

  const now = new Date(serverNow());
  const et = getEorzeaTime(now);
  const moon = getEorzeaMoonInfo(now);
  const ltStr = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  const etStr = `${et.hours}:${et.minutes}`;

  if (ltStr === lastLtStr && etStr === lastEtStr && moon.icon === lastMoonIcon && moon.fullName === lastMoonName) return;

  lastLtStr = ltStr;
  lastEtStr = etStr;
  lastMoonIcon = moon.icon;
  lastMoonName = moon.fullName;

  if (!headerClocks) {
    headerClocks = {
      lt: Array.from(document.querySelectorAll('.js-lt-clock')),
      et: Array.from(document.querySelectorAll('.js-et-clock')),
      moon: Array.from(document.querySelectorAll<HTMLElement>('.js-moon-clock')),
      moonTooltip: Array.from(document.querySelectorAll<HTMLElement>('.js-moon-tooltip'))
    };
  }

  headerClocks.lt.forEach(el => setClockText(el, ltStr));
  headerClocks.et.forEach(el => setClockText(el, etStr));
  headerClocks.moon.forEach(el => {
    if (el.textContent !== moon.icon) el.textContent = moon.icon;
    const label = `月齢: ${moon.fullName}`;
    if (el.getAttribute('aria-label') !== label) {
      el.setAttribute('aria-label', label);
    }
    if (el.hasAttribute('title')) el.removeAttribute('title');
  });
  headerClocks.moonTooltip.forEach(el => {
    if (el.textContent !== moon.fullName) el.textContent = moon.fullName;
  });
}

// ソート＆描画
function getMobMap(): Map<string, Mob> {
  return getState().mobsMap;
}

function updateVisibleCardsSet(): void {
  const container = document.getElementById('moblist-container');
  if (!container) return;

  const items = container.querySelectorAll<HTMLElement>('.moblist-item');

  items.forEach(el => {
    observeCard(el);
  });
}

const scrollIdleTimers = new WeakMap<Element, number>();
document.addEventListener("scroll", (e) => {
  const el = e.target;
  if (!(el instanceof HTMLElement)) return;
  if (!el.matches("#moblist-container, .mobcard-content")) return;

  // ホイール操作中は、一覧がすでにマウスに反応しないので、行ごとの切り替えは不要
  if (el.classList.contains("is-wheeling")) return;

  if (!el.classList.contains("is-scrolling")) el.classList.add("is-scrolling");
  window.clearTimeout(scrollIdleTimers.get(el));
  scrollIdleTimers.set(el, window.setTimeout(() => el.classList.remove("is-scrolling"), 120));
}, { capture: true, passive: true });

// 一覧の上でマウスが動いたあと、しばらくの間だけ、画面更新を細かく起こし続ける。
// 休止のあとの動き出しで、GPU の復帰待ちでメインスレッドが止まるのを避けるため。
// マウスのあるPC専用(スマホはタップのたびにマウス操作の通知が出るので、対象にしない)
function attachListWarmUp(): void {
  const list = document.getElementById('moblist-container');
  if (!list || (list as any).__warmUpAttached) return;
  (list as any).__warmUpAttached = true;

  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const stored = localStorage.getItem("huntWarmMs");            // "0" で無効にできる(試験用)
  const WARM_MS = stored === null ? 8000 : (Number(stored) || 0);
  if (WARM_MS <= 0) return;

  const dot = document.createElement('div');
  dot.id = 'warm-dot';
  document.body.appendChild(dot);

  let until = 0;
  let running = false;
  let flip = false;

  const loop = () => {
    if (document.visibilityState !== 'visible' || performance.now() >= until) {
      running = false;
      return;
    }
    flip = !flip;
    dot.style.transform = flip ? 'translateX(1px)' : 'translateX(0)';
    requestAnimationFrame(loop);
  };

  list.addEventListener('pointermove', (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    until = performance.now() + WARM_MS;
    if (!running) {
      running = true;
      requestAnimationFrame(loop);
    }
  }, { passive: true });
}

function attachMoblistBackgroundWheel(): void {
  const main = document.querySelector('.main-content-area') as HTMLElement | null;
  if (!main || (main as any).__moblistBgWheelAttached) return;
  (main as any).__moblistBgWheelAttached = true;

  const EASE = Number(localStorage.getItem("huntWheelEase")) || 0.18;         // 大きいほど、目標に速く追いつく
  const FIRST_STEP = Number(localStorage.getItem("huntWheelFirst")) || 0.3;   // 止まっている状態からの最初の一押しで、すぐ動かす割合
  const RELEASE_PX = Number(localStorage.getItem("huntWheelRelease")) || 12;  // 残りがこの距離(px)を切ったら、行を選べる状態に戻し始める
  const RELEASE_DELAY_MS = 30;                                                 // 戻し始めてから実際に戻すまでの余裕
  let current = 0;
  let target = 0;
  let rafId: number | null = null;
  let lastTs = 0;

  // ホイール操作中は、一覧の上に透明な板を重ねて、マウスに反応させない(誤操作と、ホバーの再描画を避けるため)。
  // 一覧の中身のスタイルは変えないので、全要素の再計算が起きない。板は main の中に置く(ホイールを main で受けるため)
  const shield = document.createElement('div');
  shield.id = 'moblist-shield';
  shield.addEventListener('pointerdown', () => stop(), { passive: true });
  main.appendChild(shield);

  // 板の位置と大きさ。表示するときに1回だけ測る(書き込みの前に読む)
  const measureShield = (list: HTMLElement) => {
    const lr = list.getBoundingClientRect();
    const mr = main.getBoundingClientRect();
    return { left: lr.left - mr.left, top: lr.top - mr.top, width: lr.width, height: lr.height };
  };

  // 動きが終わったら、少し置いてから解除する
  let wheelIdleTimer = 0;
  let lockReleased = true;
  const releaseWheeling = (delay: number) => {
    window.clearTimeout(wheelIdleTimer);
    wheelIdleTimer = window.setTimeout(() => {
      shield.classList.remove('is-on');
      document.getElementById('moblist-container')?.classList.remove('is-wheeling');
    }, delay);
  };
  const markWheeling = (list: HTMLElement, box: { left: number; top: number; width: number; height: number } | null) => {
    lockReleased = false;
    if (box) {
      shield.style.left = `${box.left}px`;
      shield.style.top = `${box.top}px`;
      shield.style.width = `${box.width}px`;
      shield.style.height = `${box.height}px`;
      shield.classList.add('is-on');
    }
    // スクロールの受け口が見る目印。CSS は付いていないので、付けても再計算は起きない
    if (!list.classList.contains('is-wheeling')) list.classList.add('is-wheeling');
    releaseWheeling(3000);   // 通常は、動きがほぼ終わった時点で step が解除する。これは念のため
  };

  const stop = () => {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    lockReleased = true;
    releaseWheeling(60);
  };

  const step = (ts: number) => {
    const el = document.getElementById('moblist-container');
    if (!el) { rafId = null; return; }

    const dt = lastTs ? Math.min(ts - lastTs, 50) : 16.67;
    lastTs = ts;

    const diff = target - current;

    // 動きがほぼ終わったら、残りのしっぽを待たずに、行を選べる状態へ戻し始める
    if (!lockReleased && Math.abs(diff) < RELEASE_PX) {
      lockReleased = true;
      releaseWheeling(RELEASE_DELAY_MS);
    }

    if (Math.abs(diff) < 0.5) {
      current = target;
      el.scrollTop = current;
      rafId = null;
      lastTs = 0;
      if (!lockReleased) {
        lockReleased = true;
        releaseWheeling(RELEASE_DELAY_MS);
      }
      return;
    }

    current += diff * (1 - Math.pow(1 - EASE, dt / 16.67));
    el.scrollTop = current;
    rafId = requestAnimationFrame(step);
  };

  // 背景・一覧の両方から使う。補間の目標位置を動かして、アニメーションを始める
  const pushDelta = (list: HTMLElement, deltaY: number, deltaMode: number) => {
    // 寸法の読み取りは、書き込みの前にすべて済ませる
    const box = shield.classList.contains('is-on') ? null : measureShield(list);

    let delta = deltaY;
    if (deltaMode === 1) delta *= 16;
    else if (deltaMode === 2) delta *= list.clientHeight;

    const wasIdle = rafId === null;
    if (wasIdle) {
      current = list.scrollTop;
      target = current;
    }

    const max = list.scrollHeight - list.clientHeight;
    target = Math.max(0, Math.min(max, target + delta));

    if (wasIdle) {
      // 止まっている状態からの最初の一押しは、次のフレームを待たずに、その場で少し動かす
      current += (target - current) * FIRST_STEP;
      list.scrollTop = current;
      lastTs = 0;
      rafId = requestAnimationFrame(step);
    }

    // 板の表示は、読み取りがすべて終わった最後に行う
    markWheeling(list, box);
  };

  const listEl = document.getElementById('moblist-container');
  if (listEl) {
    listEl.addEventListener('pointerdown', stop, { passive: true });

    if (localStorage.getItem("huntListWheel") === "native") {
      // 比較用: 一覧の上は、ブラウザ標準のスクロールに任せる
      listEl.addEventListener('wheel', stop, { passive: true });
    } else {
      // 一覧の上でも、背景と同じ補間スクロールを使う。
      // ブラウザ標準のスムーズスクロールの有無や、端でのホイール固定に左右されない
      listEl.addEventListener('wheel', (e: WheelEvent) => {
        if (e.defaultPrevented || e.deltaY === 0 || e.ctrlKey) return;
        // トラックパッドや細かい入力は、ブラウザ標準に任せる
        if (e.deltaMode === 0 && Math.abs(e.deltaY) < 40) {
          stop();
          return;
        }
        if (listEl.scrollHeight <= listEl.clientHeight) return;
        e.preventDefault();
        pushDelta(listEl, e.deltaY, e.deltaMode);
      }, { passive: false });
    }
  }

  main.addEventListener('wheel', (e: Event) => {
    const we = e as WheelEvent;
    if (we.defaultPrevented || we.deltaY === 0 || we.ctrlKey) return;

    const t = we.target instanceof Element ? we.target : null;
    if (!t) return;

    // リストやカードの上なら、レイアウトを読む前に抜ける
    if (t.closest('#moblist-container')) return;
    if (t.closest('.mobcard-card')) return;
    if (t.closest('#manual-modal:not(.hidden), #report-modal:not(.hidden), #auth-modal:not(.hidden)')) return;

    const list = document.getElementById('moblist-container');
    if (!list || list.scrollHeight <= list.clientHeight) return;

    const pane = document.getElementById('mobcard-pane');
    if (pane && pane.classList.contains('is-active') && window.innerWidth < 900 && t.closest('#mobcard-pane')) {
      return;
    }

    pushDelta(list, we.deltaY, we.deltaMode);
  }, { passive: true });
}

attachMoblistBackgroundWheel();
attachListWarmUp();

const cardIntersectionState = new WeakMap<HTMLElement, boolean>();
let cardIntersectionObserver: IntersectionObserver | null = null;

function getCardIntersectionObserver(): IntersectionObserver | null {
  const container = document.getElementById('moblist-container');
  if (!container) return null;

  if (!cardIntersectionObserver) {
    cardIntersectionObserver = new IntersectionObserver((entries) => {
      const newlyVisible: string[] = [];

      for (const entry of entries) {
        const el = entry.target as HTMLElement;
        const mobNo = el.dataset.mobNo;
        if (!mobNo) continue;

        const wasVisible = visibleCards.has(mobNo);
        cardIntersectionState.set(el, entry.isIntersecting);

        const cards = cardCache.get(mobNo);
        const hasVisibleListCard = cards
          ? Array.from(cards).some(card =>
            card.isConnected &&
            card.closest('#moblist-container') &&
            cardIntersectionState.get(card) === true
          )
          : false;

        if (hasVisibleListCard) {
          visibleCards.add(mobNo);
          if (!wasVisible) newlyVisible.push(mobNo);
        } else {
          visibleCards.delete(mobNo);
        }
      }

      // 画面の近くに来たばかりの行は、次の定期更新を待たずに、いま最新の内容にする
      if (newlyVisible.length > 0) {
        const mobMap = getMobMap();
        for (const mobNo of newlyVisible) {
          const mob = mobMap.get(mobNo);
          const cards = cardCache.get(mobNo);
          if (!mob || !cards) continue;
          cards.forEach(card => {
            if (card.closest('#moblist-container')) updateCardFull(card, mob);
          });
        }
      }
    }, {
      root: container,
      rootMargin: '800px 0px',
      threshold: 0
    });
  }

  return cardIntersectionObserver;
}

export function observeCard(el: HTMLElement): void {
  if (!el || !el.dataset.mobNo) return;

  const mobNo = el.dataset.mobNo;
  let set = cardCache.get(mobNo);

  if (!set) {
    set = new Set<HTMLElement>();
    cardCache.set(mobNo, set);
  }

  set.add(el);

  // 一覧内のカードだけを監視する
  if (el.closest('#moblist-container')) {
    getCardIntersectionObserver()?.observe(el);
  }
}

export function unobserveCard(el: HTMLElement): void {
  if (!el || !el.dataset.mobNo) return;

  const mobNo = el.dataset.mobNo;

  if (el.closest('#moblist-container')) {
    cardIntersectionObserver?.unobserve(el);
    cardIntersectionState.delete(el);
  }

  const set = cardCache.get(mobNo);

  if (set) {
    set.delete(el);

    if (set.size === 0) {
      cardCache.delete(mobNo);
      visibleCards.delete(mobNo);
      return;
    }

    const hasVisibleListCard = Array.from(set).some(card =>
      card.isConnected &&
      card.closest('#moblist-container') &&
      cardIntersectionState.get(card) === true
    );

    if (!hasVisibleListCard) visibleCards.delete(mobNo);
  }
}

export function updateCardFull(card: HTMLElement, mob: Mob): void {
  // 裏のタブでは画面を更新しない(戻ったとき、まとめて更新する)
  if (document.visibilityState === 'hidden') { needsCatchUp = true; return; }

  const info = mob.repopInfo || {} as RepopInfo;

  let cullHash = "";
  if (mob.spawn_cull_status) {
    for (const key in mob.spawn_cull_status) {
      const s = mob.spawn_cull_status[key];
      const c = (s.culled_at as any)?.seconds || 0;
      const u = (s.uncull_at as any)?.seconds || 0;
      const r = (s as any).reporter_id || "";
      cullHash += `${key}:${c},${u},${r};`;
    }
  }

  const memoHash = `${mob.memo_updated_at || 0}:${mob.memo_text || ""}`;
  const stateHash = `${info.status}|${info.timeRemaining}|${info.elapsedPercent}|${info.isInConditionWindow}|${cullHash}|${memoHash}|${getState().lodestoneId || ""}`;

  if ((card as any)._lastStateHash === stateHash) return;
  (card as any)._lastStateHash = stateHash;

  const isDetail = card.classList.contains('mobcard-card');
  const isListItem = card.classList.contains('moblist-item');

  if (isDetail) {
    const timeLabelObj = computeTimeLabel(mob);
    updateProgressText(card, mob, timeLabelObj);
    updateProgressBar(card, mob, timeLabelObj);
    updateMobCount(card, mob);
    updateMapOverlay(card, mob);
    updateExpandablePanel(card, mob);
    updateMemoIcon(card, mob);
  } else if (isListItem) {
    updateSimpleMobItem(card, mob);
  }
}

export const updateVisibleCards = function (): void {
  const mobMap = getMobMap();
  for (const mobNoStr of visibleCards) {
    const cards = cardCache.get(mobNoStr);
    const mob = mobMap.get(mobNoStr);
    if (cards && mob) {
      cards.forEach(card => updateCardFull(card, mob));
    }
  }
  updateVisibleDetailCard(mobMap);
};

export function updateVisibleDetailCard(mobMap: Map<string, Mob>): void {
  const rightPane = DOM.pcRightDetail || document.getElementById("mobcard-detail");
  if (!rightPane || (rightPane as HTMLElement).offsetParent === null) return;

  if (rightPane.dataset.renderedMobNo && rightPane.dataset.renderedMobNo !== "none") {
    const detailCard = rightPane.firstElementChild as HTMLElement | null;
    const mob = mobMap.get(rightPane.dataset.renderedMobNo);
    if (detailCard && mob) updateCardFull(detailCard, mob);
  }
}

const debouncedSortAndRedistribute = debounce(() => {
  sortAndRedistribute({ immediate: true });
}, 200);

export const sortAndRedistribute = (options: { immediate?: boolean } = {}): void => {
  const { immediate = false } = options;
  if (immediate) {
    filterAndRender();
  } else {
    debouncedSortAndRedistribute();
  }
};

const collapsedGroups = new Set<string>();

// 一覧から外れる行の「残像」を置く層。行をいきなり消さず、短く薄れさせる
let ghostLayer: HTMLElement | null = null;

function spawnGhosts(listRect: DOMRect, ghosts: Array<{ node: HTMLElement; rect: DOMRect }>): void {
  if (ghosts.length === 0) return;
  if (!ghostLayer) {
    ghostLayer = document.createElement("div");
    ghostLayer.id = "moblist-ghosts";
    document.body.appendChild(ghostLayer);
  }
  ghostLayer.style.left = `${listRect.left}px`;
  ghostLayer.style.top = `${listRect.top}px`;
  ghostLayer.style.width = `${listRect.width}px`;
  ghostLayer.style.height = `${listRect.height}px`;

  const made: HTMLElement[] = [];
  for (const { node, rect } of ghosts) {
    const g = node.cloneNode(true) as HTMLElement;
    g.className = node.className.replace(/\bis-(entering|moving|flash)\b/g, "").trim() + " moblist-ghost";
    g.removeAttribute("id");
    g.style.cssText = `position:absolute;left:${rect.left - listRect.left}px;top:${rect.top - listRect.top}px;width:${rect.width}px;height:${rect.height}px;margin:0;`;
    ghostLayer.appendChild(g);
    made.push(g);
  }
  window.setTimeout(() => made.forEach(g => g.remove()), 260);
}

export const syncDomOrder = function (): void {
  if (!DOM.pcLeftList) return;
  const list = DOM.pcLeftList;

  const sortedMobs = getSortedFilteredMobs();
  const groups: Record<string, Mob[]> = { MAX_OVER: [], WINDOW: [], NEXT: [], MAINTENANCE: [] };
  sortedMobs.forEach(m => {
    groups[getGroupKey(m)].push(m);
  });

  const idealNodes: HTMLElement[] = [];
  const currentNodes = Array.from(list.children) as HTMLElement[];
  const nodeMap = new Map<string, HTMLElement>();
  currentNodes.forEach(node => {
    if (node.classList.contains("is-moving")) {
      node.classList.remove("is-moving");
      node.style.transform = "";
      node.style.transition = "";
    }
    if (node.dataset.mobNo) nodeMap.set(`mob-${node.dataset.mobNo}`, node);
    else if (node.dataset.groupKey) nodeMap.set(`header-${node.dataset.groupKey}`, node);
  });

  // FLIP用: 並べ替え前の、全要素の位置を記録する(画面1つ分の範囲だけを、あとで動かす)
  const oldRects = new Map<HTMLElement, DOMRect>();
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const listRect = list.getBoundingClientRect();
  const minY = listRect.top - 120;
  const maxY = listRect.bottom + 120;
  if (!reduceMotion && currentNodes.length > 0) {
    currentNodes.forEach(node => oldRects.set(node, node.getBoundingClientRect()));
  }

  let enterCount = 0;
  const groupOrder = ["MAX_OVER", "WINDOW", "NEXT", "MAINTENANCE"];
  groupOrder.forEach(key => {
    const groupMobs = groups[key];
    if (key === "MAINTENANCE" && groupMobs.length === 0) return;

    const headerText = (GROUP_LABELS as any)[key];
    const headerKey = `header-${key}`;
    let header = nodeMap.get(headerKey);
    const isCollapsed = collapsedGroups.has(key);

    if (!header) {
      header = document.createElement("div");
      header.className = "moblist-group-header status-group-separator";
      header.dataset.groupKey = key;
      header.setAttribute("role", "button");
      header.setAttribute("tabindex", "0");
      header.title = "クリックで折りたたみ / 展開";

      const labelSpan = document.createElement("span");
      labelSpan.className = "status-group-label";
      labelSpan.textContent = headerText;
      header.appendChild(labelSpan);

      const countBadge = document.createElement("span");
      countBadge.className = "status-group-count";
      header.appendChild(countBadge);

      const toggleIcon = document.createElement("span");
      toggleIcon.className = "status-group-toggle-icon";
      toggleIcon.textContent = "▼";
      header.appendChild(toggleIcon);

      const toggleHandler = () => {
        if (collapsedGroups.has(key)) {
          collapsedGroups.delete(key);
        } else {
          collapsedGroups.add(key);
        }
        syncDomOrder();
      };

      header.addEventListener("click", toggleHandler);
      header.addEventListener("keydown", (e: KeyboardEvent) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleHandler();
        }
      });
    }

    header.classList.toggle("is-collapsed", isCollapsed);
    const countEl = header.querySelector(".status-group-count");
    if (countEl) countEl.textContent = String(groupMobs.length);

    idealNodes.push(header);

    if (!isCollapsed) {
      groupMobs.forEach(m => {
        const itemKey = `mob-${m.No}`;
        let item = nodeMap.get(itemKey);
        if (!item) {
          item = createSimpleMobItem(m);
          if (currentNodes.length > 0 && !reduceMotion) {
            // 新しく出る行は、最初の9行だけ、少しずつ時間をずらして現れる
            const enteringEl = item;
            enteringEl.classList.add("is-entering");
            enteringEl.style.animationDelay = `${Math.min(enterCount++, 8) * 18}ms`;
            enteringEl.addEventListener("animationend", () => {
              enteringEl.classList.remove("is-entering");
              enteringEl.style.animationDelay = "";
            }, { once: true });
          }
        }
        const prevKey = item.dataset.groupKey;
        item.dataset.groupKey = key;
        // Open / Over に新しく入った行は、1回だけ光って知らせる
        if (prevKey && prevKey !== key && !reduceMotion && (key === "WINDOW" || key === "MAX_OVER")) {
          const flashEl = item;
          flashEl.classList.remove("is-flash");
          requestAnimationFrame(() => {
            flashEl.classList.add("is-flash");
            window.setTimeout(() => flashEl.classList.remove("is-flash"), 1000);
          });
        }
        idealNodes.push(item);
      });
    }
  });

  // 一覧から外れる行(折りたたみ・絞り込み)は、いきなり消さず、元の位置で短く薄れさせる
  if (!reduceMotion && oldRects.size > 0) {
    const keep = new Set(idealNodes);
    const ghosts: Array<{ node: HTMLElement; rect: DOMRect }> = [];
    for (const node of currentNodes) {
      if (keep.has(node)) continue;
      const rect = oldRects.get(node);
      if (!rect || rect.bottom < minY || rect.top > maxY) continue;
      ghosts.push({ node, rect });
      if (ghosts.length >= 14) break;
    }
    spawnGhosts(listRect, ghosts);
  }

  for (let i = 0; i < idealNodes.length; i++) {
    const ideal = idealNodes[i];
    const current = list.children[i] as HTMLElement | null;

    if (current !== ideal) {
      list.insertBefore(ideal, current || null);
    }
    if (ideal.dataset.mobNo) observeCard(ideal);
  }

  while (list.children.length > idealNodes.length) {
    const last = list.lastChild as HTMLElement;
    // 画面から外す行は、管理表からも外す
    if (last.dataset && last.dataset.mobNo) unobserveCard(last);
    list.removeChild(last);
  }

  // FLIP: 位置が変わった要素を、元の位置から滑らかにスライドさせる(画面1つ分の範囲だけ)
  if (oldRects.size > 0 && !reduceMotion) {
    const maxShift = Math.max(listRect.height, 200);
    const newRects = idealNodes.map(node => node.getBoundingClientRect());   // 読み取りを先にまとめる
    const movingEls: HTMLElement[] = [];

    idealNodes.forEach((node, i) => {
      const oldRect = oldRects.get(node);
      if (!oldRect) return;   // 新しい行は、出現の動きに任せる
      const r = newRects[i];
      const inOld = oldRect.bottom >= minY && oldRect.top <= maxY;
      const inNew = r.bottom >= minY && r.top <= maxY;
      if (!inOld && !inNew) return;   // 前も後も画面の外なら、動かさない

      const rawDy = oldRect.top - r.top;
      if (Math.abs(rawDy) < 2) return;

      const dy = Math.max(-maxShift, Math.min(maxShift, rawDy));
      node.style.transition = "none";
      node.style.transform = `translateY(${dy}px)`;
      movingEls.push(node);
    });

    if (movingEls.length > 0) {
      void list.offsetHeight;
      requestAnimationFrame(() => {
        movingEls.forEach(node => {
          if (!node.isConnected) return;
          node.style.transition = "";
          node.classList.add("is-moving");
          node.style.transform = "";
          const cleanup = () => node.classList.remove("is-moving");
          const onEnd = (e: TransitionEvent) => {
            if (e.target !== node || e.propertyName !== "transform") return;   // 中身の小さな動きの終わりでは、片付けない
            node.removeEventListener("transitionend", onEnd);
            cleanup();
          };
          node.addEventListener("transitionend", onEnd);
          window.setTimeout(cleanup, 380);
        });
      });
    }
  }

  // 今回の並び順に対応するソート条件を保存する
  rememberMobSortKeys(sortedMobs);
};

// 詳細ペイン(PC右ペイン / モバイルのオーバーレイ)だけを描き直す。
// 一覧の再ソートやDOM並べ替えは行わない。
function renderDetailPane(): void {
  const detailContainer = document.getElementById("mobcard-detail");
  const pane = document.getElementById("mobcard-pane");

  if (!detailContainer || !pane) return;

  const openMobNo = getState().openMobCardNo;
  if (openMobNo) {
    let cardEl: HTMLElement | null = null;
    let isNewCard = false;
    if (detailContainer.dataset.renderedMobNo !== String(openMobNo)) {
      const targetMob = getMobMap().get(String(openMobNo));
      if (targetMob) {
        // 作り直す前に、古い詳細カードを管理表から外す
        const oldCard = detailContainer.querySelector(".mobcard-card") as HTMLElement | null;
        if (oldCard) unobserveCard(oldCard);
        detailContainer.innerHTML = "";
        const newCard = createMobCard(targetMob, true);
        detailContainer.appendChild(newCard);
        observeCard(newCard);
        detailContainer.dataset.renderedMobNo = String(openMobNo);
        cardEl = newCard;
        isNewCard = true;
      }
    } else {
      cardEl = detailContainer.querySelector(".mobcard-card") as HTMLElement | null;
    }
    if (cardEl) {
      if (isNewCard) {
        const target = cardEl;
        requestAnimationFrame(() => {
          if (target.isConnected) target.classList.add("is-open");
        });
      } else {
        cardEl.classList.add("is-open");
      }
    }
    pane.classList.add("is-active");
    if (window.innerWidth < 1024) {
      document.body.classList.add('body-lock');
    }
  } else {
    const cardEl = detailContainer.querySelector(".mobcard-card") as HTMLElement | null;
    if (cardEl) {
      cardEl.classList.remove("is-open");
    }
    if (detailContainer.dataset.renderedMobNo !== "none") {
      if (cardEl) unobserveCard(cardEl);
      detailContainer.innerHTML = window.innerWidth >= 1024 ? '<div class="text-center text-gray-500 mt-20 text-sm">モブを選択すると詳細が表示されます</div>' : "";
      detailContainer.dataset.renderedMobNo = "none";
    }
    pane.classList.remove("is-active");
    document.body.classList.remove('body-lock');
  }
}

// カードの開閉専用。並び順は変わらないので、詳細ペインの描き直しだけを行う。
export function showDetailOnly(): void {
  if (!getState().initialLoadComplete) return;
  renderDetailPane();
  updateVisibleDetailCard(getMobMap());
}

export function filterAndRender(options: { isInitialLoad?: boolean } = {}): void {
  const { isInitialLoad = false } = options;
  if (document.visibilityState === 'hidden' && !isInitialLoad) {
    needsCatchUp = true;
    return;
  }
  const state = getState();
  if (!state.initialLoadComplete && !isInitialLoad) {
    return;
  }

  const activeElement = document.activeElement as HTMLElement | null;
  let focusedMobNo: string | null = null;
  let focusedAction: string | null = null;
  let selectionStart: number | null = null;
  let selectionEnd: number | null = null;

  if (activeElement && activeElement.closest('.mobcard-card, .moblist-item')) {
    const container = activeElement.closest('.mobcard-card, .moblist-item') as HTMLElement;
    focusedMobNo = container.dataset.mobNo || null;
    if (activeElement.tagName === 'INPUT' || activeElement.tagName === 'TEXTAREA') {
      focusedAction = (activeElement as any).dataset.action || null;
      selectionStart = (activeElement as HTMLInputElement).selectionStart;
      selectionEnd = (activeElement as HTMLInputElement).selectionEnd;
    }
  }

  if (DOM.pcLeftList) {
    syncDomOrder();
  }

  renderDetailPane();

  // ローディング画面は、認証の確認もそろっているときだけ、ここで閉じる(そろっていなければ、監視側が閉じる)
  if (isInitialLoad && isAuthChecked()) hideLoadingOverlay();

  updateVisibleCardsSet();
  updateVisibleCards();

  if (focusedMobNo) {
    const cards = cardCache.get(String(focusedMobNo));
    if (cards && focusedAction) {
      for (const card of cards) {
        const input = card.querySelector(`input[data-action="${focusedAction}"], textarea[data-action="${focusedAction}"]`) as HTMLInputElement | null;
        if (input) {
          input.focus();
          if (selectionStart !== null && selectionEnd !== null) {
            try { input.setSelectionRange(selectionStart, selectionEnd); } catch (e) { }
          }
          break;
        }
      }
    }
  }
}

let lastTierBTime = 0;
let lastTierCTime = 0;

const URGENT_WINDOW_SEC = 125;   // 2分前通知(120秒)より少し広く取る
const TICK_TOLERANCE_MS = 100;   // 周期判定の余裕(ミリ秒)

export const updateProgressBarsOptimized = function (force = false): void {
  if (document.visibilityState === 'hidden' && !force) return;

  const state = getState();
  const now = Date.now();            // 更新周期(経過時間)の判定用。補正しない
  const nowSec = serverNow() / 1000; // 湧き時刻の判定用

  // setInterval の発火は数ms揺らぎ、Date.now() は整数ミリ秒なので、
  // 厳密に「>= 周期」で比べると約3割の周期が1回飛ばされる。余裕を持たせる。
  const isTierB = force || (now - lastTierBTime >= CONFIG.TIER_B_UPDATE_INTERVAL - TICK_TOLERANCE_MS);
  const isTierC = force || (now - lastTierCTime >= EORZEA_MINUTE_MS - TICK_TOLERANCE_MS);

  if (!isTierB && !isTierC) return;

  const filtered = getFilteredMobs();
  let sortKeyChanged = false;

  if (isTierB) {
    filtered.forEach(mob => {
      const info = mob.repopInfo;
      if (!info || info.status === "Maintenance") return;

      updateMobState(mob, nowSec, state);

      if (hasMobSortKeyChanged(mob)) {
        sortKeyChanged = true;
      }

      checkAndNotify(mob);
    });

    lastTierBTime = now;
    lastTierCTime = now;
  } else {
    filtered.forEach(mob => {
      const info = mob.repopInfo;
      if (!info || info.status === "Maintenance") return;

      const boundary = info.nextBoundarySec || info.maxRepop || 0;

      if (boundary && (boundary - nowSec) <= URGENT_WINDOW_SEC) {
        updateMobState(mob, nowSec, state);

        if (hasMobSortKeyChanged(mob)) {
          sortKeyChanged = true;
        }

        checkAndNotify(mob);
      }
    });

    lastTierCTime = now;
  }

  if (sortKeyChanged) {
    invalidateSortCache();
    syncDomOrder();
  }

  if (document.visibilityState === 'visible') {
    updateVisibleCards();
  }
};

const updateMobState = function (mob: Mob, nowSec: number, state: any): boolean {
  const info = mob.repopInfo;
  if (!info) return false;

  let hasSignificantChange = false;
  const oldStatus = info.status;

  const isBoundaryCrossed = (info.nextBoundarySec && nowSec >= info.nextBoundarySec) ||
    (info.maxRepop && nowSec >= info.maxRepop && info.status !== "MaxOver") ||
    (info.minRepop && nowSec >= info.minRepop && info.status === "Next");

  if (isBoundaryCrossed) {
    mob.repopInfo = calculateRepop(mob, state.maintenance);
    hasSignificantChange = true;
  } else {
    if (info.maxRepop && nowSec >= info.maxRepop) {
      info.status = "MaxOver";
      info.elapsedPercent = 100;
      info.timeRemaining = formatDurationColon(nowSec - info.maxRepop);
    } else {
      const targetSec = info.nextBoundarySec || info.maxRepop || 0;
      info.timeRemaining = formatDurationColon(Math.max(0, targetSec - nowSec));

      if (info.minRepop && info.maxRepop) {
        const range = info.maxRepop - info.minRepop;
        info.elapsedPercent = (range <= 0 || nowSec < info.minRepop) ? 0 : Math.min(100, ((nowSec - info.minRepop) / range) * 100);
      }
    }
  }

  if (oldStatus !== mob.repopInfo!.status) {
    hasSignificantChange = true;
  }

  recalcIfStale(mob, nowSec);

  return hasSignificantChange;
};

// 報告処理
export function showToast(message: string, type: "error" | "success" | "info" = "error"): void {
  if (type === "error") {
    console.error(message);
  }
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    container.className = "toast-container-wrapper";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  const colorClass = type === "error" ? "toast-error" : type === "success" ? "toast-success" : "toast-info";
  toast.className = `toast-item-base ${colorClass} opacity-0 translate-x-full whitespace-pre-wrap`;
  toast.textContent = message;
  toast.style.setProperty("--toast-ms", `${CONFIG.TOAST_DURATION}ms`);

  container.appendChild(toast);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      toast.classList.remove("translate-x-full", "opacity-0");
    });
  });

  setTimeout(() => {
    toast.classList.add("translate-x-full", "opacity-0");
    const removeToast = () => {
      if (toast.parentElement) toast.remove();
    };
    toast.addEventListener("transitionend", removeToast, { once: true });
    // Fallback removal in case transitionend does not fire
    setTimeout(removeToast, 500);
  }, CONFIG.TOAST_DURATION);
}

export function handleReportResult(result: any): void {
  if (!result.success) {
    if (result.code === "permission-denied" || (result.error && result.error.includes("permission"))) {
      showToast("アクセス権限エラーが発生しました。\n再度認証を行ってください。", "error");
      openAuthModal();
    } else {
      showToast("報告エラー: " + (result.error || "不明なエラー"), "error");
    }
  } else {
    showToast("討伐報告を送信しました", "success");
  }
}

export async function handleInstantReport(mobNo: number): Promise<void> {
  const result = await submitReport(mobNo, new Date(serverNow()).toISOString());
  handleReportResult(result);
}

async function handleReportSubmit(e: Event): Promise<void> {
  e.preventDefault();
  const form = e.target as HTMLFormElement;
  const mobNo = parseInt(form.dataset.mobNo!, 10);
  const timeISO = (form.elements.namedItem("kill-time") as HTMLInputElement).value;
  const result = await submitReport(mobNo, timeISO);
  handleReportResult(result);
  if (result.success) closeReportModal();
}

// スポーン操作
function applyOptimisticDOM(point: HTMLElement, nextCulled: boolean): void {
  point.dataset.isCulled = String(nextCulled);

  if (nextCulled) {
    for (const [from, to] of Object.entries(CULLED_CLASS_MAP)) {
      if (point.classList.contains(from)) {
        point.classList.replace(from, to);
        break;
      }
    }
  } else {
    for (const [from, to] of Object.entries(UNCULLED_CLASS_MAP)) {
      if (point.classList.contains(from)) {
        point.classList.replace(from, to);
        break;
      }
    }
  }
}

function applyOptimisticState(mobNo: number, area: string, locationId: string, nextCulled: boolean): void {
  const stateVal = getState();
  const instance = mobNo % 10;
  const key = `${area}_${instance}`;
  if (!stateVal.mobLocations) {
    stateVal.mobLocations = {};
  }
  if (!stateVal.mobLocations[key]) {
    stateVal.mobLocations[key] = {};
  }
  if (!stateVal.mobLocations[key][locationId]) {
    stateVal.mobLocations[key][locationId] = {};
  }
  const t = serverNow();
  const now = { toMillis: () => t, seconds: Math.floor(t / 1000) };
  if (nextCulled) {
    stateVal.mobLocations[key][locationId].culled_at = now;
  } else {
    stateVal.mobLocations[key][locationId].uncull_at = now;
  }
  (stateVal.mobLocations[key][locationId] as any).reporter_id = stateVal.lodestoneId;

  stateVal.mobs.forEach(m => {
    if (m.area === area && (m.No % 10) === instance) {
      m.spawn_cull_status = stateVal.mobLocations![key];
    }
  });

  window.dispatchEvent(new CustomEvent("locationsUpdated", {
    detail: { locationsMap: stateVal.mobLocations }
  }));
}

function handleCrushToggle(e: Event): void {
  const target = e.target as HTMLElement;
  const point = target.closest(".spawn-point") as HTMLElement | null;
  if (!point) return;

  const stateVal = getState();
  if (!stateVal.isVerified) {
    openAuthModal();
    return;
  }

  if (point.dataset.isInteractive !== "true") return;
  if (point.dataset.isLastone === "true") return;

  const card = target.closest(".mobcard-card") as HTMLElement | null;
  if (!card) return;

  e.preventDefault();
  e.stopPropagation();

  const mobNo = parseInt(card.dataset.mobNo!, 10);
  const mob = stateVal.mobs.find(m => m.No === mobNo);
  if (!mob) return;

  const locationId = point.dataset.locationId!;
  const area = mob.area;

  const isTouchDevice = window.matchMedia("(hover: none)").matches;
  if (isTouchDevice) {
    const now = Date.now();
    const timeDiff = now - lastClickTime;

    if (locationId === lastClickLocationId && timeDiff < CONFIG.CLICK_THRESHOLD) {
      lastClickTime = 0;
      lastClickLocationId = null;
    } else {
      lastClickTime = now;
      lastClickLocationId = locationId;
      return;
    }
  }

  const isCurrentlyCulled = point.dataset.isCulled === "true";
  const nextCulled = !isCurrentlyCulled;

  applyOptimisticDOM(point, nextCulled);
  applyOptimisticState(mobNo, area, locationId, nextCulled);

  toggleCrushStatus(mobNo, area, locationId, nextCulled).then(result => {
    if (!result?.success) {
      applyOptimisticDOM(point, !nextCulled);
      applyOptimisticState(mobNo, area, locationId, !nextCulled);
    }
  });
}

export function attachLocationEvents(): void {
  if (locationEventsAttached) return;

  const moblistContainer = document.getElementById("moblist-container");
  if (moblistContainer) {
    moblistContainer.addEventListener("click", handleCrushToggle);
  }

  const mobcardDetail = document.getElementById("mobcard-detail");
  if (mobcardDetail) {
    mobcardDetail.addEventListener("click", handleCrushToggle);
  }

  locationEventsAttached = true;
}

// イベント委譲
function attachGlobalEventListeners(): void {
  let prevWidth = window.innerWidth;
  window.addEventListener("resize", debounce(() => {
    const currentWidth = window.innerWidth;
    if ((prevWidth >= CONFIG.BREAKPOINT_PC) !== (currentWidth >= CONFIG.BREAKPOINT_PC)) {
      prevWidth = currentWidth;
      sortAndRedistribute();
    }
  }, CONFIG.DEBOUNCE_DELAY));

  document.body.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;

    const navBtn = target.closest('.appnav-btn[data-nav-id]') as HTMLElement | null;
    if (navBtn) {
      const navId = navBtn.dataset.navId!;
      if (navId === 'notify') return;
      e.preventDefault();
      e.stopPropagation();
      if (navId === 'home') {
        closePanel();
        const container = document.getElementById("moblist-container");
        if (container) container.scrollTo({ top: 0, behavior: "smooth" });
        setActiveNavItem('home');
      } else {
        togglePanel(navId);
      }
      return;
    }

    const filterBtn = target.closest(".area-filter-btn");
    if (filterBtn) {
      e.stopPropagation();
      handleAreaFilterClick(e);
      return;
    }

    if (target.closest('.appnav-logo')) {
      window.location.reload();
      return;
    }
  });

  if (DOM.reportForm) {
    DOM.reportForm.addEventListener('submit', handleReportSubmit);
  }

  document.body.addEventListener('input', (e) => {
    const target = e.target as HTMLElement;
    if (target.classList.contains('mobcard-memo-input') || target.matches("[data-action='save-memo']")) {
      adjustMemoHeight(target);
    }
  });

  document.body.addEventListener('change', async (e) => {
    const input = e.target as HTMLInputElement;
    if (input.classList.contains('mobcard-memo-input') || input.matches("[data-action='save-memo']")) {
      const mobNo = parseInt(input.dataset.mobNo!, 10);
      const value = input.value.replace(/[\r\n]/g, '').trim();
      if (!isNaN(mobNo)) {
        if (!getState().isVerified) {
          input.value = '';
          openAuthModal();
          return;
        }

        // 楽観的更新: サーバー応答を待たずに手元のモブデータとUI（リスト＋詳細カード）を即時反映
        const mobMap = getMobMap();
        const mob = mobMap?.get(String(mobNo));
        if (mob) {
          mob.memo_text = value;
          mob.memo_updated_at = Math.floor(serverNow() / 1000);
          const cards = cardCache.get(String(mobNo));
          if (cards) {
            cards.forEach(card => updateCardFull(card, mob));
          }
        }

        await submitMemo(mobNo, value);
      }
    }
  });

  document.body.addEventListener('keydown', (e) => {
    const target = e.target as HTMLElement;
    if (target.classList.contains('mobcard-memo-input') || target.matches("[data-action='save-memo']")) {
      if (e.key === 'Enter' && !e.isComposing) {
        (target as HTMLElement).blur();
      }
    }
  });

  let touchStartX = 0;
  document.body.addEventListener('touchstart', (e) => {
    const target = e.target as HTMLElement;
    const reportBtn = target.closest('.report-side-bar') as HTMLElement | null;
    if (reportBtn) touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  document.body.addEventListener('touchend', (e) => {
    const target = e.target as HTMLElement;
    const reportBtn = target.closest('.report-side-bar') as HTMLElement | null;
    if (reportBtn) {
      const touchEndX = e.changedTouches[0].screenX;
      if (touchEndX - touchStartX > 30) {
        const mobNo = parseInt(reportBtn.dataset.mobNo!, 10);
        if (reportBtn.dataset.reportType === 'modal') openReportModal(mobNo);
        else reportBtn.click();
      }
    }
  }, { passive: true });
}

// イベント
function initAppEventListeners(): void {
  window.addEventListener('maintenanceUpdated', () => renderMaintenanceStatus());

  window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
      setOpenMobCardNo(null);
      document.querySelectorAll('.appnav-rank-item.appnav-active').forEach(el => el.classList.remove('appnav-active'));
    }
  });

  let initialRendered = false;
  window.addEventListener('initialDataLoaded', () => {
    try {
      if (initialRendered) {
        // 2回目以降: 遅れて届いたデータで、一覧を描き直す
        renderMaintenanceStatus();
        invalidateFilterCache();
        filterAndRender();
        lastTierBTime = 0;
        lastTierCTime = 0;
        updateProgressBarsOptimized();
        return;
      }
      initialRendered = true;

      renderMaintenanceStatus();
      updateErrorPanel();
      updateHeaderTime();
      filterAndRender({ isInitialLoad: true });
      lastTierBTime = 0;
      lastTierCTime = 0;
      updateProgressBarsOptimized();

      const isFirstVisit = !localStorage.getItem("has_visited");
      if (isFirstVisit) {
        localStorage.setItem("has_visited", "true");
        if ((window as any).openUserManual) (window as any).openUserManual();
      }
    } catch (e) {
      console.error("初期ロード処理失敗:", e);
      DOM.loadingOverlay?.classList.add("hidden");
    }
  });

  window.addEventListener('criticalDataLoadError', (e: any) => {
    stopConnectionMonitor();
    const overlay = DOM.loadingOverlay;
    if (overlay) {
      const spinner = overlay.querySelector('.loading-spinner');
      if (spinner) spinner.classList.add('u-hidden');
      overlay.querySelector('.loading-gem')?.classList.add('hidden');
      const text = overlay.querySelector('.loading-text');
      if (text) {
        text.classList.add('u-pre-wrap', 'u-text-error');
        text.textContent = e.detail.message;
      }
    }
  }, { once: true });

  window.addEventListener('characterNameSet', () => renderMaintenanceStatus());

  window.addEventListener('mobsBatchUpdated', (e: any) => {
    const { mobNos } = e.detail;
    const mobMap = getMobMap();

    if (!mobMap) return;

    let needsSort = false;

    mobNos.forEach((mobNo: number) => {
      const mob = mobMap.get(String(mobNo));
      if (!mob) return;

      checkAndNotify(mob);

      const cards = cardCache.get(String(mobNo));
      if (cards) {
        cards.forEach(card => updateCardFull(card, mob));
      }

      if (hasMobSortKeyChanged(mob)) {
        needsSort = true;
      }
    });

    updateVisibleDetailCard(mobMap);

    if (needsSort) {
      invalidateSortCache();
      sortAndRedistribute();
    }
  });

  window.addEventListener('mobUpdated', (e: any) => {
    const { mobNo, mob } = e.detail;
    const mobMap = getMobMap();

    if (!mobMap) return;

    const cards = cardCache.get(String(mobNo));

    if (cards) {
      cards.forEach(card => updateCardFull(card, mob));
    }

    updateVisibleDetailCard(mobMap);

    if (hasMobSortKeyChanged(mob)) {
      invalidateSortCache();
      sortAndRedistribute();
    }
  });

  window.addEventListener('filterChanged', () => {
    invalidateFilterCache();
    filterAndRender();
  });

  window.addEventListener('mobsUpdated', () => updateProgressBarsOptimized());
  window.addEventListener('locationDataReady', () => {
    updateVisibleCards();
  });
  window.addEventListener('locationsUpdated', () => {
    updateVisibleCards();
  });

  window.addEventListener('appNotify', (e: any) => {
    const { message, type } = e.detail;
    showToast(message, type);
  });
}

function attachMobCardEvents(): void {
  const containers = [
    document.getElementById("moblist-container"),
    document.getElementById("mobcard-detail")
  ].filter(Boolean) as HTMLElement[];

  containers.forEach(c => c.addEventListener("click", handleGeneralClick));

  const pane = document.getElementById("mobcard-pane");
  if (pane) {
    pane.addEventListener("click", (e) => {
      closePanel();
      if (e.target === pane && window.innerWidth < CONFIG.BREAKPOINT_PC) {
        setOpenMobCardNo(null);
        showDetailOnly();
      }
    });
  }
}

function handleGeneralClick(e: Event): void {
  const target = e.target as HTMLElement;
  const item = target.closest(".moblist-item, .mobcard-card") as HTMLElement | null;
  if (!item) return;

  const mobNo = parseInt(item.dataset.mobNo!, 10);
  const mob = getState().mobs.find(m => m.No === mobNo);
  if (!mob) return;

  const reportBtn = target.closest(".moblist-report-btn") as HTMLElement | null;
  if (reportBtn) {
    e.preventDefault();
    e.stopPropagation();
    if (!getState().isVerified) {
      openAuthModal();
      return;
    }
    const type = reportBtn.dataset.reportType || (mob.rank === 'A' ? 'instant' : 'modal');
    if (type === "modal") openReportModal(mobNo);
    else handleInstantReport(mobNo);
    return;
  }

  if (target.closest('[data-action="close-card"]')) {
    e.stopPropagation();
    closePanel();
    setOpenMobCardNo(null);
    showDetailOnly();
    return;
  }

  if (target.closest(".moblist-item") || target.classList.contains('mobcard-card')) {
    closePanel();
    // モブカードを開く際、検索を終了（PC窓は維持＆クリア、スマホはパネルも閉じる）
    dismissSearch();
    const currentOpen = getState().openMobCardNo;
    setOpenMobCardNo(currentOpen === mobNo ? null : mobNo);
    showDetailOnly();
  }
}

if ((window as any).appInterval) clearInterval((window as any).appInterval);
(window as any).appInterval = setInterval(() => {
  if (document.visibilityState === 'hidden') return;
  updateProgressBarsOptimized();
}, EORZEA_MINUTE_MS);

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    updateHeaderTime();
    updateProgressBarsOptimized(true);
    if (needsCatchUp) {
      needsCatchUp = false;
      invalidateSortCache();
      filterAndRender();
    }
  }
});

if (document.readyState === "loading") {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  queueMicrotask(initApp);
}
