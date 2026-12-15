// Theme toggle (persisted in localStorage)
const themeButton = document.querySelector("#theme-toggle");
if (themeButton) {
    const applyTheme = (theme) => {
        document.documentElement.dataset.theme = theme;
        themeButton.textContent = theme === "light" ? "🌙" : "☀️";
        themeButton.setAttribute("aria-label", theme === "light" ? "Activer le mode sombre" : "Activer le mode clair");
    };
    let saved = null;
    try { saved = localStorage.getItem("cybersafe-theme"); } catch { /* stockage indisponible */ }
    applyTheme(saved === "light" ? "light" : "dark");
    themeButton.addEventListener("click", () => {
        const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
        applyTheme(next);
        try { localStorage.setItem("cybersafe-theme", next); } catch { /* stockage indisponible */ }
    });
}

// Compact menu for small screens
const navToggle = document.querySelector("#nav-toggle");
const siteNav = document.querySelector("#site-nav");
if (navToggle && siteNav) {
    const setMenuOpen = (isOpen) => {
        siteNav.classList.toggle("open", isOpen);
        navToggle.setAttribute("aria-expanded", String(isOpen));
        navToggle.textContent = isOpen ? "✕" : "☰";
        navToggle.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
        document.body.classList.toggle("menu-open", isOpen);
    };

    navToggle.addEventListener("click", () => {
        setMenuOpen(navToggle.getAttribute("aria-expanded") !== "true");
    });
    siteNav.addEventListener("click", (event) => {
        if (event.target.matches("a") && siteNav.classList.contains("open")) {
            setMenuOpen(false);
        }
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && siteNav.classList.contains("open")) {
            setMenuOpen(false);
            navToggle.focus();
        }
    });
    document.addEventListener("click", (event) => {
        if (siteNav.classList.contains("open")
            && !siteNav.contains(event.target)
            && !navToggle.contains(event.target)) {
            setMenuOpen(false);
        }
    });
    window.addEventListener("resize", () => {
        if (window.innerWidth > 760) setMenuOpen(false);
    });
}

// Glossary instant search (home page)
const glossarySearch = document.querySelector("#glossary-search");
if (glossarySearch) {
    const cards = [...document.querySelectorAll(".glossary-card")];
    const emptyMessage = document.querySelector("#glossary-empty");
    glossarySearch.addEventListener("input", () => {
        const query = glossarySearch.value.trim().toLowerCase();
        let visible = 0;
        for (const card of cards) {
            const match = card.textContent.toLowerCase().includes(query);
            card.classList.toggle("is-hidden", !match);
            if (match) visible += 1;
        }
        if (emptyMessage) emptyMessage.classList.toggle("is-hidden", visible > 0);
    });
}

// Spot the phish mini-game (home page)
const phishScoreEl = document.querySelector("#phish-score");
if (phishScoreEl) {
    const hintButtons = [...document.querySelectorAll("[data-phish-answer]")];
    const totalHints = hintButtons.length;
    let found = 0;

    const updatePhishScore = () => {
        phishScoreEl.textContent = `Indices trouvés : ${found} / ${totalHints}`;
        if (found === totalHints) {
            phishScoreEl.textContent = `Bravo ! Tous les indices sont trouvés (${found} / ${totalHints}).`;
        }
    };

    hintButtons.forEach((button) => {
        button.addEventListener("click", () => {
            if (button.dataset.found) return;
            button.dataset.found = "true";
            button.style.borderColor = "var(--green)";
            button.style.color = "var(--green)";
            const reveal = document.querySelector(`[data-phish-reveal="${button.dataset.phishIndex}"]`);
            if (reveal) reveal.classList.remove("is-hidden");
            found += 1;
            updatePhishScore();
        });
    });

    document.querySelector("#phish-restart")?.addEventListener("click", () => {
        found = 0;
        hintButtons.forEach((button) => {
            delete button.dataset.found;
            button.style.borderColor = "";
            button.style.color = "";
        });
        document.querySelectorAll("[data-phish-reveal]").forEach((el) => el.classList.add("is-hidden"));
        updatePhishScore();
    });
}

// Interactive security checklist (home page, saved in localStorage)
const checklist = document.querySelector("#checklist");
if (checklist) {
    const boxes = [...checklist.querySelectorAll("input[type=\"checkbox\"]")];
    const progressEl = document.querySelector("#checklist-progress");
    const resetButton = document.querySelector("#checklist-reset");

    const readChecks = () => {
        try { return JSON.parse(localStorage.getItem("cybersafe-checklist")) || {}; } catch { return {}; }
    };

    const saveChecks = (state) => {
        try { localStorage.setItem("cybersafe-checklist", JSON.stringify(state)); } catch { /* stockage indisponible */ }
    };

    const updateChecklist = () => {
        const state = readChecks();
        let checked = 0;
        boxes.forEach((box) => {
            box.checked = Boolean(state[box.dataset.check]);
            box.closest(".checklist-item").classList.toggle("checked", box.checked);
            if (box.checked) checked += 1;
        });
        progressEl.textContent = checked === boxes.length
            ? `Bravo ! Check-list complète (${checked} / ${boxes.length}).`
            : `Progression : ${checked} / ${boxes.length}`;
    };

    boxes.forEach((box) => {
        box.addEventListener("change", () => {
            const state = readChecks();
            state[box.dataset.check] = box.checked;
            saveChecks(state);
            updateChecklist();
        });
    });

    resetButton.addEventListener("click", () => {
        saveChecks({});
        updateChecklist();
    });

    updateChecklist();
}

const scenarioFeedback = {
    urgent: {
        verify: "Bon réflexe : ne suivez pas le lien du message. Ouvrez vous-même le site ou l’application officielle, puis vérifiez les notifications de votre compte.",
        click: "À éviter : l’urgence peut servir à vous faire agir sans réfléchir. Fermez le message et vérifiez directement depuis le site ou l’application officielle.",
    },
    usb: {
        give: "Bon réflexe : remettez la clé au personnel responsable. Ne branchez pas un support dont vous ne connaissez pas l’origine.",
        plug: "À éviter : une clé inconnue peut contenir des fichiers ou un dispositif malveillant. Ne la branchez pas ; remettez-la au personnel responsable.",
    },
};

document.querySelectorAll("[data-scenario-choice]").forEach((button) => {
    button.addEventListener("click", () => {
        const scenario = button.closest(".scenario-card");
        const feedback = scenario.querySelector("[data-scenario-feedback]");
        const scenarioName = feedback.dataset.scenarioFeedback;
        const choice = button.dataset.scenarioChoice;
        const message = scenarioFeedback[scenarioName]?.[choice];

        if (!message) {
            throw new Error(`Réponse de scénario introuvable : ${scenarioName}/${choice}`);
        }

        feedback.textContent = message;
    });
});
