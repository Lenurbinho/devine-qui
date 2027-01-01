// Robot des transferts. Lit Wikipédia (API officielle) et met à jour transferts.json.
// Sécurité : un changement n'est retenu que s'il est encore là lors d'un passage un autre jour.
import fs from 'node:fs';
const UA={'User-Agent':'devine-qui/1.0 (https://github.com/Lenurbinho/devine-qui)'};
const jour=new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Paris'});
const norm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ø/g,'o').replace(/ł/g,'l').replace(/ı/g,'i').replace(/[^a-z0-9]+/g,' ').trim();
const lots=(t,n)=>Array.from({length:Math.ceil(t.length/n)},(_,i)=>t.slice(i*n,i*n+n));

/* ---- lecture de Wikipédia ---- */
async function api(langue,params,essai=0){
  const u=`https://${langue}.wikipedia.org/w/api.php?`+new URLSearchParams({action:'query',format:'json',formatversion:'2',redirects:'1',maxlag:'5',...params});
  try{const r=await fetch(u,{headers:UA});const j=await r.json();if(!r.ok||j.error)throw Error(j.error?.code||r.status);return j.query}
  catch(e){if(essai>3)throw e;await new Promise(s=>setTimeout(s,4000*(essai+1)));return api(langue,params,essai+1)}
}
async function pages(langue,titres,n,params){ // renvoie Map(titre demandé -> page)
  const m=new Map();
  for(const l of lots([...new Set(titres)],n)){const q=await api(langue,{...params,titles:l.join('|')});
    const suit=new Map([...(q.normalized||[]),...(q.redirects||[])].map(x=>[x.from,x.to])),par=new Map(q.pages.map(p=>[p.title,p]));
    for(const t of l){let x=t,k=0;while(suit.has(x)&&k++<5)x=suit.get(x);const p=par.get(x);if(p&&!p.missing)m.set(t,p)}
    await new Promise(s=>setTimeout(s,300))}
  return m;
}
/* ---- interprétation ---- */
const LIG={'Premier League':'PL','La Liga':'LL','Serie A':'SA','Bundesliga':'BL','Ligue 1':'L1'};
const PAYS={PL:/English|England|Welsh|Wales/,LL:/Spanish|Spain/,SA:/Ital/,BL:/German/,L1:/French|France|Mon[ae]/};
const NOMS='Premier League|La Liga|Serie A|Bundesliga|Ligue 1';
export function clubActuel(wikitexte){ // undefined = pas de fiche, '' = sans club
  if(!/\{\{\s*Infobox football biography/i.test(wikitexte))return undefined;
  const m=/\|\s*current_?\s?club\s*=([^\n]*)/i.exec(wikitexte);if(!m)return '';
  const v=m[1].replace(/<!--.*?-->/g,'').replace(/<ref[^>]*\/>/g,'').replace(/<ref.*?<\/ref>/g,'').trim(),l=/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|([^\]]*))?\]\]/.exec(v);
  if(l)return {page:l[1].trim(),nom:(l[2]||l[1]).trim()};
  const t=v.replace(/<.*/,'').replace(/[{}[\]']/g,'').trim();return /^(free agent|unattached|none|)$/i.test(t)||v.startsWith('|')?'':{page:null,nom:t};
}
export const retraite=t=>{const d=t.slice(0,700);return /\bformer (professional )?(association )?(football|soccer)/i.test(d)||/\) was an? /.test(d)};
export function ligueClub(t){ // undefined = la page ne le dit pas clairement
  const d=t.slice(0,1200),m=new RegExp(`\\b(?:compet\\w+|play\\w*|participat\\w+)\\b[^.]{0,40}?\\bin (?:the )?(?:top[^.]{0,40}? )?(2\\. |[A-Z][a-zé]+ )?(${NOMS})\\b(?! ?2)`).exec(d);
  if(m){const l=LIG[m[2]];return !m[1]&&PAYS[l].test(d)?l:''}
  return /\b(?:compet\w+|plays?)\b[^.]{0,60}?\bin (?:the )?\[?[A-ZÉ]/.test(d)?'':undefined;
}
export function ligueJoueur(t){t=t.split(/\.\s+(?=(?:He|Widely|Considered|Nicknamed|Known|Regarded|One|Born|His)\b)/)[0];const m=new RegExp(`for (?:and captains )?(?:the )?([A-Z][\\w.é]* )?(${NOMS}) (?:club|side|team)\\b`).exec(t.slice(0,900));return m?(m[1]?'':LIG[m[2]]):/ for (?:and captains )?(?:the )?[^.]{3,60}? (?:club|side|team)\b/.test(t.slice(0,900))?'':undefined}

/* ---- programme ---- */
async function principal(){
  const w={};new Function('window',fs.readFileSync('joueurs.js','utf8'))(w);
  const NOMFR=JSON.parse(fs.readFileSync('maj/clubs.json')),ligDe={};for(const l in w.CLUBS)w.CLUBS[l].split(',').forEach(c=>ligDe[c]=l);
  const T=fs.existsSync('transferts.json')?JSON.parse(fs.readFileSync('transferts.json')):{verifie:'',joueurs:{},attente:{},journal:[]};
  const avant=JSON.stringify([T.joueurs,T.attente]),notes=[];
  const J=w.JOUEURS_TXT.trim().split('\n').map(l=>{const f=l.split('|'),c=f[5].split(','),id=norm(f[0]).replace(/ /g,'-'),club=f[6]=='*'?c.at(-1):'';
    return {id,nom:f[0],wiki:f[11]||f[0],base:f[6],clubs:c,etat:T.joueurs[id]||{statut:f[6],club,ligue:club?ligDe[club]||'':''}}}).filter(j=>j.base!='-');
  const fr=await pages('fr',J.map(j=>j.wiki),40,{prop:'langlinks',lllang:'en',lllimit:'500'});
  for(const j of J){j.en=fr.get(j.wiki)?.langlinks?.[0]?.title;if(!j.en)notes.push(`${j.nom} : page anglaise introuvable, inchangé`)}
  const ok=J.filter(j=>j.en),wt=await pages('en',ok.map(j=>j.en),20,{prop:'revisions',rvprop:'content',rvslots:'main',rvsection:'0'});
  const ex=await pages('en',ok.map(j=>j.en),20,{prop:'extracts',exintro:'1',explaintext:'1',exlimit:'20'});
  for(const j of ok){j.c=clubActuel(wt.get(j.en)?.revisions?.[0]?.slots?.main?.content||'');j.t=ex.get(j.en)?.extract||''}
  const cl=ok.filter(j=>j.c?.page).map(j=>j.c.page),cx=await pages('en',cl,20,{prop:'extracts',exintro:'1',explaintext:'1',exlimit:'20'});
  const nouveaux=[];
  for(const j of ok){
    if(j.c===undefined||!j.t){notes.push(`${j.nom} : fiche illisible, inchangé`);continue}
    let n;
    if(!j.c)n={statut:retraite(j.t)?'-':'?',club:'',ligue:''};
    else{const p=j.c.page&&cx.get(j.c.page),titre=p?.title||j.c.page,club=NOMFR[titre]||NOMFR[j.c.page]||j.c.nom.replace(/ (F\.?C\.?|CF|SC)$/,'');
      if(/national/i.test(titre||'')){notes.push(`${j.nom} : club incohérent (${titre}), inchangé`);continue}
      if(titre&&!NOMFR[titre]&&!NOMFR[j.c.page])notes.push(`${j.nom} : club hors table, nom Wikipédia gardé (${titre})`);
      const lc=p?ligueClub(p.extract||''):undefined,lj=ligueJoueur(j.t);
      const lig=lc??lj??(club==j.etat.club?j.etat.ligue:ligDe[club]||'');
      n={statut:'*',club,ligue:lig}}
    const cle=x=>[x.statut,x.club,x.ligue].join('|');
    if(cle(n)==cle(j.etat)){delete T.attente[j.id];continue}
    nouveaux.push([j,n,cle(n)]);
  }
  const limite=Math.max(12,ok.length*.3);
  if(nouveaux.length>limite)notes.push(`ARRÊT : ${nouveaux.length} changements d'un coup, c'est suspect. Rien n'est modifié.`);
  else for(const [j,n,k] of nouveaux){const a=T.attente[j.id];
    if(a&&a.etat==k&&a.vu<jour){
      const plus=[...new Set([...(j.etat.plus||[]),...(n.club&&!j.clubs.includes(n.club)?[n.club]:[])])];
      T.joueurs[j.id]={...n,...(plus.length?{plus}:{})};delete T.attente[j.id];
      if(n.statut!=j.etat.statut||n.club!=j.etat.club)T.journal.unshift({date:jour,nom:j.nom,de:j.etat.club||(j.etat.statut=='-'?'Retraite':'Sans club'),vers:n.club||(n.statut=='-'?'Fin de carrière':'Sans club')});
      notes.push(`APPLIQUÉ ${j.nom} : ${k}`);
    }else{if(!a||a.etat!=k)T.attente[j.id]={etat:k,vu:jour};notes.push(`En attente de confirmation ${j.nom} : ${[j.etat.statut,j.etat.club,j.etat.ligue].join('|')} -> ${k}`)}}
  T.journal=T.journal.slice(0,60);
  const vieux=!T.verifie||(new Date(jour)-new Date(T.verifie))/864e5>=7; // une écriture par semaine au moins : GitHub coupe les robots des dépôts endormis
  if(vieux||avant!=JSON.stringify([T.joueurs,T.attente])){T.verifie=jour;fs.writeFileSync('transferts.json',JSON.stringify(T,null,1)+'\n');
    fs.writeFileSync('maj/rapport.txt',`Passage du ${jour} : ${ok.length} joueurs vérifiés sur ${J.length}\n\n${notes.join('\n')||'Rien à signaler.'}\n`)}
  console.log(notes.join('\n')||'Rien à signaler.');
}
if(process.argv[1]?.endsWith('maj.mjs'))await principal();
