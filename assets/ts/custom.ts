/**
 * 右侧目录折叠：把目录栏收起到右边，正文随之铺开。
 *
 * 折叠状态存在 localStorage，首屏前由 head 里的内联脚本应用，
 * 避免刷新时先展开再收起的闪烁。
 */
const STORAGE_KEY = "toc-collapsed";
const HTML_CLASS = "toc-collapsed";

const CHEVRON_RIGHT = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 6 15 12 9 18"/></svg>`;

function syncButton(button: HTMLButtonElement) {
    const collapsed = document.documentElement.classList.contains(HTML_CLASS);
    const label = collapsed ? "展开目录" : "收起目录";

    button.setAttribute("aria-expanded", String(!collapsed));
    button.setAttribute("aria-label", label);
    button.title = label;
}

function setupTocToggle() {
    // 只有带目录的页面（文章页）才需要这个按钮
    if (!document.querySelector(".right-sidebar .widget--toc")) return;

    const container = document.querySelector(".main-container");
    if (!container) return;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "toc-toggle";
    button.innerHTML = CHEVRON_RIGHT;

    button.addEventListener("click", () => {
        const collapsed = document.documentElement.classList.toggle(HTML_CLASS);
        try {
            localStorage.setItem(STORAGE_KEY, collapsed ? "1" : "0");
        } catch (e) {
            /* 隐私模式下 localStorage 不可写，忽略即可 */
        }
        syncButton(button);
    });

    container.appendChild(button);
    syncButton(button);
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupTocToggle);
} else {
    setupTocToggle();
}
