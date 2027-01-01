// Script qui a fabriqué france.js. À relancer seulement pour tout refaire (fichiers à récupérer d'abord) :
//   regions.json  : https://etalab-datasets.geo.data.gouv.fr/contours-administratifs/2024/geojson/regions-1000m.geojson (IGN Admin Express, licence ouverte)
//   communes.json : https://geo.api.gouv.fr/communes?fields=nom,code,codeRegion,population,surface,centre (INSEE, licence ouverte)
//   pays50.json   : https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_admin_0_countries.geojson (Natural Earth, domaine public)
//   departements.json : https://geo.api.gouv.fr/departements
// node outils/construire-france.cjs <dossier de ces fichiers>
const fs=require('fs'),path=require('path'),D=process.argv[2],J=f=>JSON.parse(fs.readFileSync(path.join(D,f),'utf8'));
const G=J('regions.json').features,C=J('communes.json'),DEP=J('departements.json');
// clé | code INSEE | niveau | chef-lieu | autres noms | à manger | à savoir
const L=`IDF|11|1|Paris|ile de france region parisienne|le paris-brest et le brie|C’est la région la plus peuplée : près d’un Français sur cinq y habite.
CVL|24|3|Orléans||la tarte Tatin|On y trouve Chambord, le plus grand des châteaux de la Loire.
BFC|27|3|Dijon|bourgogne franche comte|le bœuf bourguignon et le comté|La Seine y prend sa source, en Côte-d’Or.
NOR|28|1|Rouen|basse normandie haute normandie|le camembert et la teurgoule|Les Alliés ont débarqué sur ses plages le 6 juin 1944.
HDF|32|1|Lille|nord pas de calais picardie|le maroilles et la carbonade flamande|Le tunnel sous la Manche y commence : l’Angleterre n’est qu’à une trentaine de kilomètres.
GES|44|1|Strasbourg|alsace lorraine champagne ardenne|la choucroute et la quiche lorraine|C’est la seule région qui touche quatre pays : Belgique, Luxembourg, Allemagne et Suisse.
PDL|52|2|Nantes||les rillettes du Mans|Chaque année, des voitures de course y tournent pendant 24 heures, au Mans.
BRE|53|1|Rennes|breizh|les crêpes et le kouign-amann|Selon la légende, Merlin l’enchanteur vivait dans sa forêt de Brocéliande.
NAQ|75|2|Bordeaux|aquitaine limousin poitou charentes|le canelé et le gâteau basque|On y grimpe la dune du Pilat, la plus haute d’Europe.
OCC|76|2|Toulouse|midi pyrenees languedoc roussillon|le cassoulet et l’aligot|Des avions Airbus y sont assemblés, à Toulouse.
ARA|84|2|Lyon|auvergne rhone alpes|le reblochon et le gratin dauphinois|Le mont Blanc, le plus haut sommet des Alpes, s’y trouve.
PAC|93|1|Marseille|paca sud|la bouillabaisse et la ratatouille|Les gorges du Verdon sont l’un des plus grands canyons d’Europe.
COR|94|1|Ajaccio|corsica|le brocciu et la charcuterie de châtaigne|Napoléon Bonaparte y est né, à Ajaccio, en 1769.
GUA|01|2|Basse-Terre||le bokit et le colombo|Vues du ciel, ses deux plus grandes îles ressemblent à un papillon.
MTQ|02|2|Fort-de-France||les accras de morue et le colombo|En 1902, l’éruption de la montagne Pelée a détruit la ville de Saint-Pierre.
GUY|03|3|Cayenne||le bouillon d’aouara|Les fusées Ariane décollent de Kourou.
REU|04|1|Saint-Denis|reunion|le rougail saucisses et les samoussas|Le piton de la Fournaise est l’un des volcans les plus actifs du monde.
MAY|06|3|Mamoudzou||le mataba, des feuilles de manioc au lait de coco|Une barrière de corail entoure son immense lagon.`.replace('charcuterie de châtaigne','farine de châtaigne').split('\n').map(l=>l.split('|'));
/* Projection Lambert 93 pour l'Hexagone, simple pour l'outre-mer */
const rad=Math.PI/180,e=.0818191910428158,iso=p=>Math.log(Math.tan(Math.PI/4+p/2)*((1-e*Math.sin(p))/(1+e*Math.sin(p)))**(e/2)),gN=p=>1/Math.sqrt(1-e*e*Math.sin(p)**2);
const p1=44*rad,p2=49*rad,a=6378137,n=Math.log(gN(p2)*Math.cos(p2)/(gN(p1)*Math.cos(p1)))/(iso(p1)-iso(p2)),K=a*gN(p1)*Math.cos(p1)/n*Math.exp(n*iso(p1)),R0=K*Math.exp(-n*iso(46.5*rad));
const lam=([x,y])=>{const r=K*Math.exp(-n*iso(y*rad)),t=n*(x-3)*rad;return [r*Math.sin(t)/1e3,-(R0-r*Math.cos(t))/1e3]};
const plat=([x,y])=>[x*Math.cos(y*rad),-y];
const W=2000,H=1000,B={GUA:[40,30,400,290],MTQ:[40,355,400,290],GUY:[40,680,400,290],REU:[1560,190,400,290],MAY:[1560,520,400,290]};
const anneaux=g=>(g.type=='Polygon'?[g.coordinates]:g.coordinates).flat();
const cadre=l=>{const x=l.map(p=>p[0]),y=l.map(p=>p[1]);return [Math.min(...x),Math.min(...y),Math.max(...x),Math.max(...y)]};
const geo=k=>G.find(f=>f.properties.code==k).geometry,metro=L.filter(l=>!B[l[0]]),cm=cadre(metro.flatMap(l=>anneaux(geo(l[1])).flat().map(lam)));
const place=(c,[x,y,w,h],m)=>{const k=Math.min((w-2*m)/(c[2]-c[0]),(h-2*m)/(c[3]-c[1])),dx=x+w/2-k*(c[0]+c[2])/2,dy=y+h/2-k*(c[1]+c[3])/2;return ([u,v])=>[+(u*k+dx).toFixed(1),+(v*k+dy).toFixed(1)]};
const pm=place(cm,[480,0,1040,H],15),cadres={},regions=[],fond=[];
for(const [k,code,niv,cap,alias,miam,info] of L){const co=C.filter(c=>c.codeRegion==code),chef=co.find(c=>c.nom==cap),A=anneaux(geo(code)),pr=B[k]?plat:lam,pl=cadres[k]=B[k]?place(cadre(A.flat().map(plat)),B[k],28):pm,f=p=>pl(pr(p));
  const PA=A.map(r=>r.map(f)),som=x=>co.reduce((s,c)=>s+(c[x]||0),0),grande=co.slice().sort((x,y)=>y.population-x.population)[0];
  const d=PA.map(r=>'M'+r.slice(0,-1).map(p=>p.join(',')).join('L')+'Z').join(''),nom=G.find(x=>x.properties.code==code).properties.nom.replace("'",'’');
  regions.push({id:'reg-'+k,nom,niv:+niv,alias,cap,capPop:chef.population,ville:grande.nom,pop:som('population'),km2:Math.round(som('surface')/100),om:B[k]?1:0,deps:DEP.filter(x=>x.codeRegion==code).map(x=>x.nom.replace("'",'’')),miam,info});
  fond.push(['reg-'+k,d,cadre(PA.flat()).map(x=>Math.round(x*10)/10),f(chef.centre.coordinates),...(B[k]?[B[k]]:[])]);
}
/* Pays voisins, coupés au bord de la carte ou de l'encart */
const coupe=(r,[x,y,w,h])=>{const t=(l,dedans,inter)=>l.flatMap((p,i)=>{const q=l[(i+l.length-1)%l.length];return dedans(p)?dedans(q)?[p]:[inter(q,p),p]:dedans(q)?[inter(q,p)]:[]});const X=v=>(p,q)=>[v,p[1]+(q[1]-p[1])*(v-p[0])/(q[0]-p[0])],Y=v=>(p,q)=>[p[0]+(q[0]-p[0])*(v-p[1])/(q[1]-p[1]),v];
  r=t(r,p=>p[0]>=x,X(x));r=t(r,p=>p[0]<=x+w,X(x+w));r=t(r,p=>p[1]>=y,Y(y));return t(r,p=>p[1]<=y+h,Y(y+h))};
