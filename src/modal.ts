import { getState, setLodestoneId, setCharacterName, setVerified, extractLodestoneId, isAuthChecked, DOM, handleAppError } from "./dataManager";
import { verifyLodestoneCharacter, fetchVerificationCode } from "./server";
import { now as serverNow } from "./servertime";
import { renderNameWithInstance } from "./mobCard";
import { appNotifyChannel } from "./signals";

// ─── PC用の時刻入力(年/月/日 時:分 の数字欄。スマホは今までのカレンダー) ───
const PC_INPUT = window.matchMedia("(hover: hover) and (pointer: fine)");
const PC_FIELD_IDS = ["report-pc-year", "report-pc-month", "report-pc-day", "report-pc-hour", "report-pc-minute"];

function getPcFields(): HTMLInputElement[] {
    return PC_FIELD_IDS
        .map(id => document.getElementById(id) as HTMLInputElement | null)
        .filter((el): el is HTMLInputElement => !!el);
}

function isPcFieldsShown(): boolean {
    const group = document.getElementById("report-pc-time");
    return !!group && !group.classList.contains("hidden");
}

function fillPcFields(iso: string): void {
    const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
    const fields = getPcFields();
    if (!m || fields.length !== 5) return;
    fields.forEach((el, i) => { el.value = m[i + 1]; });
}

// 5つの数字欄の中身を、送信用の datetime-local に書き込む(正しくなければ空にする)
function syncPcFields(): void {
    const input = DOM.modalTimeInput;
    const fields = getPcFields();
    if (!input || fields.length !== 5) return;
    const [y, mo, d, h, mi] = fields.map(el => parseInt(el.value, 10));
    const date = new Date(y, mo - 1, d, h, mi);
    const valid = [y, mo, d, h, mi].every(n => Number.isInteger(n))
        && y >= 2000 && mo >= 1 && mo <= 12 && h >= 0 && h <= 23 && mi >= 0 && mi <= 59
        && date.getFullYear() === y && date.getMonth() === mo - 1 && date.getDate() === d;
    const p = (n: number, w = 2) => String(n).padStart(w, "0");
    input.value = valid ? `${p(y, 4)}-${p(mo)}-${p(d)}T${p(h)}:${p(mi)}` : "";
}

function initPcTimeFields(): void {
    const fields = getPcFields();
    if (fields.length !== 5) return;
    const maxLen = [4, 2, 2, 2, 2];

    // 半角の数字以外をすべて消し、桁数を切り詰める(最後の保険)
    const sanitize = (el: HTMLInputElement, i: number): boolean => {
        const clean = el.value.replace(/[^0-9]/g, "").slice(0, maxLen[i]);
        if (el.value === clean) return false;
        el.value = clean;
        return true;
    };

    fields.forEach((el, i) => {
        el.addEventListener("focus", () => el.select());

        el.addEventListener("keydown", (e: KeyboardEvent) => {
            if (e.ctrlKey || e.metaKey || e.altKey) return;
            if (e.isComposing || e.key === "Process") {
                e.preventDefault();
                return;
            }
            if (e.key.length === 1 && !/^[0-9]$/.test(e.key)) {
                e.preventDefault();
            }
        });

        el.addEventListener("beforeinput", (e: InputEvent) => {
            if (e.inputType.startsWith("insert") && e.data && /[^0-9]/.test(e.data)) {
                e.preventDefault();
            }
        });

        const onChange = () => {
            sanitize(el, i);
            syncPcFields();
            if (el.value.length >= maxLen[i] && i < fields.length - 1) {
                fields[i + 1].focus();
            }
        };
        el.addEventListener("input", (e) => {
            if ((e as InputEvent).isComposing) return;
            onChange();
        });
        el.addEventListener("compositionend", onChange);
    });

    // PCの数字欄が空や不正なら、ここで止める(隠れた欄の必須チェックでは、何も表示されないため)
    DOM.reportForm?.addEventListener("submit", (e) => {
        if (!isPcFieldsShown() || DOM.modalTimeInput?.value) return;
        e.preventDefault();
        e.stopImmediatePropagation();
        if (DOM.modalStatus) DOM.modalStatus.textContent = "日時を正しく入力してください。";
    });
}

