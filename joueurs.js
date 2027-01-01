// Base des joueurs. Une ligne = un joueur. Champs séparés par |
// nom | pays | poste(s) G D M A | naissance | pied (G, D, 2, ? = inconnu) | clubs principaux dans l'ordre
// | statut (* = joue dans le dernier club, ? = sans club, - = retraité)
// | titres (M = Coupe du monde, C = Ligue des champions, B = Ballon d'Or, E = Euro) | niveau 1 2 3 | numéro | anecdote | page Wikipédia si différente du nom
window.DATE_DONNEES = "1er janvier 2027";
window.CLUBS = {
  L1: "Monaco,PSG,Rennes,Lyon,Marseille,Nice,Saint-Étienne,Bordeaux,Lille,Montpellier,Toulouse,Reims,Guingamp,Caen,Cannes,Nancy,Metz,Auxerre,Nîmes,Nantes,Strasbourg,Lens,Troyes,Bastia,Valenciennes,Angers,Racing Paris",
  LL: "Real Madrid,FC Barcelone,Atlético de Madrid,Real Sociedad,Alavés,Séville,Getafe,Villarreal,Athletic Bilbao,Betis,Valence,Eibar,Gérone,La Corogne,Levante,Rayo Vallecano,Celta Vigo,Hércules,Real Saragosse,Espanyol,Majorque,Valladolid",
  PL: "Leicester,Chelsea,Manchester United,Manchester City,Crystal Palace,Liverpool,Arsenal,Tottenham,Aston Villa,Wolverhampton,Leeds,West Ham,Southampton,Brighton,Brentford,Blackburn,Everton,West Bromwich,Newcastle,Nottingham Forest,Bolton,Fulham,Stoke City,Queens Park Rangers",
  SA: "Juventus,AC Milan,Inter Milan,Palerme,AS Rome,Udinese,Sampdoria,Naples,Fiorentina,Salernitana,Parme,Côme,Lazio Rome,Brescia,Bologne,Atalanta,Vicence,Pérouse,Vérone,Torino",
  BL: "Borussia Dortmund,Bayern Munich,RB Leipzig,Mönchengladbach,Eintracht Francfort,Bayer Leverkusen,Werder Brême,Wolfsburg,Schalke 04,Stuttgart,Hambourg,Kaiserslautern,Karlsruhe"
};
window.JOUEURS_TXT = `
Kylian Mbappé|fr|A|1998|D|Monaco,PSG,Real Madrid|*|M18|1|10|Il a marqué un triplé en finale de la Coupe du monde 2022.
Ousmane Dembélé|fr|A|1997|2|Rennes,Borussia Dortmund,FC Barcelone,PSG|*|M18 C25,26 B25|1|10|Il tire aussi bien du pied gauche que du pied droit.
Antoine Griezmann|fr|A|1991|G|Real Sociedad,Atlético de Madrid,FC Barcelone,Orlando City|*|M18|1|7|Meilleur joueur et meilleur buteur de l'Euro 2016.
N'Golo Kanté|fr|M|1991|D|Caen,Leicester,Chelsea,Al-Ittihad,Fenerbahçe|*|M18 C21|1|13|Champion d'Angleterre surprise avec Leicester en 2016.
Paul Pogba|fr|M|1993|D|Manchester United,Juventus,Monaco|?|M18|1|6|Surnommé « La Pioche », buteur en finale du Mondial 2018.
Michael Olise|fr|MA|2001|G|Reading,Crystal Palace,Bayern Munich|*||1|17|Il est né à Londres.
Bradley Barcola|fr|A|2002|D|Lyon,PSG,Liverpool|*|C25,26|2|29|Formé à Lyon, près de Villeurbanne où il est né.
Désiré Doué|fr|MA|2005|D|Rennes,PSG|*|C25,26|1|14|Doublé en finale de la Ligue des champions 2025, à 19 ans.
William Saliba|fr|D|2001|D|Saint-Étienne,Nice,Marseille,Arsenal|*||2|2|Il a grandi à Bondy, comme Mbappé.
Aurélien Tchouaméni|fr|M|2000|D|Bordeaux,Monaco,Real Madrid|*|C24|2|14|Milieu, il dépanne aussi en défense centrale.
Eduardo Camavinga|fr|M|2002|G|Rennes,Real Madrid|*|C22,24|2|6|Il a débuté en Ligue 1 à 16 ans.
Mike Maignan|fr|G|1995|D|Lille,AC Milan|*||2|16|Surnommé « Magic Mike ».
Hugo Lloris|fr|G|1986|G|Nice,Lyon,Tottenham,Los Angeles FC|-|M18|2|1|Capitaine des Bleus champions du monde en 2018.
Olivier Giroud|fr|A|1986|G|Montpellier,Arsenal,Chelsea,AC Milan,Los Angeles FC,Lille|*|M18 C21|1|9|Champion de France avec Montpellier en 2012.
Karim Benzema|fr|A|1987|D|Lyon,Real Madrid,Al-Ittihad,Al-Hilal|?|C14,16,17,18,22 B22|1|9|Cinq Ligues des champions avec le Real Madrid.
Théo Hernandez|fr|D|1997|G|Alavés,Real Madrid,Real Sociedad,AC Milan,Al-Hilal|*|C18|2|19|Son frère Lucas est aussi international français.
Lucas Hernandez|fr|D|1996|G|Atlético de Madrid,Bayern Munich,PSG|*|M18 C20,25,26|2|21|Son frère Théo est aussi international français.
Jules Koundé|fr|D|1998|D|Bordeaux,Séville,FC Barcelone|*||2|23|Passionné de mode.
Dayot Upamecano|fr|D|1998|D|RB Salzbourg,RB Leipzig,Bayern Munich|*||2|2|Il est né à Évreux, en Normandie.
Adrien Rabiot|fr|M|1995|G|PSG,Toulouse,Juventus,Marseille,AC Milan|*||2|25|Reconnaissable à ses longs cheveux bouclés.
Warren Zaïre-Emery|fr|M|2006|D|PSG|*|C25,26|2|33|Il a joué en pro au PSG à 16 ans.
Rayan Cherki|fr|MA|2003|2|Lyon,Manchester City|*||2|10|Formé à Lyon, sa ville natale.
Hugo Ekitiké|fr|A|2002|D|Reims,PSG,Eintracht Francfort,Liverpool|*||2|22|Il est né à Reims et y a été formé.
Marcus Thuram|fr|A|1997|D|Guingamp,Mönchengladbach,Inter Milan|*||2|9|Son père Lilian a été champion du monde 1998.
Kingsley Coman|fr|A|1996|D|PSG,Juventus,Bayern Munich,Al-Nassr|*|C20|2|11|Buteur en finale de la Ligue des champions 2020… contre le PSG.
Ibrahima Konaté|fr|D|1999|D|RB Leipzig,Liverpool,Real Madrid|*||3|5|Il mesure plus d'1,90 m.
Lionel Messi|ar|A|1987|G|FC Barcelone,PSG,Inter Miami|*|M22 C06,09,11,15 B09,10,11,12,15,19,21,23|1|10|Recordman des Ballons d'Or : il en a 8.
Ángel Di María|ar|A|1988|G|Benfica,Real Madrid,Manchester United,PSG,Juventus,Rosario Central|*|M22 C14|2|11|Surnommé « El Fideo » (la nouille).
Lautaro Martínez|ar|A|1997|D|Racing Club,Inter Milan|*|M22|2|10|Surnommé « El Toro » (le taureau).
Julián Alvarez|ar|A|2000|D|River Plate,Manchester City,Atlético de Madrid|*|M22 C23|2|19|Surnommé « l'Araignée ».
Emiliano Martínez|ar|G|1992|D|Arsenal,Getafe,Aston Villa,Chelsea|*|M22|2|23|Héros des tirs au but en finale du Mondial 2022.
Paulo Dybala|ar|A|1993|G|Palerme,Juventus,AS Rome|*|M22|2|21|Il fête ses buts en mimant un masque.
Cristiano Ronaldo|pt|A|1985|D|Sporting Portugal,Manchester United,Real Madrid,Juventus,Al-Nassr|*|C08,14,16,17,18 B08,13,14,16,17 E16|1|7|Surnommé CR7, célèbre pour son cri « Siuuu ! ».
Vitinha|pt|M|2000|D|Porto,Wolverhampton,PSG|*|C25,26|2|17|Le chef d'orchestre du milieu parisien.|Vitinha (football, 13-02-2000)
Nuno Mendes|pt|D|2002|G|Sporting Portugal,PSG|*|C25,26|2|25|Un des latéraux les plus rapides du monde.|Nuno Mendes (football, 2002)
João Neves|pt|M|2004|D|Benfica,PSG|*|C25,26|2|87|Petit gabarit mais très bon de la tête.
Bruno Fernandes|pt|M|1994|D|Udinese,Sampdoria,Sporting Portugal,Manchester United|*||2|8|Capitaine de Manchester United.|Bruno Fernandes (football, 1994)
Bernardo Silva|pt|M|1994|G|Benfica,Monaco,Manchester City,Real Madrid|*|C23|2|20|Champion de France avec Monaco en 2017.
Neymar|br|A|1992|D|Santos,FC Barcelone,PSG,Al-Hilal,Santos|*|C15|1|10|Le transfert le plus cher de l'histoire : 222 millions d'euros.
Vinícius Júnior|br|A|2000|D|Flamengo,Real Madrid|*|C22,24|1|7|Il a marqué en finale de la Ligue des champions 2022 et 2024.
Raphinha|br|A|1996|G|Sporting Portugal,Rennes,Leeds,FC Barcelone|*||2|11|Il est passé par la Bretagne, à Rennes.
Marquinhos|br|D|1994|D|Corinthians,AS Rome,PSG|*|C25,26|1|5|Capitaine du PSG.
Thiago Silva|br|D|1984|D|Fluminense,AC Milan,PSG,Chelsea,Fluminense|*|C21|2|2|Il jouait encore à plus de 40 ans.
Alisson Becker|br|G|1992|D|Internacional,AS Rome,Liverpool|*|C19|2|1|Gardien, il a marqué de la tête avec Liverpool en 2021 !
Ederson|br|G|1993|G|Benfica,Manchester City,Fenerbahçe|*|C23|3|31|Un gardien célèbre pour ses relances au pied.|Ederson (football, 1993)
Casemiro|br|M|1992|D|São Paulo,Porto,Real Madrid,Manchester United,Inter Miami|*|C14,16,17,18,22|2|14|Il formait un trio mythique avec Modrić et Kroos.
Endrick|br|A|2006|G|Palmeiras,Lyon,Real Madrid|*||2|9|Il a porté le maillot de Lyon en 2026.|Endrick
Erling Haaland|no|A|2000|G|Molde,RB Salzbourg,Borussia Dortmund,Manchester City|*|C23|1|9|Surnommé « le Cyborg ».
Martin Ødegaard|no|M|1998|G|Real Madrid,Real Sociedad,Arsenal|*||2|8|Recruté par le Real Madrid à 16 ans.
Lamine Yamal|es|A|2007|G|FC Barcelone|*|M26 E24|1|10|Champion d'Europe le lendemain de ses 17 ans.
Pedri|es|M|2002|D|FC Barcelone|*|M26 E24|1|8|Il vient des îles Canaries.
Gavi|es|M|2004|D|FC Barcelone|*|M26|2|6|Il joue souvent avec les lacets défaits.|Gavi (football)
Rodri|es|M|1996|D|Villarreal,Atlético de Madrid,Manchester City,FC Barcelone|*|M26 C23 B24 E24|1|16|Élu meilleur joueur de la Coupe du monde 2026.|Rodri (football, 1996)
Nico Williams|es|A|2002|D|Athletic Bilbao|*|M26 E24|2|10|Son frère Iñaki joue pour le Ghana.
Fabián Ruiz|es|M|1996|G|Betis,Naples,PSG|*|M26 C25,26 E24|3|8|Il a tout gagné avec l'Espagne et le PSG.
Ferran Torres|es|A|2000|D|Valence,Manchester City,FC Barcelone,PSG|*|M26 E24|2|7|Il est né un 29 février !
Pau Cubarsí|es|D|2007|D|FC Barcelone|*|M26|3|5|Champion du monde à 19 ans.
Marc Cucurella|es|D|1998|G|Eibar,Getafe,Brighton,Chelsea,Real Madrid|*|M26 E24|3|24|Impossible de rater sa grande tignasse bouclée.
David Raya|es|G|1995|D|Brentford,Arsenal|*|M26 E24|3|1|Il est parti en Angleterre à 16 ans.
Sergio Ramos|es|D|1986|D|Séville,Real Madrid,PSG,Monterrey|?|M10 C14,16,17,18 E08,12|1|4|Un défenseur qui a marqué plus de 100 buts.
Dani Carvajal|es|D|1992|D|Bayer Leverkusen,Real Madrid,Getafe|*|C14,16,17,18,22,24 E24|2|2|Six Ligues des champions !|Daniel Carvajal
Jude Bellingham|en|M|2003|D|Birmingham,Borussia Dortmund,Real Madrid|*|C24|1|5|Il fête ses buts les bras grands ouverts.
Harry Kane|en|A|1993|D|Tottenham,Bayern Munich|*|B26|1|9|Meilleur buteur de l'histoire de l'Angleterre.
Bukayo Saka|en|A|2001|G|Arsenal|*||2|7|Il joue à Arsenal depuis qu'il est tout petit.
Phil Foden|en|MA|2000|G|Manchester City|*|C23|2|47|Supporter de Manchester City depuis l'enfance.
Declan Rice|en|M|1999|D|West Ham,Arsenal|*||2|41|Il a mis deux coups francs au Real Madrid dans le même match.
Cole Palmer|en|MA|2002|G|Manchester City,Chelsea|*|C23|2|10|Surnommé « Cold Palmer » : il mime qu'il a froid.
Trent Alexander-Arnold|en|D|1998|D|Liverpool,Real Madrid|*|C19|2|66|Un latéral champion des passes décisives.
Marcus Rashford|en|A|1997|D|Manchester United,Aston Villa,FC Barcelone,Manchester United|*||2|10|Il s'est battu pour les repas gratuits des écoliers anglais.
Mohamed Salah|eg|A|1992|G|Bâle,Chelsea,Fiorentina,AS Rome,Liverpool,Trabzonspor|*|C19|1|11|Surnommé « le Pharaon ».
Luka Modrić|hr|M|1985|D|Dinamo Zagreb,Tottenham,Real Madrid,AC Milan|*|C14,16,17,18,22,24 B18|1|10|Roi de la passe de l'extérieur du pied.
Robert Lewandowski|pl|A|1988|D|Lech Poznań,Borussia Dortmund,Bayern Munich,FC Barcelone,Chicago Fire|*|C20|1|9|Il a marqué 5 buts en 9 minutes en 2015 !
Kevin De Bruyne|be|M|1991|D|Genk,Chelsea,Werder Brême,Wolfsburg,Manchester City,Naples|*|C23|1|17|Surnommé KDB, roi de la passe décisive.
Thibaut Courtois|be|G|1992|G|Genk,Atlético de Madrid,Chelsea,Real Madrid|*|C22,24|1|1|Il mesure 2 mètres.
Romelu Lukaku|be|A|1993|G|Anderlecht,West Bromwich,Everton,Chelsea,Manchester United,Inter Milan,AS Rome,Naples,Fenerbahçe|*||2|9|Meilleur buteur de l'histoire de la Belgique.
Achraf Hakimi|ma|D|1998|D|Real Madrid,Borussia Dortmund,Inter Milan,PSG|*|C18,25,26|1|2|Demi-finaliste du Mondial 2022 avec le Maroc.
Gianluigi Donnarumma|it|G|1999|D|AC Milan,PSG,Manchester City|*|C25 E21|1|99|Il mesure 1,96 m et a débuté en Serie A à 16 ans.
Khvicha Kvaratskhelia|ge|A|2001|D|Dinamo Batoumi,Naples,PSG|*|C25,26|1|7|Surnommé « Kvaradona » à Naples.
Virgil van Dijk|nl|D|1991|D|Groningue,Celtic Glasgow,Southampton,Liverpool|*|C19|1|4|Capitaine des Pays-Bas.
Manuel Neuer|de|G|1986|D|Schalke 04,Bayern Munich|*|M14 C13,20|1|1|Le gardien qui joue aussi comme un libéro.
Thomas Müller|de|MA|1989|D|Bayern Munich,Vancouver Whitecaps|*|M14 C13,20|2|25|Meilleur buteur du Mondial 2010.|Thomas Müller (football)
Jamal Musiala|de|MA|2003|D|Bayern Munich|*||2|10|Il a grandi en partie en Angleterre.
Florian Wirtz|de|MA|2003|D|Bayer Leverkusen,Liverpool|*||2|7|Champion d'Allemagne invaincu avec Leverkusen en 2024.
Joshua Kimmich|de|MD|1995|D|Bayern Munich|*|C20|2|6|Il joue au milieu ou arrière droit.
Antonio Rüdiger|de|D|1993|D|Stuttgart,AS Rome,Chelsea,Real Madrid|*|C21,24|3|22|Connu pour ses courses de sprinteur très bizarres.
Marc-André ter Stegen|de|G|1992|D|Mönchengladbach,FC Barcelone,Gérone,Ajax Amsterdam|*|C15|2|1|Longtemps la doublure de Neuer en équipe d'Allemagne.
Sadio Mané|sn|A|1992|D|RB Salzbourg,Southampton,Liverpool,Bayern Munich,Al-Nassr|*|C19|1|10|Il a fait construire un hôpital dans son village.
Victor Osimhen|ng|A|1998|D|Wolfsburg,Lille,Naples,Galatasaray|*||2|9|Il jouait avec un masque noir sur le visage.
Son Heung-min|kr|A|1992|2|Hambourg,Bayer Leverkusen,Tottenham,Los Angeles FC|*||1|7|Le plus grand joueur asiatique de Premier League.
Federico Valverde|uy|M|1998|D|Peñarol,La Corogne,Real Madrid|*|C22,24|2|8|Des poumons énormes et une frappe de mule.
Luis Suárez|uy|A|1987|D|Groningue,Ajax Amsterdam,Liverpool,FC Barcelone,Atlético de Madrid,Inter Miami|*|C15|1|9|Il formait la « MSN » avec Messi et Neymar.|Luis Suárez (football, 1987)
Pierre-Emerick Aubameyang|ga|A|1989|D|Lille,Monaco,Saint-Étienne,Borussia Dortmund,Arsenal,FC Barcelone,Chelsea,Marseille,La Corogne|*||2|17|Il a fêté des buts avec des masques de super-héros.
Alexander Isak|se|A|1999|D|Borussia Dortmund,Real Sociedad,Newcastle,Liverpool|*||2|9|Un des transferts les plus chers de Premier League.
Viktor Gyökeres|se|A|1998|D|Coventry,Sporting Portugal,Arsenal|*||3|14|Il fête ses buts en mimant un masque avec ses doigts.
Arda Güler|tr|M|2005|G|Fenerbahçe,Real Madrid|*|C24|2|15|Surnommé « le Messi turc ».
Luis Díaz|co|A|1997|D|Porto,Liverpool,Bayern Munich|*||2|14|Ailier colombien révélé à Porto.|Luis Díaz (football, 1997)
James Rodríguez|co|M|1991|G|Porto,Monaco,Real Madrid,Bayern Munich,Everton,Rayo Vallecano,Atlético Nacional|*|C16,17|2|10|Meilleur buteur du Mondial 2014.
Keylor Navas|cr|G|1986|D|Levante,Real Madrid,PSG,Nottingham Forest,Pumas|*|C16,17,18|2|1|Trois Ligues des champions de suite.
Jan Oblak|si|G|1993|D|Benfica,Atlético de Madrid|*||3|13|Sa sœur est basketteuse professionnelle.
Riyad Mahrez|dz|A|1991|G|Leicester,Manchester City,Al-Ahli,Al-Shamal|*|C23|1|7|Né en région parisienne, champion d'Afrique 2019 avec l'Algérie.
Zinédine Zidane|fr|M|1972|D|Cannes,Bordeaux,Juventus,Real Madrid|-|M98 C02 B98 E00|1|10|Deux buts de la tête en finale du Mondial 1998.|Zinédine Zidane
Thierry Henry|fr|A|1977|D|Monaco,Juventus,Arsenal,FC Barcelone,New York Red Bulls|-|M98 C09 E00|1|14|Meilleur buteur de l'histoire d'Arsenal.
Michel Platini|fr|M|1955|D|Nancy,Saint-Étienne,Juventus|-|C85 B83,84,85 E84|1|10|9 buts en 5 matchs à l'Euro 1984.
Franck Ribéry|fr|A|1983|D|Metz,Marseille,Bayern Munich,Fiorentina,Salernitana|-|C13|1|7|Né à Boulogne-sur-Mer, idole de Munich.
Éric Cantona|fr|A|1966|D|Auxerre,Marseille,Bordeaux,Montpellier,Nîmes,Leeds,Manchester United|-||2|7|Le « King » au col relevé, devenu acteur.
Fabien Barthez|fr|G|1971|D|Toulouse,Marseille,Monaco,Manchester United,Nantes|-|M98 C93 E00|1|16|Laurent Blanc embrassait son crâne avant chaque match.
Marcel Desailly|fr|D|1968|D|Nantes,Marseille,AC Milan,Chelsea|-|M98 C93,94 E00|2|8|Surnommé « The Rock » (le roc).
Lilian Thuram|fr|D|1972|D|Monaco,Parme,Juventus,FC Barcelone|-|M98 E00|2|15|2 buts en équipe de France… le même soir, en demi-finale 1998.
Didier Deschamps|fr|M|1968|D|Nantes,Marseille,Bordeaux,Juventus,Chelsea,Valence|-|M98 C93,96 E00|1|7|Champion du monde comme joueur et comme sélectionneur.
Patrick Vieira|fr|M|1976|D|Cannes,AC Milan,Arsenal,Juventus,Inter Milan,Manchester City|-|M98 E00|2|4|Capitaine d'un Arsenal invaincu en 2004.
Claude Makélélé|fr|M|1973|D|Nantes,Marseille,Celta Vigo,Real Madrid,Chelsea,PSG|-|C02|2|6|Un poste porte son nom : le « rôle Makélélé ».
David Trezeguet|fr|A|1977|D|Monaco,Juventus,Hércules|-|M98 E00|2|20|Auteur du but en or en finale de l'Euro 2000.
Laurent Blanc|fr|D|1965|D|Montpellier,Naples,Nîmes,Saint-Étienne,Auxerre,FC Barcelone,Marseille,Inter Milan,Manchester United|-|M98 E00|2|5|Premier but en or de l'histoire de la Coupe du monde.
Bixente Lizarazu|fr|D|1969|G|Bordeaux,Athletic Bilbao,Bayern Munich,Marseille|-|M98 C01 E00|2|69|Il a porté le numéro 69 : né en 69, 1,69 m.
Robert Pirès|fr|M|1973|D|Metz,Marseille,Arsenal,Villarreal,Aston Villa|-|M98 E00|3|7|Passeur sur le but en or de l'Euro 2000.
Youri Djorkaeff|fr|MA|1968|D|Strasbourg,Monaco,PSG,Inter Milan,Kaiserslautern,Blackburn,Bolton|-|M98 E00|3|6|Surnommé « le Snake ».
Jean-Pierre Papin|fr|A|1963|D|Club Bruges,Marseille,AC Milan,Bayern Munich,Bordeaux|-|C94 B91|3|9|Ses reprises de volée s'appellent des « papinades ».
Raymond Kopa|fr|A|1931|D|Angers,Reims,Real Madrid|-|C57,58,59 B58|3|18|Premier Français Ballon d'Or.
Just Fontaine|fr|A|1933|D|Nice,Reims|-||3|17|13 buts en une seule Coupe du monde (1958) : record !
Alain Giresse|fr|M|1952|D|Bordeaux,Marseille|-|E84|3|12|Milieu de 1,63 m, membre du « carré magique ».
Raphaël Varane|fr|D|1993|D|Lens,Real Madrid,Manchester United,Côme|-|M18 C14,16,17,18|1|4|Champion d'Europe et du monde la même année, en 2018.
Blaise Matuidi|fr|M|1987|G|Troyes,Saint-Étienne,PSG,Juventus,Inter Miami|-|M18|2|14|Surnommé « Marathon Man ».
Dimitri Payet|fr|M|1987|D|Nantes,Saint-Étienne,Lille,Marseille,West Ham,Vasco da Gama|-||2|10|Né à La Réunion, but fantastique contre la Roumanie à l'Euro 2016.
Patrice Evra|fr|D|1981|G|Nice,Monaco,Manchester United,Juventus,Marseille,West Ham|-|C08|2|3|Son cri : « I love this game ! ».
Nicolas Anelka|fr|A|1979|D|PSG,Arsenal,Real Madrid,Liverpool,Manchester City,Bolton,Chelsea,Juventus,West Bromwich|-|C00 E00|2|39|Il a joué dans une douzaine de clubs.
Pelé|br|A|1940|2|Santos,New York Cosmos|-|M58,62,70|1|10|Le seul joueur triple champion du monde.
Diego Maradona|ar|MA|1960|G|Boca Juniors,FC Barcelone,Naples,Séville|-|M86|1|10|« La main de Dieu » et le but du siècle… dans le même match.
Ronaldo (le Brésilien)|br|A|1976|D|Cruzeiro,PSV Eindhoven,FC Barcelone,Inter Milan,Real Madrid,AC Milan,Corinthians|-|M94,02 B97,02|1|9|« Il Fenomeno », deux buts en finale du Mondial 2002.|Ronaldo
Ronaldinho|br|MA|1980|D|Grêmio,PSG,FC Barcelone,AC Milan,Flamengo|-|M02 C06 B05|1|10|Le magicien au grand sourire.
Roberto Carlos|br|D|1973|G|Palmeiras,Inter Milan,Real Madrid,Fenerbahçe|-|M02 C98,00,02|2|3|Son coup franc de 1997 contre la France défie la physique.|Roberto Carlos (football)
Cafu|br|D|1970|D|São Paulo,Real Saragosse,AS Rome,AC Milan|-|M94,02 C07|2|2|Il a joué trois finales de Coupe du monde d'affilée.
Kaká|br|M|1982|D|São Paulo,AC Milan,Real Madrid,Orlando City|-|M02 C07 B07|1|22|Dernier Ballon d'Or avant le règne Messi-Ronaldo.
Rivaldo|br|MA|1972|G|Palmeiras,La Corogne,FC Barcelone,AC Milan|-|M02 C03 B99|2|10|Célèbre pour un retourné à la dernière minute en 2001.
Romário|br|A|1966|D|Vasco da Gama,PSV Eindhoven,FC Barcelone,Valence,Flamengo|-|M94|2|11|Meilleur joueur du Mondial 1994.
Zico|br|M|1953|D|Flamengo,Udinese|-||3|10|Surnommé « le Pelé blanc ».|Zico
Sócrates|br|M|1954|D|Corinthians,Fiorentina|-||3|8|Footballeur et médecin !|Sócrates
Garrincha|br|A|1933|D|Botafogo,Corinthians|-|M58,62|3|7|Dribbleur génial aux jambes arquées.
Marcelo|br|D|1988|G|Fluminense,Real Madrid,Olympiakos|-|C14,16,17,18,22|2|12|Latéral aux dribbles d'attaquant.|Marcelo (football, 1988)
Raí|br|M|1965|D|São Paulo,PSG|-|M94|3|10|Idole du PSG des années 90 et petit frère de Sócrates.|Raí
Juninho|br|M|1975|D|Vasco da Gama,Lyon|-||2|8|Le roi du coup franc, 7 fois champion de France avec Lyon.|Juninho
Alfredo Di Stéfano|ar,es|A|1926|D|River Plate,Real Madrid,Espanyol|-|C56,57,58,59,60 B57,59|3|9|Il a marqué dans cinq finales de Coupe d'Europe de suite.
Gabriel Batistuta|ar|A|1969|D|River Plate,Boca Juniors,Fiorentina,AS Rome,Inter Milan|-||2|9|Surnommé « Batigol », statue à Florence.
Juan Román Riquelme|ar|M|1978|D|Boca Juniors,FC Barcelone,Villarreal|-||3|10|Un meneur de jeu à l'ancienne.
Sergio Agüero|ar|A|1988|D|Atlético de Madrid,Manchester City,FC Barcelone|-||2|10|But du titre à la 94e minute en 2012 avec City.
Gonzalo Higuaín|ar|A|1987|D|River Plate,Real Madrid,Naples,Juventus,AC Milan,Chelsea,Inter Miami|-||3|9|Cet Argentin est né… à Brest !
Carlos Tévez|ar|A|1984|D|Boca Juniors,West Ham,Manchester United,Manchester City,Juventus|-|C08|3|32|Il a joué dans les deux clubs de Manchester.
Javier Zanetti|ar|D|1973|D|Inter Milan|-|C10|3|4|Plus de 850 matchs avec l'Inter.
Johan Cruyff|nl|A|1947|D|Ajax Amsterdam,FC Barcelone,Feyenoord|-|C71,72,73 B71,73,74|2|14|Une feinte porte son nom.
Marco van Basten|nl|A|1964|D|Ajax Amsterdam,AC Milan|-|C89,90 B88,89,92 E88|2|9|Une reprise de volée légendaire en finale de l'Euro 1988.
Ruud Gullit|nl|MA|1962|D|PSV Eindhoven,AC Milan,Sampdoria,Chelsea|-|C89,90 B87 E88|2|10|Inoubliable avec ses dreadlocks.
Frank Rijkaard|nl|M|1962|D|Ajax Amsterdam,Real Saragosse,AC Milan|-|C89,90,95 E88|3|8|Il a entraîné le Barça de Ronaldinho.
Dennis Bergkamp|nl|A|1969|D|Ajax Amsterdam,Inter Milan,Arsenal|-||2|10|Il avait peur de l'avion !
Arjen Robben|nl|A|1984|G|PSV Eindhoven,Chelsea,Real Madrid,Bayern Munich|-|C13|1|10|Il rentrait sur son pied gauche… et tout le monde le savait.
Wesley Sneijder|nl|M|1984|2|Ajax Amsterdam,Real Madrid,Inter Milan,Galatasaray,Nice|-|C10|2|10|Finaliste du Mondial 2010.
Robin van Persie|nl|A|1983|G|Feyenoord,Arsenal,Manchester United,Fenerbahçe|-||2|20|Une tête plongeante géniale contre l'Espagne en 2014.
Clarence Seedorf|nl|M|1976|D|Ajax Amsterdam,Sampdoria,Real Madrid,Inter Milan,AC Milan|-|C95,98,03,07|3|10|Le seul à gagner la C1 avec trois clubs différents.
Edwin van der Sar|nl|G|1970|D|Ajax Amsterdam,Juventus,Fulham,Manchester United|-|C95,08|3|1|1 311 minutes sans encaisser de but en championnat.
Franz Beckenbauer|de|D|1945|D|Bayern Munich,New York Cosmos,Hambourg|-|M74 C74,75,76 B72,76 E72|2|5|Surnommé « le Kaiser » (l'Empereur).
Gerd Müller|de|A|1945|D|Bayern Munich|-|M74 C74,75,76 B70 E72|3|13|Surnommé « Der Bomber ».
Lothar Matthäus|de|M|1961|D|Mönchengladbach,Bayern Munich,Inter Milan|-|M90 B90 E80|3|10|Il a joué cinq Coupes du monde.
Jürgen Klinsmann|de|A|1964|D|Stuttgart,Inter Milan,Monaco,Tottenham,Bayern Munich,Sampdoria|-|M90 E96|3|18|Il fêtait ses buts en plongeant sur la pelouse.
Oliver Kahn|de|G|1969|D|Karlsruhe,Bayern Munich|-|C01 E96|2|1|Seul gardien élu meilleur joueur d'un Mondial (2002).
Michael Ballack|de|M|1976|2|Kaiserslautern,Bayer Leverkusen,Bayern Munich,Chelsea|-||3|13|Souvent finaliste malheureux.
Miroslav Klose|de|A|1978|D|Kaiserslautern,Werder Brême,Bayern Munich,Lazio Rome|-|M14|2|11|16 buts en Coupe du monde, et un salto pour les fêter.
Bastian Schweinsteiger|de|M|1984|D|Bayern Munich,Manchester United,Chicago Fire|-|M14 C13|2|7|Surnommé « Schweini ».
Philipp Lahm|de|D|1983|D|Stuttgart,Bayern Munich|-|M14 C13|2|21|Capitaine de l'Allemagne championne du monde 2014.
Toni Kroos|de|M|1990|2|Bayern Munich,Bayer Leverkusen,Real Madrid|-|M14 C13,16,17,18,22,24|1|8|Six Ligues des champions et des passes au millimètre.
Mesut Özil|de|M|1988|G|Schalke 04,Werder Brême,Real Madrid,Arsenal,Fenerbahçe|-|M14|2|10|Le roi de la passe décisive.
Gianluigi Buffon|it|G|1978|D|Parme,Juventus,PSG|-|M06|1|1|Il a joué jusqu'à 45 ans.
Andrea Pirlo|it|M|1979|D|Brescia,Inter Milan,AC Milan,Juventus,New York City|-|M06 C03,07|2|21|L'élégance, les passes… et les coups francs.
Francesco Totti|it|A|1976|D|AS Rome|-|M06|2|10|25 saisons dans un seul club : la Roma.
Alessandro Del Piero|it|A|1974|D|Juventus,Sydney FC|-|M06 C96|2|10|Meilleur buteur de l'histoire de la Juventus.
Paolo Maldini|it|D|1968|D|AC Milan|-|C89,90,94,03,07|2|3|Son père et son fils ont aussi joué à Milan.
Franco Baresi|it|D|1960|D|AC Milan|-|M82 C89,90,94|3|6|Milan a retiré son numéro 6.
Fabio Cannavaro|it|D|1973|D|Naples,Parme,Inter Milan,Juventus,Real Madrid|-|M06 B06|2|5|Un défenseur Ballon d'Or !
Roberto Baggio|it|A|1967|D|Fiorentina,Juventus,AC Milan,Bologne,Inter Milan,Brescia|-|B93|2|10|Son tir au but raté en finale 1994 est entré dans l'histoire.
Gennaro Gattuso|it|M|1978|D|Salernitana,AC Milan|-|M06 C03,07|3|8|Surnommé « Ringhio » (le grogneur).
Filippo Inzaghi|it|A|1973|D|Parme,Atalanta,Juventus,AC Milan|-|M06 C03,07|3|9|« Il est né hors-jeu », disait-on de lui.
Paolo Rossi|it|A|1956|D|Vicence,Pérouse,Juventus,AC Milan,Vérone|-|M82 C85 B82|3|20|Triplé contre le Brésil au Mondial 1982.|Paolo Rossi (football)
Giorgio Chiellini|it|D|1984|G|Fiorentina,Juventus,Los Angeles FC|-|E21|2|3|Un défenseur mordu… par Luis Suárez en 2014.
Marco Materazzi|it|D|1973|?|Pérouse,Everton,Inter Milan|-|M06 C10|2|23|C'est lui qui a reçu le coup de tête de Zidane en 2006.
Andrés Iniesta|es|M|1984|D|FC Barcelone,Vissel Kobe|-|M10 C06,09,11,15 E08,12|1|8|Auteur du but vainqueur en finale du Mondial 2010.
Xavi|es|M|1980|D|FC Barcelone,Al-Sadd|-|M10 C06,09,11,15 E08,12|1|6|Le cerveau du grand Barça.|Xavi
Iker Casillas|es|G|1981|G|Real Madrid,Porto|-|M10 C00,02,14 E08,12|1|1|Surnommé « San Iker », capitaine de l'Espagne 2010.
Carles Puyol|es|D|1978|D|FC Barcelone|-|M10 C06,09,11 E08|2|5|Le capitaine chevelu du Barça.
Gerard Piqué|es|D|1987|D|Manchester United,Real Saragosse,FC Barcelone|-|M10 C08,09,11,15 E12|1|3|Il a inventé la Kings League.
Raúl|es|A|1977|G|Real Madrid,Schalke 04|-|C98,00,02|2|7|Il embrassait son alliance à chaque but.|Raúl (football)
Fernando Torres|es|A|1984|D|Atlético de Madrid,Liverpool,Chelsea,AC Milan|-|M10 C12 E08,12|2|9|Surnommé « El Niño » (l'enfant).
David Villa|es|A|1981|2|Real Saragosse,Valence,FC Barcelone,Atlético de Madrid,New York City|-|M10 C11 E08|2|7|Meilleur buteur de l'histoire de l'Espagne.
Xabi Alonso|es|M|1981|D|Real Sociedad,Liverpool,Real Madrid,Bayern Munich|-|M10 C05,14 E08,12|2|14|Devenu un entraîneur réputé.
Cesc Fàbregas|es|M|1987|D|Arsenal,FC Barcelone,Chelsea,Monaco|-|M10 E08,12|2|4|Titulaire à Arsenal dès 17 ans.
Sergio Busquets|es|M|1988|D|FC Barcelone,Inter Miami|-|M10 C09,11,15 E12|2|5|Son père était gardien du Barça.
David Silva|es|M|1986|G|Valence,Manchester City,Real Sociedad|-|M10 E08,12|2|21|Surnommé « Merlin » à Manchester.
Pep Guardiola|es|M|1971|D|FC Barcelone,Brescia,AS Rome|-|C92|2|4|Devenu l'un des plus grands entraîneurs du monde.
Luís Figo|pt|MA|1972|D|Sporting Portugal,FC Barcelone,Real Madrid,Inter Milan|-|C02 B00|2|10|Son passage du Barça au Real a fait scandale.
Eusébio|pt|A|1942|D|Benfica|-|C62 B65|3|13|Surnommé « la Panthère noire ».|Eusébio (football)
Deco|pt|M|1977|D|Porto,FC Barcelone,Chelsea|-|C04,06|3|20|Né au Brésil, international portugais.|Deco
Pepe|pt|D|1983|D|Porto,Real Madrid,Beşiktaş|-|C14,16,17 E16|2|3|Il a joué un Euro à 41 ans.|Pepe (football)
Pedro Miguel Pauleta|pt|A|1973|D|La Corogne,Bordeaux,PSG|-||3|9|Surnommé « l'Aigle des Açores ».|Pauleta
David Beckham|en|M|1975|D|Manchester United,Real Madrid,AC Milan,PSG,Los Angeles Galaxy|-|C99|1|7|Roi du coup franc, aujourd'hui patron de l'Inter Miami.
Wayne Rooney|en|A|1985|D|Everton,Manchester United,DC United|-|C08|1|10|Un retourné acrobatique inoubliable contre City en 2011.
Steven Gerrard|en|M|1980|D|Liverpool,Los Angeles Galaxy|-|C05|2|8|Héros du « miracle d'Istanbul » en 2005.
Frank Lampard|en|M|1978|D|West Ham,Chelsea,Manchester City,New York City|-|C12|2|8|Un milieu avec des stats d'attaquant.
Michael Owen|en|A|1979|D|Liverpool,Real Madrid,Newcastle,Manchester United,Stoke City|-|B01|3|10|Ballon d'Or à 22 ans.|Michael Owen (football)
Alan Shearer|en|A|1970|D|Southampton,Blackburn,Newcastle|-||3|9|260 buts en Premier League : record.
John Terry|en|D|1980|D|Chelsea|-|C12|2|26|Capitaine historique de Chelsea.|John Terry (football)
Rio Ferdinand|en|D|1978|D|West Ham,Leeds,Manchester United|-|C08|3|5|Il formait une muraille avec Vidić.
Bobby Charlton|en|MA|1937|2|Manchester United|-|M66 C68 B66|3|9|Survivant du crash aérien de Munich en 1958.
Gary Lineker|en|A|1960|D|Leicester,Everton,FC Barcelone,Tottenham|-||3|10|Jamais un seul carton de toute sa carrière !
Ryan Giggs|gb-wls|MA|1973|G|Manchester United|-|C99,08|2|11|13 titres de champion d'Angleterre.
Gareth Bale|gb-wls|A|1989|G|Tottenham,Real Madrid,Los Angeles FC|-|C14,16,17,18,22|1|11|Un retourné fabuleux en finale 2018.
George Best|gb-nir|A|1946|2|Manchester United|-|C68 B68|3|7|Surnommé « le cinquième Beatles ».
Peter Schmeichel|dk|G|1963|D|Brøndby,Manchester United,Sporting Portugal,Aston Villa,Manchester City|-|C99 E92|3|1|Son fils Kasper est gardien lui aussi.
Zlatan Ibrahimović|se|A|1981|D|Malmö,Ajax Amsterdam,Juventus,Inter Milan,FC Barcelone,AC Milan,PSG,Manchester United,Los Angeles Galaxy|-||1|10|Il parle de lui à la troisième personne. « Zlatan. »
Andriy Shevchenko|ua|A|1976|D|Dynamo Kiev,AC Milan,Chelsea|-|C03 B04|2|7|Tir au but vainqueur en finale de C1 2003.|Andriy Chevtchenko
Pavel Nedvěd|cz|M|1972|2|Sparta Prague,Lazio Rome,Juventus|-|B03|3|11|Il courait sans jamais s'arrêter.
Petr Čech|cz|G|1982|G|Rennes,Chelsea,Arsenal|-|C12|2|1|Il jouait avec un casque de protection.
Lev Yachine|ru|G|1929|D|Dynamo Moscou|-|B63 E60|3|1|Le seul gardien Ballon d'Or : « l'Araignée noire ».
Ferenc Puskás|hu|A|1927|G|Honvéd Budapest,Real Madrid|-|C59,60,66|3|10|Le prix du plus beau but de l'année porte son nom.
Hristo Stoitchkov|bg|A|1966|G|CSKA Sofia,FC Barcelone,Parme|-|C92 B94|3|8|Demi-finaliste du Mondial 1994 avec la Bulgarie.
Gheorghe Hagi|ro|M|1965|G|Steaua Bucarest,Real Madrid,Brescia,FC Barcelone,Galatasaray|-||3|10|Surnommé « le Maradona des Carpates ».
Michael Laudrup|dk|MA|1964|2|Lazio Rome,Juventus,FC Barcelone,Real Madrid,Ajax Amsterdam|-|C92|3|10|Maître de la passe aveugle.
Eden Hazard|be|A|1991|D|Lille,Chelsea,Real Madrid|-|C22|1|10|Champion de France avec Lille en 2011.
Vincent Kompany|be|D|1986|D|Anderlecht,Hambourg,Manchester City|-||2|4|Devenu entraîneur du Bayern Munich.
Didier Drogba|ci|A|1978|D|Guingamp,Marseille,Chelsea,Galatasaray|-|C12|1|11|Égalisation et tir au but vainqueur en finale 2012.
Yaya Touré|ci|M|1983|D|Monaco,FC Barcelone,Manchester City|-|C09|2|42|Quatre fois Ballon d'Or africain.
Samuel Eto'o|cm|A|1981|D|Real Madrid,Majorque,FC Barcelone,Inter Milan,Chelsea,Everton,Sampdoria|-|C00,06,09,10|1|9|Triplé championnat-coupe-C1 deux années de suite.
Roger Milla|cm|A|1952|D|Valenciennes,Monaco,Bastia,Saint-Étienne,Montpellier|-||3|9|Buteur au Mondial à 42 ans, et roi de la danse du poteau de corner.
George Weah|lr|A|1966|D|Monaco,PSG,AC Milan,Chelsea,Manchester City,Marseille|-|B95|2|9|Devenu président de son pays, le Liberia !
Jay-Jay Okocha|ng|M|1973|D|Eintracht Francfort,Fenerbahçe,PSG,Bolton|-||3|10|« So good they named him twice » : un génie du dribble.
Michael Essien|gh|M|1982|D|Bastia,Lyon,Chelsea,Real Madrid,AC Milan|-|C12|3|5|Surnommé « le Bison ».
Abedi Pelé|gh|M|1964|G|Marseille,Lille,Lyon,Torino|-|C93|3|10|Père d'André et Jordan Ayew.
Rabah Madjer|dz|A|1958|D|Racing Paris,Porto,Valence|-|C87|3|8|Un but du talon en finale : la « madjer ».
Diego Forlán|uy|A|1979|2|Manchester United,Villarreal,Atlético de Madrid,Inter Milan|-||3|10|Meilleur joueur du Mondial 2010.
Hugo Sánchez|mx|A|1958|G|Atlético de Madrid,Real Madrid,Rayo Vallecano|-||3|9|Il fêtait ses buts par un salto.|Hugo Sánchez
Carlos Valderrama|co|M|1961|D|Montpellier,Valladolid,Tampa Bay|-||3|10|La coiffure blonde la plus célèbre du foot.
Hidetoshi Nakata|jp|M|1977|D|Pérouse,AS Rome,Parme,Bologne,Fiorentina,Bolton|-||3|7|Première star japonaise en Europe.
Park Ji-sung|kr|M|1981|D|PSV Eindhoven,Manchester United,Queens Park Rangers|-|C08|3|13|Surnommé « l'homme aux trois poumons ».
Roy Keane|ie|M|1971|D|Nottingham Forest,Manchester United,Celtic Glasgow|-|C99|3|16|Le capitaine le plus redouté d'Angleterre.
José Luis Chilavert|py|G|1965|G|Real Saragosse,Vélez Sarsfield,Strasbourg|-||3|1|Un gardien qui tirait les coups francs et les penaltys !
Davor Šuker|hr|A|1968|G|Séville,Real Madrid,Arsenal,West Ham|-|C98|3|9|Meilleur buteur du Mondial 1998.
`;
