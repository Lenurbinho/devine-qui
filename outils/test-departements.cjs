// Joue les départements et les villes du thème France : npm run departements
const {chromium}=require('playwright-core'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert/strict');
const mt={'.html':'text/html','.js':'text/javascript','.json':'application/json','.png':'image/png'},R=path.join(__dirname,'..'),cap=path.join(R,'captures');fs.mkdirSync(cap,{recursive:true});
const s=http.createServer((q,r)=>{const u=q.url.split('?')[0],f=path.join(R,u=='/'?'index.html':u);if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':mt[path.extname(f)]||'text/plain'});r.end(fs.readFileSync(f))});
s.listen(0,async()=>{let b;try{b=await chromium.launch({channel:'chrome'});
 const joue=async(theme,groupe)=>{const p=await(await b.newContext({viewport:{width:1280,height:752},hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'})).newPage(),err=[];p.setDefaultTimeout(8000);p.on('pageerror',e=>err.push(e.message));
  const a=(x,v)=>p.click(`[data-a="${x}"]${v!==undefined?`[data-v="${v}"]`:''} >> nth=0`),shot=n=>p.screenshot({path:path.join(cap,`${theme}-${n}.png`)}),st=()=>p.evaluate(()=>JSON.parse(localStorage.dq_partie));
  const fiche=id=>p.evaluate(([t,i])=>(t=='dep'?DEPARTEMENTS:VILLES).find(r=>r.id==i),[theme,id]),cible=f=>theme=='dep'?f.id:'dep-'+f.dep;
  const propose=async id=>{const f=await fiche(id);await a('chercher','propose');await p.fill('#cherche',f.nom);await a('propose',id);return f};
  // on touche au milieu du département ; autour de Paris, dans le cadre agrandi
  const touche=async id=>{const c=await p.evaluate(i=>{let k=null;const s=document.querySelector('#cjeu');{const e=[...s.querySelectorAll('path[data-p="'+i+'"]')].at(-1),B=e.getBBox();let m=-1;for(let x=B.x;x<B.x+B.width;x+=4)for(let y=B.y;y<B.y+B.height;y+=4){let r=0;while(r<40&&[[r,0],[-r,0],[0,r],[0,-r]].every(d=>e.isPointInFill(new DOMPoint(x+d[0],y+d[1]))))r+=3;if(r>m){m=r;k=[x,y]}}}const q=new DOMPoint(...k).matrixTransform(s.getScreenCTM());return [q.x,q.y]},id);await p.touchscreen.tap(...c)},vise=()=>p.evaluate(()=>[...new Set([...document.querySelectorAll('#cjeu path.vise')].map(x=>x.dataset.p))].join());
  await p.goto('http://localhost:'+s.address().port);assert.equal(await p.locator('.theme').count(),4);await a('theme','france');await p.click(`.choix [data-a=theme][data-v=${theme}]`);assert.equal(await p.locator('.choix [data-a=theme]').count(),3);await p.waitForTimeout(300);await a('tours',3);await shot('reglages');
  // la carte à nommer
  await a('debut');for(let i=0;i<3;i++)await a('indice');await shot('indices');let x=await st();await propose(x.secret);await p.waitForTimeout(300);await shot('revele');x=await st();assert.equal(x.ecran,'revele');
  await a('quitter');await a('quitter');
  // questions, puis le bon endroit, puis le mauvais
  await a('theme','france');await p.click(`.choix [data-a=theme][data-v=${theme}]`);await p.click('[data-a=niv][data-v="3"][data-x="0"]');await p.click('[data-a=niv][data-v="3"][data-x="1"]');await a('mode','tab');await a('tours',3);await a('debut');
  const n=await p.locator('[data-a=onglet]').count();for(let i=0;i<n;i++){await a('onglet',i);await p.click('[data-a=q]:not([disabled]) >> nth=0');await a('ferme');await shot('questions'+i)}
  x=await st();let f=await propose(x.secret);assert.equal((await st()).ecran,'carte');await shot('placer');await touche(cible(f));assert.equal(await vise(),cible(f));await shot('vise');await a('place');assert.equal((await st()).bonus,3);await p.waitForTimeout(300);await shot('bonus');await a('suite');
  x=await st();f=await propose(x.secret);const faux=cible(f)=='dep-29'?'dep-06':'dep-29';await touche(faux);await a('place');assert.equal((await st()).bonus,0);await p.waitForTimeout(300);await shot('rate');await a('suite');
  // tous les départements se touchent, sur une tablette couchée puis debout
  x=await st();await propose(x.secret);const ids=await p.evaluate(()=>DEPARTEMENTS.map(d=>d.id));for(const t of [[1280,752],[800,1200]]){await p.setViewportSize({width:t[0],height:t[1]});for(const id of theme=='dep'?ids:ids.slice(70)){await touche(id);assert.equal(await vise(),id,id+' '+t)}}
  await shot('placer-800');await p.setViewportSize({width:380,height:800});assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth)<=380,'déborde');await a('passer');await a('quitter');await a('quitter');await p.setViewportSize({width:1280,height:752});
  // l'autre choisit : recherche
  await a('theme','france');await p.click(`.choix [data-a=theme][data-v=${theme}]`);await a('mode','frere');await a('debut');await shot('choix');await a('chercher','secret');await p.fill('#cherche',theme=='dep'?'29':'saint denis');assert.equal(await p.locator('#props button').count(),theme=='dep'?1:2);
  assert.deepEqual(err,[])};
 await Promise.all([joue('dep'),joue('ville')]);console.log('Départements et villes : tout est bon.');await b.close();process.exit(0)}catch(e){console.log(e);await b?.close();process.exit(1)}});
