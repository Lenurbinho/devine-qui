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
1. Une entrée dans `TH` : `nom`, `un`, `le`, `liste`, `q`, `modes`, et le mode par défaut dans `R.mode`.
   Attention : `R` est relu depuis la tablette avec `Object.assign`, qui remplace `mode` en entier. Une tablette déjà utilisée n'aura donc pas le nouveau mode : fusionner `mode` séparément.
2. Les couleurs : `body.montheme{--fond1…}`, sur le modèle de `body.pays`.
3. Un bouton sur l'écran `accueil`.
4. Remplacer les tests en dur. Le code ne connaît que deux thèmes, et tout ce qui n'est pas « foot » est souvent traité comme « pays ». À reprendre :

| Endroit | Ce qui est en dur |
|---|---|
| `E.accueil` | les deux boutons de thème |
| `E.reglages` | le bonus carte, réservé à `pays` |
| `E.choix` | le drapeau de la vignette |
| `E.revele` | la fiche : `foot`, sinon pays |
| `E.album`, `A.vignette`, import de photos | `TH.foot` seulement |
| `dessine` | la classe de `body`, la carte à la révélation |
| `filtre` | le drapeau affiché quand `nat` est absent |
| `finManche` | l'album pour `foot`, la carte pour `pays` |
| `monde`, `vueDe`, `marque`, clic sur `#cjeu` | la carte `CARTE` du monde |

Le plus propre est de donner ces comportements au thème (`album`, `carte`, `vignette(x)`, `fiche(x)`), puis de vérifier que foot et pays n'ont pas changé **avant** d'ajouter le nouveau.

## 5. Contrôler
1. `npm run verifier` parcourt tout seul les thèmes de `TH`, mais il faut ajouter le nouveau fichier de données dans sa liste, et ses règles de forme.
2. Il signale les fiches que les questions ne départagent pas : ajouter une question qui les sépare.
3. Compléter `outils/test-partie.cjs` avec une partie du nouveau thème, lancer `npm run partie` et regarder les captures.
4. Augmenter le numéro dans `sw.js`.

## Particularités prévues
**Sportifs.** Le robot ne suit que le foot. Préférer des questions stables (sport, pays, époque, titres olympiques, sport individuel ou collectif) à « dans quelle équipe en ce moment ? ».

**France.** Régions, puis départements, puis villes : trois listes, une seule carte. La carte du monde est trop grossière : il faut un fond de France séparé (contours IGN Admin Express, licence ouverte), avec l'outre-mer en encarts. Le bonus carte fonctionne déjà avec le principe « tracé, cadre, point ».
