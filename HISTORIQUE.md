# Historique de la conversation d'origine (1er janvier 2027)
Le dépôt est public : les prénoms et âges des enfants ont été retirés. Les messages du propriétaire sont repris presque mot pour mot, les réponses sont résumées.

## 1. La demande
> Mes 2 garçons aiment bien jouer, chacun leur tour, à choisir un joueur de foot connu (récent ou légende du foot) et l'autre doit le deviner en posant le moins de questions possibles ("français ?", "joue dans un des 5 grands championnats européens ?", "légende ?", "attaquant ?" etc. : que des questions fermées, impératif). Peux-tu me faire une application à mettre sur ma Galaxy Tab 10 ? Avec si possible une photo du joueur après révélation. Pas plus de 3 suggestions de joueurs, sinon c'est perdu. Avec niveau de difficulté (joueur plus ou moins connu par ex.) et une thématique graphique autour du foot évidemment.
>
> Si c'est concluant, on pourra étendre ce jeu à d'autres thématiques (sportif connu par exemple), avec le graphisme / écran de fond qui s'adapte au thème. Ils aiment beaucoup aussi deviner des pays (questions réponses, ou drapeau) ; j'aimerais aussi, quand ils devinent un pays, qu'ils puissent le situer sur une carte du monde, avec la position et le nom de la capitale. Enfin, même chose avec les régions, départements et villes de France, mais ça viendra après.

## 2. Les points et les transferts
> Avec décompte des points pour chacun d'eux à chaque partie par ex. (ou autre, propose-moi des possibilités) ? Et mise à jour des transferts si possible aussi.

