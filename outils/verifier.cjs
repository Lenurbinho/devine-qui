// Contrôle rapide des données et des questions, sans navigateur : node outils/verifier.cjs
// Sort en erreur si une fiche est mal formée ou si une question plante.
const fs=require('fs'),path=require('path'),vm=require('vm');
const lis=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const erreurs=[],err=t=>erreurs.push(t);

/* Le début du script de index.html (thèmes, questions) est exécuté tel quel, avec une fausse page. */
const html=lis('index.html'),deb=html.indexOf('/* ---------- outils'),fin=html.indexOf('/* ---------- état');
if(deb<0||fin<0)throw Error('Repères « outils » ou « état » introuvables dans index.html');
const faux={querySelector:()=>null},ctx={document:faux,localStorage:{getItem:()=>null,setItem(){}},console};
ctx.window=ctx;vm.createContext(ctx);
for(const f of ['joueurs.js','photos.js','sportifs.js','photos-sportifs.js','pays.js','drapeaux.js','carte.js','france.js','france-villes.js','animaux.js','monuments.js','personnages.js','photos-themes.js'])vm.runInContext(lis(f),ctx,{filename:f});
vm.runInContext(html.slice(deb,fin)+'\nwindow.TH=TH;window.NAT=NAT;window.ligueDe=ligueDe;window.drapeau=drapeau;',ctx,{filename:'index.html'});
const {TH,NAT,PAYS,CARTE}=ctx;