export function openReportModal(mobNo: number): void {
    const mob = getState().mobsMap.get(String(mobNo));
    if (!mob) return;

    const now = new Date(serverNow());
    const localIso = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
        .toISOString()
        .slice(0, 16);

    const pc = PC_INPUT.matches && !!document.getElementById("report-pc-time");

    if (DOM.reportForm) {
        DOM.reportForm.dataset.mobNo = String(mobNo);
    }
    if (DOM.modalMobName) {
        renderNameWithInstance(DOM.modalMobName, mob.name);
    }
    if (DOM.modalTimeInput) {
        DOM.modalTimeInput.value = localIso;
        DOM.modalTimeInput.required = !pc;
        DOM.modalTimeInput.classList.toggle("hidden", pc);
    }
    document.getElementById("report-pc-time")?.classList.toggle("hidden", !pc);
    if (pc) fillPcFields(localIso);

    DOM.reportModal?.classList.remove("hidden");

    if (pc) {
        requestAnimationFrame(() => {
            (document.getElementById("report-pc-hour") as HTMLInputElement | null)?.focus({ preventScroll: true });
        });
    }
}

export function closeReportModal(): void {
    DOM.reportModal?.classList.add("hidden");
    if (DOM.modalTimeInput) {
        DOM.modalTimeInput.value = "";
    }
    getPcFields().forEach(el => { el.value = ""; });
    if (DOM.modalStatus) {
        DOM.modalStatus.textContent = "";
    }
    if (DOM.modalForceSubmit) {
        DOM.modalForceSubmit.checked = false;
    }
}

let currentVerificationCode = "";

export function openAuthModal(): void {
    if (!isAuthChecked()) {
        appNotifyChannel.emit({ message: "認証を確認しています。少し待ってからやり直してください。", type: 'info' });
        return;
    }
    currentVerificationCode = "";
    if (DOM.authVCode) {
        DOM.authVCode.textContent = "取得中...";
    }
    if (DOM.authStatus) {
        DOM.authStatus.textContent = "";
        DOM.authStatus.classList.remove('text-error', 'text-success');
    }
    DOM.authModal?.classList.remove("hidden");
    void loadVerificationCode();
}

async function loadVerificationCode(): Promise<void> {
    const code = await fetchVerificationCode();
    if (code) {
        currentVerificationCode = code;
        if (DOM.authVCode) DOM.authVCode.textContent = code;
    } else if (DOM.authStatus) {
        DOM.authStatus.textContent = "認証コードを取得できませんでした。ページを再読み込みしてください。";
        DOM.authStatus.classList.add('text-error');
    }
}

function closeAuthModal(): void {
    DOM.authModal?.classList.add("hidden");
}

// ─── モーダル初期化 ───

