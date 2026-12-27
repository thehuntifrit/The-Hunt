import { DOM } from "./dataManager";
import { cloneTemplate } from "./mobCard";
import { setActiveNavItem } from "./sidebar";
import readmeContent from "../docs/USER_GUIDE.md?raw";

declare const marked: any;
declare const DOMPurify: any;

let isLoaded = false;

export const openUserManual = (): void => {
    const modal = DOM.manualModal;
    const container = DOM.readmeContainer;
    if (!modal || !container) return;

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.classList.add('overflow-hidden');

    if (!isLoaded) {
        try {
            if (typeof marked !== 'undefined' && typeof DOMPurify !== 'undefined') {
                marked.setOptions({
                    breaks: true,
                    gfm: true
                });
                const html = marked.parse(readmeContent);
                container.innerHTML = DOMPurify.sanitize(html);
            } else {
                container.textContent = readmeContent;
            }
            const welcome = document.querySelector<HTMLElement>('.manual-welcome');
            if (welcome) container.prepend(welcome);
            isLoaded = true;
        } catch (error) {
            console.error(error);
            const errorMsg = cloneTemplate('ui-message-template');
            if (errorMsg) {
                errorMsg.className = "u-text-red-400 u-text-center";
                errorMsg.textContent = "マニュアルの読み込みに失敗しました。";
                container.innerHTML = "";
                container.appendChild(errorMsg);
            }
        }
    }
};

export const closeUserManual = (): void => {
    const modal = DOM.manualModal;
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.classList.remove('overflow-hidden');
};

document.addEventListener('DOMContentLoaded', () => {
    const modal = DOM.manualModal;
    const closeBtn = DOM.closeManualModalBtn;

    const handleClose = () => {
        closeUserManual();
        const activeNav = document.querySelector(".appnav-btn[data-nav-id='manual'].appnav-active");
        if (activeNav) {
            setActiveNavItem("home");
        }
    };

    closeBtn?.addEventListener('click', handleClose);

    modal?.addEventListener('click', (e) => {
        const target = e.target as HTMLElement;
        if (target === modal || target.classList.contains('app-backdrop')) handleClose();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
            handleClose();
        }
    });
});
