# CyberSafe

CyberSafe est un site web pédagogique de sensibilisation à la cybersécurité. Il propose des activités simples pour découvrir les bonnes pratiques liées aux mots de passe, au phishing et à la sécurité numérique.

## Objectifs pédagogiques

- Comprendre quelques principes de protection des comptes et des données.
- Apprendre à repérer des indices fréquents de phishing.
- Réviser des réflexes de sécurité avec un quiz.
- Découvrir les bases du HTML, du CSS et du JavaScript côté navigateur.

## Fonctionnalités

- **Accueil** : présentation du projet, bonnes pratiques, mini-glossaire avec recherche, scénarios interactifs, mini-jeu « Spot the phish » et check-list de sécurité enregistrée localement.
- **Testeur de mots de passe** : évaluation indicative en local, avec critères, niveau, conseils, générateur de mot de passe et copie.
- **Phishing** : exemples fictifs accompagnés d’analyses pédagogiques interactives et d’un exercice de détection de fausse URL de banque.
- **Wi-Fi & réseaux** : bons et mauvais réflexes sur les réseaux publics et à la maison.
- **Quiz** : parties configurables, thèmes disponibles, ordre aléatoire, meilleurs scores conservés et correction expliquée.
- **Simulateur d’incident** : trois situations réelles avec priorisation des réponses, score et badge imprimable.
- **Progression locale** : badges pour les mots de passe, le quiz et les incidents.
- **Mode hors ligne** : manifeste PWA et service worker pour conserver les pages principales accessibles.
- **Journal de projet** : bilan des réalisations des jours 1 et 2.

## Technologies et dépendances

Le projet utilise HTML, CSS et JavaScript natif. Il ne nécessite ni serveur backend, ni base de données, ni bibliothèque ou service externe. Les pages peuvent fonctionner localement ; l’extension Live Server de VS Code est facultative et pratique pendant le développement.

## Arborescence

```text
CyberSafe/
├── index.html
├── jour-1.html
├── password.html
├── phishing.html
├── quiz.html
├── wifi.html
├── favicon.svg
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   ├── password.js
│   ├── phishing.js
│   └── quiz.js
├── incident.html
├── manifest.json
├── sw.js
└── README.md
```

## Lancer le site

1. Ouvrez le dossier du projet dans VS Code.
2. Ouvrez `index.html` directement dans un navigateur, ou utilisez Live Server.
3. Naviguez entre les pages avec le menu principal.

## Confidentialité et limites

- Le testeur analyse la saisie dans le navigateur. Il ne l’envoie pas à un serveur et ne l’enregistre pas dans le stockage du navigateur.
- N’entrez jamais un mot de passe réellement utilisé. L’indicateur ne vérifie pas si un secret est compromis et ne garantit pas sa sécurité.
- Les exemples de phishing sont fictifs. Les indices évoqués ne permettent pas, à eux seuls, de déterminer avec certitude si un vrai message est frauduleux.
- Ce site est une ressource d’apprentissage, pas un outil professionnel de détection ou de protection.

## Vérifications effectuées

- Vérification de syntaxe avec `node --check` pour les trois fichiers JavaScript.
- Vérification des diagnostics disponibles dans VS Code : aucune erreur détectée dans les fichiers du projet.
- Ouverture de la page d’accueil et des pages interactives dans un navigateur.
- Choix des réponses proposées dans les scénarios de l’accueil et vérification du retour pédagogique.
- Vérification de la progression du quiz lors de la sélection des réponses et de sa remise à zéro au redémarrage.
- Test du testeur avec une valeur fictive : les cinq critères passent et le niveau affiché est « Fort ».
- Test du quiz : une soumission incomplète est refusée ; les dix bonnes réponses donnent 10/10 avec dix éléments de correction ; le redémarrage réinitialise le quiz.
- Test de l’ouverture de l’analyse d’un exemple de phishing.

## Vérifications restantes avant présentation

- Tester le site sur un écran mobile et parcourir tous les liens de navigation.
- Refermer les panneaux d’analyse et tester chacun des trois exemples.
- Faire le quiz avec des réponses incorrectes et vérifier les explications correspondantes.
- Vérifier la console du navigateur et confirmer dans les outils réseau qu’aucune saisie du testeur n’est transmise.

## Améliorations possibles
- Compléter les tests navigateur automatisés sur les interactions et les petits écrans.


## Journal de bord

### Jour 1 — Création du site

