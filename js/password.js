const passwordInput = document.querySelector("#password-input");
const toggleButton = document.querySelector("#toggle-password");
const strengthLabel = document.querySelector("#strength-label");
const strengthTrack = document.querySelector("#strength-track");
const strengthBar = document.querySelector("#strength-bar");
const adviceBox = document.querySelector("#password-advice");
const criteriaItems = [...document.querySelectorAll("[data-criterion]")];

const checks = {
    length: (value) => value.length >= 12,
    lowercase: (value) => /[a-zà-öø-ÿ]/.test(value),
    uppercase: (value) => /[A-ZÀ-ÖØ-Þ]/.test(value),
    number: (value) => /\d/.test(value),
    symbol: (value) => /[^A-Za-zÀ-ÖØ-öø-ÿ\d\s]/.test(value),
};

function updateAdvice(value, results) {
    const missing = Object.entries(results)
        .filter(([, passed]) => !passed)
        .map(([criterion]) => criterion);
    const messages = [];

    if (!value) {
        messages.push("Conseil : privilégiez une phrase de passe longue, unique et difficile à deviner.");
    } else {
        if (!results.length) messages.push("Augmentez la longueur : visez au moins 12 caractères, voire davantage.");
        if (!results.lowercase || !results.uppercase || !results.number || !results.symbol) {
            messages.push("Variez les types de caractères, ou utilisez une phrase de passe longue et imprévisible.");
        }
        if (missing.length === 0) messages.push("Les critères présentés sont remplis. Assurez-vous aussi que ce mot de passe est unique.");
        messages.push("Un gestionnaire de mots de passe aide à créer et conserver des mots de passe uniques.");
    }

    adviceBox.replaceChildren();
    for (const message of messages) {
        const paragraph = document.createElement("p");
        paragraph.textContent = message;
        adviceBox.append(paragraph);
    }
}

function evaluatePassword() {
    const value = passwordInput.value;
    const results = Object.fromEntries(
        Object.entries(checks).map(([criterion, test]) => [criterion, test(value)]),
    );
    const score = Object.values(results).filter(Boolean).length;

    for (const item of criteriaItems) {
        item.classList.toggle("met", results[item.dataset.criterion]);
    }

    let label = "En attente";
    let level = "weak";
    if (value.length > 0) {
        label = score <= 2 ? "Faible" : score <= 4 ? "Moyen" : "Fort";
        level = score <= 2 ? "weak" : score <= 4 ? "medium" : "strong";
    }
    strengthLabel.textContent = label;
    strengthBar.style.width = `${score * 20}%`;
    strengthBar.dataset.level = level;
    strengthTrack.setAttribute("aria-valuenow", String(score));
    updateAdvice(value, results);
}

passwordInput.addEventListener("input", evaluatePassword);
toggleButton.addEventListener("click", () => {
    const isVisible = passwordInput.type === "text";
    passwordInput.type = isVisible ? "password" : "text";
    toggleButton.textContent = isVisible ? "Afficher" : "Masquer";
    toggleButton.setAttribute("aria-pressed", String(!isVisible));
});

// Password generator (local, crypto-based)
const generatorLength = document.querySelector("#generator-length");
const generatorLengthValue = document.querySelector("#generator-length-value");
const generatorUpper = document.querySelector("#generator-upper");
const generatorNumber = document.querySelector("#generator-number");
const generatorSymbol = document.querySelector("#generator-symbol");
const generatorOutput = document.querySelector("#generator-output");
const generatorGenerate = document.querySelector("#generator-generate");
const generatorCopy = document.querySelector("#generator-copy");
const generatorStatus = document.querySelector("#generator-status");

if (generatorOutput) {
    const randomInt = (max) => {
        const random = new Uint32Array(1);
        crypto.getRandomValues(random);
        return random[0] % max;
    };

    const pick = (characters, count) => {
        let result = "";
        for (let index = 0; index < count; index += 1) result += characters[randomInt(characters.length)];
        return result;
    };

    const shuffle = (text) => {
        const letters = [...text];
        for (let index = letters.length - 1; index > 0; index -= 1) {
            const swap = randomInt(index + 1);
            [letters[index], letters[swap]] = [letters[swap], letters[index]];
        }
        return letters.join("");
    };

    const generatePassword = () => {
        const length = Number(generatorLength.value);
        const lower = "abcdefghijkmnopqrstuvwxyz";
        const upper = "ABCDEFGHJKLMNPQRSTUVWXYZ";
        const digits = "23456789";
        const symbols = "!@#$%*+-?";

        const pools = [lower];
        if (generatorUpper.checked) pools.push(upper);
        if (generatorNumber.checked) pools.push(digits);
        if (generatorSymbol.checked) pools.push(symbols);

        let password = pools.map((pool) => pick(pool, 1)).join("");
        password += pick(pools.join(""), Math.max(0, length - password.length));
        generatorOutput.value = shuffle(password).slice(0, length);
        generatorStatus.textContent = "Exemple généré localement. Ne l’utilisez pas tel quel : recréez-en un dans un gestionnaire de mots de passe.";
    };

    generatorLength.addEventListener("input", () => {
        generatorLengthValue.textContent = generatorLength.value;
    });
    generatorGenerate.addEventListener("click", generatePassword);
    generatorLength.addEventListener("change", generatePassword);
    generatorUpper.addEventListener("change", generatePassword);
    generatorNumber.addEventListener("change", generatePassword);
    generatorSymbol.addEventListener("change", generatePassword);

    generatorCopy.addEventListener("click", async () => {
        if (!generatorOutput.value) {
            generatorStatus.textContent = "Générez d’abord un exemple.";
            return;
        }
        try {
            await navigator.clipboard.writeText(generatorOutput.value);
            generatorStatus.textContent = "Copié dans le presse-papiers (exemple fictif).";
        } catch {
            generatorOutput.select();
            document.execCommand("copy");
            generatorStatus.textContent = "Copié (exemple fictif).";
        }
    });

    generatePassword();
}
