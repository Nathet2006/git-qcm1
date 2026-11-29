const app=document.getElementById('app'),KEY='gitqcm-v1';
let S=load(),Q=null,last=null;
function load(){try{const d=JSON.parse(localStorage.getItem(KEY));if(d&&Array.isArray(d.hist)&&d.wrong&&d.cmd)return d}catch(e){}return{hist:[],wrong:{},cmd:{}}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
const CATS=[...new Set(CMDS.map(x=>x.c))];
const fmt=n=>String(Math.round(n*10)/10).replace('.',',');
const mmss=s=>Math.floor(s/60)+' min '+String(s%60).padStart(2,'0')+' s';
const pct=(a,b)=>b?Math.round(a/b*100):0;
const code=k=>`<code>${esc(k)}</code>`;
const weak=c=>Object.entries(c).filter(([,v])=>v.ko>0).sort((a,b)=>b[1].ko/(b[1].ok+b[1].ko)-a[1].ko/(a[1].ok+a[1].ko)).slice(0,3);
const weakHtml=c=>{const w=weak(c);return w.length?`<div class="card"><b>Catégories les plus difficiles</b><br>${w.map(([n,v])=>`${esc(n)} : ${v.ko} erreur(s) sur ${v.ok+v.ko} (${pct(v.ko,v.ok+v.ko)} %)`).join('<br>')}</div>`:''};

function home(){Q=null;const n=Object.keys(S.wrong).length;
app.innerHTML=`<h1>Révise Git &amp; GitHub</h1><p>${CMDS.length} commandes de ta fiche, en QCM.</p>
<button class="btn main" data-a="full">Révision complète (${CMDS.length} questions)</button>
<button class="btn main" data-a="err">Réviser mes erreurs (${n})</button>
<p class="meta">Une erreur sort de la liste après 3 bonnes réponses consécutives.</p>
<h2>Par catégorie</h2><div class="grid">${CATS.map(c=>`<button class="btn" data-a="cat" data-v="${esc(c)}">${esc(c)} <span class="meta">(${CMDS.filter(x=>x.c===c).length})</span></button>`).join('')}</div>`}

function start(label,ids,rec){
  if(!ids.length){app.innerHTML=`<h2>Rien à réviser</h2><p>Aucune erreur enregistrée pour le moment.</p><button class="btn" data-a="home">Retour</button>`;return}
  last=rec;Q={label,qs:shuffle(ids).map(i=>build(i,Math.random()<.25)),n:0,good:0,t0:Date.now(),miss:[],cats:{}};show()}

function show(){const q=Q.qs[Q.n];
app.innerHTML=`<div class="bar"><i style="width:${Q.n/Q.qs.length*100}%"></i></div><p class="meta">Question ${Q.n+1} / ${Q.qs.length} · ${esc(CMDS[q.i].c)}</p><h2>${stem(q)}</h2>${q.opts.map((o,j)=>`<button class="opt" data-a="ans" data-v="${j}">${q.rev?esc(o.t):code(o.t)}</button>`).join('')}<div id="fb"></div>`}

function answer(j){
  const q=Q.qs[Q.n];if(q.done)return;q.done=1;
  const o=q.opts[j],x=CMDS[q.i],right=q.opts.find(p=>p.ok),k=x.k;
  document.querySelectorAll('.opt').forEach((b,n)=>{b.disabled=true;if(q.opts[n].ok)b.classList.add('good');else if(n==j)b.classList.add('bad')});
  const cat=Q.cats[x.c]=Q.cats[x.c]||{ok:0,ko:0},st=S.cmd[k]=S.cmd[k]||{ok:0,ko:0},tw=twins(k);
  const why=`${code(k)} : ${esc(x.f)}.`+(tw.length&&!/^Équivalent/.test(x.f)?` Même fonction : ${tw.map(code).join(', ')}.`:'');
  const next=`<button class="btn main" data-a="next">${Q.n+1<Q.qs.length?'Question suivante':'Voir le résultat'}</button>`;
  let h;
  if(o.ok){Q.good++;cat.ok++;st.ok++;
    if(k in S.wrong){S.wrong[k]++;if(S.wrong[k]>=3)delete S.wrong[k]}
    h=`<div class="fb good"><p><b class="g">Bonne réponse !</b></p><p>${why}</p></div>${next}`;
  }else{cat.ko++;st.ko++;S.wrong[k]=0;
    const y=CMDS[byK[o.k]],mine=q.rev?`Cette description correspond à ${code(o.k)}.`:`${code(o.k)} : ${esc(y.f)}.`;
    const rt=q.rev?esc(right.t):code(right.t);
    Q.miss.push({q:stem(q),mine:q.rev?esc(o.t):code(o.t),right:rt,why,mineWhy:mine,tip:esc(x.t)});
    h=`<div class="fb bad"><p><b class="r">Mauvaise réponse</b></p><p>Bonne réponse : ${rt}</p><p><b>Pourquoi ?</b> ${why}</p><p><b>Ta réponse :</b> ${mine}</p><p>💡 <b>Astuce :</b> ${esc(x.t)}</p></div>${next}`;
  }
  save();document.getElementById('fb').innerHTML=h;document.getElementById('fb').scrollIntoView({block:'nearest',behavior:'smooth'})}

function result(){
  const s=Q,sec=Math.round((Date.now()-s.t0)/1000),tot=s.qs.length,note=s.good/tot*20;
  S.hist.push({d:Date.now(),m:s.label,g:s.good,n:tot,s:sec,c:s.cats});save();
  app.innerHTML=`<h1>Résultat : ${fmt(note)}/20</h1><div class="card">Bonnes réponses : <b>${s.good}</b><br>Mauvaises réponses : <b>${tot-s.good}</b><br>Taux de réussite : <b>${pct(s.good,tot)} %</b><br>Temps passé : <b>${mmss(sec)}</b></div>${weakHtml(s.cats)}
<button class="btn main" data-a="again">Recommencer le questionnaire</button><button class="btn main" data-a="err">Réviser mes erreurs</button><button class="btn" data-a="home">Accueil</button>
${s.miss.length?`<h2>Questions ratées (${s.miss.length})</h2>`+s.miss.map(m=>`<div class="card"><p><b>${m.q}</b></p><p><span class="r">Ta réponse :</span> ${m.mine}<br><small>${m.mineWhy}</small></p><p><span class="g">Bonne réponse :</span> ${m.right}</p><p>${m.why}</p><p>💡 ${m.tip}</p></div>`).join(''):'<p>Aucune erreur, bravo !</p>'}`}

function stats(){
  const h=S.hist,n=h.reduce((a,b)=>a+b.n,0),g=h.reduce((a,b)=>a+b.g,0),all={};
  h.forEach(e=>Object.entries(e.c||{}).forEach(([c,v])=>{const a=all[c]=all[c]||{ok:0,ko:0};a.ok+=v.ok;a.ko+=v.ko}));
  const top=Object.entries(S.cmd).filter(([,v])=>v.ko).sort((a,b)=>b[1].ko-a[1].ko).slice(0,5);
  app.innerHTML=`<h1>Statistiques</h1><div class="card">Questionnaires terminés : <b>${h.length}</b><br>Questions répondues : <b>${n}</b><br>Taux de réussite global : <b>${pct(g,n)} %</b> (${n?fmt(g/n*20):'0'}/20)<br>Commandes à revoir : <b>${Object.keys(S.wrong).length}</b></div>${weakHtml(all)}
${top.length?`<div class="card"><b>Commandes les plus ratées</b><br>${top.map(([k,v])=>`${code(k)} : ${v.ko} erreur(s)`).join('<br>')}</div>`:''}
${h.length?`<h2>Derniers questionnaires</h2>`+h.slice(-10).reverse().map(e=>`<div class="card">${new Date(e.d).toLocaleDateString('fr-FR')} · ${esc(e.m)}<br><b>${e.g}/${e.n}</b> · ${fmt(e.g/e.n*20)}/20 · ${mmss(e.s)}</div>`).join(''):''}
<h2>Mes données</h2><p class="meta">Elles sont enregistrées uniquement dans ce navigateur, sur cet appareil. Rien ne se synchronise tout seul entre MacBook et iPhone : exporte ici, puis importe sur l'autre appareil.</p>
<button class="btn" data-a="exp">Exporter (fichier JSON)</button><button class="btn" data-a="imp">Importer un fichier JSON</button><input type="file" id="imp" accept="application/json,.json" hidden>`}

function exportData(){const b=new Blob([JSON.stringify({v:1,exporte:new Date().toISOString(),...S},null,1)],{type:'application/json'}),a=document.createElement('a');
  a.href=URL.createObjectURL(b);a.download='git-qcm-stats.json';document.body.appendChild(a);a.click();a.remove()}
function importFile(f){if(!f)return;const r=new FileReader();r.onload=()=>{try{
  const d=JSON.parse(r.result);if(!d||!Array.isArray(d.hist)||typeof d.wrong!=='object'||typeof d.cmd!=='object')throw 0;
  if(!confirm('Remplacer les données de cet appareil par celles du fichier ?'))return;
  S={hist:d.hist,wrong:d.wrong,cmd:d.cmd};save();stats();alert('Importation réussie.')}catch(e){alert('Fichier invalide.')}};r.readAsText(f)}

const all=()=>CMDS.map((_,i)=>i);
const act={home,stats,
 full:()=>start('Révision complète',all(),['full']),
 cat:v=>start('Catégorie : '+v,all().filter(i=>CMDS[i].c===v),['cat',v]),
 err:()=>start('Révision des erreurs',Object.keys(S.wrong).map(k=>byK[k]).filter(i=>i!==undefined),['err']),
 ans:v=>answer(+v),next:()=>{Q.n++;Q.n<Q.qs.length?show():result()},
 again:()=>act[last[0]](last[1]),exp:exportData,imp:()=>document.getElementById('imp').click()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&act[b.dataset.a])act[b.dataset.a](b.dataset.v)});
document.addEventListener('change',e=>{if(e.target.id==='imp')importFile(e.target.files[0])});
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
home();
