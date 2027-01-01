// Matchs à 1, 2, 3 et 4 joueurs : tours de rôle, points, victoires, affichage : npm run joueurs
const {chromium}=require('playwright-core'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert');
const dir=path.join(__dirname,'..'),cap=path.join(dir,'captures'),mt={'.html':'text/html','.js':'text/javascript','.json':'application/json','.png':'image/png'};fs.mkdirSync(cap,{recursive:true});
const srv=http.createServer((q,r)=>{const n=q.url.split('?')[0],f=path.join(dir,n=='/'?'index.html':decodeURI(n));if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':mt[path.extname(f)]||'text/plain'});r.end(fs.readFileSync(f))});
const L=['Alpha','Bravo','Charlie','Delta'];
(async()=>{
  await new Promise(ok=>srv.listen(0,ok));const url=`http://localhost:${srv.address().port}/`,b=await chromium.launch({channel:'chrome'}),erreurs=[];
  const ouvre=async dq=>{const c=await b.newContext({viewport:{width:1280,height:752},serviceWorkers:'block'}),p=await c.newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>erreurs.push(e.message));await c.route(/wikimedia/,r=>r.abort());
    await p.goto(url);await p.evaluate(d=>{for(const k in d)localStorage['dq_'+k]=JSON.stringify(d[k])},dq);await p.reload();
    p.a=(x,v)=>p.click(`[data-a="${x}"]${v!==undefined?`[data-v="${v}"]`:''}`);p.l=k=>p.evaluate(k=>JSON.parse(localStorage['dq_'+k]??'null'),k);
    p.large=async()=>{for(const w of [1280,800,380]){await p.setViewportSize({width:w,height:752});assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'débordement à '+w)}await p.setViewportSize({width:1280,height:752})};return p};
  // gagne(i, tour) dit si le joueur i trouve
  async function match(n,theme,mode,tours,gagne){
    const p=await ouvre({});await p.a('theme',theme);await p.a('nb',n);assert.equal(await p.locator('[id^=nom]').count(),n);
    for(let i=0;i<n;i++)await p.fill('#nom'+i,L[i]);
    assert.equal(await p.locator('[data-a=mode][data-v=frere]').count(),n>1?1:0);if(mode)await p.a('mode',mode);if(theme=='pays')await p.a('carte','non');await p.a('tours',tours);
    await p.large();await p.screenshot({path:path.join(cap,`reglages-${n}.png`)});await p.a('debut');
    const devine=Array(n).fill(0),choisit=Array(n).fill(0),paires=new Set();
    for(let m=0;m<n*tours;m++){
      if(m==0)await p.large();
      const tete=await p.innerText('#tete');assert.match(tete,new RegExp(`Manche ${m+1} sur ${n*tours}`));const q=n==1?0:L.indexOf(/: (\S+) devine/.exec(tete)[1]);devine[q]++;
      if(mode=='frere'){const c=L.indexOf(/^(\S+), choisis/.exec(await p.innerText('.centre h2'))[1]);assert.notEqual(c,q,'on ne devine pas son propre secret');choisit[c]++;paires.add(c+'>'+q);await p.click('[data-a=secret] >> nth=0');await p.click('.centre .go')}
      if(m==0&&n>2)await p.screenshot({path:path.join(cap,`partie-${n}.png`)});
      if(gagne(q)){const s=(await p.l('partie')).secret,nom=await p.evaluate(([t,id])=>t=='pays'?PAYS.find(x=>x.id==id).nom:JOUEURS_TXT.trim().split('\n').map(l=>l.split('|')[0]).find(x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ø/g,'o').replace(/ł/g,'l').replace(/ı/g,'i').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')==id),[theme,s]);
        await p.a('chercher','propose');await p.fill('#cherche',nom);await p.a('propose',s)}
      else{await p.a('abandon');await p.a('abandon')}
      await p.a('suite')}
    assert.deepEqual(devine,Array(n).fill(tours));if(mode=='frere'){assert.deepEqual(choisit,Array(n).fill(tours));assert.equal(paires.size,Math.min(n*tours,n*(n-1)))}
    await p.large();await p.screenshot({path:path.join(cap,`fin-${n}.png`)});return {p,fin:await p.innerText('#jeu'),st:await p.l('stats')}}
  const v=(st,...c)=>L.filter(x=>st[x.toLowerCase()]).map(x=>c.map(k=>st[x.toLowerCase()][k]).join('/'));
  await Promise.all([
    (async()=>{const {fin,st}=await match(1,'foot',undefined,3,()=>true);assert.match(fin,/Bravo, Alpha !/);assert.match(fin,/3 trouvés sur 3/);assert.deepEqual(v(st,'m','v','n','ok'),['1/0/0/3'])})(),
    (async()=>{const {fin,st}=await match(2,'foot','frere',1,i=>i==1);assert.match(fin,/Bravo gagne/);assert.deepEqual(v(st,'m','v','n'),['1/0/0','1/1/0'])})(),
    (async()=>{const {fin,st}=await match(3,'foot','frere',3,i=>i==2);assert.match(fin,/Charlie gagne/);assert.deepEqual(v(st,'m','v','n'),['1/0/0','1/0/0','1/1/0'])})(),
    (async()=>{const {fin,st}=await match(4,'pays','drap',1,i=>i<2);assert.match(fin,/Égalité entre Alpha et Bravo/);assert.match(fin,/3\. Charlie[\s\S]*3\. Delta/);assert.deepEqual(v(st,'m','v','n'),['1/0/1','1/0/1','1/0/0','1/0/0'])})(),
    (async()=>{ // match et réglages d'avant ce choix : on continue à 2
      const p=await ouvre({reglages:{noms:['Alpha','Bravo'],niv:[2,3],mode:{foot:'tab',pays:'drap'},tours:1,carte:true},partie:{theme:'foot',mode:'tab',m:0,score:[0,0],premier:1,suivi:[[],[]],posees:[],faux:[],indices:0,bonus:0,pts:0,secret:'pele',ecran:'questions'}});
      assert.match(await p.innerText('#tete'),/Manche 1 sur 2 : Bravo devine/);await p.a('abandon');await p.a('abandon');await p.a('suite');assert.match(await p.innerText('#tete'),/Alpha devine/);
      await p.a('quitter');await p.a('quitter');await p.a('theme','foot');assert.equal(await p.locator('[id^=nom]').count(),2);assert.equal(await p.inputValue('#nom1'),'Bravo')})()
  ]);
  assert.deepEqual(erreurs,[]);await b.close();console.log('Matchs de 1 à 4 joueurs : tout est bon.');process.exit()
})().catch(e=>{console.log('ÉCHEC',e);process.exit(1)});