export function initModal(): void {
    initPcTimeFields();

    document.querySelectorAll<HTMLElement>(".modal-content-base").forEach(win => {
        if (win.querySelector(".ff-corner")) return;
        ["tl", "tr", "bl", "br"].forEach(pos => {
            const corner = document.createElement("i");
            corner.className = `ff-corner ${pos}`;
            win.appendChild(corner);
        });
    });

    DOM.cancelReportBtn?.addEventListener("click", closeReportModal);
    document.getElementById("report-close")?.addEventListener("click", closeReportModal);
    DOM.reportModal?.addEventListener("click", (e) => {
        if (e.target === DOM.reportModal) {
            closeReportModal();
        }
    });

    if (DOM.modalTimeInput) {
        const timeInput = DOM.modalTimeInput;
        timeInput.setAttribute("lang", "en");
        timeInput.setAttribute("inputmode", "numeric");
        timeInput.setAttribute("autocomplete", "off");

        timeInput.addEventListener("keydown", (e: KeyboardEvent) => {
            if (e.ctrlKey || e.metaKey || e.altKey) return;
            if (e.isComposing || e.key === "Process") {
                e.preventDefault();
                return;
            }
            if (e.key.length === 1 && !/^[0-9]$/.test(e.key)) {
                e.preventDefault();
            }
        });

        timeInput.addEventListener("beforeinput", (e: InputEvent) => {
            if (e.inputType === "insertText" || e.inputType === "insertCompositionText") {
                if (e.data && /[^0-9]/.test(e.data)) {
                    e.preventDefault();
                }
            }
        });

        timeInput.addEventListener("paste", (e) => {
            const pasteData = e.clipboardData?.getData("text") || "";
            if (!pasteData) return;

            const half = pasteData
                .replace(/[０-９]/g, (s) => String.fromCharCode(s.charCodeAt(0) - 0xFEE0))
                .replace(/[／]/g, '-')
                .replace(/[：]/g, ':')
                .trim();

            const match = half.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})[ T](\d{1,2}):(\d{2})/);
            if (match) {
                e.preventDefault();
                const [, y, m, d, h, min] = match;
                const iso = `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}T${h.padStart(2, '0')}:${min.padStart(2, '0')}`;
                timeInput.value = iso;
            }
        });
    }

    DOM.authCancelBtn?.addEventListener("click", closeAuthModal);
    document.getElementById("auth-close")?.addEventListener("click", closeAuthModal);

    if (DOM.authCopyCodeBtn) {
        DOM.authCopyCodeBtn.addEventListener("click", async () => {
            try {
                await navigator.clipboard.writeText(currentVerificationCode);
            } catch (e) {
                handleAppError(e, "コードのコピー失敗", false);
                return;
            }
            const originalText = DOM.authCopyCodeBtn!.textContent;
            DOM.authCopyCodeBtn!.textContent = "Done!";
            setTimeout(() => {
                if (DOM.authCopyCodeBtn) {
                    DOM.authCopyCodeBtn.textContent = originalText;
                }
            }, 2000);
        });
    }

    if (DOM.authVerifyBtn) {
        DOM.authVerifyBtn.addEventListener("click", async () => {
            if (!DOM.authLodestoneId || !DOM.authStatus || !DOM.authVerifyBtn) return;
            const rawInput = DOM.authLodestoneId.value.trim();
            const lodestoneId = extractLodestoneId(rawInput);

            DOM.authStatus.classList.remove('text-error', 'text-success');

            if (!lodestoneId) {
                DOM.authStatus.textContent = "正しいロードストーンのIDまたはURLを入力してください。";
                DOM.authStatus.classList.add('text-error');
                return;
            }

            DOM.authStatus.textContent = "検証中...";
            DOM.authStatus.classList.add('text-success');
            DOM.authVerifyBtn.disabled = true;

            try {
                const result = await verifyLodestoneCharacter(lodestoneId);

                DOM.authStatus.classList.remove('text-error', 'text-success');

                if (result.success && result.characterName) {
                    DOM.authStatus.textContent = `検証成功！ようこそ、${result.characterName}さん。`;
                    DOM.authStatus.classList.add('text-success');

                    setLodestoneId(lodestoneId);
                    setVerified(true);
                    setCharacterName(result.characterName);

                    setTimeout(() => {
                        closeAuthModal();
                        if (DOM.authVerifyBtn) {
                            DOM.authVerifyBtn.disabled = false;
                        }
                    }, 1500);
                } else {
                    const errorMsg = result.error || "検証に失敗しました";
                    DOM.authStatus.textContent = errorMsg;
                    DOM.authStatus.classList.add('text-error');
                    console.error("認証失敗:", errorMsg);
                    DOM.authVerifyBtn.disabled = false;
                }
            } catch (error) {
                handleAppError(error, "認証プロセス異常");
                DOM.authVerifyBtn.disabled = false;
            }
        });
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            if (DOM.reportModal && !DOM.reportModal.classList.contains("hidden")) closeReportModal();
            if (DOM.authModal && !DOM.authModal.classList.contains("hidden")) closeAuthModal();
        }
    });
}
