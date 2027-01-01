# Devine qui, devine où
Jeu de devinettes en français pour deux enfants sur tablette Galaxy (Chrome, paysage surtout). Site statique, sans compilation, hébergé sur GitHub Pages (branche `main`, racine) : https://lenurbinho.github.io/devine-qui/ . Lire `docs/FEUILLE-DE-ROUTE.md` pour savoir où on en est, et `HISTORIQUE.md` pour les demandes d'origine et les choix faits. Le propriétaire ne code pas : expliquer en langage simple et livrer des fichiers complets.

## Règles du jeu à respecter
- Uniquement des questions fermées (OUI / NON). Une réponse discutable vaut `null` : la question est offerte.
- 3 propositions au maximum. Score : 20 − 1 par question − 3 par erreur (minimum 2). Bonus de difficulté si la réponse est trouvée : +2 au niveau moyen, +4 au difficile, selon le niveau de celui qui devine (`BONUS`). Rien pour celui qui choisit. Drapeau : 10, 6 ou 3 points, −2 par indice. Bonus carte : +3.
- De 1 à 4 joueurs (`R.nb` dans les réglages, `S.nb` pendant un match, 2 par défaut). Chacun devine une fois par tour ; celui qui choisit (`secretDe`) change à chaque tour et n'est jamais celui qui devine. Seul : pas de mode « l'autre choisit », ni victoire ni nul au palmarès. Égalité en tête : match nul pour les premiers seulement.

## Fichiers
- `index.html` : écrans, style, règles. Les thématiques sont dans l'objet `TH` ; chacune apporte tout ce qui lui est propre. Jamais de test sur le nom d'un thème ailleurs dans le code.
- `joueurs.js` : une ligne par joueur, format décrit en tête de fichier. C'est l'état au 1er janvier 2027 : ne pas y corriger les clubs à la main, le robot s'en charge.
- `transferts.json` : écrit par le robot, appliqué par-dessus `joueurs.js`. Le jeu le lit directement sur raw.githubusercontent.com, car les commits du robot ne relancent pas forcément GitHub Pages.
- `maj/maj.mjs` : le robot (`.github/workflows/transferts.yml`, chaque nuit). Il lit Wikipédia par son API officielle. Un changement n'est appliqué que s'il est encore là un autre jour (protection contre le vandalisme) ; plus de 30 % de changements d'un coup = rien n'est modifié. Compte rendu dans `maj/rapport.txt`, correspondance des noms de clubs dans `maj/clubs.json`.
- `maj/test.mjs` : `node maj/test.mjs` avant toute modification du robot. `outils/verifier.cjs` : contrôle toutes les fiches et toutes les questions. `outils/test-partie.cjs` : joue des parties dans Chrome, captures dans `captures/`. `outils/test-joueurs.cjs` : matchs à 1, 2, 3 et 4 joueurs, et reprise d'un ancien match. `outils/test-sauvegarde.cjs` : sauvegarde d'une tablette, restauration sur une autre, fichiers incorrects.
- `photos.js` : une ligne par joueur (`u` adresse, `f` fichier Commons, `a` auteur, `l` et `lu` licence, `c` cadrage facultatif : zoom, centre x %, centre y %). Sans ligne, ou sans internet, la carte montre le maillot. Regarder chaque nouvelle photo à l'écran avant de la garder : bon joueur, visage visible.
- `sportifs.js` : 391 sportifs hors football, une ligne par personne, format en tête de fichier. Faits relevés sur Wikipédia et Wikidata au 1er janvier 2027 ; aucun robot ne les met à jour. `photos-sportifs.js` : leurs photos, mêmes règles que `photos.js`. `outils/test-sportifs.cjs` : un match de sportifs et l'album.
- `animaux.js` (111), `monuments.js` (80), `personnages.js` (109) : une ligne par fiche, format et lettres des traits décrits en tête de fichier ; « ? » après une lettre ou une date = ça se discute, la question est offerte. Culture générale pour enfants : rien de spécialisé. Pas de dictateur du XXe siècle ni de fondateur de religion. `photos-themes.js` : leurs photos, mêmes règles que `photos.js` (quatrième nombre de `c`, facultatif : position horizontale du cadrage, en %). `outils/test-themes.cjs` (`npm run themes`) : un match dans chacun, le conseil, l'album, l'aide.
- `pays.js`, `drapeaux.js`, `carte.js` : 196 pays, drapeaux (flag-icons, MIT), carte Natural Earth (domaine public).
- `france.js` : 18 régions (fiches et carte), fabriqué par `outils/construire-france.cjs` : corriger les textes dans ce script, puis le relancer. `france-villes.js` : 101 départements et 334 villes (préfectures et sous-préfectures), même script ; textes et niveaux des départements dans `outils/france-departements.txt`. Les fichiers INSEE et IGN à récupérer sont listés en tête du script. Contours IGN Admin Express (licence ouverte), populations INSEE, pays voisins Natural Earth. `outils/test-france.cjs` : la carte, les questions et la région à toucher. `outils/test-departements.cjs` : départements et villes.
- `sw.js`, `manifest.json` : installation sur la tablette et jeu hors ligne.

