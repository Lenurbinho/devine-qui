// Joue le thème France : la carte à nommer, puis les questions et la région à toucher : npm run france
const {chromium}=require('playwright-core'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert/strict');
const mt={'.html':'text/html','.js':'text/javascript','.json':'application/json','.png':'image/png'},R=path.join(__dirname,'..'),cap=path.join(R,'captures');fs.mkdirSync(cap,{recursive:true});
const s=http.createServer((q,r)=>{const u=q.url.split('?')[0],f=path.join(R,u=='/'?'index.html':u);if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':mt[path.extname(f)]||'text/plain'});r.end(fs.readFileSync(f))});
s.listen(0,async()=>{let b;try{b=await chromium.launch({channel:'chrome'});const p=await(await b.newContext({viewport:{width:1280,height:752},hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'})).newPage(),err=[];p.setDefaultTimeout(8000);p.on('pageerror',e=>err.push(e.message));
  const a=(x,v)=>p.click(`[data-a="${x}"]${v!==undefined?`[data-v="${v}"]`:''} >> nth=0`),shot=n=>p.screenshot({path:path.join(cap,`france-${n}.png`)}),st=()=>p.evaluate(()=>JSON.parse(localStorage.dq_partie));
  const nomDe=id=>p.evaluate(i=>REGIONS.find(r=>r.id==i).nom,id),propose=async id=>{await a('chercher','propose');await p.fill('#cherche',await nomDe(id));await a('propose',id)};
  // le point est dans la carte ou dans une vignette
  const touche=async id=>{const c=await p.evaluate(i=>{const e=[...document.querySelectorAll('.plan path[data-p="'+i+'"]')].at(-1),s=e.ownerSVGElement;e.scrollIntoView({block:'center'});const B=e.getBBox();let m=-1,k;for(let x=B.x;x<B.x+B.width;x+=4)for(let y=B.y;y<B.y+B.height;y+=4){let r=0;while(r<40&&[[r,0],[-r,0],[0,r],[0,-r]].every(d=>e.isPointInFill(new DOMPoint(x+d[0],y+d[1]))))r+=3;if(r>m){m=r;k=[x,y]}}const q=new DOMPoint(...k).matrixTransform(s.getScreenCTM());return [q.x,q.y]},id);await p.touchscreen.tap(...c)};
  await p.goto('http://localhost:'+s.address().port);await p.waitForTimeout(400);await shot('accueil');
  // 1. la carte montre une région, il faut la nommer ; pas de bonus carte
  await a('theme','france');await a('tours',1);assert.equal(await p.locator('[data-a=carte]').count(),0);await shot('reglages');await a('debut');await shot('carte');
  for(let i=0;i<3;i++)await a('indice');await shot('indices');let x=await st();await propose(x.secret);await p.waitForTimeout(300);await shot('revele');x=await st();assert.equal(x.ecran,'revele');assert.equal(Math.max(...x.score),4);
  await a('suite');await a('abandon');await a('abandon');await a('suite');await a('ecran','accueil');
  // 2. la tablette choisit, questions, puis toucher la bonne région (+3)
  await a('theme','france');await a('mode','tab');assert.equal(await p.locator('[data-a=carte]').count(),2);await a('tours',3);await a('debut');
  const n=await p.locator('[data-a=onglet]').count();for(let i=0;i<n;i++){await a('onglet',i);await p.click('[data-a=q]:not([disabled]) >> nth=0');await a('ferme');if([0,1,5].includes(i))await shot('questions'+i)}
  x=await st();await propose(x.secret);x=await st();assert.equal(x.ecran,'carte');assert.ok(await p.isDisabled('[data-a=place]'));const avant=Math.max(...x.score);await shot('placer');
  const faux=x.secret=='reg-GUY'?'reg-BRE':'reg-GUY';await touche(faux);assert.equal((await p.locator('.plan path.vise').getAttribute('data-p')),faux);await touche(x.secret);assert.equal(await p.locator('.plan path.vise').count(),1);await shot('vise');await a('place');
  x=await st();assert.equal(x.bonus,3);assert.equal(Math.max(...x.score),avant+3);await a('suite');
  // 3. mauvaise région touchée : pas de bonus, les deux sont montrées
  x=await st();await propose(x.secret);const f2=x.secret=='reg-COR'?'reg-IDF':'reg-COR';await touche(f2);await a('place');x=await st();assert.equal(x.bonus,0);assert.equal(await p.locator('.plan path.faux').getAttribute('data-p'),f2);await p.waitForTimeout(300);await shot('rate');
  // 4. chaque région se touche sur son chef-lieu, même les petites
  await a('suite');x=await st();await propose(x.secret);for(const id of await p.evaluate(()=>REGIONS.map(r=>r.id))){await touche(id);assert.equal(await p.locator('.plan path.vise').getAttribute('data-p'),id,id)}
  await p.setViewportSize({width:800,height:1200});await shot('placer-800');await p.setViewportSize({width:380,height:800});await shot('placer-380');assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth)<=380,'déborde');await a('passer');
  await a('quitter');await a('quitter');await shot('accueil-380');await p.setViewportSize({width:800,height:1200});await shot('accueil-800');await p.setViewportSize({width:1280,height:752});
  // 5. l'autre choisit : vignettes en forme de région
  await a('theme','france');await a('mode','frere');await a('debut');await shot('choix');
  // 6. une région ne revient pas tout de suite, même avec peu de fiches
  await a('quitter');await a('quitter');await a('theme','france');await a('mode','drap');await a('tours',10);await a('debut');let prec='';for(let i=0;i<12;i++){x=await st();assert.notEqual(x.secret,prec);prec=x.secret;await a('abandon');await a('abandon');await a('suite')}
  assert.deepEqual(err,[]);console.log('Thème France : tout est bon.');await b.close();process.exit(0)}catch(e){console.log(e);await b?.close();process.exit(1)}});
