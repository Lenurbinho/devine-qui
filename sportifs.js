// Base des sportifs (hors football). Une ligne = une personne. Champs séparés par |
// nom | pays | sport (codes SPORTS) | naissance | H ou F (M, F) | carrière (* = en activité, - = terminée, ? = incertain, question offerte)
// | médailles d'or aux Jeux olympiques ou paralympiques | palmarès | niveau 1 2 3 | anecdote | page Wikipédia si différente du nom
// Palmarès : O médaille aux Jeux, P médaille d'or à Paris en 2024, M champion du monde (? = la question n'a pas de sens ou se discute),
// G tournoi du Grand Chelem de tennis en simple, T Tour de France, N titre NBA, R Coupe du monde de rugby.
// Faits relevés sur Wikipédia et Wikidata le 1er janvier 2027. Aucun robot ne les met à jour.
window.DATE_SPORTIFS = "1er janvier 2027";
window.SPORTS = {
  JU:"Judo", TE:"Tennis", BA:"Basket", CY:"Cyclisme", AT:"Athlétisme", NA:"Natation", PL:"Plongeon", F1:"Formule 1", RA:"Rallye", MO:"Moto", RU:"Rugby", HA:"Handball", VO:"Volley", BO:"Boxe", MM:"MMA", TK:"Taekwondo", ES:"Escrime", GY:"Gymnastique", SK:"Ski", SB:"Snowboard", BI:"Biathlon", PA:"Patinage", TT:"Tennis de table", BD:"Badminton", GO:"Golf", SU:"Surf", SD:"Skate", ER:"Escalade", VE:"Voile", CK:"Canoë", AV:"Aviron", TR:"Triathlon", FU:"Football américain", BB:"Baseball", HO:"Hockey sur glace"
};
window.SPORTIFS_TXT = `
Teddy Riner|fr|JU|1989|M|*|5|OPM|1|Il mesure plus de 2 mètres et a allumé la vasque des Jeux de Paris avec Marie-José Pérec.
Clarisse Agbégnénou|fr|JU|1992|F|?|3|OPM|1|Porte-drapeau de la France aux Jeux de Tokyo, elle y a gagné deux médailles d’or.|Clarisse Agbegnenou
David Douillet|fr|JU|1969|M|-|2|OM|2|Après le judo, il est devenu ministre des Sports.
Romane Dicko|fr|JU|1999|F|*|2|OPM|2|Elle combat dans la catégorie des plus de 78 kilos.
Lucie Décosse|fr|JU|1981|F|-|1|OM|3|Championne olympique à Londres en 2012.
Shirine Boukli|fr|JU|1999|F|*|1|OP|3|Elle combat dans la catégorie la plus légère, les moins de 48 kilos.
Amandine Buchard|fr|JU|1995|F|*|2|OP|3|Elle combat en moins de 52 kilos.
Joan-Benjamin Gaba|fr|JU|2001|M|*|1|OPM|2|Sa victoire contre Hifumi Abe a relancé la France en finale par équipes à Paris.
Djamel Bouras|fr|JU|1971|M|-|1|O|3|Champion olympique à Atlanta en 1996.
Hifumi Abe|jp|JU|1997|M|*|2|OPM|3|Sa sœur Uta et lui sont devenus champions olympiques le même jour, à Tokyo.
Uta Abe|jp|JU|2000|F|*|1|OM|3|Son frère Hifumi et elle sont devenus champions olympiques le même jour, à Tokyo.
Tadahiro Nomura|jp|JU|1974|M|-|3|OM|3|Le seul judoka champion olympique trois fois de suite en individuel.
Anton Geesink|nl|JU|1934|M|-|1|OM|3|Il a battu les Japonais chez eux, aux Jeux de Tokyo en 1964.
Rafael Nadal|es|TE|1986|M|-|2|O?G|1|Il a gagné Roland-Garros 14 fois.
Roger Federer|ch|TE|1981|M|-|1|O?G|1|Il a gagné 20 tournois du Grand Chelem, dont 8 fois Wimbledon.
Novak Djokovic|rs|TE|1987|M|*|1|OP?G|1|Il a battu Carlos Alcaraz en finale des Jeux de Paris, à Roland-Garros.
Carlos Alcaraz|es|TE|2003|M|*|0|O?G|1|Il est devenu numéro 1 mondial à 19 ans.
Jannik Sinner|it|TE|2001|M|*|0|?G|1|Enfant, il était aussi un très bon skieur.
Serena Williams|us|TE|1981|F|?|4|O?G|1|Elle a gagné 23 tournois du Grand Chelem en simple.
Venus Williams|us|TE|1980|F|?|4|O?G|2|Elle a gagné 14 tournois du Grand Chelem en double avec sa sœur Serena.
Gaël Monfils|fr|TE|1986|M|-|0|?|1|Il est connu pour ses plongeons et ses coups spectaculaires.
Jo-Wilfried Tsonga|fr|TE|1985|M|-|0|O?|2|Son surnom : Ali, car il ressemble au boxeur Mohamed Ali.
Richard Gasquet|fr|TE|1986|M|-|0|O?|2|Son revers à une main est célèbre dans le monde entier.
Yannick Noah|fr|TE|1960|M|-|0|?G|1|Vainqueur de Roland-Garros en 1983, il est ensuite devenu chanteur.
Amélie Mauresmo|fr|TE|1979|F|-|0|O?G|2|Ancienne numéro 1 mondiale, elle dirige le tournoi de Roland-Garros.
Marion Bartoli|fr|TE|1984|F|-|0|?G|3|Elle a gagné Wimbledon en 2013, sans perdre un seul set.
Caroline Garcia|fr|TE|1993|F|-|0|?|2|Elle a gagné le Masters féminin en 2022.
Loïs Boisson|fr|TE|2003|F|*|0|?|2|Invitée à Roland-Garros en 2025, elle est allée jusqu’en demi-finale.
Arthur Fils|fr|TE|2004|M|*|0|?|2|Né en région parisienne, il fait partie des jeunes espoirs du tennis français.
Andy Murray|gb|TE|1987|M|-|2|O?G|2|Il a gagné la finale olympique de Londres sur le gazon de Wimbledon.
Andre Agassi|us|TE|1970|M|-|1|O?G|2|Il est marié avec la championne Steffi Graf.
Pete Sampras|us|TE|1971|M|-|0|?G|2|Il a gagné 14 tournois du Grand Chelem.
Björn Borg|se|TE|1956|M|-|0|?G|2|Il a gagné Wimbledon cinq fois de suite.
John McEnroe|us|TE|1959|M|-|0|?G|2|Il est célèbre pour ses grosses colères contre les arbitres.
Jimmy Connors|us|TE|1952|M|-|0|?G|3|Il a gagné 109 tournois, un record chez les hommes.
Boris Becker|de|TE|1967|M|-|1|O?G|3|Il a gagné Wimbledon à 17 ans.
Martina Navratilova|us|TE|1956|F|-|0|?G|3|Née à Prague, elle a gagné Wimbledon 9 fois en simple.|Martina Navrátilová
Steffi Graf|de|TE|1969|F|-|1|O?G|2|En 1988, elle a gagné les quatre tournois du Grand Chelem et les Jeux.
Iga Świątek|pl|TE|2001|F|*|0|O?G|2|Elle a gagné Roland-Garros quatre fois avant ses 24 ans.
Aryna Sabalenka|by|TE|1998|F|*|0|?G|2|Un tigre est tatoué sur son bras.
Coco Gauff|us|TE|2004|F|*|0|?G|2|À 15 ans, elle a battu Venus Williams à Wimbledon.
Naomi Osaka|jp|TE|1997|F|*|0|?G|2|Elle a allumé la vasque des Jeux de Tokyo.
Maria Sharapova|rus|TE|1987|F|-|0|O?G|2|Elle a gagné Wimbledon à 17 ans.
Justine Henin|be|TE|1982|F|-|1|O?G|3|Elle a gagné Roland-Garros quatre fois.
Daniil Medvedev|rus|TE|1996|M|*|0|?G|2|Il parle très bien français.
Alexander Zverev|de|TE|1997|M|*|1|O?G|2|Champion olympique à Tokyo, il a gagné Roland-Garros et l’US Open en 2026.
Stan Wawrinka|ch|TE|1985|M|-|1|O?G|3|Il a gagné trois tournois du Grand Chelem différents.|Stanislas Wawrinka
Gustavo Kuerten|br|TE|1976|M|-|0|?G|3|Il a dessiné un cœur sur la terre de Roland-Garros.
Suzanne Lenglen|fr|TE|1899|F|-|2|O?G|2|Un grand court de Roland-Garros porte son nom.
René Lacoste|fr|TE|1904|M|-|0|O?G|2|On l’appelait le Crocodile : c’est le logo de sa marque de vêtements.
Victor Wembanyama|fr|BA|2004|M|*|0|O|1|Il mesure plus de 2,20 mètres.
Tony Parker|fr|BA|1982|M|-|0|N|1|Il a gagné quatre titres NBA avec les San Antonio Spurs.
LeBron James|us|BA|1984|M|*|3|OPN|1|Le meilleur marqueur de l’histoire de la NBA.
Michael Jordan|us|BA|1963|M|-|2|ON|1|Il a gagné six titres NBA avec les Chicago Bulls.
Stephen Curry|us|BA|1988|M|*|1|OPMN|1|Le roi des paniers à trois points.
Kevin Durant|us|BA|1988|M|*|4|OPMN|2|Le premier basketteur quatre fois champion olympique.
Kobe Bryant|us|BA|1978|M|-|2|ON|1|Il a joué vingt saisons aux Los Angeles Lakers.
Shaquille O’Neal|us|BA|1972|M|-|1|OMN|1|Ce géant mesure 2,16 mètres.
Magic Johnson|us|BA|1959|M|-|1|ON|2|Son vrai prénom est Earvin.
Larry Bird|us|BA|1956|M|-|1|ON|3|Il a fait toute sa carrière NBA aux Boston Celtics.
Kareem Abdul-Jabbar|us|BA|1947|M|-|0|N|3|Son tir préféré s’appelait le bras roulé, ou skyhook.
Giannis Antetokounmpo|gr|BA|1994|M|*|0|N|1|Son surnom : Greek Freak.|Giánnis Antetokoúnmpo
Nikola Jokić|rs|BA|1995|M|*|0|ON|2|Il adore les courses de chevaux.
Luka Dončić|si|BA|1999|M|*|0||1|Il est devenu professionnel au Real Madrid à 16 ans.
Rudy Gobert|fr|BA|1992|M|*|0|O|1|Il a été élu quatre fois meilleur défenseur de la NBA.
Nicolas Batum|fr|BA|1988|M|-|0|O|2|Son contre à la dernière seconde a envoyé la France en finale des Jeux de Tokyo.
Boris Diaw|fr|BA|1982|M|-|0|N|2|Champion NBA en 2014 avec son ami Tony Parker.
Evan Fournier|fr|BA|1992|M|*|0|O|3|Il a marqué 28 points contre les Américains aux Jeux de Tokyo.
Zaccharie Risacher|fr|BA|2005|M|*|0||2|Il a été choisi en premier à la draft NBA 2024.
Dirk Nowitzki|de|BA|1978|M|-|0|N|2|Il a joué 21 saisons dans le même club, à Dallas.
Pau Gasol|es|BA|1980|M|-|0|OMN|3|Son frère Marc a aussi été champion NBA.
Tim Duncan|us|BA|1976|M|-|0|ON|3|Enfant, il rêvait de devenir nageur.
Shai Gilgeous-Alexander|ca|BA|1998|M|*|0|N|2|Champion et meilleur joueur de la NBA en 2025.
Hakeem Olajuwon|us|BA|1963|M|-|1|ON|3|Né au Nigeria, il a d’abord été gardien de but au football.
Yao Ming|cn|BA|1980|M|-|0||2|Il mesure 2,29 mètres.
Allen Iverson|us|BA|1975|M|-|0|O|3|Un des plus petits grands marqueurs de la NBA : 1,83 mètre.
Charles Barkley|us|BA|1963|M|-|2|O|3|Il joue son propre rôle dans le film Space Jam.
Scottie Pippen|us|BA|1965|M|-|2|ON|2|Il a gagné six titres NBA aux côtés de Michael Jordan.
Dennis Rodman|us|BA|1961|M|-|0|N|2|Roi du rebond, il changeait sans cesse de couleur de cheveux.
Wilt Chamberlain|us|BA|1936|M|-|0|N|3|Il a marqué 100 points dans un seul match.
Anthony Edwards|us|BA|2001|M|*|1|OP|2|Son surnom : Ant-Man.|Anthony Edwards (basket-ball)
Jayson Tatum|us|BA|1998|M|*|2|OPN|2|Champion NBA avec Boston en 2024.
Caitlin Clark|us|BA|2002|F|*|0|M|2|Meilleure marqueuse de l’histoire du basket universitaire américain.
Marine Johannès|fr|BA|1995|F|*|0|O|2|Elle est connue pour ses passes magiques et ses tirs de très loin.
Gabby Williams|fr|BA|1996|F|*|0|O|2|En finale à Paris, son dernier panier valait deux points : la France a perdu d’un seul point.
Céline Dumerc|fr|BA|1982|F|-|0|O|3|Capitaine de l’équipe de France médaillée d’argent à Londres en 2012.
A’ja Wilson|us|BA|1996|F|*|2|OPM|3|Élue cinq fois meilleure joueuse de la WNBA, le championnat américain féminin.
Tadej Pogačar|si|CY|1998|M|*|0|OMT|1|Il a gagné cinq fois le Tour de France, de 2020 à 2026.
Jonas Vingegaard|dk|CY|1996|M|*|0|T|1|Avant d’être champion, il travaillait dans une criée aux poissons.
Wout van Aert|be|CY|1994|M|*|0|OM|2|Il gagne aussi bien au sprint qu’en montagne ou contre la montre.
Mathieu van der Poel|nl|CY|1995|M|*|0|M|2|Son grand-père était le champion français Raymond Poulidor.
Remco Evenepoel|be|CY|2000|M|*|2|OPM|2|Avant le vélo, il jouait au foot avec les jeunes de l’équipe de Belgique.
Julian Alaphilippe|fr|CY|1992|M|-|0|M|1|Double champion du monde, il a porté le maillot jaune pendant 14 jours en 2019.
Thibaut Pinot|fr|CY|1990|M|-|0||2|Il adore ses animaux : des chèvres, des moutons et des ânes.
Romain Bardet|fr|CY|1990|M|-|0||2|Il est monté deux fois sur le podium du Tour de France.
Paul Seixas|fr|CY|2006|M|*|0||2|Un des plus grands espoirs du cyclisme français, né à Lyon.
Bernard Hinault|fr|CY|1954|M|-|0|MT|1|Le Blaireau a gagné cinq fois le Tour de France.
Jacques Anquetil|fr|CY|1934|M|-|0|OT|2|Le premier à avoir gagné cinq fois le Tour de France.
Eddy Merckx|be|CY|1945|M|-|0|MT|1|On l’appelait le Cannibale, car il voulait tout gagner.
Laurent Fignon|fr|CY|1960|M|-|0|T|2|En 1989, il a perdu le Tour de France pour 8 secondes.
Raymond Poulidor|fr|CY|1936|M|-|0||2|Il n’a jamais porté le maillot jaune, mais tout le monde l’adorait.
Bernard Thévenet|fr|CY|1948|M|-|0|T|3|Il a battu Eddy Merckx sur le Tour de France 1975.
Louison Bobet|fr|CY|1925|M|-|0|MT|3|Il a gagné trois Tours de France de suite.
Laurent Jalabert|fr|CY|1968|M|-|0|M|2|On l’appelle Jaja.
Richard Virenque|fr|CY|1969|M|-|0||2|Il a gagné sept fois le maillot à pois.
Thomas Voeckler|fr|CY|1979|M|-|0||2|Il a entraîné l’équipe de France après sa carrière.
Chris Froome|gb|CY|1985|M|?|0|OT|2|Né au Kenya, il a gagné quatre fois le Tour de France.|Christopher Froome
Alberto Contador|es|CY|1982|M|-|0|T|3|Son surnom : le Pistolero.
Miguel Indurain|es|CY|1964|M|-|1|OMT|2|Il a gagné cinq Tours de France de suite.
Marco Pantani|it|CY|1970|M|-|0|T|3|Ce grimpeur au bandana était surnommé le Pirate.
Mark Cavendish|gb|CY|1985|M|-|0|OM|2|Il détient le record de victoires d’étape sur le Tour de France : 35.
Bradley Wiggins|gb|CY|1980|M|-|5|OMT|2|Le premier Britannique à gagner le Tour de France.
Chris Hoy|gb|CY|1976|M|-|6|OM|3|Après la piste, il a participé aux 24 Heures du Mans en voiture.
Peter Sagan|sk|CY|1990|M|-|0|M|2|Il a gagné sept fois le maillot vert, un record.
Primož Roglič|si|CY|1989|M|*|1|O|2|Avant le vélo, il faisait du saut à ski.
Fausto Coppi|it|CY|1919|M|-|0|MT|3|On l’appelait le Campionissimo.
Greg LeMond|us|CY|1961|M|-|0|MT|3|Il a gagné le Tour de France 1989 pour 8 secondes.
Jeannie Longo|fr|CY|1958|F|-|1|OM|2|Elle a participé à sept Jeux olympiques.
Pauline Ferrand-Prévot|fr|CY|1992|F|*|1|OPMT|1|Championne olympique de VTT, elle a gagné le Tour de France féminin en 2025.|Pauline van Baarle
Demi Vollering|nl|CY|1996|F|*|0|MT|3|Avant de gagner deux fois le Tour de France, elle travaillait chez un fleuriste.
Julien Absalon|fr|CY|1980|M|-|2|OM|2|Le roi du VTT, deux fois champion olympique.
Benjamin Thomas|fr|CY|1995|M|*|1|OPM|2|Il a chuté pendant la course, puis il est devenu champion olympique à Paris.
Joris Daudet|fr|CY|1991|M|*|1|OPM|2|Champion olympique de BMX à Paris.
Florian Rousseau|fr|CY|1974|M|-|3|OM|3|Un grand champion du cyclisme sur piste.
Arnaud Tournant|fr|CY|1978|M|-|1|OM|3|Le premier à faire le kilomètre sur piste en moins d’une minute.
Usain Bolt|jm|AT|1986|M|-|8|OM|1|L’homme le plus rapide du monde : 9 secondes 58 au 100 mètres.
Carl Lewis|us|AT|1961|M|-|9|OM|2|Il courait le 100 mètres et gagnait aussi le saut en longueur.
Armand Duplantis|se|AT|1999|M|*|2|OPM|1|Il bat sans arrêt son propre record du monde du saut à la perche.
Renaud Lavillenie|fr|AT|1986|M|?|1|O?|2|Il a battu le record du monde de la perche de Sergueï Bubka en 2014.
Marie-José Pérec|fr|AT|1968|F|-|3|OM|1|Née en Guadeloupe, elle a allumé la vasque des Jeux de Paris avec Teddy Riner.
Kevin Mayer|fr|AT|1992|M|?|0|OM|1|Il a détenu le record du monde du décathlon : dix épreuves en deux jours.
Eliud Kipchoge|ke|AT|1984|M|?|2|OM|2|Il a couru un marathon en moins de deux heures dès 2019, lors d’une course spéciale.
Jesse Owens|us|AT|1913|M|-|4|O|2|Il a gagné quatre médailles d’or aux Jeux de Berlin en 1936.
Noah Lyles|us|AT|1997|M|*|1|OPM|1|Il a gagné le 100 mètres des Jeux de Paris pour 5 millièmes de seconde.
Sydney McLaughlin-Levrone|us|AT|1999|F|*|4|OPM|2|La reine du 400 mètres haies.
Mo Farah|gb|AT|1983|M|-|4|OM|2|Il fêtait ses victoires avec les bras en M, au-dessus de la tête.|Mohamed Farah
Shelly-Ann Fraser-Pryce|jm|AT|1986|F|-|3|OM|2|Cette sprinteuse change souvent la couleur de ses cheveux.
Elaine Thompson-Herah|jm|AT|1992|F|*|5|OM|3|Elle a gagné le 100 et le 200 mètres deux fois de suite aux Jeux.
Sergueï Bubka|ua|AT|1963|M|-|1|OM|3|Le premier à sauter 6 mètres à la perche.
Michael Johnson|us|AT|1967|M|-|4|OM|3|Il courait avec des chaussures dorées.
Allyson Felix|us|AT|1985|F|?|7|OM|3|L’athlète américaine la plus médaillée aux Jeux.
Colette Besson|fr|AT|1946|F|-|1|O|3|Championne olympique surprise du 400 mètres à Mexico en 1968.
Guy Drut|fr|AT|1950|M|-|1|O|3|Champion olympique du 110 mètres haies, puis ministre des Sports.
Alain Mimoun|fr|AT|1921|M|-|1|O?|3|Il a gagné le marathon des Jeux de Melbourne en 1956.
Stéphane Diagana|fr|AT|1969|M|-|0|M|3|Champion du monde du 400 mètres haies en 1997.
Ladji Doucouré|fr|AT|1983|M|-|0|M|3|Champion du monde du 110 mètres haies en 2005.
Christophe Lemaitre|fr|AT|1990|M|-|0|O|2|Le premier Français sous les 10 secondes au 100 mètres.
Cyréna Samba-Mayela|fr|AT|2000|F|*|0|O|2|Médaille d’argent du 100 mètres haies aux Jeux de Paris.
Jimmy Gressier|fr|AT|1997|M|*|0|M|2|Champion du monde du 10 000 mètres en 2025.
Yohann Diniz|fr|AT|1978|M|-|0|M|3|Un champion de la marche, sur 50 kilomètres.
Christine Arron|fr|AT|1973|F|-|0|OM|3|Son record d’Europe du 100 mètres date de 1998.
Eunice Barber|fr|AT|1974|F|-|0|M|3|Née en Sierra Leone, elle a été championne du monde de l’heptathlon et de la longueur.
Jean Galfione|fr|AT|1971|M|-|1|O?|3|Champion olympique du saut à la perche à Atlanta en 1996.
Emil Zátopek|cz|AT|1922|M|-|4|O|3|En 1952, il a gagné le 5 000, le 10 000 et le marathon aux mêmes Jeux.
Haile Gebrselassie|et|AT|1973|M|-|2|OM|3|Enfant, il courait 10 kilomètres pour aller à l’école.
Kenenisa Bekele|et|AT|1982|M|?|3|OM|3|Champion olympique du 5 000 et du 10 000 mètres à Pékin en 2008.
Abebe Bikila|et|AT|1932|M|-|2|O|3|Il a gagné le marathon des Jeux de Rome pieds nus.
Dick Fosbury|us|AT|1947|M|-|1|O|3|Il a inventé la façon de sauter en hauteur sur le dos.
Faith Kipyegon|ke|AT|1994|F|*|3|OPM|3|Trois fois de suite championne olympique du 1 500 mètres.
Femke Bol|nl|AT|2000|F|*|1|OPM|2|Elle a fait une remontée incroyable dans le relais mixte des Jeux de Paris.|Femke Broeders-Bol
Karsten Warholm|no|AT|1996|M|*|1|OM|2|Il se donne des claques avant de courir.
Jakob Ingebrigtsen|no|AT|2000|M|*|2|OPM|2|Ses frères Henrik et Filip sont aussi coureurs.
Nafissatou Thiam|be|AT|1994|F|*|3|OPM|2|Elle a gagné trois fois de suite l’heptathlon aux Jeux.
Neeraj Chopra|in|AT|1997|M|*|1|OM|3|Le premier champion olympique indien en athlétisme, au javelot.
Yelena Isinbayeva|rus|AT|1982|F|-|2|OM|3|La première femme à sauter 5 mètres à la perche.
Hicham El Guerrouj|ma|AT|1974|M|-|2|OM|3|Son record du monde du 1 500 mètres date de 1998.
Soufiane El Bakkali|ma|AT|1996|M|*|2|OPM|2|Deux fois champion olympique du 3 000 mètres steeple.|Soufiane el-Bakkali
Nawal El Moutawakel|ma|AT|1962|F|-|1|O|3|Première championne olympique du Maroc, en 1984.
Florence Griffith-Joyner|us|AT|1959|F|-|3|OM|2|Ses records du monde du 100 et du 200 mètres datent de 1988.
Wilma Rudolph|us|AT|1940|F|-|3|O|3|Malade enfant, elle marchait avec un appareil à la jambe.
Marie-Amélie Le Fur|fr|AT|1988|F|?|3|OM|2|Cette championne paralympique a dirigé le Comité paralympique français.
Léon Marchand|fr|NA|2002|M|*|4|OPM|1|Il a gagné quatre médailles d’or aux Jeux de Paris.
Laure Manaudou|fr|NA|1986|F|-|1|OM|1|Son frère Florent est lui aussi champion olympique.
Florent Manaudou|fr|NA|1990|M|-|1|OM|1|Sa sœur Laure est elle aussi championne olympique.
Michael Phelps|us|NA|1985|M|-|23|OM|1|Le sportif le plus médaillé de l’histoire des Jeux : 28 médailles.
Katie Ledecky|us|NA|1997|F|*|9|OPM|2|Elle a gagné le 800 mètres nage libre à quatre Jeux de suite.
Alain Bernard|fr|NA|1983|M|-|2|O?|2|Champion olympique du 100 mètres nage libre à Pékin en 2008.
Yannick Agnel|fr|NA|1992|M|-|2|OM|3|Deux médailles d’or à Londres en 2012.
Camille Muffat|fr|NA|1989|F|-|1|O?|2|Championne olympique du 400 mètres nage libre à Londres.
Camille Lacourt|fr|NA|1985|M|-|0|M|2|Il a été cinq fois champion du monde de dos.
Maxime Grousset|fr|NA|1999|M|*|0|OM|2|Ce nageur est né à Nouméa, en Nouvelle-Calédonie.
Roxana Maracineanu|fr|NA|1975|F|-|0|OM|3|Première championne du monde française de natation, puis ministre des Sports.
Ian Thorpe|au|NA|1982|M|-|5|OM|2|Il chausse du 52 environ : pratique pour nager.
Mark Spitz|us|NA|1950|M|-|9|O|3|Il a gagné sept médailles d’or aux Jeux de Munich en 1972.
Caeleb Dressel|us|NA|1996|M|*|9|OPM|3|Il a gagné cinq médailles d’or aux Jeux de Tokyo.
Summer McIntosh|ca|NA|2006|F|*|3|OPM|2|Elle a gagné trois médailles d’or à Paris, à 17 ans.
Ariarne Titmus|au|NA|2000|F|-|4|OPM|3|Son surnom : Terminator.
Adam Peaty|gb|NA|1994|M|?|3|OM|3|Le grand spécialiste du 100 mètres brasse.
David Popovici|ro|NA|2004|M|*|1|OPM|2|Champion olympique du 200 mètres nage libre à Paris.
Pan Zhanle|cn|NA|2004|M|*|2|OPM|3|Il a battu le record du monde du 100 mètres aux Jeux de Paris.
Sarah Sjöström|se|NA|1993|F|?|3|OPM|2|Elle a gagné le 50 et le 100 mètres nage libre à Paris.
Katinka Hosszú|hu|NA|1989|F|-|3|OM|3|Son surnom : la Dame de fer.
Emma McKeon|au|NA|1994|F|-|6|OPM|3|Elle a gagné sept médailles aux seuls Jeux de Tokyo.
Johnny Weissmuller|us|NA|1904|M|-|5|O|2|Ce champion olympique a ensuite joué Tarzan au cinéma.
Tom Daley|gb|PL|1994|M|-|1|OM|2|Ce plongeur tricote dans les tribunes pendant les compétitions.
Théo Curin|fr|NA|2000|M|?|0|?|2|Amputé des bras et des jambes, il a traversé le lac Titicaca à la nage.
Lewis Hamilton|gb|F1|1985|M|*|0|M|1|Sept fois champion du monde, il a rejoint Ferrari en 2025.
Max Verstappen|nl|F1|1997|M|*|0|M|1|Il a débuté en Formule 1 à 17 ans.
Charles Leclerc|mc|F1|1997|M|*|0||1|Il a gagné le Grand Prix de Monaco, chez lui, en 2024.|Charles Leclerc (pilote automobile)
Pierre Gasly|fr|F1|1996|M|*|0||1|Il a gagné le Grand Prix d’Italie en 2020.
Esteban Ocon|fr|F1|1996|M|?|0||2|Il a gagné le Grand Prix de Hongrie en 2021.
Isack Hadjar|fr|F1|2004|M|*|0||2|Il a découvert la course grâce au film Cars.
Michael Schumacher|de|F1|1969|M|-|0|M|1|Sept fois champion du monde, dont cinq avec Ferrari.
Ayrton Senna|br|F1|1960|M|-|0|M|1|Son casque jaune est célèbre. Il était imbattable sous la pluie.
Alain Prost|fr|F1|1955|M|-|0|M|1|Quatre fois champion du monde, on l’appelait le Professeur.
Fernando Alonso|es|F1|1981|M|*|0|M|1|Double champion du monde, il a aussi gagné les 24 Heures du Mans.
Sebastian Vettel|de|F1|1987|M|-|0|M|2|Il a gagné quatre titres de suite avec Red Bull.
Lando Norris|gb|F1|1999|M|*|0|M|1|Champion du monde 2025 avec McLaren.
George Russell|gb|F1|1998|M|*|0||2|Il est pilote chez Mercedes.|George Russell (pilote automobile)
Oscar Piastri|au|F1|2001|M|*|0||2|Il roule chez McLaren.
Carlos Sainz Jr.|es|F1|1994|M|*|0||3|Son père, lui aussi appelé Carlos, a été champion du monde des rallyes.
Andrea Kimi Antonelli|it|F1|2006|M|*|0|M|1|Champion du monde 2026 avec Mercedes : le plus jeune de l’histoire.|Kimi Antonelli
Niki Lauda|at|F1|1949|M|-|0|M|2|Il a repris la course environ six semaines après un très grave accident.
Juan Manuel Fangio|ar|F1|1911|M|-|0|M|3|Cinq fois champion du monde dans les années 1950.
Kimi Räikkönen|fi|F1|1979|M|?|0|M|2|Il parle très peu : on l’appelle Iceman.
Jenson Button|gb|F1|1980|M|-|0|M|3|Champion du monde en 2009.
Jean Alesi|fr|F1|1964|M|-|0||3|Né à Avignon, il a piloté pour Ferrari.
Romain Grosjean|fr|F1|1986|M|?|0||2|Il est sorti vivant d’une voiture en flammes, à Bahreïn en 2020.
Sébastien Loeb|fr|RA|1974|M|?|0|M|1|Neuf fois champion du monde des rallyes, toutes de suite.
Sébastien Ogier|fr|RA|1983|M|*|0|M|2|Neuf fois champion du monde des rallyes, comme Sébastien Loeb.
Stéphane Peterhansel|fr|RA|1965|M|?|0|?|3|On l’appelle Monsieur Dakar.
Fabio Quartararo|fr|MO|1999|M|*|0|M|1|Le premier Français champion du monde de MotoGP.
Johann Zarco|fr|MO|1990|M|*|0|M|2|Il fêtait ses victoires par un salto arrière.
Valentino Rossi|it|MO|1979|M|-|0|M|1|Neuf fois champion du monde, il portait le numéro 46.
Marc Márquez|es|MO|1993|M|-|0|M|1|Après de graves blessures, il est redevenu champion du monde en 2025.
Francesco Bagnaia|it|MO|1997|M|*|0|M|3|Son surnom : Pecco.
Antoine Dupont|fr|RU|1996|M|*|1|OP|1|Champion olympique de rugby à sept à Paris, il joue à Toulouse.
Romain Ntamack|fr|RU|1999|M|*|0||1|Son père Émile a aussi joué en équipe de France.
Thomas Ramos|fr|RU|1995|M|*|0||2|Le buteur de l’équipe de France de rugby.
Damian Penaud|fr|RU|1996|M|*|0||2|Un des meilleurs marqueurs d’essais de l’histoire de l’équipe de France.
Louis Bielle-Biarrey|fr|RU|2003|M|*|0||1|Cet ailier très rapide joue avec un casque.
Gaël Fickou|fr|RU|1994|M|*|0||2|Il a joué à Toulouse, au Stade français et au Racing 92.
Grégory Alldritt|fr|RU|1997|M|*|0||2|Il joue troisième ligne centre à La Rochelle.
Matthieu Jalibert|fr|RU|1998|M|*|0||2|Il joue ouvreur à Bordeaux.
Sébastien Chabal|fr|RU|1977|M|-|0||1|Sa grande barbe lui a valu le surnom d’homme des cavernes.
Serge Blanco|fr|RU|1958|M|-|0||2|Il jouait arrière à Biarritz et en équipe de France.
Frédéric Michalak|fr|RU|1982|M|-|0||2|Il a joué demi de mêlée et ouvreur.
Thierry Dusautoir|fr|RU|1981|M|-|0||2|Il a fait 38 plaquages dans un seul match contre les All Blacks.
Philippe Sella|fr|RU|1962|M|-|0||3|Le premier joueur à 100 sélections en équipe de France : 111 au total.
Jean-Pierre Rives|fr|RU|1952|M|-|0||3|On l’appelait Casque d’or. Il est devenu sculpteur.
Dan Carter|nz|RU|1982|M|-|0|MR|2|Le meilleur marqueur de points des matchs internationaux.
Jonah Lomu|nz|RU|1975|M|-|0|M|1|Énorme et très rapide, il a marqué quatre essais à l’Angleterre en 1995.
Richie McCaw|nz|RU|1980|M|-|0|MR|2|Capitaine de deux équipes championnes du monde.
Beauden Barrett|nz|RU|1991|M|*|0|MR|3|Il a deux frères aussi All Blacks : Scott et Jordie.
Jonny Wilkinson|gb|RU|1979|M|-|0|MR|2|Son drop à la dernière minute a donné la Coupe du monde 2003 à l’Angleterre.
Siya Kolisi|za|RU|1991|M|*|0|MR|2|Le premier capitaine noir de l’équipe d’Afrique du Sud.
Cheslin Kolbe|za|RU|1993|M|*|0|OMR|2|Un des plus petits joueurs, mais un des plus rapides.
Brian O’Driscoll|ie|RU|1979|M|-|0||3|Le plus célèbre joueur irlandais.
Ilona Maher|us|RU|1996|F|*|0|O|2|Elle est médaillée de bronze en rugby à sept et très suivie sur internet.
Jessy Trémoulière|fr|RU|1992|F|?|0||3|Élue meilleure joueuse du monde en 2018, elle est aussi agricultrice.
Nikola Karabatic|fr|HA|1984|M|-|3|OM|1|Trois fois champion olympique avec l’équipe de France.
Luka Karabatic|fr|HA|1988|M|?|1|OM|2|Son grand frère Nikola est aussi une légende.
Thierry Omeyer|fr|HA|1976|M|-|2|OM|2|Un des meilleurs gardiens de l’histoire.
Daniel Narcisse|fr|HA|1979|M|-|2|OM|3|On l’appelait Air France, car il sautait très haut.
Jackson Richardson|fr|HA|1969|M|-|0|OM|2|Né à La Réunion, il est célèbre pour ses dreadlocks.
Jérôme Fernandez|fr|HA|1977|M|-|2|OM|3|Le meilleur buteur de l’histoire de l’équipe de France.
Dika Mem|fr|HA|1997|M|*|1|OM|2|Cet arrière gaucher a longtemps joué à Barcelone.
Ludovic Fabregas|fr|HA|1996|M|*|1|OM|2|Il joue pivot, devant le but adverse.
Luc Abalo|fr|HA|1984|M|-|3|OM|2|Cet ailier spectaculaire est aussi peintre.
Hugo Descat|fr|HA|1992|M|?|1|O|3|Un ailier spécialiste des penaltys.
Allison Pineau|fr|HA|1989|F|?|1|OM|2|Élue meilleure joueuse du monde en 2009.
Estelle Nze Minko|fr|HA|1991|F|?|1|OM|2|Capitaine de l’équipe de France championne du monde en 2023.
Cléopâtre Darleux|fr|HA|1989|F|-|1|OM|2|Gardienne de but, championne olympique à Tokyo.
Mathias Gidsel|dk|HA|1999|M|*|1|OPM|2|Champion olympique avec le Danemark à Paris.
Mikkel Hansen|dk|HA|1987|M|-|2|OPM|2|Il jouait avec un bandeau et a passé dix ans à Paris.
Mohamed Ali|us|BO|1942|M|-|1|OM|1|Il disait : « Vole comme un papillon, pique comme une abeille. »
Mike Tyson|us|BO|1966|M|-|0|M|1|Le plus jeune champion du monde des poids lourds, à 20 ans.
Tony Yoka|fr|BO|1992|M|?|1|OM|2|Champion olympique des super-lourds à Rio.
Estelle Mossely|fr|BO|1992|F|?|1|OM|2|Première Française championne olympique de boxe.
Brahim Asloum|fr|BO|1979|M|-|1|OM|3|Champion olympique de boxe à Sydney en 2000.
Marcel Cerdan|fr|BO|1916|M|-|0|M|2|Le grand amour de la chanteuse Édith Piaf.
Floyd Mayweather|us|BO|1977|M|?|0|OM|2|Il a gagné ses 50 combats professionnels.|Floyd Mayweather, Jr.
Manny Pacquiao|ph|BO|1978|M|?|0|M|2|Il a aussi été sénateur dans son pays.
Oleksandr Usyk|ua|BO|1987|M|?|1|OM|2|Champion olympique, puis champion du monde des poids lourds.
Tyson Fury|gb|BO|1988|M|?|0|M|2|Il mesure 2,06 mètres.
George Foreman|us|BO|1949|M|-|1|OM|3|Il a donné son prénom, George, à ses cinq fils.
Wladimir Klitschko|ua|BO|1976|M|-|1|OM|3|Son frère Vitali, boxeur lui aussi, est devenu maire de Kiev.
Ciryl Gane|fr|MM|1990|M|*|0|M|2|Le premier Français champion de l’UFC. Son surnom : Bon Gamin.
Francis Ngannou|cm|MM|1986|M|?|0|M|2|Il a commencé à s’entraîner à Paris, après un long voyage depuis le Cameroun.
Khabib Nurmagomedov|rus|MM|1988|M|-|0|M|3|Il a arrêté sa carrière sans avoir perdu un seul combat.
Simone Biles|us|GY|1997|F|*|7|OPM|1|Plusieurs figures de gymnastique portent son nom.
Nadia Comăneci|ro|GY|1961|F|-|5|OM|2|La première à obtenir la note parfaite de 10 aux Jeux, à 14 ans.
Mélanie de Jesus dos Santos|fr|GY|2000|F|*|0||2|Née en Martinique, elle s’est entraînée aux États-Unis avec Simone Biles.
Kaylia Nemour|dz|GY|2006|F|*|1|OPM|2|Née en France, elle a offert à l’Algérie sa première médaille d’or en gymnastique.
Rebeca Andrade|br|GY|1999|F|*|2|OPM|2|Elle a battu Simone Biles au sol à Paris.
Kōhei Uchimura|jp|GY|1989|M|-|3|OM|3|Un des plus grands gymnastes de l’histoire.
Émilie Le Pennec|fr|GY|1987|F|-|1|O|3|Première Française championne olympique de gymnastique, à Athènes en 2004.
Samir Aït Saïd|fr|GY|1989|M|?|0||2|Spécialiste des anneaux, il a porté le drapeau français aux Jeux de Tokyo.
Sunisa Lee|us|GY|2003|F|?|2|OPM|3|Championne olympique du concours général à Tokyo.
Jean-Claude Killy|fr|SK|1943|M|-|3|OM|2|Il a gagné les trois épreuves de ski alpin aux Jeux de Grenoble en 1968.
Alexis Pinturault|fr|SK|1991|M|-|0|OM|2|Vainqueur de la Coupe du monde de ski en 2021.
Clément Noël|fr|SK|1997|M|*|1|O|2|Champion olympique de slalom à Pékin en 2022.
Tessa Worley|fr|SK|1989|F|-|0|M|2|Petite mais très puissante, elle est la reine française du slalom géant.
Luc Alphand|fr|SK|1965|M|-|0||3|Vainqueur de la Coupe du monde de ski, puis du rallye Dakar en voiture.
Mikaela Shiffrin|us|SK|1995|F|*|3|OM|1|Elle a gagné plus de 100 courses de Coupe du monde, un record.
Lindsey Vonn|us|SK|1984|F|?|1|OM|2|Elle a repris la compétition à 40 ans, avec un genou artificiel.
Marcel Hirscher|at|SK|1989|M|?|2|OM|2|Il a gagné huit fois de suite la Coupe du monde de ski.
Marco Odermatt|ch|SK|1997|M|*|1|OM|2|Champion olympique de slalom géant à Pékin en 2022.
Hermann Maier|at|SK|1972|M|-|2|OM|3|Après une chute terrible à Nagano, il a gagné deux médailles d’or. On l’appelait Herminator.
Alberto Tomba|it|SK|1966|M|-|3|OM|3|Son surnom : la Bomba.
Edgar Grospiron|fr|SK|1969|M|-|1|OM|2|Champion olympique de ski de bosses à Albertville en 1992.
Perrine Laffont|fr|SK|1998|F|*|1|OM|2|Championne olympique de ski de bosses en 2018.
Tess Ledeux|fr|SK|2001|F|*|0|OM|2|Cette championne fait des figures en sautant sur des skis.
Marielle Goitschel|fr|SK|1945|F|-|2|OM|3|Sa sœur Christine était championne olympique comme elle.
Carole Montillet|fr|SK|1973|F|-|1|O|3|Championne olympique de descente en 2002.
Cyprien Sarrazin|fr|SK|1994|M|?|0||2|Il a gagné deux descentes de suite à Kitzbühel, en 2024.
Johannes Høsflot Klæbo|no|SK|1996|M|*|11|OM|2|Ce fondeur grimpe les côtes en courant sur ses skis.
Eileen Gu|cn|SK|2003|F|*|3|OM|2|Née aux États-Unis, elle skie pour la Chine et travaille comme mannequin.
Jason Lamy-Chappuis|fr|SK|1986|M|-|1|OM|3|Champion olympique de combiné nordique, puis pilote d’avion.
Ester Ledecká|cz|SB|1995|F|*|3|OM|3|Championne olympique de ski et de snowboard aux mêmes Jeux.
Shaun White|us|SB|1986|M|-|3|O|2|Ses cheveux roux lui ont valu le surnom de Tomate volante.
Pierre Vaultier|fr|SB|1987|M|-|2|OM|2|Deux fois champion olympique de snowboard cross.
Chloe Kim|us|SB|2000|F|*|2|OM|2|Championne olympique de snowboard à 17 ans.
Martin Fourcade|fr|BI|1988|M|-|6|OM|1|Il a gagné sept fois de suite la Coupe du monde de biathlon.
Quentin Fillon Maillet|fr|BI|1992|M|*|5|OM|1|Le Français le plus médaillé des Jeux d’hiver : 9 médailles.
Julia Simon|fr|BI|1996|F|*|3|OM|2|Elle a gagné le gros globe de cristal en 2023.
Lou Jeanmonnot|fr|BI|1998|F|*|2|OM|2|Elle skie et tire pour l’équipe de France de biathlon.
Justine Braisaz-Bouchet|fr|BI|1996|F|*|1|OM|2|Championne olympique de la mass start à Pékin en 2022.
Émilien Jacquelin|fr|BI|1995|M|*|1|OM|2|Il est connu pour son tir ultra-rapide.
Raphaël Poirée|fr|BI|1974|M|-|0|OM|3|Il a gagné quatre fois la Coupe du monde de biathlon.
Ole Einar Bjørndalen|no|BI|1974|M|-|8|OM|2|Il a participé à six Jeux d’hiver.
Johannes Thingnes Bø|no|BI|1993|M|-|5|OM|2|Son frère Tarjei est aussi un grand champion de biathlon.
Anaïs Bescond|fr|BI|1987|F|-|1|OM|3|Championne olympique du relais mixte en 2018.
Gabriella Papadakis|fr|PA|1995|F|-|1|OM|2|Championne olympique de danse sur glace avec Guillaume Cizeron.
Guillaume Cizeron|fr|PA|1994|M|*|2|OM|2|Champion olympique de danse sur glace avec Gabriella Papadakis.
Surya Bonaly|fr|PA|1973|F|-|0||2|Elle faisait des saltos arrière sur la glace.
Philippe Candeloro|fr|PA|1972|M|-|0|O|2|Il a patiné déguisé en d’Artagnan aux Jeux de Nagano.
Brian Joubert|fr|PA|1984|M|-|0|M|2|Champion du monde en 2007, il vient de Poitiers.
Yuzuru Hanyū|jp|PA|1994|M|?|2|OM|2|Ses fans lancent des Winnie l’ourson sur la glace.|Yuzuru Hanyu
Ilia Malinin|us|PA|2004|M|*|1|OM|2|Le premier à réussir un quadruple axel en compétition.
Laura Flessel|fr|ES|1971|F|-|2|OM|2|On l’appelait la Guêpe. Elle est ensuite devenue ministre des Sports.
Manon Apithy-Brunet|fr|ES|1996|F|*|1|OPM|2|Championne olympique de sabre à Paris.
Romain Cannone|fr|ES|1997|M|*|1|OM|2|Remplaçant au départ, il est devenu champion olympique d’épée à Tokyo.
Enzo Lefort|fr|ES|1991|M|?|1|OM|3|Né en Guadeloupe, ce fleurettiste est aussi photographe.
Ysaora Thibus|fr|ES|1991|F|?|0|OM|3|Championne du monde de fleuret en 2022.
Valentina Vezzali|it|ES|1974|F|-|6|OM|3|Six médailles d’or olympiques au fleuret.
Jean-François Lamour|fr|ES|1956|M|-|2|OM|3|Champion olympique de sabre, puis ministre des Sports.
Christian d’Oriola|fr|ES|1928|M|-|4|OM|3|Un des plus grands escrimeurs français, surnommé D’Artagnan.
Earvin N’Gapeth|fr|VO|1991|M|*|2|OP|1|Il chante aussi du rap, et son père jouait déjà en équipe de France.|Earvin Ngapeth
Jenia Grebennikov|fr|VO|1990|M|*|2|OP|2|Un des meilleurs liberos du monde : il défend des balles impossibles.
Antoine Brizard|fr|VO|1994|M|*|2|OP|2|Le passeur de l’équipe de France championne olympique à Paris.
Jean Patry|fr|VO|1996|M|*|2|OP|3|Ce gaucher joue pointu, le poste des grands marqueurs.
Paola Egonu|it|VO|1998|F|*|1|OPM|3|Meilleure joueuse du tournoi olympique à Paris.
Yūki Ishikawa|jp|VO|1995|M|*|0||3|Capitaine de l’équipe du Japon.
Félix Lebrun|fr|TT|2006|M|*|0|O|1|Médaillé aux Jeux de Paris à 17 ans, il joue avec des lunettes.
Alexis Lebrun|fr|TT|2003|M|*|0|O|1|Son petit frère Félix est aussi un champion.
Jean-Philippe Gatien|fr|TT|1968|M|-|0|OM|3|Champion du monde en 1993.
Ma Long|cn|TT|1988|M|?|6|OPM|3|Six médailles d’or olympiques : un record dans son sport.
Fan Zhendong|cn|TT|1997|M|?|3|OPM|3|Champion olympique en simple à Paris.
Tiger Woods|us|GO|1975|M|?|0|?|2|Il a gagné 15 tournois majeurs et joue en rouge le dimanche.
Rory McIlroy|gb|GO|1989|M|*|0|?|2|Né en Irlande du Nord, il a gagné le Masters d’Augusta en 2025.
Scottie Scheffler|us|GO|1996|M|*|1|OP?|3|Champion olympique de golf à Paris.
Céline Boutier|fr|GO|1993|F|*|0|?|2|Elle a gagné l’Evian Championship, en France, en 2023.
Jack Nicklaus|us|GO|1940|M|-|0|?|3|Il a gagné 18 tournois majeurs, le record. Son surnom : l’Ours d’or.
Viktor Axelsen|dk|BD|1994|M|?|2|OPM|3|Champion olympique à Tokyo et à Paris, il a appris le chinois.
Lin Dan|cn|BD|1983|M|-|2|OM|3|Deux fois champion olympique en simple.
Kelly Slater|us|SU|1972|M|?|0|M|2|Onze fois champion du monde de surf.
Kauli Vaast|fr|SU|2002|M|*|1|OP|2|Champion olympique chez lui, à Tahiti.
Gabriel Medina|br|SU|1993|M|*|0|OM|2|Sa photo, debout dans le ciel à côté de sa planche, a fait le tour du monde.
Johanne Defay|fr|SU|1993|F|?|0|O|2|Elle vient de La Réunion et a gagné le bronze aux Jeux de Paris.
Carissa Moore|us|SU|1992|F|?|1|OM|3|Première championne olympique de surf, née à Hawaï.
Tony Hawk|us|SD|1968|M|?|0|?|2|Le premier à réussir un 900 : deux tours et demi en l’air.
Nyjah Huston|us|SD|1994|M|*|0|OM|3|Il a gagné le bronze aux Jeux de Paris.
Rayssa Leal|br|SD|2008|F|*|0|OM|2|Médaillée olympique à 13 ans, on l’appelle la petite fée.
Aurélien Giraud|fr|SD|1998|M|*|0|M|2|Né à Lyon, il a été champion du monde en 2023.
Janja Garnbret|si|ER|1999|F|*|2|OPM|3|Deux fois championne olympique d’escalade.
Adam Ondra|cz|ER|1993|M|*|0|M|3|Il crie très fort en grimpant.
Catherine Destivelle|fr|ER|1960|F|?|0|?|2|Cette alpiniste a grimpé seule la face nord de l’Eiger.
Éric Tabarly|fr|VE|1931|M|-|0|?|2|Ses bateaux s’appelaient tous Pen Duick.
Florence Arthaud|fr|VE|1957|F|-|0|?|2|La première femme à gagner la Route du Rhum, en 1990.
Ellen MacArthur|gb|VE|1976|F|-|0|?|3|Deuxième du Vendée Globe à 24 ans.
Charline Picon|fr|VE|1984|F|?|1|OM|3|Championne olympique de planche à voile à Rio.
Armel Le Cléac’h|fr|VE|1977|M|?|0|?|2|Vainqueur du Vendée Globe, on l’appelle le Chacal.
François Gabart|fr|VE|1983|M|?|0|?|2|Il a fait le tour du monde en solitaire en 42 jours.
Charlie Dalin|fr|VE|1984|M|-|0|?|2|Il a gagné le Vendée Globe en 2025, avec un nouveau record.
Michel Desjoyeaux|fr|VE|1965|M|?|0|?|3|Le seul à avoir gagné deux fois le Vendée Globe.
Tony Estanguet|fr|CK|1978|M|-|3|OM|1|Trois fois champion olympique, il a organisé les Jeux de Paris.
Nicolas Gestin|fr|CK|2000|M|*|1|OPM|2|Champion olympique de canoë à Paris.
Steve Redgrave|gb|AV|1962|M|-|5|OM|3|Il a gagné une médaille d’or à cinq Jeux de suite, en aviron.
Cassandre Beaugrand|fr|TR|1997|F|*|1|OPM|2|Championne olympique à Paris, après avoir nagé dans la Seine.
Léo Bergère|fr|TR|1996|M|*|0|OM|2|Médaille de bronze aux Jeux de Paris.
Alistair Brownlee|gb|TR|1988|M|-|2|OM|3|Il a aidé son frère épuisé à finir une course en le portant.
Alexis Hanquinquant|fr|TR|1985|M|?|2|OPM|2|Champion paralympique, il a porté le drapeau français à Paris.
Althéa Laurin|fr|TK|2001|F|?|1|OPM|2|Première Française championne olympique de taekwondo, à Paris.
Tom Brady|us|FU|1977|M|-|0|?|2|Il a gagné sept Super Bowls.
Patrick Mahomes|us|FU|1995|M|*|0|?|2|Il joue quarterback à Kansas City.
Shohei Ohtani|jp|BB|1994|M|*|0|?|2|Il est aussi fort pour lancer la balle que pour la frapper.
Babe Ruth|us|BB|1895|M|-|0|?|3|La plus grande légende du baseball américain.
Wayne Gretzky|ca|HO|1961|M|-|0||2|On l’appelle the Great One. Son numéro 99 n’est plus porté en NHL.
Sidney Crosby|ca|HO|1987|M|*|2|OM|2|Il a marqué le but en or de la finale olympique de 2010.
Alexander Ovechkin|rus|HO|1985|M|*|0|M|3|Il a battu le record de buts de Wayne Gretzky en 2025.|Aleksandr Ovetchkine
`;
