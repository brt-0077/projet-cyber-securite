const analysisButtons = document.querySelectorAll("[data-analysis]");

analysisButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const analysis = document.getElementById(button.dataset.analysis);
        if (!analysis) {
            throw new Error(`Bloc d’analyse introuvable : ${button.dataset.analysis}`);
        }

        const isExpanded = button.getAttribute("aria-expanded") === "true";
        button.setAttribute("aria-expanded", String(!isExpanded));
        analysis.classList.toggle("is-hidden", isExpanded);
        button.textContent = isExpanded ? "Analyser cet exemple" : "Masquer l’analyse";
    });
});

// Fake bank URL scenario
const bankResult = document.querySelector("#bank-result");
if (bankResult) {
    const bankAnalysis = document.querySelector("#bank-analysis");
    document.querySelectorAll("[data-bank-choice]").forEach((button) => {
        button.addEventListener("click", () => {
            const choice = button.dataset.bankChoice;
            bankAnalysis.classList.remove("is-hidden");
            bankResult.textContent = choice === "real"
                ? "✓ Bon choix : le domaine est banque-nord.fr, juste avant la première barre oblique."
                : "✗ Attention : le domaine réel est securite-verification.com. « banque-nord » n’est qu’un sous-domaine trompeur.";
        });
    });
}

const qrResult = document.querySelector("#qr-result");
if (qrResult) {
    document.querySelectorAll("[data-qr-choice]").forEach((button) => {
        button.addEventListener("click", () => {
            qrResult.textContent = button.dataset.qrChoice === "official"
                ? "✓ Le QR code doit conduire à un domaine que vous reconnaissez. Ici, exemple-gov.fr est fictivement présenté comme officiel."
                : "✗ Attention : le domaine réel est cadeau-vip.net ; « exemple-gov » n’est qu’une partie trompeuse du sous-domaine.";
        });
    });
}
