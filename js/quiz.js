const questions = [
    {
        question: "Pourquoi utiliser un mot de passe différent pour chaque compte ?",
        choices: ["Pour accélérer la connexion", "Pour limiter l’impact d’une fuite sur les autres comptes", "Pour éviter les mises à jour", "Pour réduire la taille des fichiers"],
        answer: 1,
        explanation: "Si un service est compromis, un mot de passe unique empêche de réutiliser directement les identifiants sur vos autres comptes.",
    },
    {
        question: "Vous recevez un message inattendu qui exige une action immédiate. Que faire ?",
        choices: ["Cliquer tout de suite pour éviter un blocage", "Répondre avec votre mot de passe", "Vérifier l’expéditeur et contacter l’organisme par un canal officiel", "Transférer le message à tous vos contacts"],
        answer: 2,
        explanation: "L’urgence est souvent utilisée pour empêcher la vérification. Utilisez un canal officiel que vous connaissez déjà.",
    },
    {
        question: "Qu’est-ce qu’un rançongiciel (ransomware) ?",
        choices: ["Un logiciel qui chiffre ou bloque des données pour réclamer une rançon", "Un outil de sauvegarde automatique", "Un filtre anti-spam", "Une mise à jour du navigateur"],
        answer: 0,
        explanation: "Un rançongiciel bloque généralement l’accès aux données, souvent par chiffrement, puis demande un paiement.",
    },
    {
        question: "Pourquoi installer les mises à jour de sécurité ?",
        choices: ["Pour supprimer tous les virus déjà présents", "Pour corriger notamment des vulnérabilités connues", "Pour rendre le Wi-Fi public sûr", "Pour éviter de sauvegarder ses fichiers"],
        answer: 1,
        explanation: "Les mises à jour corrigent des défauts logiciels qui pourraient être exploités. Elles ne remplacent pas les autres protections.",
    },
    {
        question: "À quoi sert l’authentification multifacteur ?",
        choices: ["À créer automatiquement un mot de passe unique", "À ajouter une preuve d’identité en plus du mot de passe", "À chiffrer tous les fichiers de l’ordinateur", "À empêcher tout message frauduleux"],
        answer: 1,
        explanation: "Un second facteur ajoute une étape de vérification et peut limiter l’accès même si le mot de passe est compromis.",
    },
    {
        question: "Quelle précaution prendre sur un Wi-Fi public ?",
        choices: ["Désactiver les mises à jour définitivement", "Faire confiance à tout réseau portant le nom d’un café", "Éviter les opérations sensibles sur un réseau non fiable et vérifier le réseau", "Partager ses identifiants avec l’administrateur du réseau"],
        answer: 2,
        explanation: "Un nom de réseau peut être imité. Évitez les opérations sensibles sur un réseau que vous ne pouvez pas vérifier.",
    },
    {
        question: "Vous recevez une pièce jointe inattendue. Quel est le meilleur réflexe ?",
        choices: ["L’ouvrir pour découvrir son contenu", "Vérifier l’expéditeur et le contexte par un autre moyen avant de l’ouvrir", "La transférer à vos collègues", "Désactiver l’antivirus puis l’ouvrir"],
        answer: 1,
        explanation: "Une pièce jointe inattendue peut être malveillante. Confirmez son origine avant de l’ouvrir.",
    },
    {
        question: "Pourquoi conserver des sauvegardes régulières ?",
        choices: ["Pour pouvoir restaurer des données après une perte ou une attaque", "Pour rendre un mot de passe plus long", "Pour empêcher le phishing", "Pour remplacer les mises à jour"],
        answer: 0,
        explanation: "Des sauvegardes vérifiées et séparées des appareils principaux aident à récupérer des données en cas d’incident.",
    },
    {
        question: "Quelle information faut-il éviter de publier publiquement sans réfléchir ?",
        choices: ["Une information déjà publique sur la météo", "Des données personnelles comme son adresse ou ses habitudes", "Le nom d’un logiciel libre", "Une consigne générale de sécurité"],
        answer: 1,
        explanation: "Des données personnelles peuvent être utilisées pour usurper une identité ou rendre une tentative d’arnaque plus crédible.",
    },
    {
        question: "Que faire si vous pensez avoir saisi votre mot de passe sur un faux site ?",
        choices: ["Attendre de voir si quelque chose arrive", "Changer le mot de passe depuis le site officiel et sécuriser les autres comptes où il était réutilisé", "Envoyer le mot de passe à un ami pour vérification", "Désactiver l’authentification multifacteur"],
        answer: 1,
        explanation: "Agissez rapidement depuis le site ou l’application officielle, changez tout mot de passe réutilisé et vérifiez les méthodes de récupération.",
    },
    {
        question: "Pourquoi éviter d’utiliser le même mot de passe au travail et à la maison ?",
        choices: ["Pour compliquer la vie de l’employeur", "Pour qu’une fuite dans l’un des contextes ne compromette pas l’autre", "Pour économiser de la mémoire", "Aucune raison particulière"],
        answer: 1,
        explanation: "Séparer les contextes limite l’effet domino d’une fuite de mot de passe.",
    },
    {
        question: "Qu’est-ce qu’une phrase de passe (passphrase) ?",
        choices: ["Un mot de passe très court", "Une suite de mots aléatoires longue et facile à mémoriser", "Un code PIN", "Une question secrète"],
        answer: 1,
        explanation: "Une phrase de passe allie longueur et mémorisation, comme « cheval-violette-bureau-92 ».",
    },
    {
        question: "Que faire après avoir installé une application depuis une boutique officielle ?",
        choices: ["Rien, c’est toujours sûr", "Vérifier les autorisations demandées et les limiter au nécessaire", "Désactiver les mises à jour", "Partager ses identifiants avec l’application"],
        answer: 1,
        explanation: "Même sur une boutique officielle, examinez les autorisations demandées et refusez celles qui ne sont pas utiles.",
    },
    {
        question: "Un proche vous envoie un lien inattendu par messagerie. Quel est le meilleur réflexe ?",
        choices: ["Cliquer, c’est un proche", "Confirmer par un autre canal que le lien est bien de lui avant d’ouvrir", "Le transférer à d’autres amis", "Répondre avec son mot de passe"],
        answer: 1,
        explanation: "Le compte d’un proche peut être compromis. Confirmez par un autre moyen avant d’ouvrir le lien.",
    },
    {
        question: "Pourquoi verrouiller son écran quand on s’éloigne ?",
        choices: ["Pour économiser la batterie", "Pour empêcher un accès physique non autorisé à la session", "Pour accélérer l’ordinateur", "Pour masquer le fond d’écran"],
        answer: 1,
        explanation: "Un accès physique permet d’installer un logiciel malveillant ou de voler des fichiers en quelques secondes.",
    },
];

