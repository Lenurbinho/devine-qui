# Devine qui, devine où
Jeu de devinettes en français pour deux enfants sur tablette Galaxy (Chrome, paysage surtout). Site statique, sans compilation, hébergé sur GitHub Pages (branche `main`, racine) : https://lenurbinho.github.io/devine-qui/ . Lire `HISTORIQUE.md` pour les demandes d'origine et les choix faits. Le propriétaire ne code pas : expliquer en langage simple et livrer des fichiers complets.

## Règles du jeu à respecter
- Uniquement des questions fermées (OUI / NON). Une réponse discutable vaut `null` : la question est offerte.
- 3 propositions au maximum. Score : 20 − 1 par question − 3 par erreur (minimum 2). Drapeau : 10, 6 ou 3 points, −2 par indice. Bonus carte : +3.

## Fichiers
- `index.html` : écrans, style, règles. Les thématiques sont dans l'objet `TH` ; en ajouter une = une liste + ses questions + ses couleurs (`body.nomdutheme`).
- `joueurs.js` : une ligne par joueur, format décrit en tête de fichier. C'est l'état au 1er janvier 2027 : ne pas y corriger les clubs à la main, le robot s'en charge.
- `transferts.json` : écrit par le robot, appliqué par-dessus `joueurs.js`. Le jeu le lit directement sur raw.githubusercontent.com, car les commits du robot ne relancent pas forcément GitHub Pages.
- `maj/maj.mjs` : le robot (`.github/workflows/transferts.yml`, chaque nuit). Il lit Wikipédia par son API officielle. Un changement n'est appliqué que s'il est encore là un autre jour (protection contre le vandalisme) ; plus de 30 % de changements d'un coup = rien n'est modifié. Compte rendu dans `maj/rapport.txt`, correspondance des noms de clubs dans `maj/clubs.json`.
- `maj/test.mjs` : `node maj/test.mjs` avant toute modification du robot. `outils/test-partie.cjs` : joue des parties dans un navigateur (demande playwright).
- `pays.js`, `drapeaux.js`, `carte.js` : 196 pays, drapeaux (flag-icons, MIT), carte Natural Earth (domaine public).
- `sw.js`, `manifest.json` : installation sur la tablette et jeu hors ligne.

## L'album
Trouver un joueur débloque sa carte (`dq_album`). Cadre blanc = facile, argent = moyen, or = difficile. Photos ajoutées par la famille : IndexedDB `devine-qui`, jamais envoyées ailleurs. L'import groupé reconnaît le nom du joueur dans le nom du fichier.

## Contraintes
- Pas de prénom ni d'âge d'enfant dans le dépôt : ils sont saisis sur la tablette et y restent.
- Ne pas mettre de photos de joueurs dans le dépôt : lien vers Wikipédia, ou photo ajoutée sur la tablette.
- Pas de lecture automatique de Transfermarkt (interdite par le site).
- À chaque modification des fichiers du jeu, augmenter le numéro dans `sw.js`.
- Clés `localStorage` préfixées `dq_` : ne pas les renommer, sinon le palmarès est perdu.

## Prochaines étapes
1. Autres sportifs connus, avec décor adapté. 2. Régions, départements et villes de France avec carte.

## Limites connues
Le robot suit les clubs et les fins de carrière, pas les nouveaux titres (Ligue des champions, Ballon d'Or…) ni les nouveaux joueurs à ajouter. Les palmarès, anciens clubs et anecdotes n'ont pas été vérifiés un par un.
