const fs = require("fs");
const index = fs.readFileSync("index.html", "utf8");
["glossary-search", "phish-game", "checklist", "theme-toggle", "nav-toggle", "wifi.html", "favicon.svg"].forEach((t) => {
    if (!index.includes(t)) throw new Error("index.html missing " + t);
});
for (const f of ["password.html", "phishing.html", "quiz.html", "wifi.html"]) {
    const h = fs.readFileSync(f, "utf8");
    for (const t of ["theme-toggle", "nav-toggle", "wifi.html", "favicon.svg"]) {
        if (!h.includes(t)) throw new Error(f + " missing " + t);
    }
    if (!index.includes("incident.html") || !index.includes("Votre parcours") || !index.includes("manifest.json")) {
        throw new Error("index.html missing Day 4 progression or PWA");
    }
    if ((h.match(/aria-current/g) || []).length !== 1) throw new Error(f + " should have exactly one aria-current");
}
const quiz = fs.readFileSync("js/quiz.js", "utf8");
if (!quiz.includes("QUESTIONS_PER_ROUND") || !quiz.includes("cybersafe-best-score")) throw new Error("quiz.js missing features");
const main = fs.readFileSync("js/main.js", "utf8");
for (const t of ["cybersafe-theme", "cybersafe-checklist", "phish-score", "glossary-empty"]) {
    if (!main.includes(t)) throw new Error("main.js missing " + t);
}
const pass = fs.readFileSync("js/password.js", "utf8");
if (!pass.includes("getRandomValues") || !pass.includes("generator-copy") || !pass.includes("generator-ambiguous")) throw new Error("password.js missing generator");
if (!pass.includes("repeated") || !pass.includes("sequential") || !pass.includes("cybersafe-badge-password")) throw new Error("password.js missing stronger pattern analysis");
const phish = fs.readFileSync("js/phishing.js", "utf8");
if (!phish.includes("bank-result")) throw new Error("phishing.js missing bank scenario");
if (!phish.includes("qr-result") || !phish.includes("data-qr-choice")) throw new Error("phishing.js missing QR exercise");
const wifi = fs.readFileSync("wifi.html", "utf8");
if (!wifi.includes("Deepfakes") || !wifi.includes("VPN")) throw new Error("wifi.html missing privacy and deepfake content");
const incident = fs.readFileSync("incident.html", "utf8");
if (!incident.includes("incident-simulator") || !incident.includes("incident-certificate")) throw new Error("incident.html missing simulator");
if (!fs.existsSync("manifest.json") || !fs.existsSync("sw.js")) throw new Error("missing PWA files");
for (const f of ["index.html", "password.html", "phishing.html", "quiz.html", "wifi.html", "jour-1.html"]) {
    const h = fs.readFileSync(f, "utf8");
    if (!h.includes('class="skip-link"') || !h.includes('id="main-content"')) throw new Error(f + " missing accessibility skip link");
}
if (!index.includes("cybermalveillance.gouv.fr") || !index.includes("cert.ssi.gouv.fr") || !index.includes("cnil.fr")) {
    throw new Error("index.html missing official resources");
}
const css = fs.readFileSync("css/style.css", "utf8");
for (const t of ["@media (max-width: 760px)", "min-height: 44px", "overflow-wrap: anywhere", "max-height: calc(100vh - 68px)"]) {
    if (!css.includes(t)) throw new Error("style.css missing mobile usability rule: " + t);
}
console.log("ALL CHECKS OK");
