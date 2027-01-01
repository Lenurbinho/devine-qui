// Joue de vraies parties dans Chrome et range les captures dans captures/ : npm install, puis npm run partie
const {chromium}=require("playwright-core"),http=require("http"),fs=require("fs"),path=require("path");
const mt={".html":"text/html",".js":"text/javascript",".json":"application/json",".png":"image/png"};
const dir=process.argv[2]||"..";const cap=path.join(__dirname,"..","captures");fs.mkdirSync(cap,{recursive:true});let rate=0;
http.createServer((q,r)=>{let f=path.join(__dirname,dir,q.url=="/"?"index.html":decodeURI(q.url.split("?")[0]));if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{"content-type":mt[path.extname(f)]||"text/plain"});r.end(fs.readFileSync(f))}).listen(8099);
(async()=>{const b=await chromium.launch({channel:"chrome"});const p=await b.newPage({viewport:{width:1280,height:752},hasTouch:true});
p.on("pageerror",e=>{rate=1;console.log("ERREUR",e.message)});p.on("console",m=>m.type()=="error"&&!/Failed to load/.test(m.text())&&console.log("C",m.text()));
const shot=n=>p.screenshot({path:path.join(cap,n+".png")});const a=(x,v)=>p.click(`[data-a="${x}"]${v!==undefined?`[data-v="${v}"]`:""}`);
const st=()=>p.evaluate(()=>JSON.parse(localStorage.dq_partie));
await p.goto("http://localhost:8099/");await p.waitForTimeout(600);await shot("accueil");
await a("theme","foot");await p.fill("#nom0","Joueur A");await p.fill("#nom1","Joueur B");await p.click('[data-a=niv][data-v="2"][data-x="0"]');await a("tours","1");await shot("reglages");
await a("debut");await shot("choix");await p.click('[data-a=secret] >> nth=0');await p.click('.centre .go');
await p.click('[data-a=q] >> nth=0');await p.waitForTimeout(200);await shot("rep");await a("ferme");await p.click('[data-a=q] >> nth=1');await a("ferme");
await a("onglet","3");await p.click('[data-a=q] >> nth=0');await a("ferme");await a("libre");await a("lib","non");await a("ferme");await shot("questions");
// mauvaise puis bonne
await a("chercher","propose");await p.fill("#cherche","zi");await p.waitForTimeout(100);await p.fill("#cherche","chilavert");await p.click("#props button");await a("ferme");
let s=await st();const nom=await p.evaluate(id=>JOUEURS_TXT.split("\n").map(l=>l.split("|")[0]).find(n=>n&&n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ø/g,"o").replace(/ı/g,"i").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")==id),s.secret);
await a("chercher","propose");await p.fill("#cherche",nom);await shot("prop");await a("propose",s.secret);await p.waitForTimeout(800);await shot("rev_foot");console.log(nom,(await st()).score);
await a("suite");await p.click('[data-a=secret] >> nth=1');await p.click('.centre .go');await a("abandon");await a("abandon");await a("suite");await p.waitForTimeout(600);await shot("fin");
await p.click('[data-v=palmares]');await shot("palm");await p.click('[data-v=accueil]');
await a("theme","pays");await a("debut");await shot("drapeau");await a("indice");s=await st();const pn=await p.evaluate(id=>PAYS.find(x=>x.id==id).nom,s.secret);
await a("chercher","propose");await p.fill("#cherche",pn);await a("propose",s.secret);await shot("carte1");
// toucher la carte deux fois sur la capitale
for(let i=0;i<2;i++){const c=await p.evaluate(id=>{const s=document.querySelector("#cjeu"),k=CARTE.p.find(x=>x[0]==id)[3],q=new DOMPoint(...k).matrixTransform(s.getScreenCTM());return [q.x,q.y]},s.secret);await p.mouse.click(...c);await p.waitForTimeout(1700);if(!i)await shot("carte2")}
await p.waitForTimeout(1200);await shot("rev_pays");console.log(pn,(await st()).bonus,(await st()).score);
await a("quitter");await a("quitter");await p.click('[data-v=transferts]');await shot("transf");await p.click('[data-v=accueil]');
await p.evaluate(()=>{const a={};JOUEURS_TXT.trim().split("\n").slice(0,30).forEach(l=>a[l.split("|")[0].toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-")]=1);localStorage.dq_album=JSON.stringify(a)});
await p.click('[data-v=album]');await p.setInputFiles("#photos",[{name:"Summer McIntosh.png",mimeType:"image/png",buffer:fs.readFileSync(path.join(cap,"drapeau.png"))},{name:"truc.png",mimeType:"image/png",buffer:fs.readFileSync(path.join(cap,"drapeau.png"))}]);await p.waitForTimeout(700);console.log((await p.innerText("#dlg")).split("\n")[0]);await a("passe");await p.waitForSelector("#dlg h2:has-text(\"1 photo rangée\")");await a("ferme");await shot("album");await p.reload();await p.waitForTimeout(800);await p.click('[data-v=kylian-mbappe]');await p.waitForTimeout(300);await shot("vign");await a("ferme");
await p.setViewportSize({width:800,height:1200});await p.click('[data-v=accueil]');await a("theme","pays");await a("mode","tab");await a("debut");await shot("portrait");
// toutes les questions sur tous les éléments
await p.setViewportSize({width:380,height:800});await shot("tel");console.log("débord",await p.evaluate(()=>document.documentElement.scrollWidth));
await b.close();console.log(rate?"Des erreurs sont apparues.":"Parties jouées sans erreur.");process.exit(rate)})().catch(e=>{console.log(e);process.exit(1)});
