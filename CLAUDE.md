# Devine qui, devine où
Jeu de devinettes en français pour deux enfants sur tablette Galaxy (Chrome, paysage surtout). Site statique, sans compilation, hébergé sur GitHub Pages. Le propriétaire ne code pas : expliquer en langage simple et livrer des fichiers complets.

## Règles du jeu à respecter
- Uniquement des questions fermées (OUI / NON). Une réponse discutable vaut `null` : la question est offerte.
- 3 propositions au maximum. Score : 20 − 1 par question − 3 par erreur (minimum 2). Drapeau : 10, 6 ou 3 points, −2 par indice. Bonus carte : +3.

## Fichiers
- `index.html` : écrans, style, règles. Les thématiques sont dans l'objet `TH` ; en ajouter une = une liste + ses questions + ses couleurs (`body.nomdutheme`).
- `joueurs.js` : une ligne par joueur, format décrit en tête de fichier. Après chaque mercato : vérifier les clubs des joueurs marqués `*` et `?`, puis changer `DATE_DONNEES`.
- `pays.js`, `drapeaux.js`, `carte.js` : 196 pays, drapeaux (flag-icons, MIT), carte Natural Earth (domaine public).
- `sw.js`, `manifest.json` : installation sur la tablette et jeu hors ligne.

## Contraintes
- Pas de prénom ni d'âge d'enfant dans le dépôt : ils sont saisis sur la tablette et y restent.
- Ne pas mettre de photos de joueurs dans le dépôt : lien vers Wikipédia, ou photo ajoutée sur la tablette.
- Clés `localStorage` préfixées `dq_` : ne pas les renommer, sinon le palmarès est perdu.

## Prochaines étapes
1. Autres sportifs connus. 2. Régions, départements et villes de France avec carte.