const QUESTION_CATEGORIES = [
    "password", "phishing", "devices", "devices", "password",
    "wifi", "phishing", "devices", "devices", "password",
    "password", "password", "devices", "phishing", "devices",
];
let QUESTIONS_PER_ROUND = 10;
let activeQuestions = [];

const form = document.querySelector("#quiz-form");
const questionsContainer = document.querySelector("#questions");
const status = document.querySelector("#quiz-status");
const submitButton = document.querySelector("#submit-quiz");
const progressCount = document.querySelector("#quiz-progress-count");
const progressBar = document.querySelector("#quiz-progress-bar");
const progressFill = document.querySelector("#quiz-progress-fill");
const resultSection = document.querySelector("#quiz-result");
const scoreHeading = document.querySelector("#score-heading");
const scoreMessage = document.querySelector("#score-message");
const reviewList = document.querySelector("#review-list");
const restartButton = document.querySelector("#restart-quiz");
const bestScoreEl = document.querySelector("#best-score");
const categorySelect = document.querySelector("#quiz-category");
const lengthSelect = document.querySelector("#quiz-length");

const categorizedQuestions = questions.map((question, index) => ({
    ...question,
    category: QUESTION_CATEGORIES[index],
}));

function shuffle(array) {
    const copy = [...array];
    for (let index = copy.length - 1; index > 0; index -= 1) {
        const swap = Math.floor(Math.random() * (index + 1));
        [copy[index], copy[swap]] = [copy[swap], copy[index]];
    }
    return copy;
}

function startRound() {
    QUESTIONS_PER_ROUND = Number(lengthSelect?.value || 10);
    const selectedCategory = categorySelect?.value || "all";
    const pool = categorizedQuestions.filter((question) =>
        selectedCategory === "all" || question.category === selectedCategory,
    );
    const roundSize = Math.min(QUESTIONS_PER_ROUND, pool.length);
    QUESTIONS_PER_ROUND = roundSize;
    activeQuestions = shuffle(pool).slice(0, roundSize);
    document.querySelector("#quiz-progress-count").textContent = `0 / ${roundSize}`;
    document.querySelector("#quiz-progress-bar").setAttribute("aria-valuemax", String(roundSize));
    renderQuestions();
}

function readBestScore() {
    try { return Number(localStorage.getItem(`cybersafe-best-score-${QUESTIONS_PER_ROUND}-${categorySelect?.value || "all"}`)) || 0; } catch { return 0; }
}

function saveBestScore(score) {
    try { localStorage.setItem(`cybersafe-best-score-${QUESTIONS_PER_ROUND}-${categorySelect?.value || "all"}`, String(score)); } catch { /* stockage indisponible */ }
}

