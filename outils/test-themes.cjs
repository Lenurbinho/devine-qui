// Animaux, monuments, personnages : un match dans chaque, le conseil, l'album, et l'aide : npm run themes
const {chromium}=require('playwright-core'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert');
const dir=path.join(__dirname,'..'),cap=path.join(dir,'captures'),mt={'.html':'text/html','.js':'text/javascript','.json':'application/json','.png':'image/png'};fs.mkdirSync(cap,{recursive:true});
const srv=http.createServer((q,r)=>{const n=q.url.split('?')[0],f=path.join(dir,n=='/'?'index.html':decodeURI(n));if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':mt[path.extname(f)]||'text/plain'});r.end(fs.readFileSync(f))});
const PRE={animaux:['ANIMAUX_TXT','animal-'],monuments:['MONUMENTS_TXT','monument-'],histoire:['PERSONNAGES_TXT','perso-']};
(async()=>{
  await new Promise(ok=>srv.listen(0,ok));const url=`http://localhost:${srv.address().port}/`,b=await chromium.launch({channel:'chrome'}),erreurs=[];
  const ouvre=async()=>{const p=await (await b.newContext({viewport:{width:1280,height:752},serviceWorkers:'block'})).newPage();p.on('pageerror',e=>erreurs.push(e.message));await p.goto(url);await p.waitForSelector('.theme');return p};
  const large=async(p,n)=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),n+' : déborde en largeur');
  const un=async t=>{const p=await ouvre(),a=(x,v)=>p.click(`[data-a="${x}"]${v!==undefined?`[data-v="${v}"]`:''}`),st=()=>p.evaluate(()=>JSON.parse(localStorage.dq_partie)),shot=n=>p.screenshot({path:path.join(cap,`theme-${t}-${n}.png`)}),[txt,pre]=PRE[t];
    const fiches=await p.evaluate(([txt,pre])=>window[txt].trim().split('\n').map(l=>l.split('|')[0]).map(n=>[pre+n.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/œ/g,'oe').replace(/[^a-z0-9]+/g,' ').trim().replace(/ /g,'-'),n]),[txt,pre]),N=new Map(fiches);
    await a('theme',t);await a('tours','1');await a('debut');await shot('choix');await p.click('[data-a=secret] >> nth=0');await p.click('.centre .go');
    const nb=await p.locator('.onglets button').count();for(let i=0;i<nb;i++){await a('onglet',i);await shot('questions'+i);await p.click('[data-a=q]:not([disabled]) >> nth=0');await p.waitForSelector('#dlg[open]');await a('ferme')}
    const s=await st();assert.ok(N.has(s.secret),'fiche introuvable : '+s.secret);await a('chercher','propose');await p.fill('#cherche',N.get(s.secret));await a('propose',s.secret);
    assert.match(await p.innerText('.conseil'),/Le conseil/);assert.ok(await p.isVisible('text=Nouvelle carte dans l’album'));await p.waitForTimeout(1500);await shot('trouve');assert.doesNotMatch(await p.innerText('#jeu'),/undefined|null|NaN/);
    // abandon sans question : le conseil propose une première question
    await a('suite');await p.click('[data-a=secret] >> nth=1');await p.click('.centre .go');await a('abandon');await a('abandon');const c=await p.innerText('.conseil');assert.match(c,/Pour commencer, demande par exemple/);assert.doesNotMatch(c,/lettre/);const m=/Il restait (\d+) réponses possibles[\s\S]*resté que (\d+)/.exec(c);assert.ok(+m[2]<+m[1]&&+m[2]>0,c);await shot('rate');
    // toutes les cartes s'affichent, sans texte cassé
    await p.evaluate(ids=>{localStorage.dq_album=JSON.stringify(Object.fromEntries(ids.map(i=>[i,1])));localStorage.dq_partie='{"ecran":"accueil"}'},[...N.keys()]);await p.reload();await a('ecran','album');await a('rayon',t);let vues=0;
    for(let i=0,n=await p.locator('[data-a=page]').count();i<n;i++){await p.locator('[data-a=page]').nth(i).click();vues+=await p.locator('.album [data-a=vignette]').count();assert.doesNotMatch(await p.innerText('.album'),/undefined|null|NaN/)}
    assert.equal(vues,N.size);await p.locator('[data-a=page]').nth(0).click();await p.waitForTimeout(2000);await shot('album');await p.click('.album [data-a=vignette]');await p.waitForTimeout(400);await shot('carte');await a('ferme');
    for(const [w,h] of [[800,1200],[380,800]]){await p.setViewportSize({width:w,height:h});await large(p,t+' album '+w);await shot('album-'+w)}};
  const aide=async()=>{const p=await ouvre();assert.equal(await p.locator('.theme').count(),8);await p.screenshot({path:path.join(cap,'theme-accueil.png')});
    for(const [w,h] of [[1280,752],[800,1200],[380,800]]){await p.setViewportSize({width:w,height:h});await large(p,'accueil '+w);await p.screenshot({path:path.join(cap,`theme-accueil-${w}.png`),fullPage:true});await p.click('[data-v=aide]');const n=await p.locator('details').count();assert.ok(n>8);await p.screenshot({path:path.join(cap,`aide-${w}.png`)});await p.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true));await large(p,'aide '+w);assert.doesNotMatch(await p.innerText('#jeu'),/undefined|NaN/);await p.screenshot({path:path.join(cap,`aide-tout-${w}.png`),fullPage:true});await p.click('[data-v=accueil]')}};
  await Promise.all([un('animaux'),un('monuments'),un('histoire'),aide()]);
  assert.deepEqual(erreurs,[]);console.log('Thèmes à fiches, conseil et aide : tout est bon.');await b.close();process.exit(0);
})().catch(e=>{console.log('ÉCHEC',e.message);process.exit(1)});