const P=J('pays50.json').features,autour=(liste,pr,pl,c)=>liste.flatMap(k=>anneaux(P.find(f=>f.properties.ISO_A2_EH==k).geometry)).filter(r=>r.some(p=>p[0]>-65&&p[0]<30)).map(r=>coupe(r.slice(0,-1).map(p=>pl(pr(p))),c)).filter(r=>r.length>2).map(r=>'M'+r.map(p=>p.map(v=>+v.toFixed(1)).join(',')).join('L')+'Z').join('');
const voisins=autour(['ES','PT','IT','CH','DE','BE','LU','GB','AD','MC','NL','IE','AT','LI','DZ','TN','MA','SI','CZ','PL','HR','BA','HU','SK','DK','RS','ME','AL','GR','MK','XK','SM','VA'],lam,pm,[-700,-60,W+1400,H+120]),voisinsGuyane=autour(['BR','SR'],plat,cadres.GUY,B.GUY);
fs.writeFileSync(path.join(__dirname,'..','france.js'),`// Les 18 régions françaises, fabriquées par outils/construire-france.cjs. Populations et superficies : INSEE et IGN par geo.api.gouv.fr (relevé du 1er janvier 2027).
window.REGIONS=[\n${regions.map(x=>JSON.stringify(x)).join(',\n')}\n];
// Fond de carte : IGN Admin Express 2024, licence ouverte. [région, tracé, cadre, chef-lieu, encart d'outre-mer]. voisins : pays autour, Natural Earth, domaine public
window.FRANCE={w:${W},h:${H},voisins:${JSON.stringify(voisins)},voisinsGuyane:${JSON.stringify(voisinsGuyane)},p:[\n${fond.map(x=>JSON.stringify(x)).join(',\n')}\n]};\n`);
// Contrôle : quelles régions se touchent (sommets communs)
const S={};for(const l of metro)S[l[0]]=new Set(anneaux(geo(l[1])).flat().map(p=>p.join()));
for(const x in S)console.log(x,Object.keys(S).filter(y=>y!=x&&[...S[x]].some(p=>S[y].has(p))).join(' '));
