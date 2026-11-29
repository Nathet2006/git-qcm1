// Logique des questions (sans interface).
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// Commandes de même fonction dans la fiche : jamais proposées ensemble.
const EQ=[['git --version','git -v'],['git add --all','git add -A'],['git diff --staged','git diff --cached'],
['git branch','git branch --list'],['git branch -d develop','git branch --delete develop'],
['git tag --delete v1.0','git tag -d v1.0'],['git switch develop','git checkout develop'],
['git switch -c develop','git checkout -b develop','git checkout -b develop main']];
// Contrastes voulus entre commandes proches (distracteurs imposés).
const FIX={
'git reset HEAD~1':['git reset --soft HEAD~1','git reset --hard HEAD~1','git restore --staged fichier.txt'],
'git reset --soft HEAD~1':['git reset HEAD~1','git reset --hard HEAD~1','git restore --staged fichier.txt'],
'git reset --hard HEAD~1':['git reset HEAD~1','git reset --soft HEAD~1','git rm fichier.txt'],
'git rm fichier.txt':['git rm --cached fichier.txt','git restore --staged fichier.txt','git branch -d develop'],
'git rm --cached fichier.txt':['git rm fichier.txt','git restore --staged fichier.txt','git add fichier.txt'],
'git restore --staged fichier.txt':['git add fichier.txt','git rm fichier.txt','git reset --hard HEAD~1'],
'git add .':['git add --all','git add fichier.txt','git commit -a'],
'git add --all':['git add .','git add fichier.txt','git commit -a'],
'git add -A':['git add .','git add fichier1 fichier2','git commit -am "Message"'],
'git diff':['git diff --staged','git diff HEAD','git diff --name-only'],
'git diff --staged':['git diff','git diff HEAD','git diff --name-only'],
'git diff --cached':['git diff','git diff HEAD','git diff --name-only'],
'git diff HEAD':['git diff','git diff --staged','git diff SHA1 SHA2'],
'git log --oneline':['git log --pretty=short','git log --graph','git log --pretty=full'],
'git log --pretty=oneline':['git log --pretty=short','git log --graph','git log --pretty=full'],
'git push -u origin main':['git push origin main','git push origin develop','git pull origin main']};
const byK=Object.fromEntries(CMDS.map((x,i)=>[x.k,i]));
const base=k=>k.split(' ').slice(0,2).join(' ');
const twins=k=>{const g=EQ.find(g=>g.includes(k));return g?g.filter(x=>x!==k):[]};
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
// rev=false : « Quelle commande… ? » (4 commandes) ; rev=true : « À quoi sert… ? » (4 descriptions)
function build(i,rev){
  const x=CMDS[i],ex=new Set([x.k,...twins(x.k)]);let pool;
  if(FIX[x.k])pool=FIX[x.k].map(k=>CMDS[byK[k]]);
  else{
    const ok=shuffle(CMDS.filter(y=>!ex.has(y.k)&&base(y.k)!==base(x.k)&&y.f!==x.f));
    pool=[...ok.filter(y=>y.c===x.c).slice(0,2),...ok.filter(y=>y.c!==x.c)];
  }
  const seen=new Set([x.f]),pick=[];
  for(const y of pool){if(pick.length==3)break;if(seen.has(y.f))continue;seen.add(y.f);pick.push(y)}
  return{i,rev,opts:shuffle([x,...pick]).map(y=>({k:y.k,t:rev?y.f:y.k,ok:y===x}))};
}
function stem(q){
  const x=CMDS[q.i];
  if(q.rev)return`À quoi sert la commande <code>${esc(x.k)}</code> ?`;
  if(/^Équivalent de /.test(x.f))return`Quelle commande est équivalente à <code>${esc(x.f.replace(/^Équivalent de /,''))}</code> ?`;
  return`Quelle commande permet de : ${esc(x.f[0].toLowerCase()+x.f.slice(1))} ?`+(twins(x.k).length?` <span class="meta">(plusieurs écritures équivalentes existent, une seule est proposée)</span>`:'');
}