/* Fiches des joueurs */
ctx.JOUEURS_TXT.trim().split('\n').forEach(l=>{
  const f=l.split('|'),n=f[0];
  if(f.length<11||f.length>12)err(`${n} : ${f.length} champs au lieu de 11 ou 12`);
  f[1].split(',').forEach(c=>{if(!NAT[c])err(`${n} : pays inconnu « ${c} »`);else if(!ctx.drapeau(c))err(`${n} : drapeau manquant « ${c} »`)});
  if(!/^[GDMA]+$/.test(f[2]))err(`${n} : poste « ${f[2]} »`);
  if(!(+f[3]>1900&&+f[3]<2015))err(`${n} : naissance « ${f[3]} »`);
  if(!/^[GD2?]$/.test(f[4]))err(`${n} : pied « ${f[4]} »`);
  if(!/^[*?-]$/.test(f[6]))err(`${n} : statut « ${f[6]} »`);
  if(f[7]&&!/^([MCBE]\d\d(,\d\d)*)( [MCBE]\d\d(,\d\d)*)*$/.test(f[7].replace("C?","C00")))err(`${n} : titres « ${f[7]} »`);
  if(!/^[123]$/.test(f[8]))err(`${n} : niveau « ${f[8]} »`);
  if(!/^\d+$/.test(f[9]))err(`${n} : numéro « ${f[9]} »`);
  if(!f[10])err(`${n} : anecdote vide`);
});
/* Fiches des sportifs */
const SP=ctx.SPORTS;
ctx.SPORTIFS_TXT.trim().split('\n').forEach(l=>{
  const f=l.split('|'),n=f[0];
  if(f.length<10||f.length>11)err(`${n} : ${f.length} champs au lieu de 10 ou 11`);
  f[1].split(',').forEach(c=>{if(!NAT[c])err(`${n} : pays inconnu « ${c} »`);else if(!ctx.drapeau(c))err(`${n} : drapeau manquant « ${c} »`)});
  if(!SP[f[2]])err(`${n} : sport « ${f[2]} »`);
  if(!(+f[3]>1890&&+f[3]<2015))err(`${n} : naissance « ${f[3]} »`);
  if(!/^[MF]$/.test(f[4]))err(`${n} : H ou F « ${f[4]} »`);
  if(!/^[*?-]$/.test(f[5]))err(`${n} : carrière « ${f[5]} »`);
  if(!/^\d+$/.test(f[6]))err(`${n} : médailles d'or « ${f[6]} »`);
  if(!/^[OPMGTNR?]*$/.test(f[7]))err(`${n} : palmarès « ${f[7]} »`);
  if(+f[6]&&!f[7].includes('O')||f[7].includes('P')&&!+f[6])err(`${n} : médailles et palmarès se contredisent`);
  if(!/^[123]$/.test(f[8]))err(`${n} : niveau « ${f[8]} »`);
  if(!f[9])err(`${n} : anecdote vide`);
});
/* Animaux, monuments, personnages : formats décrits en tête de chaque fichier */
const traitsOk=(n,quoi,t,lettres)=>{if(!new RegExp('^(['+lettres+']\\??)*$').test(t))err(`${n} : ${quoi} « ${t} »`)};
const lit=(txt,min)=>txt.trim().split('\n').map(l=>l.split('|')).filter(f=>f.length>=min&&f.length<=min+1||err(`${f[0]} : ${f.length} champs au lieu de ${min} ou ${min+1}`));
const paysOk=(n,c)=>c.split(',').forEach(k=>{if(!NAT[k])err(`${n} : pays inconnu « ${k} »`);else if(!ctx.drapeau(k))err(`${n} : drapeau manquant « ${k} »`)});
const commun=(n,niv,info,dessin)=>{if(!/^[123]$/.test(niv))err(`${n} : niveau « ${niv} »`);if(!info)err(`${n} : anecdote vide`);if(dessin==='')err(`${n} : dessin vide`)};
lit(ctx.ANIMAUX_TXT,9).forEach(f=>{const n=f[0];commun(n,f[2],f[8],f[7]);if(!/^[MORAPILKQZ]$/.test(f[1]))err(`${n} : classe « ${f[1]} »`);if(!(parseFloat(f[3])>0)||!/^[\d.]+\??$/.test(f[3]))err(`${n} : poids « ${f[3]} »`);if(!/^[HCO]\??$/.test(f[4]))err(`${n} : régime « ${f[4]} »`);traitsOk(n,'où',f[5],'FASNUOPD');if(!f[5])err(`${n} : où vit-il ?`);traitsOk(n,'traits',f[6],'vemrfksoctqunhgdxjizwaGyl0-9')});
lit(ctx.MONUMENTS_TXT,10).forEach(f=>{const n=f[0];paysOk(n,f[1]);commun(n,f[3],f[9],f[8]);if(!f[2])err(`${n} : ville vide`);if(!/^(-?\d+\??)?$/.test(f[4]))err(`${n} : année « ${f[4]} »`);if(!/^(\d+(\.\d+)?)?$/.test(f[5]))err(`${n} : hauteur « ${f[5]} »`);traitsOk(n,'genre',f[6],'TRCPSMBAFVQH');if(!f[6]||f[6][1]=='?')err(`${n} : le premier genre doit être certain`);traitsOk(n,'traits',f[7],'cmreidxhtw')});
lit(ctx.PERSONNAGES_TXT,9).forEach(f=>{const n=f[0];paysOk(n,f[1]);commun(n,f[2],f[8]);if(!/^-?\d+\??$/.test(f[3])||!/^(-?\d+\??)?$/.test(f[4])||f[4]&&parseInt(f[4])<=parseInt(f[3]))err(`${n} : dates « ${f[3]} » « ${f[4]} »`);if(!/^[HF]$/.test(f[5]))err(`${n} : H ou F « ${f[5]} »`);traitsOk(n,'rôles',f[6],'KPGSIXEAMWLVCB');if(!f[6]||f[6][1]=='?')err(`${n} : le premier rôle doit être certain`);traitsOk(n,'traits',f[7],'znr')});
for(const id in ctx.PHOTOS)if(!Object.values(TH).some(t=>t.cartes&&t.liste.some(x=>x.id==id)))err(`photo sans fiche : ${id}`);
/* Pays */
PAYS.forEach(p=>{
  if(!CARTE.p.some(x=>x[0]==p.id))err(`${p.nom} : absent de la carte`);
  if(!ctx.drapeau(p.id))err(`${p.nom} : drapeau manquant`);
  if(!p.cap)err(`${p.nom} : capitale vide`);
});
/* Régions */
ctx.REGIONS.forEach(r=>{if(!ctx.FRANCE.p.some(x=>x[0]==r.id&&x[1]&&x[3]))err(`${r.nom} : absente de la carte de France`);for(const k of ['cap','miam','info'])if(!r[k])err(`${r.nom} : ${k} vide`);if(!(r.pop>0&&r.km2>0))err(`${r.nom} : population ou superficie`)});
/* Départements et villes */
const FD=new Set(ctx.FRANCE_DEP.p.map(p=>p[0]));if(ctx.DEPARTEMENTS.length!=101)err('il faut 101 départements');
ctx.DEPARTEMENTS.forEach(d=>{if(!FD.has(d.id))err(`${d.nom} : absent de la carte`);if(!d.info||!d.pref||!/^[123]$/.test(d.niv))err(`${d.nom} : fiche incomplète`);if(!ctx.VILLES.some(v=>v.dep==d.num&&v.st!='S'&&v.nom.replace(/ \(.*/,'')==d.pref))err(`${d.nom} : préfecture absente des villes`);
  d.sp.forEach(s=>{if(!ctx.VILLES.some(v=>v.dep==d.num&&v.st=='S'&&v.nom.replace(/ \(.*/,'')==s))err(`${d.nom} : sous-préfecture ${s} absente des villes`)})});
ctx.VILLES.forEach(v=>{if(!FD.has('dep-'+v.dep))err(`${v.nom} : département inconnu`);if((v.st=='S')!=(v.niv==3))err(`${v.nom} : les sous-préfectures, et elles seules, sont au niveau difficile`)});
/* Questions : chacune est posée à chaque fiche */
for(const t in TH){
  const L=TH[t].liste,Q=Object.values(TH[t].q).flat(),ids=new Set(),vues=new Set();
  L.forEach(x=>ids.has(x.id)?err(`${t} : identifiant en double « ${x.id} »`):ids.add(x.id));
  const sign=new Map(L.map(x=>[x.id,'']));let offertes=0;
  for(const [texte,f] of Q){
    if(vues.has(texte))err(`${t} : question en double « ${texte} »`);vues.add(texte);
    const nb={o:0,n:0};
    for(const x of L){let r;try{r=f(x)}catch(e){err(`${t} : « ${texte} » plante sur ${x.nom} (${e.message})`);continue}
      if(r!==null&&typeof r!='boolean'&&typeof r!='string')err(`${t} : « ${texte} » répond ${r} pour ${x.nom}`);
      if(r===null)offertes++;if(r===true)nb.o++;if(r===false)nb.n++;
      sign.set(x.id,sign.get(x.id)+(r===true?'1':r===false?'0':r===null?'_':'2'))}
    if(!nb.o||!nb.n)err(`${t} : « ${texte} » a toujours la même réponse`);
  }
  const g={};L.forEach(x=>(g[sign.get(x.id)]||=[]).push(x.nom));
  const jum=Object.values(g).filter(v=>v.length>1);
  console.log(`${TH[t].nom} : ${L.length} fiches (niveaux ${[1,2,3].map(n=>L.filter(x=>x.niv==n).length).join(' / ')}), ${Q.length} questions, ${offertes} réponses offertes.`);
  if(jum.length)console.log(`  Impossibles à départager par les questions : ${jum.map(v=>v.join(' = ')).join(' ; ')}`);
}
/* Mode hors ligne : tous les fichiers chargés par la page doivent être dans sw.js */
const sw=lis('sw.js');
[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]).forEach(f=>{if(!sw.includes(`'${f}'`))err(`sw.js : ${f} manque dans la liste hors ligne`)});
if(erreurs.length){console.log('\nÀ CORRIGER :\n- '+erreurs.join('\n- '));process.exitCode=1}else console.log('Données et questions : tout est bon.');
{const fs=require('fs'),path=require('path'),l=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8'),a=/devine-v(\d+)/.exec(l('sw.js'))?.[1],b=/VERSION=(\d+)/.exec(l('index.html'))?.[1];if(!a||a!==b){console.log(`Numéros de version différents : sw.js ${a}, index.html ${b}`);process.exitCode=1}}
