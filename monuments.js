// Monuments : une ligne par monument ou grand site construit par les humains.
// nom|pays (code de NAT)|ville ou région|niveau|année du début des travaux (négatif = avant J.-C., « ? » après = date discutée)|hauteur en mètres (vide = sans intérêt ou discutée)|genre|traits|dessin|anecdote|page Wikipédia
// genre : T tour ou gratte-ciel, R religieux, C château ou palais, P pont, S statue, M musée, B tombeau, A arène, stade ou théâtre, F remparts ou fortification, V ancienne ville ou ancien site, Q arc, porte ou place, H autre
// traits : c dans la capitale du pays ; m surtout en métal ; r en ruine ; e au bord de l'eau ou sur une île ; i à la montagne ; d dans un désert ; x disparu ; h un roi ou une reine y a habité ; t on peut monter en haut ou marcher dessus ;
// w merveille du monde antique.
// « ? » après une lettre : la réponse se discute, la question est offerte.
window.MONUMENTS_TXT=`
Tour Eiffel|fr|Paris|1|1887|330|T|cmte?|🗼|Construite pour l’Exposition universelle de 1889, elle devait être démontée au bout de vingt ans.
Arc de Triomphe|fr|Paris|1|1806|50|Q|ct|🏛️|Napoléon l’a commandé après la victoire d’Austerlitz. La flamme du Soldat inconnu y est ravivée chaque soir.|Arc de triomphe de l'Étoile
Notre-Dame de Paris|fr|Paris|1|1163|96|R|cte|⛪|Un incendie a détruit sa flèche en 2019. Elle a rouvert en décembre 2024.|Cathédrale Notre-Dame de Paris
Sacré-Cœur|fr|Paris|1|1875|83|R|ct|⛪|Il se dresse en haut de la butte Montmartre.|Basilique du Sacré-Cœur de Montmartre
Musée du Louvre|fr|Paris|1|1190?||MC|che?|🖼️|C’est là que se trouve la Joconde. Avant d’être un musée, c’était le palais des rois.
Panthéon de Paris|fr|Paris|2|1758?|84|BR?|ct|🏛️|Victor Hugo, Marie Curie et Simone Veil y reposent.|Panthéon (Paris)
Hôtel des Invalides|fr|Paris|2|1671?|107|BMR?|c|🏛️|Le tombeau de Napoléon se trouve sous son dôme doré.|Hôtel des Invalides
Centre Pompidou|fr|Paris|2|1971|42|M|cmt|🎨|Ses tuyaux de couleur sont à l’extérieur : bleu pour l’air, vert pour l’eau, jaune pour l’électricité.
Stade de France|fr|Saint-Denis|1|1995|42|A|m?|🏟️|La France y a gagné la finale de la Coupe du monde de football 1998.
Château de Versailles|fr|Versailles|1|1623||CM?|h|🏰|Louis XIV en a fait le plus célèbre palais d’Europe. Sa galerie des Glaces compte 357 miroirs.
Château de Chambord|fr|Loir-et-Cher|1|1519|56|C|hte?|🏰|Deux personnes peuvent emprunter son escalier à double vis sans jamais se croiser.
Château de Chenonceau|fr|Indre-et-Loire|2|1513||CP?|eh?|🏰|Une partie du château est construite sur un pont, au-dessus du Cher.
Mont-Saint-Michel|fr|Manche|1|1023?|157|RF?|et|⛪|À marée haute, la mer peut entourer ce rocher et son abbaye.|Abbaye du Mont-Saint-Michel
Pont du Gard|fr|Gard|1|50?|49|P|et?|🌉|Les Romains l’ont construit pour amener l’eau jusqu’à Nîmes.
Arènes de Nîmes|fr|Nîmes|2|90?|21|A|t|🏟️|Des gladiateurs y combattaient devant plus de 20 000 spectateurs.
Cité de Carcassonne|fr|Carcassonne|1|||F|t|🏰|Elle possède 52 tours et deux enceintes.
Palais des papes|fr|Avignon|2|1335||CR?|t|🏰|Des papes ont habité à Avignon au XIVe siècle, à la place de Rome.|Palais des papes d'Avignon
Pont d’Avignon|fr|Avignon|2|1177||P|er?t|🌉|Il ne lui reste que 4 arches sur 22, et une chanson célèbre.|Pont Saint-Bénézet
Viaduc de Millau|fr|Aveyron|1|2001|343|P|m?e?t?|🌉|Son point le plus haut dépasse le sommet de la tour Eiffel.
Alignements de Carnac|fr|Morbihan|2|-4500?||V|e?r?|🪨|Près de 3 000 pierres dressées y sont rangées en lignes depuis la Préhistoire.
Grotte de Lascaux|fr|Dordogne|2|||V||🦬|Quatre adolescents ont découvert ses peintures préhistoriques en 1940.
Basilique de Fourvière|fr|Lyon|2|1872||R|t|⛪|Du haut de sa colline, elle domine tout Lyon.|Basilique Notre-Dame de Fourvière
Notre-Dame de la Garde|fr|Marseille|2|1853||R|te?|⛪|Les Marseillais l’appellent « la Bonne Mère ».|Basilique Notre-Dame-de-la-Garde
Cathédrale de Strasbourg|fr|Strasbourg|2|1176?|142|R|t|⛪|Elle a été le plus haut édifice du monde pendant plus de deux siècles.|Cathédrale Notre-Dame de Strasbourg
Cathédrale de Reims|fr|Reims|2|1211|87|R|t?|⛪|Presque tous les rois de France y ont été sacrés.|Cathédrale Notre-Dame de Reims
Fort Boyard|fr|Charente-Maritime|1|1804||F|et|🏰|Ce fort posé dans la mer est devenu le décor d’un jeu télévisé.|Fort Boyard (monument)
Château du Haut-Kœnigsbourg|fr|Bas-Rhin|3|1147?||CF|it|🏰|Il a été reconstruit pour l’empereur d’Allemagne, quand l’Alsace était allemande.
Atomium|be|Bruxelles|2|1956|102|H|cmt|⚛️|Ses neuf boules représentent un cristal de fer agrandi 165 milliards de fois.
Manneken-Pis|be|Bruxelles|2|1619|0.6|S|cm|⛲|Cette petite statue d’enfant qui fait pipi possède plus de mille costumes.
Big Ben|en|Londres|1|1843|96|T|cet|🕰️|Big Ben est en fait le nom de la grosse cloche, à l’intérieur de la tour.
Tower Bridge|en|Londres|2|1886|65|P|cem?t|🌉|Son tablier se lève pour laisser passer les grands bateaux.
Palais de Buckingham|en|Londres|1|1703||C|ch|💂|C’est la résidence officielle du roi à Londres.
Tour de Londres|en|Londres|2|1078?||FCM?|ceht|🏰|Les joyaux de la Couronne y sont gardés.
London Eye|en|Londres|2|1998|135|H|cmet|🎡|Cette grande roue fait un tour en une demi-heure environ.
Stonehenge|en|Wiltshire|1|-3000?|7|V|r|🪨|Personne ne sait vraiment à quoi servait ce cercle de pierres géantes.
Colisée|it|Rome|1|70|48|A|crt|🏟️|Il pouvait accueillir au moins 50 000 spectateurs, venus voir les gladiateurs.
Tour de Pise|it|Pise|1|1173|56|TR?|t|🗼|Elle a commencé à pencher pendant sa construction, à cause du sol trop mou.
Fontaine de Trevi|it|Rome|2|1732|26|H|c|⛲|La tradition veut qu’on y jette une pièce pour être sûr de revenir à Rome.
Pompéi|it|près de Naples|1|||V|re?t?|🌋|L’éruption du Vésuve a enseveli cette ville romaine en l’an 79.
Basilique Saint-Pierre|va|Vatican|2|1506|136|R|ct|⛪|C’est la plus grande église du monde. Michel-Ange a dessiné son dôme.
Sagrada Família|es|Barcelone|1|1882||R|t|⛪|Sa construction a commencé en 1882 et n’est toujours pas complètement finie.
Alhambra|es|Grenade|3|1238||CF|ht|🏰|Son nom arabe veut dire « la rouge », comme la couleur de ses murs.|Alhambra (Grenade)
Tour de Belém|pt|Lisbonne|3|1514|30|TF|cet|🏰|Elle surveillait l’entrée du port d’où partaient les grands explorateurs.
Porte de Brandebourg|de|Berlin|2|1788|26|Q|c|🏛️|Elle est devenue le symbole de l’Allemagne réunie après la chute du Mur.
Mur de Berlin|de|Berlin|1|1961|3.6|F|cr?|🧱|Il a coupé la ville en deux pendant 28 ans, jusqu’au 9 novembre 1989.
Château de Neuschwanstein|de|Bavière|2|1869|65|C|iht|🏰|Il a inspiré le château de la Belle au bois dormant de Disneyland.
Parthénon|gr|Athènes|1|-447|14|R|cri?|🏛️|Ce temple était dédié à Athéna, la déesse protectrice de la ville.
Place Rouge|rus|Moscou|3|||Q|ct?|🏛️|Elle se trouve juste à côté du Kremlin.
Cathédrale Saint-Basile|rus|Moscou|2|1555|65|R|c|⛪|Ses bulbes colorés sont tous différents.|Cathédrale Saint-Basile-le-Bienheureux de Moscou
Sainte-Sophie|tr|Istanbul|2|532|55|RM?|e?|🕌|Elle a été une église, puis une mosquée, puis un musée, et de nouveau une mosquée.|Sainte-Sophie (Istanbul)
Petite Sirène|dk|Copenhague|2|1909|1.25|S|cem|🧜‍♀️|Elle rappelle le conte d’Andersen.|La Petite Sirène (Copenhague)
Pyramide de Khéops|eg|Gizeh|1|-2560?|139|B|dw|🔺|C’est la seule des Sept Merveilles du monde antique encore debout.
Sphinx de Gizeh|eg|Gizeh|1|-2500?|20|S|dr?|🦁|Il a un corps de lion et une tête d’homme.
Abou Simbel|eg|Nubie|3|-1260?|33|RS|de|🏛️|On l’a découpé et remonté plus haut pour le sauver des eaux d’un barrage.|Temples d'Abou Simbel
Vallée des Rois|eg|Louxor|2|||B|d|⚱️|C’est là qu’on a trouvé le tombeau de Toutânkhamon en 1922.
Phare d’Alexandrie|eg|Alexandrie|2|-299?||T|exr?w|🗼|Cette merveille du monde antique a été détruite par des tremblements de terre.
Grande Muraille|cn|nord de la Chine|1|||F|i?tr?d?|🧱|Elle s’étend sur des milliers de kilomètres. Contrairement à la légende, on ne la voit pas à l’œil nu depuis la Lune.|Grande Muraille
Cité interdite|cn|Pékin|2|1406||CM|ch|🏯|Seuls l’empereur, sa famille et ses serviteurs pouvaient y vivre.
Armée de terre cuite|cn|Xi’an|2|||BS||🏺|Des milliers de soldats grandeur nature gardent le tombeau du premier empereur de Chine.|Mausolée de l'empereur Qin
Taj Mahal|in|Agra|1|1631|73|B|e?|🕌|Un empereur l’a fait construire pour sa femme disparue.
Pétra|jo|sud de la Jordanie|2|||VB?|dri?|🏜️|Cette ville est taillée dans la roche rose.
Burj Khalifa|ae|Dubaï|1|2004|828|T|td?|🏙️|C’est la plus haute tour du monde depuis 2010.
Angkor Vat|kh|Angkor|3|1120?|65|R|te?|🛕|On voit ce temple sur le drapeau du Cambodge.
Tours Petronas|my|Kuala Lumpur|3|1992|452|T|cm?t|🏙️|Un pont relie les deux tours jumelles au 41e étage.
Statue de la Liberté|us|New York|1|1876|93|S|met|🗽|C’est un cadeau de la France. Gustave Eiffel a conçu son squelette de métal.
Empire State Building|us|New York|1|1930?|443|T|m?t|🏙️|Dans un film célèbre, King Kong grimpe à son sommet.
Golden Gate Bridge|us|San Francisco|1|1933|227|P|met|🌉|Il est peint en « orange international », pour qu’on le voie dans le brouillard.|Golden Gate Bridge
Mont Rushmore|us|Dakota du Sud|2|1927|18|S|i|🗿|Quatre présidents américains y sont sculptés : Washington, Jefferson, Roosevelt et Lincoln.
Maison-Blanche|us|Washington|1|1792||C|c|🏛️|C’est là que vit et travaille le président des États-Unis.
Panneau Hollywood|us|Los Angeles|2|1923|14|H|mi?|🎬|À l’origine, c’était une publicité pour vendre des maisons.|Panneau Hollywood
World Trade Center|us|New York|3|1968|417|T|mxte?|🏙️|Ses tours jumelles ont été détruites par l’attentat du 11 septembre 2001.
Tour CN|ca|Toronto|3|1973|553|T|te?|🗼|Elle a été la plus haute tour du monde pendant plus de trente ans.
Christ Rédempteur|br|Rio de Janeiro|1|1922|38|SR?|it|✝️|Ses bras écartés mesurent 28 mètres d’un bout à l’autre.|Statue du Christ Rédempteur
Machu Picchu|pe|près de Cuzco|1|1450?||V|ir|⛰️|Cette ville inca est perchée dans les Andes, à plus de 2 400 mètres d’altitude.
Chichén Itzá|mx|Yucatán|2|||VR|r|🛕|Les Mayas y avaient construit une pyramide de 365 marches, comme les jours de l’année.
Statues de l’île de Pâques|cl|île de Pâques|1|1250?|4|SV?|e|🗿|Il y en a presque 900. On les appelle des moaïs.|Moaï
Opéra de Sydney|au|Sydney|1|1959|65|A|e|🎭|Son toit fait penser à des voiles de bateau ou à des coquillages.
Temple d’Artémis|tr|Éphèse|3|-560?||R|xrw|🏛️|Cette merveille du monde antique a été brûlée par un homme qui voulait devenir célèbre.|Temple d'Artémis à Éphèse
Colosse de Rhodes|gr|Rhodes|2|-292?||S|xmew|🗿|Cette statue géante du dieu Soleil est tombée pendant un tremblement de terre.
Acropole d’Athènes|gr|Athènes|2|||VR|cri?t|🏛️|Son nom veut dire « ville haute ».|Acropole d'Athènes
`;
