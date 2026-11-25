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
