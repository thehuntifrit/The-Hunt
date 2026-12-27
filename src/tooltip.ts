let tipEl: HTMLElement | null = null;
let owner: HTMLElement | null = null;
let showTimer = 0;
let moveRaf = 0;
let cx = 0;
let cy = 0;
let follow = false;

const SHOW_DELAY_MS = 120;
const CURSOR_OFFSETS: Record<string, { x: number; y: number }> = {
  pointer: { x: 14, y: 10 },
  crosshair: { x: 12, y: -8 },
  default: { x: 14, y: 0 }
};
let curX = 14;
let curY = 0;

// "In 12/18 10:00:00" 形式の行(In / Out)だけ、3つの要素に分けて描画する
const TIME_ROW = /^(In|Out) (\d{2}\/\d{2} \d{2}:\d{2}):(\d{2})$/;

function buildTimeCell(hm: string, ss: string): HTMLElement {
  const time = document.createElement("span");
  time.className = "tip-row-time";
  time.append(hm);
  const sec = document.createElement("span");
  sec.className = "tip-row-sec";
  sec.textContent = `:${ss}`;
  time.appendChild(sec);
  return time;
}

function createSep(): HTMLElement {
  const sep = document.createElement("div");
  sep.className = "tip-sep";
  sep.setAttribute("aria-hidden", "true");
  return sep;
}

function renderRangeRows(tip: HTMLElement, inRow: RegExpMatchArray, outRow: RegExpMatchArray): void {
  const [inDate, inHm] = inRow[2].split(" ");
  const outHm = outRow[2].split(" ")[1];

  const grid = document.createElement("div");
  grid.className = "tip-range";

  const startDate = document.createElement("span");
  startDate.className = "tip-range-date";
  startDate.textContent = inDate;

  const endMark = document.createElement("span");
  endMark.className = "tip-range-mark";
  endMark.textContent = "～";

  grid.append(startDate, buildTimeCell(inHm, inRow[3]), createSep(), endMark, buildTimeCell(outHm, outRow[3]));
  tip.replaceChildren(grid);
}

function renderTipContent(tip: HTMLElement, text: string): void {
  const rawLines = text.split("\n");
  const rows = rawLines.map((line) => line.match(TIME_ROW));
  if (rows.length === 0 || !rows.every(Boolean)) {
    if (rawLines.length <= 1) {
      tip.textContent = text;
      return;
    }
    const wrap = document.createElement("div");
    wrap.className = "tip-lines";
    rawLines.forEach((line, i) => {
      if (i > 0) wrap.append(createSep());
      const lineEl = document.createElement("div");
      lineEl.className = "tip-line";
      lineEl.textContent = line;
      wrap.append(lineEl);
    });
    tip.replaceChildren(wrap);
    return;
  }
  if (rows.length === 2 && rows[0]![1] === "In" && rows[1]![1] === "Out") {
    renderRangeRows(tip, rows[0]!, rows[1]!);
    return;
  }
  const grid = document.createElement("div");
  grid.className = "tip-rows";
  rows.forEach((m, i) => {
    if (i > 0) grid.append(createSep());
    const label = document.createElement("span");
    label.className = "tip-row-label";
    label.textContent = m![1];

    const sep = document.createElement("span");
    sep.className = "tip-row-sep";
    sep.textContent = ":";

    const time = document.createElement("span");
    time.className = "tip-row-time";
    time.append(m![2]);
    const sec = document.createElement("span");
    sec.className = "tip-row-sec";
    sec.textContent = `:${m![3]}`;
    time.appendChild(sec);

    grid.append(label, sep, time);
  });
  tip.replaceChildren(grid);
}

const isTouchLike = (e: Event): boolean =>
  (e as PointerEvent).pointerType === "touch" || window.matchMedia("(hover: none)").matches;

function getTip(): HTMLElement {
  if (!tipEl) {
    tipEl = document.createElement("div");
    tipEl.id = "app-tooltip";
    tipEl.className = "app-tooltip";
    tipEl.setAttribute("role", "tooltip");
    document.body.appendChild(tipEl);
  }
  return tipEl;
}

