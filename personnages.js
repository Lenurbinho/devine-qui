// Personnages historiques : une ligne par personne. Pas de dictateur du XXe siècle ni de fondateur de religion.
// nom|pays d'aujourd'hui (codes de NAT)|niveau|naissance|mort (vide = en vie)|H ou F|rôles|traits|anecdote|page Wikipédia
// années : négatif = avant J.-C. ; « ? » après = date discutée, seule l'époque compte.
// rôles : K roi, reine, empereur ou impératrice ; P président, ministre ou chef politique ; G chef de guerre ou combattant ; S scientifique ou médecin ; I a inventé quelque chose ; X explorateur ou voyageur ; E espace ; A peintre, sculpteur ou architecte ; M musique ; W écrivain ou philosophe ; L a lutté pour la liberté ou les droits ; V pilote d'avion ; C cinéma ; B bâtisseur (pas de question)
// traits : z mort tué ou exécuté ; n prix Nobel ; r a régné sur la France
// « ? » après une lettre : la réponse se discute, la question est offerte.
window.PERSONNAGES_TXT=`
Jules César|it|1|-100|-44|H|PGW?K?|z|Il a conquis la Gaule, mais n’a jamais été empereur. Le mois de juillet porte son nom.
Cléopâtre|eg|1|-69|-30|F|KG?||Elle a été la dernière reine d’Égypte.|Cléopâtre VII
Vercingétorix|fr|1|-80?|-46|H|GK?|z?|Ce chef gaulois a battu César à Gergovie, puis a été vaincu à Alésia.
Toutânkhamon|eg|1|-1345?|-1327?|H|K||Devenu pharaon vers 9 ans, il est célèbre pour son masque d’or.
Ramsès II|eg|2|-1304?|-1213|H|KG||Ce pharaon a régné 66 ans environ et a fait construire les temples d’Abou Simbel.
Néfertiti|eg|3|-1370?|-1333?|F|K||Son buste peint, très célèbre, est exposé à Berlin.
Alexandre le Grand|gr|2|-356|-323|H|KG||Il a bâti un empire immense, de la Grèce jusqu’à l’Inde, avant ses 33 ans.
Hannibal Barca|tn|3|-247|-183?|H|G||Il a franchi les Alpes avec des éléphants pour combattre les Romains en Italie.|Hannibal Barca
Socrate|gr|3|-470?|-399|H|W|z|Ce philosophe n’a rien écrit : c’est son élève Platon qui a raconté ses idées.
Archimède|gr,it|2|-287?|-212|H|SI|z|Il aurait crié « Eurêka ! » en sortant de son bain.
Pythagore|gr|2|-580?|-495?|H|SW?||Son nom est resté attaché à un théorème sur les triangles rectangles.
Homère|gr|3|-800?|-750?|H|W||On lui attribue l’Iliade et l’Odyssée, qui raconte les aventures d’Ulysse.
Auguste|it|3|-63|14|H|KG?P?||Il a été le premier empereur romain. Le mois d’août porte son nom.|Auguste
Néron|it|3|37|68|H|K||Cet empereur romain aimait chanter et jouer la comédie en public.
Spartacus|bg,it|3|-100?|-71|H|GL|z|Ce gladiateur a mené une grande révolte d’esclaves contre Rome.
Attila|hu|2|395?|453|H|KG||Le roi des Huns était surnommé « le fléau de Dieu ».
Clovis|fr|1|466?|511|H|KG|r|Le roi des Francs s’est fait baptiser à Reims. On raconte qu’il a brisé la tête d’un soldat à cause d’un vase.|Clovis Ier
Dagobert|fr|2|602?|639|H|KG?|r|Une chanson raconte qu’il avait mis sa culotte à l’envers, mais c’est une invention.|Dagobert Ier
Charlemagne|fr,de|1|742?|814|H|KG|r|Il a été couronné empereur à Rome en l’an 800.
Guillaume le Conquérant|fr,en|2|1027?|1087|H|KG||Ce duc de Normandie est devenu roi d’Angleterre après la bataille de Hastings, en 1066.
Hugues Capet|fr|3|940?|996|H|K|r|Ses descendants, les Capétiens, ont régné sur la France pendant des siècles.
Aliénor d’Aquitaine|fr|3|1124?|1204|F|K|r?|Elle a été reine de France, puis reine d’Angleterre.|Aliénor d'Aquitaine
Richard Cœur de Lion|en|2|1157|1199|H|KG|z|Ce roi d’Angleterre est parti en croisade et parlait surtout français.|Richard Cœur de Lion
Philippe Auguste|fr|3|1165|1223|H|KG|r|Il a gagné la bataille de Bouvines en 1214.|Philippe II Auguste
Saint Louis|fr|2|1214|1270|H|KG|r|On raconte que ce roi rendait la justice assis sous un chêne.|Louis IX
Gengis Khan|mn|2|1162?|1227|H|KG||Il a fondé l’Empire mongol, l’un des plus grands de l’histoire.
Marco Polo|it|1|1254|1324|H|XW?||Ce marchand de Venise a voyagé jusqu’en Chine.
Jeanne d’Arc|fr|1|1412?|1431|F|GL?|z|Elle a délivré Orléans à 17 ans environ. Elle est morte brûlée à Rouen.|Jeanne d'Arc
Gutenberg|de|1|1400?|1468|H|I||Il a mis au point l’imprimerie à caractères mobiles en Europe.|Johannes Gutenberg
Christophe Colomb|it|1|1451|1506|H|X||Il croyait arriver en Asie : il a débarqué en Amérique en 1492.
Léonard de Vinci|it|1|1452|1519|H|AIS||Il a peint la Joconde et dessiné des machines volantes.
Michel-Ange|it|1|1475|1564|H|AW?||Il a sculpté le David et peint le plafond de la chapelle Sixtine.|Michel-Ange
Raphaël|it|3|1483|1520|H|A||Ce peintre de la Renaissance est mort à 37 ans.|Raphaël (peintre)
Magellan|pt|2|1480?|1521|H|X|z|Son expédition a fait le premier tour du monde, mais lui est mort en route.|Fernand de Magellan
Vasco de Gama|pt|3|1469?|1524|H|X||Il a été le premier Européen à rejoindre l’Inde en contournant l’Afrique.
Jacques Cartier|fr|2|1491|1557|H|X||Ce Malouin a exploré le fleuve Saint-Laurent, au Canada.
François Ier|fr|1|1494|1547|H|KG|r|Il a gagné la bataille de Marignan en 1515 et fait construire Chambord.|François Ier (roi de France)
Henri VIII|en|3|1491|1547|H|KG?||Ce roi d’Angleterre a eu six épouses.
Catherine de Médicis|it,fr|3|1519|1589|F|K|r?|Cette reine née à Florence a eu trois fils rois de France.
Henri IV|fr|1|1553|1610|H|KG|zr|Il a signé l’édit de Nantes pour la paix entre catholiques et protestants.|Henri IV (roi de France)
Copernic|pl|3|1473|1543|H|S||Il a expliqué que la Terre tourne autour du Soleil.|Nicolas Copernic
Galilée|it|1|1564|1642|H|SI?||Il a découvert quatre lunes de Jupiter avec sa lunette.|Galilée (savant)
William Shakespeare|en|1|1564|1616|H|W||Il a écrit Roméo et Juliette.
Molière|fr|1|1622|1673|H|W||Auteur du Malade imaginaire, il est mort après l’avoir joué sur scène.
Jean de La Fontaine|fr|1|1621|1695|H|W||Il a écrit des fables comme Le Corbeau et le Renard.
Louis XIV|fr|1|1638|1715|H|KG|r|Le Roi-Soleil a régné 72 ans : c’est le record de France.
Isaac Newton|en|1|1643|1727|H|SI?||On raconte qu’il a compris la gravité en voyant tomber une pomme.
Richelieu|fr|3|1585|1642|H|P||Ce cardinal était le principal ministre de Louis XIII.|Armand Jean du Plessis de Richelieu
Blaise Pascal|fr|3|1623|1662|H|SIW||Il a inventé une machine à calculer pour aider son père.
Voltaire|fr|2|1694|1778|H|WL?||Cet écrivain des Lumières a passé plusieurs mois en prison à la Bastille.
Jean-Jacques Rousseau|ch|3|1712|1778|H|WM?L?||Ce philosophe est né à Genève et repose au Panthéon.
Jean-Sébastien Bach|de|2|1685|1750|H|M||Il a eu vingt enfants, et plusieurs sont devenus musiciens.
Wolfgang Amadeus Mozart|at|1|1756|1791|H|M||Il composait déjà à 5 ou 6 ans.
Ludwig van Beethoven|de|1|1770|1827|H|M||Il a continué à composer alors qu’il devenait sourd.
Marie-Antoinette|at,fr|1|1755|1793|F|K|zr?|Née en Autriche, elle a été reine de France et guillotinée pendant la Révolution.|Marie-Antoinette d'Autriche
Louis XVI|fr|1|1754|1793|H|K|zr|Il adorait la serrurerie. Il a été guillotiné pendant la Révolution.
Robespierre|fr|2|1758|1794|H|PL?|z|Cet avocat a joué un grand rôle pendant la Révolution et la Terreur.|Maximilien de Robespierre
La Fayette|fr|3|1757|1834|H|GPL?||Il a aidé les Américains à gagner leur indépendance.|Gilbert du Motier de La Fayette
George Washington|us|1|1732|1799|H|PG||Il a été le premier président des États-Unis.
Frères Montgolfier|fr|2|1740|1810|H|I||Un mouton, un canard et un coq ont été les premiers passagers de leur ballon.
James Cook|en|3|1728|1779|H|X|z|Ce capitaine a exploré l’océan Pacifique pendant trois longs voyages.
Napoléon Bonaparte|fr|1|1769|1821|H|KGP?|r|Né en Corse, il a été vaincu à Waterloo et est mort à Sainte-Hélène.|Napoléon Ier
Napoléon III|fr|3|1808|1873|H|KP|r|Il a été le premier président de la République, puis le dernier empereur des Français.
Victor Hugo|fr|1|1802|1885|H|WP?L?||Il a écrit Les Misérables et Notre-Dame de Paris.
Jules Verne|fr|1|1828|1905|H|W||Il a imaginé le capitaine Nemo et le Tour du monde en quatre-vingts jours.
Alexandre Dumas|fr|2|1802|1870|H|W||Il a écrit Les Trois Mousquetaires.
Jules Ferry|fr|2|1832|1893|H|P||Ses lois ont rendu l’école gratuite et obligatoire.
Louis Pasteur|fr|1|1822|1895|H|SI||Il a mis au point le vaccin contre la rage.
Louis Braille|fr|1|1809|1852|H|I||Aveugle depuis l’enfance, il a inventé un alphabet en points à lire du bout des doigts.
Charles Darwin|en|2|1809|1882|H|SXW?||Son tour du monde l’a aidé à comprendre l’évolution des espèces.
Abraham Lincoln|us|1|1809|1865|H|PL|z|Ce président américain a fait abolir l’esclavage.
Victor Schœlcher|fr|3|1804|1893|H|PL||Il a fait abolir l’esclavage dans les colonies françaises en 1848.
Reine Victoria|en|2|1819|1901|F|K||Elle a régné 63 ans sur le Royaume-Uni.|Victoria (reine)
Gustave Eiffel|fr|1|1832|1923|H|BI?A?S?||Son entreprise a construit la tour qui porte son nom.
Thomas Edison|us|1|1847|1931|H|I||Il a inventé le phonographe et mis au point une ampoule électrique qui dure.
Alexandre Graham Bell|en|3|1847|1922|H|IS||Né en Écosse, il est connu pour l’invention du téléphone.|Alexander Graham Bell
Alfred Nobel|se|2|1833|1896|H|IS||L’inventeur de la dynamite a créé les prix qui portent son nom.
Frères Lumière|fr|1|1862|1954|H|IC||Ils ont organisé une projection de cinéma payante à Paris en 1895. Ils vivaient à Lyon.|Auguste et Louis Lumière
Frères Wright|us|2|1867|1948|H|IV||Ils ont fait voler un avion à moteur en 1903.
Vincent van Gogh|nl|1|1853|1890|H|A||Il a peint La Nuit étoilée et des Tournesols.
Claude Monet|fr|1|1840|1926|H|A||Il a peint environ 250 tableaux de nymphéas, dans son jardin de Giverny.
Pablo Picasso|es|1|1881|1973|H|A||Il a peint Guernica, un immense tableau contre la guerre.
Auguste Rodin|fr|3|1840|1917|H|A||Il a sculpté Le Penseur.
Marie Curie|pl,fr|1|1867|1934|F|SI?|n|Elle est la seule femme à avoir reçu deux prix Nobel.
Albert Einstein|de,us,ch|1|1879|1955|H|S|n|Il a imaginé la théorie de la relativité. Sur une photo célèbre, il tire la langue.
Jean Jaurès|fr|3|1859|1914|H|PL?W?|z|Il a tout fait pour éviter la Première Guerre mondiale.
Georges Clemenceau|fr|3|1841|1929|H|PW?S?||On le surnommait « le Tigre » et « le Père la Victoire ».
Charles de Gaulle|fr|1|1890|1970|H|PGL?W?||Il a lancé l’appel à résister du 18 juin 1940 depuis Londres.
Jean Moulin|fr|1|1899|1943|H|LP?|z|Il a réuni les mouvements de la Résistance française.
Winston Churchill|en|1|1874|1965|H|PW?G?|n|Il dirigeait le Royaume-Uni pendant la Seconde Guerre mondiale.
Anne Frank|de|1|1929|1945|F|W|z?|Elle a tenu son journal dans sa cachette d’Amsterdam, pendant la guerre.
Gandhi|in|1|1869|1948|H|LP?|z|Il a lutté sans violence pour l’indépendance de l’Inde.|Mohandas Karamchand Gandhi
Martin Luther King|us|1|1929|1968|H|L|zn|Son discours le plus célèbre commence par « I have a dream ».|Martin Luther King Jr.
Rosa Parks|us|2|1913|2005|F|L||En 1955, elle a refusé de laisser sa place dans un bus à un passager blanc.
Nelson Mandela|za|1|1918|2013|H|PL|n|Après 27 ans de prison, il est devenu président de l’Afrique du Sud.
John F. Kennedy|us|2|1917|1963|H|PG?|z|Ce président américain voulait envoyer des hommes sur la Lune.|John Fitzgerald Kennedy
Simone Veil|fr|1|1927|2017|F|PL||Rescapée des camps nazis, elle a été la première femme élue présidente du Parlement européen.
Joséphine Baker|us,fr|2|1906|1975|F|MLC?||Cette artiste a été résistante. Elle est entrée au Panthéon en 2021.
Élisabeth II|en|1|1926|2022|F|K||Elle a régné 70 ans sur le Royaume-Uni.
Antoine de Saint-Exupéry|fr|1|1900|1944|H|WV|z?|Ce pilote né à Lyon a écrit Le Petit Prince.
Charles Lindbergh|us|3|1902|1974|H|VW?||Il a traversé l’Atlantique en avion, seul et sans escale, en 1927.
Amelia Earhart|us|3|1897|1937?|F|VW?||Première femme à traverser l’Atlantique seule en avion, elle a disparu dans le Pacifique.
Roland Garros|fr|2|1888|1918|H|VG|z|Cet aviateur a traversé la Méditerranée en 1913. Un tournoi de tennis porte son nom.
Charlie Chaplin|en|1|1889|1977|H|CM?||Il a créé le personnage de Charlot, avec sa canne et son chapeau melon.
Walt Disney|us|1|1901|1966|H|CI?||Il a créé Mickey et ouvert le premier Disneyland en 1955.
Youri Gagarine|ru|1|1934|1968|H|EVX?||Il a été le premier homme dans l’espace, en 1961.
Valentina Terechkova|ru|3|1937||F|EPV?||Elle a été la première femme dans l’espace, en 1963.
Neil Armstrong|us|1|1930|2012|H|EVX?||Il a été le premier homme à marcher sur la Lune, le 21 juillet 1969 en France.
Jacques-Yves Cousteau|fr|2|1910|1997|H|XCIV?||Ce marin au bonnet rouge a exploré les océans sur la Calypso.
`;