- Création de la structure du projet : cinq pages HTML (`index`, `password`, `phishing`, `quiz`, `jour-1`), une feuille de style (`css/style.css`) et quatre scripts JavaScript (`js/main.js`, `js/password.js`, `js/phishing.js`, `js/quiz.js`).
- Mise en place du design général : thème sombre, menu de navigation commun, bannières de page, cartes et boutons.
- Rédaction de la page d’accueil : présentation du projet, bonnes pratiques, mini-glossaire et scénarios interactifs avec retour pédagogique.
- Développement du testeur de mots de passe : cinq critères évalués en local, niveau de robustesse et conseils affichés.
- Développement de la page phishing : trois exemples fictifs avec analyses interactives dépliables.
- Développement du quiz : dix questions, progression, calcul du score, correction expliquée et bouton de redémarrage.
- Vérifications du jour : syntaxe JavaScript (`node --check`), diagnostics VS Code, navigation entre les pages, tests manuels du testeur, du quiz et des scénarios.
- Rédaction de ce README et de la page `jour-1.html` (journal de projet).

### Jour 2 — Améliorations et corrections

- Changement de l’image de bannière de la page quiz.
- Correction des images cassées : les bannières des pages « mots de passe » et « phishing » pointaient vers des photos Unsplash supprimées (erreur 404) ; remplacement par des images vérifiées et fonctionnelles.
- Nouvelle image de bannière pour la page phishing, en lien direct avec la cybersécurité (cadenas et bouclier sur un écran).
- Mise à jour des textes alternatifs (`alt`) pour refléter les nouvelles images.
- Vérification de chaque nouvelle URL d’image avant de l’intégrer au site.
- Passage en revue de toutes les images du site : les deux cartes Unsplash cassées de la page d’accueil ont été remplacées ; toutes les images des pages sont désormais accessibles (HTTP 200).
- Ajout d’un thème clair / sombre avec préférence conservée dans le navigateur.
- Ajout d’un menu compact (bouton ☰) pour les petits écrans.
- Ajout d’un favicon SVG et de balises Open Graph sur chaque page.
- Ajout d’un générateur de mot de passe local (longueur, types de caractères, copie) sur la page mots de passe.
- Enrichissement du quiz : quinze questions avec dix tirées au hasard à chaque partie et meilleur score conservé localement.
- Création de la page « Wi-Fi & réseaux » et mise à jour de la navigation sur toutes les pages.
- Ajout du jeu « Spot the phish » et d’une check-list de sécurité interactive sur l’accueil.
- Ajout d’une recherche instantanée dans le glossaire et d’un exercice de détection de fausse URL de banque sur la page phishing.
- Vérifications du jour : `node --check` sur les quatre fichiers JavaScript, contrôle automatique de la cohérence des pages (présence du menu, du thème, du lien Wi-Fi, du favicon et de l’attribut `aria-current`) et de l’implémentation des nouvelles fonctionnalités (générateur, meilleur score du quiz, check-list, jeu Spot the phish, scénario banque).

### Jour 3 — Accessibilité, fiabilité et contenu

- Correction du message de soumission incomplète du quiz : il utilise désormais le nombre réel de questions du tour.
- Ajout d’un lien d’accès rapide au contenu principal sur toutes les pages.
- Amélioration du menu mobile : touche Échap, mise à jour de l’état accessible, fermeture lors d’un clic ou d’un redimensionnement et blocage du défilement ouvert.
- Renforcement du générateur : tirage cryptographique sans biais modulo significatif et option pour exclure les caractères ambigus.
- Ajout d’une estimation pédagogique locale de réserve d’entropie sur la page du testeur.
- Ajout de ressources officielles vers le CERT-FR, Cybermalveillance.gouv.fr et la CNIL.
- Adaptation mobile complète : en-tête compact, menu avec défilement limité, boutons tactiles, formulaires empilés, quiz et scénarios pleine largeur, ajustement du générateur, des URLs bancaires, du mini-jeu et de la check-list.

## Vérifications effectuées

- Syntaxe JavaScript contrôlée avec `node --check` pour les quatre scripts.
- Script `check.js` vérifiant la présence du menu, du thème, des liens Wi-Fi, du favicon, de `aria-current`, du lien d’accès rapide, des nouvelles fonctions, des ressources officielles et des règles principales d’utilisabilité mobile.

### Jour 4 — Parcours complet, simulateur et hors ligne

- Renforcement de l’évaluation des mots de passe : détection des répétitions, suites numériques ou alphabétiques et mots fréquents.
- Ajout d’un badge enregistré localement lorsque l’outil de mots de passe est utilisé.
- Transformation du quiz en parcours configurable avec thèmes, rondes de 5, 10 ou 15 questions et meilleur score distinct selon le format.
- Création d’une page « Incidents » proposant trois situations et des choix de réactions.
- Ajout d’un score de simulateur, d’un badge obtenu après réussite et d’une impression pédagogique.
- Ajout d’une progression locale sur l’accueil avec trois cartes de badges.
- Ajout d’un exercice QR code dans la page phishing.
- Ajout de conseils sur les réseaux sociaux, les deepfakes, les messages vocaux imités et les limites du VPN.
- Ajout d’une PWA avec `manifest.json`, service worker et mise en cache des pages principales.
- Mise à jour de la navigation, des liens internes et du journal de projet.