## Conseil et aide
Après chaque réponse en mode questions, `conseil()` montre la question déjà posée qui a écarté le plus de réponses, et celle qui aurait le mieux partagé les réponses encore possibles (en moyenne, pas en devinant après coup). L'onglet `Nom` n'est conseillé qu'en dernier recours. L'écran « Comment jouer ? » est dans `AIDE` : le mettre à jour quand une règle change ; il reprend seul les thèmes et les bonus.

## Palmarès et périodes
Le classement en cours est dans `dq_stats`. « Terminer la période » le range dans `dq_periodes` (`[{nom,du,au,stats}]`) et repart de zéro ; l'album se vide seulement si on coche la case, les photos ajoutées restent toujours. `outils/test-palmares.cjs` (`npm run palmares`) : bonus, périodes, et photos au nom inconnu.

## L'album
Un rayon par thème à cartes (Foot, Sportifs, Animaux, Monuments, Personnages historiques). Trouver un joueur ou un sportif débloque sa carte (`dq_album`). Cadre blanc = facile, argent = moyen, or = difficile. Toutes les cartes, même à trouver, sortent du même modèle `panini(x)` : drapeau en haut à gauche, numéro ou dessin du sport en haut à droite, nom sur un bandeau aux couleurs du pays, deux lignes en bas. Chaque thème fournit ces morceaux par `carte(x)`. Une fiche sans `nat` (les animaux) n'a pas de drapeau : son thème donne `couleurs` dans `carte(x)`. Ne pas créer de variante pour un joueur. Photos ajoutées par la famille : IndexedDB `devine-qui`, jamais envoyées ailleurs ; elles passent avant celles de Commons. L'import groupé reconnaît le nom du joueur dans le nom du fichier ; sinon (Android peut fournir « 1000000943.jpg » à la place du vrai nom) il montre la photo et la liste des cartes sans photo. L'import ne sert qu'aux cartes sans photo, gagnées ou non, et ne remplace jamais une photo ; on change une photo seulement sur une carte gagnée.

## Contraintes
- Pas de prénom ni d'âge d'enfant dans le dépôt : ils sont saisis sur la tablette et y restent.
- Photos de joueurs : seulement des images sous licence libre de Wikimedia Commons, affichées depuis Commons (aucune copie dans le dépôt), avec auteur et licence sous la carte ouverte. Jamais d'image de presse, de Panini ou de EA Sports, ni de logo ou de nom « Panini » sur les cartes.
- Pas de lecture automatique de Transfermarkt (interdite par le site).
- À chaque modification des fichiers du jeu, augmenter le numéro dans `sw.js` et `VERSION` dans `index.html` (le même, affiché sur l'accueil ; `npm run verifier` le contrôle). Garder `no-cache` et `reload` dans `sw.js` : sans eux, la tablette rouvre l'ancienne version pendant 10 minutes. Le préfixe `devine-` est obligatoire : les autres jeux du propriétaire partagent le même domaine, donc le même stockage.
- Clés `localStorage` préfixées `dq_` : ne pas les renommer, sinon le palmarès est perdu.
- Sauvegarde : `version: 1` dans le fichier. Si le format change, continuer à lire les anciens fichiers. Toute donnée relue passe par `lisSauvegarde`, qui écarte ce qui n'a pas la bonne forme.

## Vie privée
Le dépôt est public : jamais de prénom, d'âge ou de photo des enfants, ni dans les fichiers, ni dans les messages de commit. Écrire « les enfants », « Joueur A », « Joueur B ».

## Façon de travailler
1. Partir de `main` à jour (`git pull` : le robot y écrit la nuit) et créer une branche.
2. Une seule étape de la feuille de route à la fois.
3. Contrôler : `npm install` la première fois, puis `npm run verifier` (immédiat) `npm run partie`, `npm run joueurs`, `npm run sportifs`, `npm run france`, `npm run departements`, `npm run palmares`, `npm run themes` et `npm run sauvegarde` (Chrome), qui peuvent tourner en même temps. Regarder les captures.
4. Mettre à jour la feuille de route, et ajouter à `HISTORIQUE.md` la demande et les choix faits.
5. Fusionner dans `main` met le jeu en ligne pour les enfants : demander l'accord du propriétaire avant.

Sur Windows, dans un dossier au chemin très long, cloner avec `git clone -c core.longpaths=true`. Python n'est pas installé sur le PC du propriétaire : écrire les outils en Node.

## Documents
- `docs/FEUILLE-DE-ROUTE.md` : état, étapes, décisions à prendre, limites connues.
- `docs/AJOUTER-UN-THEME.md` : à lire avant tout nouveau thème.
- `docs/TABLETTE.md` : installation et essai avec les enfants, pour le propriétaire.
