"use strict";
const THEME_KEY = "fz:theme";
const root = document.documentElement;
const toggle = document.querySelector(".theme-toggle");
const partnerLogos = Array.from(document.querySelectorAll(".partner img[data-light-src]"), (logo) => ({ logo, darkSrc: logo.getAttribute("src"), lightSrc: logo.dataset.lightSrc }));
function isDark() {
    return root.getAttribute("data-theme") === "dark";
}
function syncTheme() {
    const dark = isDark();
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#0a0c0b" : "#f3f5ed");
    toggle?.setAttribute("aria-pressed", String(dark));
    toggle?.setAttribute("aria-label", dark ? "Mudar para tema claro" : "Mudar para tema escuro");
    for (const { logo, darkSrc, lightSrc } of partnerLogos) {
        const src = dark ? darkSrc : lightSrc;
        if (src && logo.getAttribute("src") !== src)
            logo.setAttribute("src", src);
    }
}
if (toggle) {
    toggle.addEventListener("click", () => {
        const next = isDark() ? "light" : "dark";
        root.setAttribute("data-theme", next);
        try {
            localStorage.setItem(THEME_KEY, next);
        }
        catch { }
        syncTheme();
    });
}
syncTheme();
