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