function place(): void {
  const tip = tipEl;
  if (!tip) return;
  const w = tip.offsetWidth;
  const h = tip.offsetHeight;

  let left = cx + curX;
  if (left + w > window.innerWidth - 8) left = cx - curX - w;
  const top = cy + curY - h;

  tip.style.left = `${Math.max(8, left)}px`;
  tip.style.top = `${Math.max(4, Math.min(top, window.innerHeight - h - 4))}px`;
}

function hideTip(): void {
  window.clearTimeout(showTimer);
  tipEl?.classList.remove("is-open");
  owner = null;
}

function isTruncatedTipHidden(el: HTMLElement): boolean {
  return el.hasAttribute("data-tip-truncate") && el.scrollWidth <= el.clientWidth;
}

function showTip(el: HTMLElement): void {
  const text = el.dataset.tip?.trim();
  if (!text || !el.isConnected || isTruncatedTipHidden(el) || document.body.classList.contains("magnifier-active")) {
    hideTip();
    return;
  }
  const tip = getTip();
  const off = follow ? (CURSOR_OFFSETS[getComputedStyle(el).cursor] ?? CURSOR_OFFSETS.default) : CURSOR_OFFSETS.default;
  curX = off.x; curY = off.y;
  tip.classList.toggle("is-nowrap", el.hasAttribute("data-tip-truncate"));
  renderTipContent(tip, text);
  tip.classList.add("is-open");
  place();
  owner = el;
}

function findTipTarget(t: EventTarget | null): HTMLElement | null {
  let cur: Element | null = t instanceof Element ? t : null;
  while (cur) {
    const el = cur.closest<HTMLElement>("[data-tip],[title]");
    if (!el) return null;

    const title = el.getAttribute("title");
    if (title) {
      if (!el.dataset.tip) el.dataset.tip = title;
      if (!el.hasAttribute("aria-label") && !el.textContent?.trim()) el.setAttribute("aria-label", title);
      el.removeAttribute("title");
    }
    if (isTruncatedTipHidden(el)) {
      cur = el.parentElement;
      continue;
    }
    return el.dataset.tip ? el : null;
  }
  return null;
}

export function initTooltip(): void {
  if ((window as any).__tooltipInitialized) return;
  (window as any).__tooltipInitialized = true;

  document.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    cx = e.clientX;
    cy = e.clientY;
    if (!owner || !follow || moveRaf) return;
    moveRaf = requestAnimationFrame(() => {
      moveRaf = 0;
      place();
    });
  }, { passive: true });

  document.addEventListener("pointerover", (e) => {
    if (e.pointerType !== "mouse") return;
    if (owner && !owner.isConnected) hideTip();
    const el = findTipTarget(e.target);
    if (!el || el === owner) return;
    hideTip();
    cx = e.clientX;
    cy = e.clientY;
    follow = true;
    showTimer = window.setTimeout(() => showTip(el), SHOW_DELAY_MS);
  }, { passive: true });

  document.addEventListener("pointerout", (e) => {
    if (e.pointerType !== "mouse") return;
    const el = findTipTarget(e.target);
    if (!el) return;
    const to = e.relatedTarget as Node | null;
    if (to && el.contains(to)) return;
    hideTip();
  }, { passive: true });

  document.addEventListener("click", (e) => {
    const el = e.target instanceof Element ? e.target.closest<HTMLElement>("[data-tip-tap], .spawn-point") : null;
    if (!el || !isTouchLike(e) || isTruncatedTipHidden(el)) return;
    if (!el.dataset.tip && el.dataset.tooltip) el.dataset.tip = el.dataset.tooltip;
    if (!el.dataset.tip) return;
    if (!el.classList.contains("spawn-point") && el.dataset.tipTap !== "pass") e.stopPropagation();
    const wasOpen = owner === el;
    hideTip();
    if (wasOpen) return;
    cx = (e as MouseEvent).clientX;
    cy = (e as MouseEvent).clientY;
    follow = false;
    showTip(el);
  }, true);

  document.addEventListener("pointerdown", (e) => {
    if (!owner) {
      window.clearTimeout(showTimer);
      return;
    }
    const t = e.target as Node | null;
    if (t && owner.contains(t) && owner.hasAttribute("data-tip-tap") && isTouchLike(e)) return;
    hideTip();
  }, { capture: true, passive: true });

  document.addEventListener("scroll", hideTip, { capture: true, passive: true });
  window.addEventListener("blur", hideTip);
}