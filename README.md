# CyberSafe

CyberSafe est un site web pédagogique de sensibilisation à la cybersécurité. Il propose des activités simples pour découvrir les bonnes pratiques liées aux mots de passe, au phishing et à la sécurité numérique.

## Objectifs pédagogiques

- Comprendre quelques principes de protection des comptes et des données.
- Apprendre à repérer des indices fréquents de phishing.
- Réviser des réflexes de sécurité avec un quiz.
- Découvrir les bases du HTML, du CSS et du JavaScript côté navigateur.

## Fonctionnalités

- **Accueil** : présentation du projet et des bonnes pratiques.
- **Testeur de mots de passe** : évaluation indicative en local, avec critères, niveau et conseils.
- **Phishing** : exemples fictifs accompagnés d’analyses pédagogiques interactives.
- **Accueil** : mini-glossaire et scénarios interactifs pour s’entraîner aux bons réflexes.
- **Quiz** : dix questions, progression des réponses, calcul du score, correction expliquée et redémarrage.
- **Journal de projet** : bilan des réalisations et vérifications du jour 1.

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
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   ├── password.js
│   ├── phishing.js
│   └── quiz.js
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

- Ajouter un menu compact adapté aux très petits écrans.
- Compléter les vérifications d’accessibilité avec des tests clavier et lecteur d’écran.
- Ajouter davantage de scénarios fictifs et de ressources pédagogiques vérifiées.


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
- Passage en revue de toutes les images du site : les deux cartes Unsplash cassées de la page d’accueil (cadenas et phishing) ont été remplacées par des images vérifiées. Toutes les images des cinq pages sont désormais accessibles (HTTP 200).