function showBestScore() {
    if (!bestScoreEl) return;
    const best = readBestScore();
    if (best > 0) {
        bestScoreEl.textContent = `🏆 Meilleur score : ${best} / ${QUESTIONS_PER_ROUND}`;
        bestScoreEl.hidden = false;
    }
}

function renderQuestions() {
    questionsContainer.replaceChildren();

    activeQuestions.forEach((item, questionIndex) => {
        const fieldset = document.createElement("fieldset");
        fieldset.className = "quiz-question";
        fieldset.dataset.questionIndex = String(questionIndex);

        const legend = document.createElement("legend");
        legend.textContent = `${questionIndex + 1}. ${item.question}`;
        fieldset.append(legend);

        const options = document.createElement("div");
        options.className = "quiz-options";
        item.choices.forEach((choice, choiceIndex) => {
            const label = document.createElement("label");
            label.className = "quiz-option";
            const input = document.createElement("input");
            input.type = "radio";
            input.name = `question-${questionIndex}`;
            input.value = String(choiceIndex);
            input.required = true;
            const text = document.createElement("span");
            text.textContent = choice;
            label.append(input, text);
            options.append(label);
        });

        fieldset.append(options);
        questionsContainer.append(fieldset);
    });
    updateAnsweredCount();
}

function updateAnsweredCount() {
    const answered = activeQuestions.filter((_, index) =>
        form.querySelector(`input[name="question-${index}"]:checked`),
    ).length;
    status.textContent = `${answered} / ${activeQuestions.length} réponse(s) sélectionnée(s).`;
    progressCount.textContent = `${answered} / ${activeQuestions.length}`;
    progressBar.setAttribute("aria-valuemax", String(activeQuestions.length));
    progressBar.setAttribute("aria-valuenow", String(answered));
    progressFill.style.width = `${answered / activeQuestions.length * 100}%`;
}

function showResults() {
    const answers = activeQuestions.map((_, index) =>
        form.querySelector(`input[name="question-${index}"]:checked`),
    );
    const unansweredIndex = answers.findIndex((answer) => !answer);
    if (unansweredIndex !== -1) {
        status.textContent = `Répondez aux ${activeQuestions.length} questions. La question ${unansweredIndex + 1} est encore sans réponse.`;
        form.querySelector(`[data-question-index="${unansweredIndex}"]`).querySelector("input").focus();
        return;
    }

    const score = activeQuestions.reduce(
        (total, question, index) => total + (Number(answers[index].value) === question.answer ? 1 : 0),
        0,
    );
    scoreHeading.textContent = `Votre score : ${score} / ${activeQuestions.length}`;
    scoreMessage.textContent = score === activeQuestions.length
        ? "Excellent résultat : vous maîtrisez les notions abordées."
        : score >= 7
            ? "Bon résultat : relisez les explications pour consolider vos réflexes."
            : "Continuez à apprendre : les explications ci-dessous reprennent les bons réflexes.";

    saveBestScore(Math.max(score, readBestScore()));
    showBestScore();

    categorySelect?.addEventListener("change", () => {
        form.reset();
        resultSection.classList.add("is-hidden");
        submitButton.disabled = false;
        startRound();
        showBestScore();
    });
    lengthSelect?.addEventListener("change", () => {
        form.reset();
        resultSection.classList.add("is-hidden");
        submitButton.disabled = false;
        startRound();
        showBestScore();
    });

    reviewList.replaceChildren();
    activeQuestions.forEach((question, index) => {
        const correct = Number(answers[index].value) === question.answer;
        const item = document.createElement("li");
        item.className = `review-item ${correct ? "correct" : "incorrect"}`;
        const title = document.createElement("strong");
        title.textContent = `${index + 1}. ${correct ? "Bonne réponse" : "À revoir"} — ${question.question}`;
        const selected = document.createElement("p");
        selected.textContent = `Votre réponse : ${question.choices[Number(answers[index].value)]}`;
        const correctAnswer = document.createElement("p");
        correctAnswer.textContent = `Réponse attendue : ${question.choices[question.answer]}`;
        const explanation = document.createElement("p");
        explanation.textContent = question.explanation;
        item.append(title, selected, correctAnswer, explanation);
        reviewList.append(item);
    });

    resultSection.classList.remove("is-hidden");
    submitButton.disabled = true;
    status.textContent = "Correction terminée.";
    resultSection.focus();
}

form.addEventListener("change", updateAnsweredCount);
form.addEventListener("submit", (event) => {
    event.preventDefault();
    showResults();
});
restartButton.addEventListener("click", () => {
    form.reset();
    resultSection.classList.add("is-hidden");
    submitButton.disabled = false;
    startRound();
    form.querySelector("input").focus();
});

startRound();
showBestScore();
