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

// Offline PWA
if ("serviceWorker" in navigator && location.protocol !== "file:") {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js").catch(() => {
            // Offline mode is optional: the site remains fully usable without it.
        });
    });
}

// Local learning progress
const badgeQuiz = document.querySelector("#badge-quiz");
if (badgeQuiz) {
    let best = 0;
    let incidentEarned = false;
    let passwordEarned = false;
    try {
        for (let index = 0; index < localStorage.length; index += 1) {
            const key = localStorage.key(index);
            if (key?.startsWith("cybersafe-best-score-")) {
                best = Math.max(best, Number(localStorage.getItem(key)) || 0);
            }
        }
        incidentEarned = localStorage.getItem("cybersafe-badge-incidents") === "true";
        passwordEarned = localStorage.getItem("cybersafe-badge-password") === "true";
    } catch { /* stockage indisponible */ }
    if (best > 0) {
        badgeQuiz.classList.add("progress-card-earned");
        badgeQuiz.querySelector("span").textContent = `Badge obtenu : meilleur score enregistré ${best}.`;
    }
    if (incidentEarned) {
        const badgeIncident = document.querySelector("#badge-incident");
        badgeIncident.classList.add("progress-card-earned");
        badgeIncident.querySelector("span").textContent = "Badge obtenu : réponse aux incidents validée.";
    }
    if (passwordEarned) {
        const badgePassword = document.querySelector("#badge-password");
        badgePassword.classList.add("progress-card-earned");
        badgePassword.querySelector("span").textContent = "Badge obtenu : analyse ou génération sécurisée effectuée.";
    }
}

// Print actions (check-list or incident badge)
document.querySelectorAll(".print-button").forEach((button) => {
    button.addEventListener("click", () => window.print());
});

// Incident-response simulator
const incidentTitle = document.querySelector("#incident-title");
if (incidentTitle) {
    const incidents = [
        {
            title: "Un faux lien vient d’être ouvert",
            description: "Vous venez de cliquer sur un lien reçu par SMS. Aucun mot de passe n’a encore été saisi.",
            choices: [
                { text: "Fermer l’onglet et vérifier toute activité depuis l’application officielle", good: true, feedback: "Excellent : vous coupez immédiatement l’exposition et vérifiez via un canal connu." },
                { text: "Répondre au lien pour demander s’il est authentique", good: false, feedback: "À éviter : ne continuez pas l’échange sur le canal suspect." },
                { text: "Télécharger toutes les pièces jointes proposées", good: false, feedback: "Dangereux : ne lancez pas de fichier venant d’une page que vous n’avez pas vérifiée." },
            ],
        },
        {
            title: "Votre mot de passe a peut-être été divulgué",
            description: "Vous avez saisi vos identifiants sur une page ressemblant à votre messagerie, mais provenant d’un domaine différent.",
            choices: [
                { text: "Changer le mot de passe depuis le site officiel, activer la MFA et vérifier les sessions", good: true, feedback: "Bonne réaction : protégez le compte puis vérifiez les accès actifs." },
                { text: "Attendre une semaine pour voir si le compte est réellement compromis", good: false, feedback: "Trop tardif : changez le mot de passe sans attendre et sécurisez les mots de passe réutilisés." },
                { text: "Contacter l’expéditeur du faux message pour lui demander de supprimer les données", good: false, feedback: "L’attaquant ne supprimera pas les données : sécurisez d’abord le compte réel." },
            ],
        },
        {
            title: "Une pièce jointe inconnue est arrivée",
            description: "Un fichier .docx inattendu vous est envoyé par un expéditeur que vous ne reconnaissez pas.",
            choices: [
                { text: "Ne pas ouvrir le fichier, confirmer le contexte par un autre canal", good: true, feedback: "Réflexe adapté : l’identité et le contexte doivent être confirmés avant toute ouverture." },
                { text: "Ouvrir le fichier puis désactiver la protection si elle affiche une alerte", good: false, feedback: "À éviter : une alerte de sécurité ne doit pas être désactivée pour ouvrir un fichier douteux." },
                { text: "Transférer le fichier à tous les collègues", good: false, feedback: "Cela propage le risque : isolez le message et faites-le vérifier par la bonne personne." },
            ],
        },
    ];

    let incidentIndex = 0;
    let incidentScore = 0;
    const progressEl = document.querySelector("#incident-progress");
    const descriptionEl = document.querySelector("#incident-description");
    const optionsEl = document.querySelector("#incident-options");
    const feedbackEl = document.querySelector("#incident-feedback");
    const nextButton = document.querySelector("#incident-next");
    const restartButton = document.querySelector("#incident-restart");
    const resultEl = document.querySelector("#incident-result");

    const renderIncident = () => {
        const incident = incidents[incidentIndex];
        progressEl.textContent = `Situation ${incidentIndex + 1} / ${incidents.length}`;
        incidentTitle.textContent = incident.title;
        descriptionEl.textContent = incident.description;
        feedbackEl.textContent = "";
        nextButton.disabled = true;
        optionsEl.replaceChildren();

        incident.choices.forEach((choice) => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "button button-secondary incident-option";
            button.textContent = choice.text;
            button.addEventListener("click", () => {
                optionsEl.querySelectorAll("button").forEach((item) => { item.disabled = true; });
                if (choice.good) incidentScore += 1;
                feedbackEl.textContent = `${choice.good ? "✓ " : "✗ "}${choice.feedback}`;
                feedbackEl.dataset.good = String(choice.good);
                nextButton.disabled = false;
            });
            optionsEl.append(button);
        });
    };

    nextButton.addEventListener("click", () => {
        incidentIndex += 1;
        if (incidentIndex < incidents.length) {
            renderIncident();
            return;
        }
        document.querySelector("#incident-simulator").classList.add("is-hidden");
        document.querySelector("#incident-score").textContent = `Votre score : ${incidentScore} / ${incidents.length}`;
        document.querySelector("#incident-message").textContent = incidentScore === incidents.length
            ? "Excellent : vous avez priorisé les mesures les plus efficaces."
            : "Bon début : reprenez les trois réactions pour consolider l’ordre des actions.";
        resultEl.classList.remove("is-hidden");
        resultEl.focus();
        if (incidentScore >= 2) {
            try { localStorage.setItem("cybersafe-badge-incidents", "true"); } catch { /* stockage indisponible */ }
        }
    });

    restartButton.addEventListener("click", () => {
        incidentIndex = 0;
        incidentScore = 0;
        resultEl.classList.add("is-hidden");
        document.querySelector("#incident-simulator").classList.remove("is-hidden");
        renderIncident();
    });

    document.querySelector("#incident-certificate")?.addEventListener("click", () => {
        document.querySelector("#incident-badge").classList.toggle("is-hidden");
    });
    renderIncident();
}
