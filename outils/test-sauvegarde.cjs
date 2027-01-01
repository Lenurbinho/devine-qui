// Sauvegarde sur une « tablette », restauration sur une autre, et fichiers incorrects : npm run sauvegarde
const {chromium}=require('playwright-core'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert');
const dir=path.join(__dirname,'..'),mt={'.html':'text/html','.js':'text/javascript','.json':'application/json','.png':'image/png'};
const srv=http.createServer((q,r)=>{const n=q.url.split('?')[0],f=path.join(dir,n=='/'?'index.html':decodeURI(n));if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':mt[path.extname(f)]||'text/plain'});r.end(fs.readFileSync(f))});
(async()=>{
  await new Promise(ok=>srv.listen(0,ok));const url=`http://localhost:${srv.address().port}/`,b=await chromium.launch({channel:'chrome'});
  const erreurs=[],tablette=async dq=>{const c=await b.newContext({viewport:{width:1280,height:752},acceptDownloads:true}),p=await c.newPage();p.on('pageerror',e=>erreurs.push(e.message));
    await p.goto(url);await p.evaluate(d=>{for(const k in d)localStorage['dq_'+k]=JSON.stringify(d[k])},dq);await p.reload();return p};
  const etat=p=>p.evaluate(async()=>{const l=k=>JSON.parse(localStorage['dq_'+k]??'null'),db=await new Promise(ok=>{const r=indexedDB.open('devine-qui',1);r.onsuccess=()=>ok(r.result)}),o=db.transaction('photos').objectStore('photos'),v=r=>new Promise(ok=>r.onsuccess=()=>ok(r.result)),[k,w]=await Promise.all([v(o.getAllKeys()),v(o.getAll())]);db.close();return {stats:l('stats'),album:l('album'),reglages:l('reglages'),photos:Object.fromEntries(k.map((x,i)=>[x,w[i]]))}});
  const palm=p=>p.click('[data-a=ecran][data-v=palmares]'),donne=async(p,t)=>{await p.setInputFiles('#restaure',{name:'s.json',mimeType:'application/json',buffer:Buffer.from(t)});await p.waitForSelector('#dlg[open]')};
  const photo=async(p,n)=>{await p.click('[data-a=ecran][data-v=album]');await p.setInputFiles('#photos',{name:n,mimeType:'image/png',buffer:fs.readFileSync(path.join(dir,'icone-192.png'))});await p.waitForSelector('#dlg[open]');await p.click('[data-a=ferme]');await p.click('[data-a=ecran][data-v=accueil]')};
  const J=(nom,m)=>({nom,m,v:1,n:0,pts:42,ok:3,man:6,rec:7});

  const A=await tablette({stats:{'joueur a':J('Joueur A',4),'joueur b':J('Joueur B',4)},album:{xavi:2,'sport-teddy-riner':3,'kylian-mbappe':1},reglages:{nb:3,noms:['Joueur A','Joueur B','Joueur C',''],niv:[3,1,2,1],mode:{foot:'tab',pays:'frere',sport:'tab',animaux:'tab',monuments:'frere',histoire:'tab',france:'drap',dep:'drap',ville:'drap'},tours:5,carte:false}});
  await photo(A,'Summer McIntosh.png');await palm(A);
  const [dl]=await Promise.all([A.waitForEvent('download'),A.click('[data-a=sauve]')]);
  assert.match(dl.suggestedFilename(),/^devine-qui-sauvegarde-\d{4}-\d\d-\d\d\.json$/);const txt=fs.readFileSync(await dl.path(),'utf8'),eA=await etat(A);
  assert.equal(Object.keys(eA.photos).length,1);await A.waitForSelector('#dlg[open]');

  const B=await tablette({stats:{autre:J('Autre',1)},album:{pele:1}});await photo(B,'Ariarne Titmus.png');await palm(B);const avant=await etat(B);
  await donne(B,txt);assert.match(await B.innerText('#dlg'),/2 joueurs au palmarès, 3 cartes dans l’album, 1 photo\b/);
  fs.mkdirSync(path.join(dir,'captures'),{recursive:true});await B.screenshot({path:path.join(dir,'captures','restaurer.png')});
  await B.click('#dlg [data-a=ferme]');assert.deepEqual(await etat(B),avant,'Annuler ne doit rien changer');
  await donne(B,txt);await B.click('#dlg [data-a=restaure]');await B.waitForSelector('#dlg h2:has-text("Sauvegarde restaurée")');
  await B.click('#dlg [data-a=ferme]');await B.screenshot({path:path.join(dir,'captures','palmares-restaure.png')});await B.reload();const eB=await etat(B);
  for(const k of ['stats','album','reglages'])assert.deepEqual(eB[k],eA[k],k);
  assert.deepEqual(Object.keys(eB.photos).sort(),['sport-ariarne-titmus','sport-summer-mcintosh']);assert.equal(eB.photos['sport-summer-mcintosh'],eA.photos['sport-summer-mcintosh']);

  await B.click('[data-a=ecran][data-v=accueil]').catch(()=>{});await palm(B).catch(()=>{});
  for(const t of ['bonjour','null','{}','{"jeu":"autre","version":1}']){await donne(B,t);assert.match(await B.innerText('#dlg'),/n’est pas une sauvegarde/);await B.click('#dlg [data-a=ferme]')}
  assert.deepEqual(await etat(B),eB,'Un mauvais fichier ne doit rien changer');
  await donne(B,JSON.stringify({jeu:'devine-qui',version:1,date:'<b>',stats:{x:{nom:'<img src=x onerror=window.pirate=1>',m:'<img src=x onerror=window.pirate=1>',rec:null}},album:{'"><i>':1},photos:{xavi:'x" onerror="window.pirate=1'},reglages:{noms:[1],niv:[9,9],mode:{foot:'constructor'},tours:99}}));
  await B.click('#dlg [data-a=restaure]');await B.waitForSelector('#dlg h2:has-text("Sauvegarde restaurée")');await B.waitForTimeout(200);
  const p=await etat(B);assert.equal(await B.evaluate(()=>window.pirate),undefined);assert.deepEqual(p.album,{});assert.deepEqual(p.photos,eB.photos);assert.deepEqual(p.reglages,eB.reglages);assert.equal(Object.values(p.stats)[0].m,0);

  await B.click('#dlg [data-a=ferme]');const vieux=JSON.parse(txt);delete vieux.reglages.nb;vieux.reglages.noms=['Ancien A','Ancien B'];vieux.reglages.niv=[2,3];await donne(B,JSON.stringify(vieux));await B.click('#dlg [data-a=restaure]');await B.waitForSelector('#dlg h2:has-text("Sauvegarde restaurée")');
  const o=(await etat(B)).reglages;assert.deepEqual([o.noms,o.niv,o.nb],[['Ancien A','Ancien B','',''],[2,3,1,1],3],'Ancienne sauvegarde à 2 joueurs');

  assert.deepEqual(erreurs,[]);await b.close();console.log('Sauvegarde et restauration : tout est bon.');process.exit()
})().catch(e=>{console.log('ÉCHEC',e);process.exit(1)});
