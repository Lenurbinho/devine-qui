// Script qui a fabriqué pays.js, drapeaux.js et carte.js. À relancer seulement pour tout refaire :
// npm i flag-icons mapshaper sharp svgo d3-geo world-countries, et télécharger dans le dossier courant, depuis nvkelso/natural-earth-vector (dossier geojson) :
// ne_10m_admin_0_countries_fra.geojson et ne_10m_populated_places.geojson. Les fichiers sont écrits dans ../src.
// Après coup, trois langues ont été passées à null dans pays.js : IL.ar, ER.ar, MY.en.
const fs=require("fs"),J=f=>JSON.parse(fs.readFileSync(f));
const wc=require("world-countries"),sharp=require("sharp"),{optimize}=require("svgo");
const ne=J("ne_10m_admin_0_countries_fra.geojson").features.map(f=>f.properties);
const pl=J("ne_10m_populated_places.geojson").features.map(f=>f.properties);
const S=s=>new Set(s.trim().split(/\s+/));
const L1=S("FR ES IT DE GB PT BE CH NL IE GR PL SE NO DK FI AT RU UA TR HR US CA MX BR AR CL CO PE UY CU JM CN JP IN KR AU NZ MA DZ TN EG SN CI CM ZA NG KE MG LU MC QA SA TH VN");
const L2=S("IS CZ HU RO BG RS SI SK AL BA ME MK EE LV LT BY MD CY MT GE AM AZ VA SM AD LI XK IL PS LB SY IQ IR JO AE KW OM YE AF PK BD LK NP MN KP ID MY SG PH KH LA MM KZ UZ MV ML BF NE TD MR GN TG BJ GA CG CD ET SO SD LY GH AO NA ZW ZM MZ TZ UG RW MU CV EC BO PY VE CR PA GT HN NI SV DO HT BS FJ");
const NOM={CN:"Chine",VA:"Vatican",FM:"Micronésie",MM:"Birmanie",VN:"Vietnam",KN:"Saint-Christophe-et-Niévès",CZ:"République tchèque",ST:"Sao Tomé-et-Principe",CD:"République démocratique du Congo",CG:"République du Congo",PW:"Palaos",MU:"Maurice",TL:"Timor oriental"};
const CAP={BO:"Sucre",ZA:"Pretoria",LK:"Sri Jayawardenapura",BJ:"Porto-Novo",CI:"Yamoussoukro",TZ:"Dodoma",PS:"Ramallah",KZ:"Noursoultan",MM:"Naypyidaw",NG:"Abuja",SZ:"Mbabane",IL:"Jérusalem",MY:"Kuala Lumpur",CL:"Santiago",CH:"Berne",MA:"Rabat",JP:"Tokyo",NL:"Amsterdam",PH:"Manille",GB:"Londres",RS:"Belgrade",BA:"Sarajevo",GE:"Tbilissi",PT:"Lisbonne"};
const CAPN={KZ:"Astana",IL:"Jérusalem (statut contesté)",PS:"Ramallah (siège du gouvernement)",UA:"Kiev (Kyiv)",LK:"Sri Jayawardenapura Kotte",BO:"Sucre (le gouvernement est à La Paz)",PW:"Ngerulmud",MC:"Monaco",SG:"Singapour",VA:"Cité du Vatican",KW:"Koweït",AE:"Abou Dabi",GD:"Saint-Georges",SM:"Saint-Marin",GT:"Guatemala",TD:"N'Djaména",TO:"Nuku'alofa",AZ:"Bakou",CO:"Bogota",CR:"San José",IN:"New Delhi"};
const CAPX={GQ:["Ciudad de la Paz",10.823,1.589],BI:["Gitega",29.93,-3.43],NR:["Yaren",166.92,-0.547],XK:["Pristina",21.166,42.667],SG:["Singapour",103.85,1.29]};
const q={etoile:S("US CN VN KP TR TN DZ MA PK SG MY MM SY JO SO DJ ET SN GH CM TG BF GW CF CD LR MZ ZW AO SS ST CV KM BI CL CU PA BR VE HN SR KN GD AU NZ PG SB TV NR FM MH WS IL PH TL TJ UZ AZ TM XK BA DM MR LY"),etoileN:S("HR PY GQ CR SI AD NI"),
croix:S("CH DK SE NO FI IS GR GB GE DO TO MT AU NZ TV FJ SK RS DM JM BI"),croixN:S("ES VA LI SM MD PT ME BR"),
lune:S("TR TN DZ MR LY PK MY SG MV KM AZ TM UZ BN NP"),luneN:S("MN HR"),
roi:S("GB ES BE NL LU DK SE NO MC LI VA AD MA LS SZ SA JO BH KW QA OM AE BN MY TH KH BT JP TO CA AU NZ PG SB TV JM BS BZ GD AG LC VC KN"),
med:S("FR ES IT MC SI HR BA ME AL GR TR CY SY LB IL PS EG LY TN DZ MA MT"),
fr:S("FR BE CH LU MC CA CI SN ML BF NE TG BJ GA CG CD CM CF TD GN DJ BI MG KM SC HT VU RW GQ"),
ue:S("FR DE IT ES PT BE NL LU IE DK SE FI AT GR PL CZ SK HU SI HR RO BG EE LV LT CY MT"),
eq:S("EC CO BR GA CG CD UG KE SO ID ST"),eqN:S("MV KI"),
cdm:S("BR DE IT AR FR UY ES GB"),hote:S("UY IT FR BR CH SE CL GB MX DE AR ES US JP KR ZA RU QA CA"),
moy:S("TR SY LB IL PS JO IQ IR SA YE OM AE QA BH KW EG CY"),moyN:S("CY TR"),
ase:S("TH VN LA KH MM MY SG ID PH BN TL"),
car:S("CU JM HT DO BS BB TT GD LC VC DM AG KN"),carN:S("BZ GY SR")};
const extra={RU:"EU AS",TR:"EU AS",GE:"EU AS",AM:"EU AS",AZ:"EU AS",KZ:"EU AS",CY:"EU AS",EG:"AF AS"};
(async()=>{const out=[],flags={};
for(const c of wc){const a=c.cca2;if(!(c.unMember||["VA","PS","XK"].includes(a)))continue;
 const n=ne.find(x=>x.ISO_A2_EH==a&&!/Territoires|Îles|île|Ilha/.test(x.NAME_FR))||ne.find(x=>x.ISO_A2_EH==a);if(!n){console.log("pas de carte",a);continue}
 let cap=CAPX[a];if(!cap){const cs=pl.filter(x=>(x.ISO_A2==a)&&/Admin-0/.test(x.FEATURECLA));
  const p=cs.find(x=>x.NAME_FR==CAP[a])||cs.find(x=>x.FEATURECLA=="Admin-0 capital");if(!p||CAP[a]&&p.NAME_FR!=CAP[a])console.log("capitale ?",a,cs.map(x=>x.NAME_FR));if(!p)continue;
  cap=[CAPN[a]||p.NAME_FR,+p.LONGITUDE.toFixed(3),+p.LATITUDE.toFixed(3)]}
 const tri=(k)=>q[k+"N"]&&q[k+"N"].has(a)?null:q[k].has(a);
 let svg=fs.readFileSync(`node_modules/flag-icons/flags/4x3/${a.toLowerCase()}.svg`,"utf8");
 svg=optimize(svg,{multipass:true,floatPrecision:svg.length>20000?1:2}).data;flags[a.toLowerCase()]=svg;
 const raw=await sharp(Buffer.from(svg)).resize(320,240,{fit:"fill"}).flatten({background:"#fff"}).raw().toBuffer();const k={rouge:0,bleu:0,vert:0,jaune:0,noir:0,blanc:0};
 for(let i=0;i<raw.length;i+=3){const r=raw[i]/255,g=raw[i+1]/255,b=raw[i+2]/255,M=Math.max(r,g,b),m=Math.min(r,g,b),s=M?(M-m)/M:0;let h=M==m?0:M==r?60*(((g-b)/(M-m))%6):M==g?60*((b-r)/(M-m)+2):60*((r-g)/(M-m)+4);if(h<0)h+=360;
  if(M<.22)k.noir++;else if(s<.18){if(M>.8)k.blanc++}else if(h<17||h>335)k.rouge++;else if(h<38){}else if(h<66)k.jaune++;else if(h>75&&h<172)k.vert++;else if(h>=180&&h<262)k.bleu++}
 const coul={};for(const x in k){const p=k[x]/76800*100;coul[x]=p>3?1:p<.5?0:null}
 const cont=(extra[a]||{Europe:"EU",Asia:"AS",Africa:"AF",Americas:"AM",Oceania:"OC"}[c.region]);
 out.push({id:a,nom:NOM[a]||n.NAME_FR.replace(/’/g,"'"),niv:L1.has(a)?1:L2.has(a)?2:3,cont,am:c.subregion=="South America"?1:0,cap:cap[0],lon:cap[1],lat:cap[2],pop:n.POP_EST,an:n.POP_YEAR,aire:Math.round(c.area),enclave:c.landlocked?1:0,front:c.borders.length,fra:c.borders.includes("FRA")?1:0,
  en:c.languages.eng?1:0,es:c.languages.spa?1:0,ar:c.languages.ara?1:0,pt:c.languages.por?1:0,coul,
  ...Object.fromEntries("etoile croix lune roi med fr ue eq cdm hote moy ase car".split(" ").map(x=>[x,tri(x)===null?null:+tri(x)]))})}
out.sort((x,y)=>x.nom.localeCompare(y.nom,"fr"));
for(const x of ["gb-eng","gb-wls","gb-nir"])flags[x]=optimize(fs.readFileSync(`node_modules/flag-icons/flags/4x3/${x}.svg`,"utf8"),{multipass:true,floatPrecision:1}).data;
fs.writeFileSync("../src/pays.js","// 196 pays (193 membres de l'ONU + Vatican, Palestine, Kosovo). null = réponse discutable : la question est offerte\nwindow.PAYS=[\n"+out.map(x=>JSON.stringify(x)).join(",\n")+"\n];\n");
fs.writeFileSync("../src/drapeaux.js","// Drapeaux : flag-icons (licence MIT)\nwindow.DRAPEAUX="+JSON.stringify(flags).replace(/","/g,'",\n"')+";\n");
console.log(out.length,out.map(x=>x.nom+":"+x.cap+":"+Object.entries(x.coul).filter(e=>e[1]!==0).map(e=>e[0].slice(0,2)+(e[1]===null?"?":"")).join("")).join(" | "));
// carte
const {geoNaturalEarth1,geoPath}=await import("d3-geo");
require("child_process").execSync("npx mapshaper ne_10m_admin_0_countries_fra.geojson -filter 'ISO_A2_EH!=\"AQ\"' -simplify weighted 9% keep-shapes -clean -o carte.json format=geojson",{stdio:"ignore"});
const g=J("carte.json");g.features.forEach(f=>{const x=f.geometry;if(!x)return;const fix=r=>{let a=0;for(let i=0;i<r.length-1;i++)a+=(r[i+1][0]-r[i][0])*(r[i+1][1]+r[i][1]);return a};(x.type=="Polygon"?[x.coordinates]:x.coordinates).forEach(p=>p.forEach((r,i)=>{const cw=fix(r)>0;if(i==0?!cw:cw)r.reverse()}))});
const pr=geoNaturalEarth1().rotate([-11,0]).fitExtent([[4,4],[1996,1000]],{type:"FeatureCollection",features:g.features});const gp=geoPath(pr).digits(1);
const H=Math.ceil(gp.bounds({type:"FeatureCollection",features:g.features})[1][1]+4);
const m=[];const ids=new Set(out.map(x=>x.id));
for(const f of g.features){if(!f.geometry)continue;const a=f.properties.ISO_A2_EH,d=gp(f);if(!d)continue;const main=ids.has(a)&&!/Territoires|Îles|île|Ilha/.test(f.properties.NAME_FR.replace("Îles Marshall","M").replace("Îles Salomon","S"));
 let b=null;if(main){const ps=f.geometry.type=="Polygon"?[f.geometry.coordinates]:f.geometry.coordinates;let best=null,ar=-1;const o=out.find(x=>x.id==a);
  for(const p of ps){const w={type:"Polygon",coordinates:p},z=gp.area(w);if(z>ar){ar=z;best=w}}b=gp.bounds(best).flat().map(v=>Math.round(v*10)/10);const c=pr([o.lon,o.lat]).map(v=>Math.round(v*10)/10);
  b=[Math.min(b[0],c[0]),Math.min(b[1],c[1]),Math.max(b[2],c[0]),Math.max(b[3],c[1])];m.push([a,d,b,c])}else m.push(["",d])}
console.log("sans forme:",[...ids].filter(i=>!m.some(x=>x[0]==i)),H,m.filter(x=>x[0]).length);
fs.writeFileSync("../src/carte.js",`// Fond de carte : Natural Earth (domaine public), version « France ». [pays, tracé, cadre, capitale]\nwindow.CARTE={w:2000,h:${H},p:[\n`+m.map(x=>JSON.stringify(x)).join(",\n")+"\n]};\n");
})();
