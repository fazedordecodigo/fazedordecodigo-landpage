"use strict";
// Progressive enhancement only. Community links and content need no JavaScript.
(() => {
    const page = document.documentElement;
    const terminal = document.querySelector("#network-terminal");
    const commandInput = document.querySelector("#terminal-command");
    const output = document.querySelector(".terminal-output");
    const mascot = document.querySelector(".mascot-button");
    const toast = document.querySelector(".network-toast");
    const announcement = document.querySelector("#network-announcement");
    const motionButton = document.querySelector(".motion-toggle");
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let toastTimer;
    let mascotClicks = 0;
    let konamiIndex = 0;
    const konami = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
    function notify(message) {
        if (!toast)
            return;
        clearTimeout(toastTimer);
        toast.textContent = message;
        if (announcement)
            announcement.textContent = message;
        toast.hidden = false;
        toastTimer = setTimeout(() => { toast.hidden = true; }, 6500);
    }
    function openTerminal() {
        if (!terminal || terminal.open || typeof terminal.showModal !== "function")
            return;
        terminal.showModal();
        commandInput?.focus();
    }
    function writeLine(message, echo = false) {
        if (!output)
            return;
        const line = document.createElement("p");
        line.textContent = message;
        if (echo)
            line.className = "command-echo";
        output.append(line);
        // Bound the log even if someone leaves the terminal open for a long time.
        while (output.children.length > 60)
            output.firstElementChild?.remove();
        output.scrollTop = output.scrollHeight;
    }
    function toggleMatrix() {
        const enabled = page.dataset.matrix !== "true";
        page.dataset.matrix = String(enabled);
        return enabled;
    }
    function syncMotion(paused) {
        const systemReduced = reducedMotion.matches;
        const effectivelyPaused = systemReduced || paused;
        page.dataset.motion = effectivelyPaused ? "paused" : "running";
        if (!motionButton)
            return;
        const label = systemReduced ? "Animações desativadas pela preferência do sistema" : (paused ? "Retomar animações" : "Pausar animações");
        motionButton.disabled = systemReduced;
        motionButton.setAttribute("aria-pressed", String(effectivelyPaused));
        motionButton.setAttribute("aria-label", label);
        motionButton.title = label;
        const icon = motionButton.firstElementChild;
        if (icon)
            icon.textContent = effectivelyPaused ? "▷" : "Ⅱ";
    }
    let motionPreference = null;
    try {
        motionPreference = localStorage.getItem("fz:motion");
    }
    catch { /* Storage may be unavailable. */ }
    let userPausedMotion = motionPreference === "paused";
    syncMotion(userPausedMotion);
    if (motionButton) {
        motionButton.hidden = false;
        motionButton.addEventListener("click", () => {
            userPausedMotion = !userPausedMotion;
            syncMotion(userPausedMotion);
            try {
                localStorage.setItem("fz:motion", userPausedMotion ? "paused" : "running");
            }
            catch { /* Optional preference. */ }
        });
    }
    reducedMotion.addEventListener("change", () => syncMotion(userPausedMotion));
    if (terminal && typeof terminal.showModal === "function") {
        document.querySelectorAll("[data-terminal-open]").forEach((button) => {
            button.hidden = false;
            button.addEventListener("click", openTerminal);
        });
        document.querySelector("[data-terminal-close]")?.addEventListener("click", () => terminal.close());
        terminal.addEventListener("keydown", (event) => {
            if (event.key !== "Tab")
                return;
            const controls = terminal.querySelectorAll("button:not([disabled]), input:not([disabled])");
            const first = controls[0];
            const last = controls[controls.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last?.focus();
            }
            else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first?.focus();
            }
        });
        terminal.addEventListener("click", (event) => {
            if (event.target !== terminal)
                return;
            const bounds = terminal.getBoundingClientRect();
            if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)
                terminal.close();
        });
    }
    document.querySelector("#terminal-form")?.addEventListener("submit", (event) => {
        event.preventDefault();
        const command = commandInput?.value.trim().toLowerCase() ?? "";
        if (!command)
            return;
        writeLine(`fazedor@rede:~$ ${command}`, true);
        if (commandInput)
            commandInput.value = "";
        switch (command) {
            case "help":
            case "ajuda":
                writeLine("Comandos: sobre · encontros · materiais · contato · capivara · matrix · clear · exit\nPsst… ↑ ↑ ↓ ↓ ← → ← → B A também funciona fora daqui.");
                break;
            case "sobre":
                writeLine("Fazedor de Código: comunidade gratuita de programação e IA. Rio de Janeiro + online. Menos teoria, mais código. Ninguém faz sozinho.");
                break;
            case "encontros":
            case "materiais":
            case "contato": {
                terminal?.close();
                window.location.hash = command;
                const destination = document.getElementById(command === "contato" ? "cf-name" : command);
                // A repeated hash assignment does not navigate after the visitor scrolls away.
                destination?.scrollIntoView({ block: command === "contato" ? "center" : "start" });
                const focusTarget = command === "contato" ? destination : destination?.querySelector("a[href], button:not([disabled])");
                focusTarget?.focus({ preventScroll: true });
                break;
            }
            case "capivara":
                writeLine("   /)_/)\n  ( •_•)  < café, código e calma.\n  / >⌨\nEASTER EGG DESBLOQUEADO: você agora faz parte da sociedade secreta das capivaras. Nosso segredo? Aprender fazendo.");
                break;
            case "matrix":
                writeLine(toggleMatrix() ? "Realidade alternativa ativada. O código continua sendo seu." : "De volta à frequência original.");
                break;
            case "sudo":
            case "sudo make coffee":
                writeLine("Permissão concedida. Mas o café você vai ter que fazer na vida real. ☕");
                break;
            case "clear":
                output?.replaceChildren();
                break;
            case "exit":
            case "sair":
                terminal?.close();
                break;
            default:
                writeLine(`Comando não encontrado: ${command}. Digite help. Sem medo de errar por aqui.`);
        }
    });
    mascot?.addEventListener("click", () => {
        mascotClicks += 1;
        if (mascotClicks % 3 === 0) {
            openTerminal();
            writeLine("[CANAL SECRETO] A capivara confiou em você. Digite capivara.");
        }
        else {
            notify(mascotClicks % 3 === 1 ? "CAPIVARA.EXE > Todo grande projeto começa com um pequeno hello world. Tente de novo…" : "CAPIVARA.EXE > Curiosidade é uma feature. Mais um clique?");
        }
    });
    document.addEventListener("keydown", (event) => {
        const target = event.target;
        if (event.ctrlKey || event.metaKey || event.altKey || terminal?.open ||
            (target instanceof HTMLElement && (target.isContentEditable || target.closest("input, textarea, select"))))
            return;
        // On ABNT2 the tilde key starts composition and reports Dead / Quote.
        const deadTerminalKey = event.key === "Dead" && (event.code === "Quote" || event.code === "Backquote");
        if (event.key === "~" || event.key === "`" || deadTerminalKey) {
            event.preventDefault();
            openTerminal();
            return;
        }
        const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
        konamiIndex = key === konami[konamiIndex] ? konamiIndex + 1 : (key === konami[0] ? 1 : 0);
        if (konamiIndex === konami.length) {
            konamiIndex = 0;
            notify(toggleMatrix() ? "↑↑↓↓←→←→BA // Frequência secreta desbloqueada. Bem-vindo ao outro lado, fazedor." : "Frequência original restaurada. A curiosidade continua.");
        }
    });
})();
