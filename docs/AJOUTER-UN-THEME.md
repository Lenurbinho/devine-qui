# Ajouter un thème (sportifs, France…)

Mode d'emploi pour Claude. Travailler sur une branche, un thème à la fois.

## 1. Fixer le contenu avec le propriétaire
- Commencer par 60 à 100 fiches, en trois niveaux. Le niveau 1 doit être connu du plus jeune joueur, le niveau 2 du plus grand.
- Vérifier chaque fait sur une source (Wikipédia par son API, INSEE, IGN). Un fait douteux vaut `null`, jamais une supposition.
- Photos : mêmes règles que le foot (Wikimedia Commons, licence libre, auteur affiché, pas de copie dans le dépôt).

## 2. Les données
Un fichier à part (`sportifs.js`, `france.js`), chargé avant le script principal et ajouté à la liste `F` de `sw.js`.

Chaque fiche a au minimum : `id` (unique et définitif : l'album et les photos s'en servent), `nom`, `niv` (1, 2, 3), `alias` (texte, même vide : autres noms tapés par les enfants).

## 3. Les questions
Un objet `{ 'Onglet': [ ['Question ?', x => réponse], … ] }`.
- Uniquement des questions fermées, comprises sans aide par le plus jeune joueur.
- `true` = OUI, `false` = NON, `null` = ça se discute, question offerte. Un texte est possible en dernier recours (« LES DEUX »).
- Chaque question doit avoir au moins un OUI et un NON dans la liste.
- Viser 5 ou 6 onglets, 12 questions au plus par onglet, sauf liste de clubs ou de régions.

## 4. Brancher dans `index.html`
1. Une entrée dans `TH`, sur le modèle de `foot` et `pays`. Le reste du jeu ne connaît aucun nom de thème : ne jamais écrire de test sur `S.theme`.

| Champ | Rôle |
|---|---|
| `nom`, `un`, `le`, `liste`, `q` | textes, fiches, questions |
| `modes`, `mode` | façons de jouer, et celle par défaut. Une tablette déjà utilisée reçoit le défaut toute seule |
| `deco` | classe de `body` pour les couleurs |
| `ecran()` | dessin du fond, propre au thème |
| `jeton` | petit dessin des trois essais |
| `vue` (dans `fond`) | cadre de la carte principale ; ce qui est dehors passe en vignettes, dans un bloc à part (`aCote(x)`) |
| `affiche()`, `resume()` | dessin et phrase du bouton d'accueil |
| `image(x)`, `imageCherche` | vignette pour choisir, et si la recherche la montre aussi |
| `fiche(x)` | ce qu'on voit à la révélation |
| `bravo`, `rate` | les deux verdicts |
| `cartes: true` | trouver une fiche gagne une carte de l'album. Il faut alors aussi les cinq lignes suivantes |
| `carte(x)` | `dessin` (sans photo), `rond` (en haut à droite), `l1` et `l2` (lignes du bas) |
| `page(x)`, `onglet(k)` | rangement de l'album : clé de page, et texte de son bouton |
| `cache(x)` | indice écrit sur une carte à trouver |
| `detail(x)` | facultatif : précision sous le nom quand on choisit en secret |
| `bonusCarte: true`, `fond` | placer la réponse sur une carte, au format de `CARTE` ou de `FRANCE` (tracé, cadre, point, encart) |
| `direct: true` | carte sans zoom : un toucher choisit, le bouton « C'est là ! » valide |
| `regle`, `montre(x)`, `indices(x)` | façon de jouer `drap` : une image s'affiche, il faut nommer ; trois indices |
| `groupe`, `choixGroupe` | plusieurs listes sous un seul bouton d'accueil (`groupe` = clé du thème principal), et leur nom dans « Que deviner ? » |
| `lieu(x)`, `point(x)` | endroit de la carte à toucher (sinon `x.id`), et place et texte du repère |
| `sansBonus: true` | pas de bonus carte dans la façon `drap`, qui montre déjà la réponse sur la carte |

2. Les couleurs : `body.montheme{--fond1…}`, sur le modèle de `body.pays`.
3. Une fiche à cartes a aussi `wiki` et `info`, et `nat` (codes de `NAT`, pour le drapeau et les couleurs). Sans `nat`, `carte(x)` donne `couleurs:[bandeau, bord]`. `cadre` (« 50% 50% ») centre les photos qui ne sont pas des portraits, `pays` change le mot « Pays » de la fiche. Modèles les plus simples à copier : `animaux`, `monuments`, `histoire`. L'onglet des questions sur les lettres doit s'appeler `Nom` : le conseil l'évite. Les `id` sont communs à tout l'album : les préfixer (`sport-…`). `ficheCarte(x, lignes)` dessine la révélation.
4. `monde`, `marque` et le clic sur `#cjeu` lisent `T().fond`. Seul `vueDe` (zoom) ne connaît que la carte du monde.

## 5. Contrôler
1. `npm run verifier` parcourt tout seul les thèmes de `TH`, mais il faut ajouter le nouveau fichier de données dans sa liste, et ses règles de forme.
2. Il signale les fiches que les questions ne départagent pas : ajouter une question qui les sépare.
3. Compléter `outils/test-partie.cjs` avec une partie du nouveau thème, lancer `npm run partie` et regarder les captures.
4. Augmenter le numéro dans `sw.js`.

## Particularités prévues
**Sportifs (fait).** Le robot ne suit que le foot. Questions stables (sport, pays, époque, titres olympiques, sport individuel ou collectif) à « dans quelle équipe en ce moment ? ».

**France (fait).** Trois listes dans un groupe : régions, départements, villes. Pour une ville, on touche son département. Paris et sa petite couronne ont un cadre agrandi (`loupe`).
