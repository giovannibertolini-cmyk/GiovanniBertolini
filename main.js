
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const store={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const cur=document.body.dataset.p||'home',L=(h,t,k)=>`<a href="${h}" ${cur===k?'class="on" aria-current="page"':''}>${t}</a>`;
document.body.insertAdjacentHTML('afterbegin',`<header class="h" id="hdr"><a class="logo" href="index.html"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1C19 6 20 14 12 23 4 14 5 6 12 1Z"/></svg>Code Green</a><nav>${L('index.html','Startseite','home')}${L('index.html#projekte','Projekte','projekte')}${L('spiel.html','Spiel','spiel')}</nav><button class="ib" id="theme" aria-label="Farbschema wechseln"></button></header>`);
document.body.insertAdjacentHTML('beforeend','<footer class="ft">Code Green · ITT Buonarroti</footer>');
function setTheme(t,save){document.documentElement.dataset.theme=t;$('#theme').textContent=t==='dark'?'Hell':'Dunkel';if(save)store.set('cg-theme',t)}
setTheme(document.documentElement.dataset.theme||'light');
$('#theme').onclick=()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark',true);
const sc=()=>$('#hdr').classList.toggle('sc',scrollY>20);addEventListener('scroll',sc,{passive:true});sc();
/* Startseite: Blatt mit Leiterbahnen */
const LF=$('#leaf');if(LF){let s='';for(let i=0;i<5;i++){const y=130+i*58,dx=48-i*5;[1,-1].forEach(g=>{const x1=200+g*dx,x2=x1+g*22,y2=y-22,d=+(1+i*.18+(g<0?.08:0)).toFixed(2);
s+=`<path class="tr" pathLength="1" style="--d:${d}s" d="M200 ${y}H${x1}L${x2} ${y2}"/><circle class="nd" style="--d:${(d+1).toFixed(2)}s" cx="${x2}" cy="${y2}" r="5"/>`})}LF.insertAdjacentHTML('beforeend',s)}
/* Kahoot live von GitHub: Datei kahoot.json im Repository bearbeiten, die Seite aktualisiert sich selbst */
const KH={user:'DEIN-GITHUB-NAME',repo:'DEIN-REPO',branch:'main',file:'kahoot.json',every:20000,
  /* Notfall-PIN: wird benutzt, wenn kahoot.json nicht geladen werden kann (z. B. Seite per Doppelklick geöffnet) */
  fallback:{active:true,title:'Umwelt-Quiz',pin:'123456'}};
const khBox=$('#kh');
if(khBox){
  let last='',cur_='',pinTxt='',link='',open_=false;const btn=$('#khA');
  const fmt=p=>p.replace(/(\d{3})(?=\d)/g,'$1 ');
  const label=()=>{const pe=$('#khPin');pe.hidden=!(open_&&pinTxt);pe.textContent=pinTxt?fmt(pinTxt):'';btn.textContent=open_?'Jetzt auf Kahoot beitreten →':'Kahoot-PIN anzeigen'};
  const show=(s,h,p,pin,lnk)=>{
    khBox.dataset.s=s;$('#khH').textContent=h;$('#khP').textContent=p;$('#khL').textContent=s==='on'?'Live jetzt':'Live-Quiz';
    const key=pin+'|'+lnk;if(key!==cur_){cur_=key;open_=false}
    pinTxt=pin;link=lnk;btn.hidden=!lnk;label()};
  btn.onclick=()=>{if(!open_){open_=true;label()}else if(link)window.open(link,'_blank','noopener')};
  const apply=d=>{
    const pin=String(d.pin||'').replace(/\D/g,''),title=String(d.title||'Kahoot-Quiz').slice(0,80);
    let lnk=String(d.link||'').trim();
    if(!/^https:\/\/(www\.)?kahoot\.(it|com)\//i.test(lnk))lnk=pin?'https://kahoot.it/?pin='+pin:'';
    if(d.active&&lnk)show('on',title,'Tippe auf den Button, um den PIN zu sehen. Mit einem zweiten Tipp kommst du direkt zum Kahoot.',pin,lnk);
    else show('off','Gerade läuft kein Quiz','Schau später wieder vorbei – sobald ein Kahoot startet, erscheint hier der Button.','','')};
  const src=()=>/^DEIN-/.test(KH.user)?[KH.file]:[`https://raw.githubusercontent.com/${KH.user}/${KH.repo}/${KH.branch}/${KH.file}`,KH.file];
  const load=async()=>{
    for(const u of src()){
      try{
        const r=await fetch(u+'?t='+Date.now(),{cache:'no-store'});
        if(!r.ok)continue;const t=await r.text();if(t===last)return;const d=JSON.parse(t);last=t;apply(d);return
      }catch(e){}}
    if(!last)apply(KH.fallback)};
  load();setInterval(()=>{if(!document.hidden)load()},KH.every);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)load()})}