**Livré :** 241 joueurs en 3 niveaux, 196 pays, niveau réglable pour chaque enfant, trois façons de jouer (l'autre choisit, la tablette choisit, le drapeau), question libre à voix haute, match de 1 à 10 manches chacun, palmarès, placement sur la carte.

**Idées de score proposées, pas encore retenues :** une « saison » sur un mois, un bonus de difficulté, un point pour celui qui a choisi si l'autre ne trouve pas.

**Choix sur les données**
- Clubs actuels relevés sur Wikipédia le 1er janvier 2027. Champion du monde 2026 : Espagne. Ballon d'Or 2026 : Harry Kane.
- Pays : 193 membres de l'ONU + Vatican, Palestine, Kosovo. Capitale de la Guinée équatoriale : Ciudad de la Paz depuis janvier 2026.
- Une réponse qui se discute n'est pas comptée : la question est offerte.

## 3. Le dépôt, les transferts automatiques, les cartes
> GitHub "devine-qui" créé, mets en ligne. On bascule sur Claude Code, crée le projet et mets tout le nécessaire dedans (y compris l'historique de notre conversation), on continuera là-bas. Pour les transferts, je veux que ça se mette à jour sans intervention de quiconque, de manière transparente. Aucune possibilité d'avoir une photo (style carte Panini) ?
>
> Transfermarkt ou FootballDatabase, j'imagine, sont à jour.

**Livré :** robot qui lit Wikipédia chaque nuit, écran « Transferts » devenu un journal, album de cartes à débloquer, import de photos.

**Pourquoi pas Transfermarkt :** le site interdit la lecture automatique. Wikipédia a une API officielle prévue pour ça.

**Photos :** Claude n'intègre pas de photos de personnes réelles trouvées sur le web, ni en copie ni en lien. La carte affiche le maillot, et la famille ajoute ses propres photos, qui restent sur la tablette.

## 4. Reprise du projet
> Lis HISTORIQUE.md et on continue. Crée tous les documents et instructions nécessaires pour avancer efficacement. Le jeu est à destination de mes 2 grands et sera mis sur ma tablette.

**Livré :** feuille de route, mode d'emploi pour la tablette, mode d'emploi pour ajouter un thème, méthode de travail dans `CLAUDE.md`, contrôle automatique des fiches et des questions, test de partie utilisable sur Windows.

**Corrigé :** après plusieurs mises à jour, la tablette sans internet pouvait rouvrir une ancienne version du jeu.

## 5. Sauvegarde et joueurs identiques
> Améliore d'abord : sauvegarde du palmarès et question Iniesta/Xavi/Busquets, sans mise en ligne.

**Livré :** boutons « Sauvegarder » et « Restaurer » sur l'écran Palmarès, questions « Connu avec le numéro 8 ? » et « A gagné plusieurs Euros ? ».

**Choix :** la restauration remplace palmarès, album et réglages après confirmation, mais n'efface aucune photo dont la sauvegarde n'a pas de version.

## 6. Beaucoup plus de joueurs, photos et cartes
> Rajoute des anciens Lyonnais. Je veux beaucoup de joueurs, actuels comme légendes : listes des Ballons d'Or et des Golden Boy de ces dernières années, équipes « légendes » des jeux FC 26 et FC 25. Y a-t-il une possibilité de trouver des photos pour les cartes ?
>
> J'insiste pour les photos, il doit bien y avoir des banques d'images de portraits de joueurs libres de droit ?
>
> Fais en sorte que les cartes s'inspirent de la charte graphique des cartes Panini, et qu'elles aient toutes une cohérence graphique entre elles.

**Livré :** 154 joueurs de plus (395 au total), 394 photos, un seul modèle pour toutes les cartes.

**Photos :** la règle de la partie 3 est remplacée. Les photos viennent de Wikimedia Commons, sous licence libre, avec l'auteur et la licence sous la carte ouverte. Elles sont affichées depuis Commons, sans copie dans le dépôt. Les photos de la famille passent avant.

**Cartes :** l'esprit des vignettes de collection, sans le nom ni le logo Panini.

**Choix :** les légendes féminines de FC 25 et FC 26 ne sont pas dans le jeu, car les questions et les titres sont écrits pour le foot masculin. Le pied fort inconnu vaut « ? » : la question est offerte.

## 7. De 1 à 4 joueurs
> Mets en ligne. Propose aussi de choisir le nombre de joueurs : de 1 à 4.

**Livré :** la version de la partie 6 est en ligne. Ensuite, choix de 1 à 4 joueurs avant le match, avec un prénom et un niveau pour chacun.

**Choix :** à 3 ou 4, celui qui choisit le mystère change à chaque tour, pour que tout le monde joue avec tout le monde. Seul, la tablette choisit ou montre un drapeau, et le match ne compte ni victoire ni nul au palmarès.

## 8. Mise à jour bloquée sur la tablette
> Toujours 2 joueurs imposés malgré plusieurs redémarrages.

**Cause :** GitHub Pages laisse le navigateur garder les fichiers 10 minutes, et le jeu s'en contentait.

**Corrigé :** le jeu redemande toujours la dernière version, la cherche aussi quand on y revient, et se recharge seul sur l'accueil, jamais pendant un match. Le numéro de version est affiché en bas de l'accueil.

## 9. Préparer les thèmes suivants
> Tout semble bon, on passe à la suite.

**Livré :** le code ne suppose plus qu'il n'existe que le foot et les pays. Rien ne change à l'écran.

## 10. Thème « Sportifs connus »
> Sportifs connus, mais j'en veux plus, avec l'album également.

**Livré :** 391 sportifs dans 35 sports, leurs cartes avec photo, et un rayon à eux dans l'album, rangé par sport.

**Choix :** pas de footballeurs, ils ont déjà leur thème. Les championnes et champions sont mélangés, avec une question « Une femme ? ». Les médailles des Jeux paralympiques comptent comme celles des Jeux olympiques. « Champion du monde ? » est offerte pour le tennis, le golf et la voile au large, où la question n'a pas de sens.

## 11. Photos manquantes
> Y a-t-il un « Commons » dans d'autres langues ? Cherche aussi plus large pour la photo manquante du foot.

**Livré :** Abedi Pelé a sa photo. Commons est commun à toutes les langues ; la recherche a aussi porté sur une douzaine de Wikipédia et sur Openverse. Rien d'utilisable pour Summer McIntosh, Ariarne Titmus, Carole Montillet et Kauli Vaast : images supprimées de Commons, interdites de modification, ou sans visage visible.

Ensuite, avec l'accord du propriétaire : Kauli Vaast a une photo libre en action, sur sa vague. Le visage est petit, mais elle est plus parlante que le dessin. Pour les trois autres, pas de fonds d'écran « gratuits », dont les droits ne sont pas clairs : la famille peut mettre ses propres photos sur la tablette.

## 12. Thème « France » : les régions
> Thème France. Je commence par les régions, avec une carte de France à toucher.

**Livré :** les 18 régions. Trois façons de jouer : une région est en rouge et il faut la nommer, la tablette choisit, ou l'autre choisit. Bonus de 3 points pour toucher la bonne région.

**Choix :** les cinq régions d'outre-mer sont dans des encadrés, qui ne sont pas à la même échelle. Un toucher choisit la région, un bouton valide, pour éviter les erreurs de doigt. Une région ne revient pas juste après avoir été jouée. Pas de cartes dans l'album pour les régions.

## 13. Thème « France » : départements et villes
> Continue avec départements et villes (je veux chaque capitale de région et de département ainsi que les sous-préfectures, ces dernières étant au niveau difficile).

**Livré :** sous le même bouton « France », un choix entre régions, départements et villes. 101 départements et 334 villes, toutes celles de la liste INSEE de 2025.

**Choix :** villes faciles = capitales de région et préfectures de plus de 100 000 habitants ; moyennes = les autres préfectures ; difficiles = les sous-préfectures. Le niveau difficile mélange aussi des préfectures moyennes, comme dans les autres thèmes. Pour le bonus, on touche le département de la ville, pas la ville elle-même, trop petite pour un doigt.

## 14. Cartes, fonds, bonus, périodes et vérification (version 10)
> La carte des villes est trop petite. Mettre d'office ce qui est hors métropole un niveau plus dur. Que le fond s'adapte au jeu. Vérifie tout ce que tu as écrit de mémoire.

> Points pour celui qui choisit : non. Bonus de difficulté : oui, avec explication. Saison : non, mais pouvoir mettre fin à une période en gardant une trace des scores.

> J'ai voulu importer les 3 photos, il me dit qu'elle se nomme « 1000000943.jpg » alors que ce n'est pas le cas.

**Livré :** cartes de France en pleine hauteur, outre-mer dans un bloc séparé ; un fond et des jetons par jeu ; bonus de +2 ou +4 ; périodes du palmarès ; quand le nom d'une photo ne dit rien, le jeu propose la liste des cartes sans photo. Une photo déjà en place ne se change que sur une carte gagnée.

**Corrigé après vérification :** le Sri Lanka n'était pas compté avec un voisin terrestre ; superficie du Vatican ; pointures, dates et formules trop affirmatives dans quelques anecdotes ; pied fort de plusieurs joueurs.

**Choix :** quand les sources se contredisent, la question est offerte : couleurs de détails d'armoiries sur les drapeaux, langues de travail, joueurs parfois dits ambidextres, Ligue des champions de Patrick Vieira et de João Cancelo, partis en cours de saison.

## 15. Conseil, trois nouveaux thèmes et aide (version 11)
> Pour les sports on reste comme ça finalement. Conseil d'après-match : ça me plaît, vas-y. Animaux, monuments, personnages historiques : ok, avec des cartes également. Pas de truc trop difficile, que de la culture générale adaptée à des enfants.

> Et peut-être un petit menu « comment jouer » avec des explications sur les jeux, les systèmes de points, de sauvegarde, etc. sur la page d'accueil ?

**Livré :** après chaque réponse, le jeu dit quelle question a été la plus utile et laquelle aurait le plus aidé ; 111 animaux, 80 monuments et 109 personnages avec leurs cartes ; « Comment jouer ? » sur l'accueil.

**Choix :** le conseil retient la question qui partage le mieux les réponses restantes, pas un coup de chance, et évite les questions sur les lettres du nom. Les dictateurs du XXe siècle et les fondateurs de religions ne sont pas dans le jeu. Quand une date, un lieu ou une habitude se discute, la question est offerte. Les personnages portent le drapeau du pays d'aujourd'hui.

> Vérifie tout ce que tu as fait de mémoire puis mets en ligne l'ensemble.

**Corrigé après vérification :** poids de plusieurs animaux, vie en groupe et activité la nuit, continents où ils vivent (phoque, morse, lézard, grenouille…), plusieurs anecdotes. Quelques rôles et morts de personnages deviennent des questions offertes. La photo de la Petite Sirène reste absente : les images des banques payantes ne sont pas libres, et la statue est protégée jusqu'à la fin de 2029.
