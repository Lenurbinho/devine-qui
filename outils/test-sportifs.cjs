// Joue un match de sportifs, puis regarde l'album des deux thèmes à cartes : npm run sportifs
const {chromium}=require('playwright-core'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert');
const dir=path.join(__dirname,'..'),cap=path.join(dir,'captures'),mt={'.html':'text/html','.js':'text/javascript','.json':'application/json','.png':'image/png'};fs.mkdirSync(cap,{recursive:true});
const srv=http.createServer((q,r)=>{const n=q.url.split('?')[0],f=path.join(dir,n=='/'?'index.html':decodeURI(n));if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':mt[path.extname(f)]||'text/plain'});r.end(fs.readFileSync(f))});
(async()=>{
  await new Promise(ok=>srv.listen(0,ok));const b=await chromium.launch({channel:'chrome'}),c=await b.newContext({viewport:{width:1280,height:752},serviceWorkers:'block'}),p=await c.newPage(),erreurs=[];
  p.on('pageerror',e=>erreurs.push(e.message));
  const a=(x,v)=>p.click(`[data-a="${x}"]${v!==undefined?`[data-v="${v}"]`:''}`),st=()=>p.evaluate(()=>JSON.parse(localStorage.dq_partie)),shot=n=>p.screenshot({path:path.join(cap,'sport-'+n+'.png')});
  const nomDe=id=>p.evaluate(id=>SPORTIFS_TXT.trim().split('\n').map(l=>l.split('|')[0]).find(n=>'sport-'+n.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ø/g,'o').replace(/ł/g,'l').replace(/[^a-z0-9]+/g,' ').trim().replace(/ /g,'-')==id),id);
  const large=async n=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),n+' : déborde en largeur');
  await p.goto(`http://localhost:${srv.address().port}/`);await p.waitForTimeout(400);assert.equal(await p.locator('.theme').count(),8);await shot("accueil");
  await a('theme','sport');await a('tours','1');await shot('reglages');await a('debut');await shot('choix');await p.click('[data-a=secret] >> nth=0');await p.click('.centre .go');
  const nb=await p.locator('.onglets button').count();for(let i=0;i<nb;i++){await a('onglet',i);await shot('questions'+i);await p.click('[data-a=q]:not([disabled]) >> nth=0');await p.waitForSelector('#dlg[open]');await a('ferme')}
  assert.equal((await st()).posees.length,nb);const s=await st(),nom=await nomDe(s.secret);assert.ok(nom,'sportif introuvable : '+s.secret);
  await a('chercher','propose');await p.fill('#cherche',nom);await a('propose',s.secret);await p.waitForTimeout(1500);await shot('trouve');assert.ok(await p.isVisible('text=Nouvelle carte dans l’album'));
  assert.equal(await p.evaluate(id=>JSON.parse(localStorage.dq_album)[id]!==undefined,s.secret),true);
  await a('suite');await p.click('[data-a=secret] >> nth=1');await p.click('.centre .go');await a('abandon');await a('abandon');await shot('rate');await a('suite');await p.click('[data-v=accueil]');
  // album : chaque thème a ses pages et son compte
  await p.evaluate(()=>{const al={'kylian-mbappe':1};SPORTIFS_TXT.trim().split('\n').forEach((l,i)=>{if(i%3)al['sport-'+l.split('|')[0].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/-$/,'')]=1});localStorage.dq_album=JSON.stringify(al)});await p.reload();
  await p.click('[data-v=album]');assert.match(await p.innerText('.verdict'),/^1 \/ 395/);await shot('album-foot');
  await a('rayon','sport');const pages=await p.locator('[data-a=page]').count();let vues=0;assert.ok(pages>30);
  for(let i=0;i<pages;i++){await p.locator('[data-a=page]').nth(i).click();vues+=await p.locator('.album>*').count()}
  assert.equal(vues,await p.evaluate(()=>SPORTIFS_TXT.trim().split('\n').length));await p.locator('[data-a=page]').nth(0).click();await p.waitForTimeout(2500);await shot('album');
  await p.click('.album [data-a=vignette]');await p.waitForTimeout(500);await shot('carte');await a('ferme');await p.reload();assert.equal(await p.getAttribute('[data-a=rayon][data-v=sport]','aria-pressed'),'true');
  for(const [w,h] of [[800,1200],[380,800]]){await p.setViewportSize({width:w,height:h});await large('album '+w);await shot('album-'+w);await p.click('[data-v=accueil]');await large('accueil '+w);await shot('accueil-'+w);await p.click('[data-v=album]')}
  assert.deepEqual(erreurs,[]);console.log('Sportifs et album : tout est bon.');await b.close();process.exit(0);
})().catch(e=>{console.log('ÉCHEC',e.message);process.exit(1)});
