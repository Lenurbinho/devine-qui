// Animaux : une ligne par animal.
// nom|classe|niveau|poids en kg d'un adulte|régime|où|traits|dessin|anecdote|page Wikipédia (si différente du nom)
// classe : M mammifère, O oiseau, R reptile, A amphibien, P poisson, I insecte, L araignée ou scorpion, K crustacé, Q mollusque, Z autre
// régime : H plantes, C autres animaux, O les deux
// où (à l'état sauvage, aujourd'hui ou autrefois) : F France métropolitaine, A Afrique, S Asie, N Amérique du Nord, U Amérique du Sud, O Océanie, P régions polaires ; D élevé ou gardé par les humains
// traits : v vole ; e passe beaucoup de temps dans l'eau ; m mer ; r rivière ou lac ; f félin ; k famille du chien ; s singe ; o rongeur ; c cornes ou bois ; t rayures ou taches ; q carapace ou coquille ;
//          u défenses ou trompe ; n actif surtout la nuit ; h hiberne ; g grimpe aux arbres ; d peut tuer un humain ; x disparu ; j désert ; i montagne ; z forêt ; w savane ; a ferme ; G vit en groupe ; y se déplace en sautant ; l longues oreilles ;
//          un chiffre = nombre de pattes si ce n'est pas celui de la classe (9 = discutable)
// « ? » juste après une lettre : la réponse se discute, la question est offerte.
window.ANIMAUX_TXT=`
Lion|M|1|190|C|AS?|fwGn?dg?|🦁|Son rugissement s’entend à plusieurs kilomètres.
Tigre|M|1|200|C|S|ftzn?e?d|🐯|C’est le plus grand des félins, et il aime nager.
Éléphant|M|1|5000|H|AS|uGwz?d?l|🐘|C’est le plus gros animal terrestre.
Girafe|M|1|1000|H|A|twGc?|🦒|C’est l’animal le plus haut du monde : jusqu’à plus de 5 mètres.
Zèbre|M|1|300|H|A|twG|🦓|Chaque zèbre a des rayures différentes, comme nos empreintes digitales.
Chimpanzé|M|2|45|O|A|sgzG9|🐒|Il sait se servir de brindilles comme d’outils pour attraper des insectes.
Gorille|M|1|160|H|A|sg?zG9d?|🦍|C’est le plus grand de tous les singes.
Orang-outan|M|2|70|O?|S|sgz9|🦧|Son nom veut dire « homme de la forêt » en malais.
Hippopotame|M|1|1500|H|A|eru?n?wGd|🦛|Il passe ses journées dans l’eau et sort brouter la nuit.
Rhinocéros|M|1|2000|H|AS|cwz?dn?G?|🦏|Sa corne est faite de kératine, comme nos ongles.
Guépard|M|1|50|C|AS?|ftwg?|🐆|C’est le plus rapide des animaux terrestres : environ 110 km/h.
Léopard|M|2|70|C|AS|ftgn?wzd|🐆|Il hisse ses proies dans les arbres pour les manger tranquille.
Jaguar|M|3|90|C|UN?|ftg?ze?dn?|🐆|C’est le plus gros félin d’Amérique.
Panthère des neiges|M|3|45|C|S|fti|🐆|Sa longue queue l’aide à garder l’équilibre dans les rochers.
Lynx|M|3|25|C|FSN|ft?zn?g|🐈|On le reconnaît aux petits pinceaux de poils noirs au bout de ses oreilles.
Hyène|M|2|55|C|AS?|t?wn?G?|🐕|La hyène tachetée pousse des cris qui ressemblent à un rire.
Loup|M|1|40|C|FSNP?|kzi?Gn?d?|🐺|Il vit en meute. En France, il est revenu tout seul dans les Alpes en 1992.|Loup gris
Renard|M|1|7|O|FA?SNO?|kzng?G?|🦊|Il peut entendre une souris bouger sous la neige.|Renard roux
Chien|M|1|20?|O|D|kt?|🐶|Il descend du loup : c’est le premier animal domestiqué par les humains.
Chat|M|1|4|C|D|fgt?n?G?|🐱|Ses moustaches l’aident à se repérer dans le noir.
Vache|M|1|650|H|D|ac?Gt?|🐮|Son estomac a quatre poches et elle rumine son herbe.
Cochon|M|1|150|O|D|aG?l?|🐷|Il se roule dans la boue pour se rafraîchir.
Mouton|M|1|70|H|D|ac?G|🐑|Sa laine pousse toute l’année : il faut le tondre.
Chèvre|M|1|60|H|D|acGi?|🐐|Ses pupilles sont des rectangles couchés.|Chèvre domestique
Cheval|M|1|500|H|D|aG?|🐴|Il peut dormir debout.
Âne|M|1|200|H|D|alG|🫏|Le petit de l’âne et de la jument s’appelle le mulet.|Âne commun
Lapin|M|1|2|H|FDA?N?U?O|a?lyG?n?|🐰|Ses dents poussent toute sa vie.|Lapin de garenne
Lièvre|M|3|4|H|FSA?N?|lynG?|🐇|Contrairement au lapin, il ne creuse pas de terrier.|Lièvre d'Europe
Souris|M|1|0.02|O|D?FASNUO|on|🐭|Ses incisives ne s’arrêtent jamais de pousser.|Souris grise
Écureuil|M|1|0.3|H?|FSA?NU?|ogz|🐿️|Il enterre des noisettes et oublie une partie de ses cachettes.|Écureuil roux
Marmotte|M|2|5|H?|FS?N?|ohiG|🦫|Elle dort environ six mois par an.|Marmotte des Alpes
Castor|M|1|20|H|FSN|oerz?n|🦫|Il construit des barrages avec des branches.|Castor d'Europe
Hamster|M|1|0.1|O|DF?S|onh?|🐹|Il transporte ses graines dans ses joues.
Cochon d’Inde|M|2|0.9|H|D|ot?Gn?|🐹|Malgré son nom, il vient d’Amérique du Sud.|Cochon d'Inde
Hérisson|M|1|0.9|O|FA?S?|nh|🦔|En danger, il se roule en boule : il porte environ 5 000 piquants.|Hérisson commun
Chauve-souris|M|1|0.02|C?|FASNUO|vn9hG|🦇|C’est le seul mammifère qui vole vraiment.|Chiroptera
Ours brun|M|1|250|O|FSN|hz?g?id|🐻|Il y en a une centaine dans les Pyrénées.
Ours polaire|M|1|450|C|PN|e?m?d|🐻‍❄️|Sous sa fourrure blanche, sa peau est noire.
Panda géant|M|1|100|H|S|gzi|🐼|Il passe une bonne partie de sa journée à manger du bambou.
Sanglier|M|1|90|O|FSA?N?U?|zunG?d?|🐗|Ses petits, les marcassins, ont le pelage rayé.
Cerf|M|1|180|H|FSN?|czn?G|🦌|Ses bois tombent et repoussent chaque année.|Cerf élaphe
Renne|M|2|150|H|PSND?|cG|🦌|C’est le seul cervidé dont la femelle porte aussi des bois.|Renne
Bison|M|2|700|H|NF?|cGd?|🦬|Il peut courir à plus de 50 km/h malgré son poids.
Chamois|M|3|40|H|FS?|ciGn?|🐐|Ses sabots lui permettent de courir sur les rochers. Dans les Pyrénées, son cousin s’appelle l’isard.
Blaireau|M|3|12|O|FSN?|tnzh?G?|🦡|Il creuse de grands terriers, et il est très propre.|Blaireau européen
Taupe|M|2|0.1|C|FS?N?||🐾|Elle creuse des galeries avec ses pattes en forme de pelle.|Taupe d'Europe
Dromadaire|M|1|500|H|DO?|jG|🐪|Il a une seule bosse, remplie de graisse et non d’eau.
Chameau|M|1|600|H|DS?|jG|🐫|Il a deux bosses, et résiste au froid comme à la chaleur.|Chameau de Bactriane
Lama|M|2|150|H|D|iG|🦙|Quand il est fâché, il crache.|Lama (animal)
Kangourou|M|1|60|H|O|y9Gn|🦘|La mère porte son petit dans sa poche.
Koala|M|1|9|H|O|gzn|🐨|Il dort jusqu’à vingt heures par jour et mange des feuilles d’eucalyptus.
Ornithorynque|M|3|1.5|C|O|ern|🦆|C’est un mammifère, mais il pond des œufs et a un bec de canard.
Paresseux|M|2|5|H|UN?|gzn?|🦥|Il est si lent que des algues poussent dans ses poils.|Folivora
Suricate|M|2|0.7|C|A|jG|🦡|Un guetteur debout surveille pendant que les autres mangent.
Dauphin|M|1|300|C|FASNUO|em0G|🐬|Il respire de l’air, comme nous, et doit remonter à la surface.|Grand dauphin
Orque|M|1|5000|C|FASNUOP|emt0G|🐋|C’est le plus grand des dauphins.
Baleine bleue|M|1|130000|C|FASNUOP|em0|🐋|C’est le plus gros animal qui ait jamais vécu sur Terre.
Phoque|M|1|100?|C|FPA?S?NU?O?|em0G?|🦭|Il dort sur les plages ou sur la glace, mais chasse dans l’eau.|Phocidae
Morse|M|2|1000|C|PSN|em0ud?G|🦭|Ses deux longues défenses l’aident à se hisser sur la glace.|Morse (animal)
Loutre|M|3|8|C|FSA?N?U?|ern?|🦦|Sa fourrure est si épaisse que l’eau ne touche pas sa peau.|Loutre d'Europe
Aigle royal|O|1|4.5|C|FSNA?|vi|🦅|Sa vue est si perçante qu’il repère ses proies de très loin.
Hibou|O|1|0.3|C|FSAN|vnz|🦉|On le distingue de la chouette grâce à ses aigrettes, deux touffes de plumes sur la tête.|Hibou moyen-duc
Perroquet|O|1|0.5|H|ASUOD?|vgzG|🦜|Certains savent imiter la voix humaine.|Psittacidae
Pigeon|O|1|0.3|H?|FASNUO|vG|🐦|Il retrouve son chemin sur des centaines de kilomètres.|Pigeon biset
Poule|O|1|2.5|O|D|av?G|🐔|Les meilleures pondeuses donnent environ 300 œufs par an.
Canard|O|1|1.1|O|FASNDU?O?|vera?G|🦆|Son plumage est imperméable.|Canard colvert
Cygne|O|2|11|H|FSN?O?|verG?|🦢|C’est l’un des oiseaux volants les plus lourds.|Cygne tuberculé
Paon|O|2|5|O|SD|v?|🦚|Seul le mâle fait la roue avec ses longues plumes.|Paon bleu
Autruche|O|1|120|O?|AD?|wj?d?G|🪶|C’est le plus gros oiseau du monde. Elle ne vole pas mais court à 70 km/h.|Autruche d'Afrique
Manchot empereur|O|1|30|C|P|emGt?|🐧|Le mâle garde l’œuf au chaud sur ses pattes, en plein hiver.
Flamant rose|O|1|3|O|FASU?|ve?rG|🦩|Sa couleur rose vient des petites crevettes et des algues qu’il mange.
Cigogne|O|2|3.5|C|FAS|vG?|🐦|Elle construit d’énormes nids sur les toits, en Alsace par exemple.|Cigogne blanche
Mouette|O|2|0.3|O|FSA?N?|vm?G|🕊️|Elle est plus petite que le goéland.|Mouette rieuse
Moineau|O|2|0.03|O|FASNUO|vG|🐦|Il vit tout près des humains, dans les villes et les villages.|Moineau domestique
Toucan|O|3|0.6|O|UN?|vzG?|🦜|Son bec énorme est très léger.|Toucan toco
Colibri|O|2|0.004|O?|NU|v|🐦|C’est le seul oiseau capable de voler en arrière.|Trochilidae
Crocodile|R|1|400|C|ASO?N?U?|erdt?|🐊|Il avale des pierres, qui restent dans son estomac.|Crocodile du Nil
Tortue|R|1|5?|O?|FASNUOD?|qe?m?|🐢|Certaines tortues vivent plus de cent ans.
Cobra|R|2|4|C|AS|0d|🐍|Il gonfle son cou quand il se sent menacé.
Python|R|2|30?|C|ASO|0td?e?g?|🐍|Il n’a pas de venin : il serre ses proies très fort.|Python (genre)
Lézard|R|1|0.01|C|FASNUO|g?t?h?|🦎|Il peut perdre sa queue pour s’échapper, et elle repousse.|Lézard des murailles
Caméléon|R|1|0.1|C|AS?|gz|🦎|Ses yeux bougent chacun de leur côté.|Chamaeleonidae
Grenouille|A|1|0.02|C|FASNUO|eryG?h?|🐸|Le têtard perd sa queue en devenant grenouille.
Salamandre|A|3|0.04|C|FA?S?N?|tnhz|🦎|Sa peau noire et jaune prévient qu’elle est toxique.|Salamandre tachetée
Requin blanc|P|1|1000|C|FAS?NOU|emd|🦈|Il a plusieurs rangées de dents, qui se remplacent sans arrêt.|Grand requin blanc
Poisson-clown|P|1|0.1|O|SOA?|emt|🐠|Il vit à l’abri dans les tentacules des anémones de mer.|Amphiprioninae
Poisson rouge|P|1|0.1|O|D|er?G|🐟|Bien soigné, il peut vivre plus de vingt ans.
Saumon|P|2|5|C|FNS?|emrt?|🐟|Il remonte la rivière où il est né pour y pondre.|Saumon atlantique
Hippocampe|P|2|0.01|C|FSONUA|em|🐠|C’est le mâle qui porte les œufs dans sa poche.|Hippocampe (poisson)
Espadon|P|3|150|C|FASNUO|emn?|🐟|Son long rostre en forme d’épée peut mesurer plus d’un mètre.
Abeille|I|1|0.0001|H|FADS?N?U?O?|vtGd?|🐝|Elle danse pour indiquer aux autres où sont les fleurs.|Abeille européenne
Papillon|I|1|0.001|H|FASNUO|vt?n?|🦋|Avant de voler, c’était une chenille.|Lépidoptère
Fourmi|I|1|0.00001|O|FASNUO|Gv?|🐜|Elle porte des charges bien plus lourdes qu’elle.
Coccinelle|I|1|0.0001|C|FASNUO|vth|🐞|Les jardiniers l’aiment : elle dévore les pucerons.|Coccinellidae
Moustique|I|1|0.00001|H?|FASNUOP?|vn?d?|🦟|Seule la femelle pique.
Libellule|I|3|0.001|C|FASNUO|vt?r|🪰|Elle peut voler sur place, comme un hélicoptère.|Anisoptera
Sauterelle|I|2|0.003|O?|FASNUO|v?y|🦗|Elle chante en frottant ses ailes l’une contre l’autre.|Sauterelle (insecte)
Araignée|L|1|0.001|C|FASNUO|n?d?|🕷️|Son fil de soie est, à poids égal, plus résistant que l’acier.
Scorpion|L|2|0.03|C|FASNUO|nj?d|🦂|Il porte son venin au bout de la queue.|Scorpiones
Crabe|K|1|0.5|O|FASNUO|emq|🦀|Il marche le plus souvent de côté.|Brachyura
Homard|K|3|1|O?|FN?|emqn|🦞|Bleu dans la mer, il devient rouge à la cuisson.|Homard européen
Escargot|Q|1|0.025|H|FA?S?N?U?O?|qn?h?|🐌|Il avance grâce à sa bave, et possède des milliers de dents minuscules.|Helix pomatia
Pieuvre|Q|1|5|C|FASNUO|em0n?|🐙|Elle a trois cœurs et huit bras.
Méduse|Z|2|1?|C|FASNUO|em0d?G?|🪼|Elle n’a pas de cœur, et pas de vrai cerveau non plus.|Méduse (animal)
Étoile de mer|Z|2|0.1|C|FASNUO|em0n?|⭐|Si elle perd un bras, il repousse.
Tyrannosaure|R|1|8000|C|N|x2d?G?|🦖|Ses plus grandes dents mesuraient presque vingt centimètres, mais ses bras étaient minuscules.|Tyrannosaurus
Tricératops|R|2|7000|H|N|xcG?|🦕|Son nom veut dire « face à trois cornes ».|Triceratops
Diplodocus|R|2|13000|H|N|xG?|🦕|Il mesurait environ 25 mètres de long, surtout du cou et de la queue.
Vélociraptor|R|2|15|C|S|x2G?n?|🦖|En vrai, il était grand comme un dindon et couvert de plumes.|Velociraptor
Mammouth|M|1|6000|H|FSNP?|xuG|🦣|Les hommes préhistoriques le dessinaient dans les grottes.|Mammouth laineux
Dodo|O|3|10|H|A|xz?|🦤|Cet oiseau de l’île Maurice ne savait pas voler. Il a disparu au XVIIe siècle.|Dodo (oiseau)
`;
