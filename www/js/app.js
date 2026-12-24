(()=>{const $=s=>document.querySelector(s),root=$('#content'),mr=$('#mr');
const ICONS={
timer:'<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.6 1.6M9.5 2.5h5M12 2.5V6M18.5 6.5l1.2-1.2"/>',
star:'<path d="m12 3.2 2.7 5.5 6 .9-4.4 4.2 1 6-5.3-2.8-5.3 2.8 1-6-4.4-4.2 6-.9z"/>',
grid:'<rect x="3.5" y="3.5" width="7" height="7" rx="2.2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2.2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2.2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2.2"/>',
chart:'<path d="M5 20v-8M12 20V4M19 20v-5"/>',
archive:'<rect x="3" y="4" width="18" height="4.5" rx="1.5"/><path d="M5 8.5V19a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8.5M10 12.5h4"/>',
sliders:'<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.3"/><circle cx="8" cy="17" r="2.3"/>',
play:'<path d="M8 5.2v13.6a1 1 0 0 0 1.5.9l11-6.8a1 1 0 0 0 0-1.8l-11-6.8A1 1 0 0 0 8 5.2z" fill="currentColor"/>',
pause:'<rect x="6" y="4.5" width="4" height="15" rx="1.3" fill="currentColor"/><rect x="14" y="4.5" width="4" height="15" rx="1.3" fill="currentColor"/>',
reset:'<path d="M3.5 12a8.5 8.5 0 1 0 2.8-6.3L3.5 8.5M3.5 3.5v5h5"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5.2l3.2 1.8"/>',
more:'<circle cx="12" cy="5" r="1.7" fill="currentColor"/><circle cx="12" cy="12" r="1.7" fill="currentColor"/><circle cx="12" cy="19" r="1.7" fill="currentColor"/>',
menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4.3-4.3"/>',
edit:'<path d="M4 20h4L19.5 8.5a2.1 2.1 0 0 0-3-3L5 17z"/><path d="m14 7 3 3"/>',
copy:'<rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H15"/>',
trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-12M9 7V4h6v3"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
x:'<path d="M6 6l12 12M18 6 6 18"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
moon:'<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>',
download:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
upload:'<path d="M12 16V5M7 9l5-5 5 5M5 20h14"/>',
folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
rocket:'<path d="M12 3c3.5 2 5 5.5 5 9l-2 3.5H9L7 12c0-3.5 1.5-7 5-9z"/><circle cx="12" cy="10" r="1.7"/><path d="m9 15-3 2 .5 3.5L10 18M15 15l3 2-.5 3.5L14 18"/>',
headphones:'<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6.5" rx="1.8"/><rect x="17" y="14" width="4" height="6.5" rx="1.8"/>',
book:'<path d="M4 5a2.5 2.5 0 0 1 2.5-2.5H20v17H6.5A2.5 2.5 0 0 0 4 22z"/><path d="M8.5 7h7"/>',
wrench:'<path d="M15 4.5a4.5 4.5 0 0 0-4.3 5.8L4 17l3 3 6.7-6.7A4.5 4.5 0 0 0 19.5 9l-2.7 2.7-2.5-.5-.5-2.5z"/>',
pulse:'<path d="M3 12h4l2.5-7 5 14 2.5-7h4"/>',
calendar:'<rect x="3" y="5" width="18" height="16" rx="3.5"/><path d="M3 10h18M8 3v4M16 3v4"/>',
briefcase:'<rect x="3" y="7" width="18" height="13" rx="3"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 13h18"/>',
code:'<path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
dumbbell:'<path d="M6.5 7v10M3.5 10v4M17.5 7v10M20.5 10v4M6.5 12h11"/>',
coffee:'<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12 3v3"/>',
home:'<path d="m3 11 9-8 9 8M5 9.5V20h14V9.5M10 20v-6h4v6"/>',
music:'<path d="M9 18V6l11-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
heart:'<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"/>',
bolt:'<path d="M13 2.5 4.5 14H11l-1 7.5L19.5 10H13z"/>',
target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',
idea:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
palette:'<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2-.6-1.3.2-2.5 1.6-2.5H17a4 4 0 0 0 4-4c0-5-4-9.5-9-9.5z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>',
cart:'<path d="M3 4h2.5l2 11h10l2-8H7"/><circle cx="9" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/>',
plane:'<path d="M21 3 2 10.5l7 2.5 2.5 8z"/><path d="M9 13 21 3"/>',
leaf:'<path d="M5 19C5 10 10 5 20 4c0 10-5 15-14 15zM5 19l8-8"/>',
moonz:'<path d="M5 8h5L5 14h5M14 3h4l-4 5h4"/>'};
const TI=['timer','rocket','briefcase','code','book','headphones','pencil','target','idea','calendar','coffee','dumbbell','pulse','heart','leaf','home','wrench','cart','plane','music','palette','bolt','moonz','folder'].map(k=>k==='pencil'?'edit':k);
const ic=(n,z=18)=>`<svg class="ic" width="${z}" height="${z}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]||''}</svg>`;
const glyph=(v,z=20)=>v&&v.startsWith('ic:')&&ICONS[v.slice(3)]?ic(v.slice(3),z):esc(v||'');
const gt=g=>g.emoji&&g.emoji.startsWith('ic:')?'':g.emoji+' ';
const pick=(name,val)=>{const l=TI.map(k=>'ic:'+k);if(!l.includes(val))l.unshift(val);return`<div class="ip">${l.map(v=>`<button type="button" class="ico ${v===val?'on':''}" data-ico="${esc(v)}">${glyph(v,20)}</button>`).join('')}</div><input type="hidden" name="${name}" value="${esc(val)}">`};
const palette=['#6857e8','#3b82f6','#10b981','#f97316','#ec4899','#f59e0b','#14b8a6','#a855f7'];
let groups=[{id:'work',name:'Trabalho',emoji:'ic:briefcase'},{id:'study',name:'Estudos',emoji:'ic:book'},{id:'personal',name:'Pessoal',emoji:'ic:home'},{id:'health',name:'Saúde',emoji:'ic:heart'}];
const H=3600000,D=86400000,now=Date.now(),mk=(o)=>({favorite:false,elapsed:0,running:false,startedAt:null,history:[],target:0,archived:false,...o,id:crypto.randomUUID()});
let timers=[mk({name:'Projeto Aurora',emoji:'ic:rocket',color:palette[0],group:'work',favorite:true,elapsed:3*D+4*H+12*6e4,running:true,startedAt:now-13*6e4,target:100,history:[{start:now-D,duration:2.5*H,label:'Sessão'},{start:now-2*D,duration:3*H,label:'Sessão'}]}),
mk({name:'Estudar inglês',emoji:'ic:headphones',color:palette[4],group:'study',favorite:true,elapsed:18*H+25*6e4,target:30,history:[{start:now-2*D,duration:H,label:'Sessão'},{start:now-D*3,duration:1.5*H,label:'Sessão'}]}),
mk({name:'Leitura',emoji:'ic:book',color:palette[5],group:'study',elapsed:5*H+40*6e4,history:[{start:now-5*D,duration:48*6e4,label:'Sessão'}]}),
mk({name:'Reforma da cozinha',emoji:'ic:wrench',color:palette[3],group:'personal',elapsed:12*D+2*H}),mk({name:'Caminhada',emoji:'ic:pulse',color:palette[2],group:'health',favorite:true,target:10}),mk({name:'Reuniões',emoji:'ic:calendar',color:palette[6],group:'work',elapsed:2*H+15*6e4})];
let trash=[],editMode=false,selected=new Set();let S={theme:matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light',accent:palette[0],exclusive:false,quickThemes:['light','dark']},view='timers',filter='all',query='',gf='',sort='manual',menu=null;
try{const s=JSON.parse(localStorage.getItem('mc-v2')||localStorage.getItem('mc-merged'));if(s){timers=(s.timers||timers).map(t=>({target:0,archived:false,...t}));groups=s.groups||groups;trash=s.trash||[];S={...S,...(s.S||{theme:s.theme||S.theme,accent:s.accent||S.accent})}}}catch{}
// Mantém a ordem antiga dos favoritos e registra quando cada novo favorito foi marcado.
const favoriteBase=Date.now()-timers.length*1000;
timers.forEach((t,i)=>{if(t.favorite&&typeof t.favoriteAt!=='number')t.favoriteAt=favoriteBase+i*1000});
const MG={'\u23f1':'timer','🚀':'rocket','🎧':'headphones','📖':'book','🔧':'wrench','🏃':'pulse','\u{1F5D3}':'calendar','💼':'briefcase','📚':'book','🌱':'home','🌿':'heart','📁':'folder'},mig=e=>{const k=(e||'').replace(/\ufe0f/g,'');return MG[k]?'ic:'+MG[k]:e};timers.forEach(t=>t.emoji=mig(t.emoji));groups.forEach(g=>g.emoji=mig(g.emoji));
// MultiCronos Storage Layer v1
// Compatibilidade: mantém o formato legado mc-v2 e espelha os dados no IndexedDB.
// O espelhamento permite preparar a migração para armazenamento local multiplataforma.
const MC_STORAGE={db:'MultiCronosDB',store:'appState',key:'main',schemaVersion:1};
let mcDbPromise=null;
function mcOpenDB(){
  if(!('indexedDB' in window)) return Promise.resolve(null);
  if(mcDbPromise) return mcDbPromise;
  mcDbPromise=new Promise(resolve=>{
    try{
      const req=indexedDB.open(MC_STORAGE.db,2);
      req.onupgradeneeded=()=>{const db=req.result;if(!db.objectStoreNames.contains(MC_STORAGE.store))db.createObjectStore(MC_STORAGE.store,{keyPath:'key'});if(!db.objectStoreNames.contains('backups'))db.createObjectStore('backups',{keyPath:'id'});};
      req.onsuccess=()=>resolve(req.result);
      req.onerror=()=>resolve(null);
      req.onblocked=()=>resolve(null);
    }catch{resolve(null);}
  });
  return mcDbPromise;
}
function mcStateSnapshot(){
  return {schemaVersion:MC_STORAGE.schemaVersion,updatedAt:new Date().toISOString(),data:{timers,groups,trash,S}};
}
async function mcWriteIndexedDB(snapshot){
  const db=await mcOpenDB();if(!db)return false;
  return new Promise(resolve=>{
    try{
      const tx=db.transaction(MC_STORAGE.store,'readwrite');
      tx.objectStore(MC_STORAGE.store).put({key:MC_STORAGE.key,...snapshot});
      tx.oncomplete=()=>resolve(true);tx.onerror=()=>resolve(false);tx.onabort=()=>resolve(false);
    }catch{resolve(false);}
  });
}
async function mcReadIndexedDB(){
  const db=await mcOpenDB();if(!db)return null;
  return new Promise(resolve=>{
    try{
      const req=db.transaction(MC_STORAGE.store,'readonly').objectStore(MC_STORAGE.store).get(MC_STORAGE.key);
      req.onsuccess=()=>resolve(req.result||null);req.onerror=()=>resolve(null);
    }catch{resolve(null);}
  });
}

const MC_BACKUP_LIMIT=30;
function mcBackupId(){return 'bkp-'+Date.now()+'-'+Math.random().toString(36).slice(2,8);}
async function mcCreateBackup(reason='automático'){
  const db=await mcOpenDB();if(!db)return false;
  const snapshot=mcStateSnapshot();
  return new Promise(resolve=>{
    try{
      const tx=db.transaction('backups','readwrite'),store=tx.objectStore('backups');
      store.put({id:mcBackupId(),createdAt:snapshot.updatedAt,reason,schemaVersion:MC_STORAGE.schemaVersion,data:snapshot.data});
      tx.oncomplete=async()=>{
        try{
          const all=await mcListBackups();
          if(all.length>MC_BACKUP_LIMIT){
            const trim=db.transaction('backups','readwrite'),st=trim.objectStore('backups');
            all.slice(MC_BACKUP_LIMIT).forEach(x=>st.delete(x.id));
          }
          resolve(true);
        }catch{resolve(true);}
      };
      tx.onerror=()=>resolve(false);tx.onabort=()=>resolve(false);
    }catch{resolve(false);}
  });
}
async function mcListBackups(){
  const db=await mcOpenDB();if(!db)return [];
  return new Promise(resolve=>{
    try{
      const req=db.transaction('backups','readonly').objectStore('backups').getAll();
      req.onsuccess=()=>resolve((req.result||[]).sort((a,b)=>b.createdAt.localeCompare(a.createdAt)));
      req.onerror=()=>resolve([]);
    }catch{resolve([]);}
  });
}
async function mcRestoreBackup(id){
  const db=await mcOpenDB();if(!db)return false;
  const backup=await new Promise(resolve=>{
    try{const req=db.transaction('backups','readonly').objectStore('backups').get(id);req.onsuccess=()=>resolve(req.result||null);req.onerror=()=>resolve(null);}catch{resolve(null);}
  });
  if(!backup?.data||!Array.isArray(backup.data.timers))return false;
  await mcCreateBackup('antes de restaurar');
  timers=backup.data.timers.map(t=>({target:0,archived:false,...t}));
  groups=Array.isArray(backup.data.groups)?backup.data.groups:groups;
  trash=Array.isArray(backup.data.trash)?backup.data.trash:[];
  S={...S,...(backup.data.S||{})};
  save();render();return true;
}
function mcDownloadData(data,filename){
  const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
  const url=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}

const save=()=>{
  const snapshot=mcStateSnapshot();
  try{localStorage.setItem('mc-v2',JSON.stringify(snapshot.data));}catch{}
  mcWriteIndexedDB(snapshot);
};
// Se o armazenamento legado estiver vazio, recupera o último estado do IndexedDB.
(async()=>{
  try{
    if(localStorage.getItem('mc-v2')||localStorage.getItem('mc-merged')){await mcWriteIndexedDB(mcStateSnapshot());return;}
    const saved=await mcReadIndexedDB();
    if(saved?.data){
      timers=(saved.data.timers||timers).map(t=>({target:0,archived:false,...t}));
      groups=saved.data.groups||groups;trash=saved.data.trash||[];
      S={...S,...(saved.data.S||{})};
      try{localStorage.setItem('mc-v2',JSON.stringify(saved.data));}catch{}
      render();
    }
  }catch{}
})();

const el=t=>t.elapsed+(t.running?Date.now()-t.startedAt:0),grp=id=>groups.find(g=>g.id===id),by=id=>timers.find(t=>t.id===id);
const p2=n=>String(n).padStart(2,'0'),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function parts(ms){let s=Math.floor(ms/1e3),d=Math.floor(s/86400);s%=86400;return{d,h:Math.floor(s/3600),m:Math.floor(s%3600/60),s:s%60}}
const clock=ms=>{const{d,h,m,s}=parts(ms);return(d?`<span class="dv">${d}d</span>`:'')+`<span>${p2(h)}:${p2(m)}:${p2(s)}</span>`};
const short=ms=>{const{d,h,m,s}=parts(ms);return d?`${d}d ${h}h ${p2(m)}m`:h?`${h}h ${p2(m)}m`:m?`${m}m ${p2(s)}s`:`${s}s`};
const state=t=>t.running?'running':el(t)>0?'paused':'stopped',lbl={running:'Rodando',paused:'Pausado',stopped:'Parado'};
const snap=()=>JSON.stringify(timers);
function toast(msg,undo){const t=$('#tr');t.innerHTML=`<div class="toast">${msg}${undo?'<button data-undo>Desfazer</button>':''}</div>`;t._u=undo;clearTimeout(t._t);t._t=setTimeout(()=>t.innerHTML='',5000)}
function pause(t){if(!t.running)return;const d=Date.now()-t.startedAt;t.elapsed+=d;t.history.push({start:t.startedAt,duration:d,label:'Sessão'});t.running=false;t.startedAt=null}
function toggle(t){if(t.running)pause(t);else{if(S.exclusive)timers.forEach(pause);t.running=true;t.startedAt=Date.now()}}
function sessions(list=timers){return list.flatMap(t=>[...t.history.map(h=>({...h,t})),...(t.running?[{start:t.startedAt,duration:Date.now()-t.startedAt,label:'Em andamento',t}]:[])])}
function stats(){const live=timers.filter(t=>!t.archived),ss=sessions(live),d0=new Date().setHours(0,0,0,0),sum=f=>ss.filter(f).reduce((a,s)=>a+s.duration,0);return{run:live.filter(t=>t.running).length,today:sum(s=>s.start>=d0),week:sum(s=>s.start>=d0-6*D),total:live.reduce((a,t)=>a+el(t),0)}}
const nav=()=>{const it=[['timers','timer','Cronômetros',timers.filter(t=>!t.archived).length],['favorites','star','Favoritos',timers.filter(t=>t.favorite&&!t.archived).length],['groups','grid','Grupos'],['history','chart','Histórico'],['archived','archive','Arquivados',timers.filter(t=>t.archived).length||''],['trash','trash','Lixeira',trash.length||''],['settings','sliders','Ajustes']];$('#nav').innerHTML=it.map(([k,i,l,c])=>`<button class="${view===k?'active':''}" data-nav="${k}">${ic(i,19)}<span>${l}</span>${c!==undefined&&c!==''?`<span class="cnt">${c}</span>`:''}</button>`).join('')};
function card(t){const g=grp(t.group),st=state(t),e=el(t),pct=t.target?Math.min(100,e/(t.target*H)*100):0;
return`<article class="card ${t.running?'run':''}" data-id="${t.id}" style="--c:${t.color}"><div class="top">${editMode?`<input class="edit-check" type="checkbox" data-selecttimer="${t.id}" ${selected.has(t.id)?'checked':''}>`:''}<span class="emo">${glyph(t.emoji,22)}</span><div class="id"><h3>${esc(t.name)}</h3><span class="tag">${g?glyph(g.emoji,12)+' '+esc(g.name):'Sem grupo'}</span></div><button class="ib fav ${t.favorite?'on':''}" data-fav="${t.id}" title="Favorito" aria-label="Favoritar">${ic('star',18)}</button><div class="mw"><button class="ib" data-menu="${t.id}" aria-label="Menu">${ic('more',18)}</button>${menu===t.id?`<div class="menu">
<button data-toggle="${t.id}">${ic(t.running?'pause':'play',15)} ${t.running?'Pausar':'Iniciar / continuar'}</button>
<button data-reset="${t.id}">${ic('rotate-ccw',15)} Zerar tempo</button>
<button data-dup="${t.id}">${ic('copy',15)} Duplicar</button>
<button data-archive="${t.id}">${ic('archive',15)} ${t.archived?'Restaurar':'Arquivar'}</button>
<div class="menu-sep"></div>
<button data-edit="${t.id}">${ic('edit',15)} Editar</button>
<button data-hist="${t.id}">${ic('clock',15)} Histórico</button>
<button class="d" data-del="${t.id}">${ic('trash',15)} Mover para lixeira</button>
</div>`:''}</div></div>
<div class="panel timer-hit" data-timer-hit="${t.id}" role="button" tabindex="0" aria-label="${t.running?'Pausar':'Iniciar ou continuar'} ${esc(t.name)}" title="${t.running?'Clique para pausar':'Clique para iniciar ou continuar'}">
<div class="time" data-time="${t.id}">${clock(e)}</div><div class="status ${st}" data-st="${t.id}"><span class="dot"></span>${lbl[st]} <span class="hit-hint">· clique para ${t.running?'pausar':'iniciar'}</span></div></div>
${t.target?`<div class="prog"><i data-prog="${t.id}" style="width:${pct}%"></i></div><div class="pl"><span>Meta: ${t.target}h</span><span data-pl="${t.id}">${Math.floor(pct)}%</span></div>`:''}
</article>`}
function filtered(){const d0=view==='favorites';let l=timers.filter(t=>(view==='archived')===t.archived&&(!d0||t.favorite)&&(filter==='all'||state(t)===(filter==='paused'?'paused':filter))&&(!gf||t.group===gf)&&`${t.name} ${grp(t.group)?.name||''}`.toLowerCase().includes(query.toLowerCase()));
const originalOrder=new Map(timers.map((t,i)=>[t.id,i]));
l.sort((a,b)=>{
 const af=!!a.favorite,bf=!!b.favorite;
 if(af!==bf)return af?-1:1;
 if(af&&bf){const diff=(a.favoriteAt??Infinity)-(b.favoriteAt??Infinity);if(diff!==0)return diff}
 if(sort==='time')return el(b)-el(a);
 if(sort==='name')return a.name.localeCompare(b.name);
 if(sort==='active')return Number(b.running)-Number(a.running);
 return (originalOrder.get(a.id)??0)-(originalOrder.get(b.id)??0)
});
return l}
function gridHtml(){const l=filtered();$('#rcount')&&($('#rcount').textContent=`${l.length} resultado(s)`);return l.length?l.map(card).join(''):`<div class="empty" style="grid-column:1/-1"><b>${ic('timer',44)}</b>Nenhum cronômetro aqui.<br><small>Pressione <kbd>N</kbd> para criar um.</small></div>`}
function renderTimers(){const s=stats();return(view==='timers'?`<div class="stats"><div class="stat"><small>RODANDO</small><strong data-s="run">${s.run}</strong></div><div class="stat"><small>HOJE</small><strong data-s="today">${short(s.today)}</strong></div><div class="stat"><small>7 DIAS</small><strong data-s="week">${short(s.week)}</strong></div><div class="stat"><small>TOTAL</small><strong data-s="total">${short(s.total)}</strong></div></div>`:'')+`<div class="toolbar"><input class="search" id="search" placeholder="Pesquisar por nome ou grupo…  ( / )" value="${esc(query)}"><div class="chips">${[['all','Todos'],['running','Rodando'],['paused','Pausados'],['stopped','Parados']].map(([k,l])=>`<button class="chip ${filter===k?'active':''}" data-filter="${k}">${l}</button>`).join('')}</div><select class="sel" id="gsel"><option value="">Todos os grupos</option>${groups.map(g=>`<option value="${g.id}" ${gf===g.id?'selected':''}>${gt(g)}${esc(g.name)}</option>`).join('')}</select><select class="sel" id="ssel">${[['manual','Ordem manual'],['active','Ativos primeiro'],['time','Mais tempo'],['name','Nome A–Z']].map(([k,l])=>`<option value="${k}" ${sort===k?'selected':''}>${l}</option>`).join('')}</select></div><div class="grid" id="grid">${gridHtml()}</div><p id="rcount" style="font-size:11px;color:var(--muted);text-align:right"></p>`}
function renderGroups(){return`<div class="ggrid">${groups.map(g=>{const ts=timers.filter(t=>t.group===g.id&&!t.archived);return`<article class="gcard group-card">${editMode?`<input class="edit-check" type="checkbox" data-selectgroup="${esc(g.id)}" ${selected.has(g.id)?'checked':''}>`:''}<button class="group-open" data-og="${esc(g.id)}"><span class="emo">${glyph(g.emoji,22)}</span><div><h3>${esc(g.name)}</h3><p>${ts.length} cronômetro(s) · ${ts.filter(t=>t.running).length} rodando<br>${short(ts.reduce((a,t)=>a+el(t),0))} no total</p></div></button><div class="group-actions" style="${editMode?'':'display:none'}"><button class="btn" data-editgroup="${esc(g.id)}">Editar grupo</button><button class="btn" data-delgroup="${esc(g.id)}">Excluir grupo</button><button class="btn danger" data-delgroupall="${esc(g.id)}">Excluir grupo e cronômetros</button></div></article>`}).join('')}<button class="gcard" data-newg style="border-style:dashed;justify-content:center;color:var(--muted)">${ic('plus',16)} Novo grupo</button></div>`}
function renderHistory(){const d0=new Date().setHours(0,0,0,0),ss=sessions(timers).sort((a,b)=>b.start-a.start),days=[...Array(7)].map((_,i)=>{const a=d0-(6-i)*D,v=ss.filter(s=>s.start>=a&&s.start<a+D).reduce((x,s)=>x+s.duration,0);return{a,v}}),mx=Math.max(...days.map(d=>d.v),1);
return`<div class="panel2 chart">${days.map(d=>`<div class="bar"><span>${d.v?short(d.v):''}</span><i style="height:${Math.max(3,d.v/mx*100)}px"></i>${new Date(d.a).toLocaleDateString('pt-BR',{weekday:'short'})}</div>`).join('')}</div><div class="hbtns" style="margin-bottom:12px"><button class="btn" data-csv>${ic('download',16)} Exportar CSV</button><button class="btn danger" data-clearh>Limpar histórico</button></div><div class="panel2">${ss.map(h=>`<div class="row"><span class="e" style="color:${h.t.color}">${glyph(h.t.emoji,19)}</span><div><strong>${esc(h.t.name)}</strong><small>${h.label} · ${new Date(h.start).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'})}</small></div><span class="dur">${short(h.duration)}</span></div>`).join('')||'<div class="empty">Nenhuma sessão registrada.</div>'}</div>`}
const THEMES=[
{id:'light',name:'Claro',desc:'Limpo e luminoso',preview:'pv-light'},{id:'dark',name:'Escuro',desc:'Confortável à noite',preview:'pv-dark'},
{id:'amoled',name:'AMOLED',desc:'Preto profundo',preview:'pv-amoled'},{id:'ocean',name:'Oceano',desc:'Azul e ciano',preview:'pv-ocean'},
{id:'forest',name:'Floresta',desc:'Verde e natural',preview:'pv-forest'},{id:'rose',name:'Rosé',desc:'Rosa suave',preview:'pv-rose'},
{id:'sunset',name:'Pôr do sol',desc:'Âmbar e violeta',preview:'pv-sunset'},{id:'nord',name:'Nord',desc:'Azul acinzentado',preview:'pv-nord'}];
const THEME_VARS={
light:{bg:'#f4f5fb',surface:'#fff',s2:'#f0f2f9',text:'#1f2333',muted:'#7b8296',border:'#e3e6f0',shadow:'0 6px 24px #2a315012'},
dark:{bg:'#0f1117',surface:'#181c26',s2:'#212636',text:'#eef0f8',muted:'#98a0b4',border:'#2a3144',shadow:'0 8px 28px #0004'},
amoled:{bg:'#000',surface:'#090909',s2:'#171717',text:'#f5f5f5',muted:'#a1a1aa',border:'#292929',shadow:'0 8px 28px #0008'},
ocean:{bg:'#071923',surface:'#102a38',s2:'#173747',text:'#e5f7ff',muted:'#91b5c4',border:'#285064',shadow:'0 8px 28px #00101888'},
forest:{bg:'#101b17',surface:'#192820',s2:'#24382d',text:'#edf8ef',muted:'#9bb4a1',border:'#344d3d',shadow:'0 8px 28px #07120b88'},
rose:{bg:'#fff5f7',surface:'#fff',s2:'#fbe8ee',text:'#39232d',muted:'#987987',border:'#efd5df',shadow:'0 6px 24px #6b294012'},
sunset:{bg:'#211725',surface:'#302033',s2:'#422b3c',text:'#fff2e7',muted:'#c5a5a1',border:'#604052',shadow:'0 8px 28px #10081388'},
nord:{bg:'#242c38',surface:'#2e3848',s2:'#3a4658',text:'#eceff4',muted:'#b0bac9',border:'#4a596d',shadow:'0 8px 28px #11192388'}};
function applyTheme(){const id=THEME_VARS[S.theme]?S.theme:'light',v=THEME_VARS[id],b=document.body;b.classList.toggle('dark',!['light','rose'].includes(id));Object.entries(v).forEach(([k,val])=>b.style.setProperty('--'+k,val));document.documentElement.style.colorScheme=['light','rose'].includes(id)?'light':'dark';document.documentElement.style.setProperty('--primary',S.accent||'#6857e8')}
function renderSettings(){return`<div class="setting theme-setting"><div><h3>Modos de tema</h3><p>Escolha uma aparência completa para o MultiCronos.</p></div></div><div class="theme-gallery">${THEMES.map(x=>`<button class="theme-option ${S.theme===x.id?'selected':''}" data-theme="${x.id}"><span class="theme-preview ${x.preview}"><i></i><i></i><i></i></span><span class="theme-name">${x.name}</span><small>${x.desc}</small>${S.theme===x.id?'<b class="theme-check">✓</b>':''}</button>`).join('')}</div><div class="setting quick-theme-setting"><div><h3>Temas principais da barra lateral</h3><p>Escolha exatamente dois temas para os atalhos rápidos no rodapé do menu.</p></div><div class="quick-theme-choices">${THEMES.map(x=>`<label class="quick-theme-choice"><input type="checkbox" data-quicktheme="${x.id}" ${S.quickThemes.includes(x.id)?'checked':''} ${S.quickThemes.includes(x.id)||S.quickThemes.length<2?'':'disabled'}><span class="mini-swatch ${x.preview}"></span><span>${x.name}</span></label>`).join('')}</div></div><div class="setting"><div><h3>Cor de destaque</h3><p>Personalize a cor principal dos botões e detalhes.</p></div><div class="sw">${palette.map(c=>`<button class="swb ${S.accent===c?'on':''}" style="background:${c}" data-accent="${c}" aria-label="${c}"></button>`).join('')}</div></div><div class="setting"><div><h3>Modo foco</h3><p>Ao iniciar um cronômetro, pausa automaticamente os outros.</p></div><button class="tg ${S.exclusive?'on':''}" data-excl aria-label="Modo foco"></button></div><div class="setting"><div><h3>Backup dos dados</h3><p class="muted" style="margin:4px 0 0;font-size:11px">Armazenamento local preparado · sincronização em nuvem será conectada posteriormente.</p><p>Exporte ou importe tudo em JSON. Salvo automaticamente neste navegador.</p><button class="btn" data-create-backup style="margin-top:8px">Criar backup agora</button></div><div class="hbtns"><button class="btn" data-export>${ic('download',15)} Exportar</button><label class="btn" style="cursor:pointer">${ic('upload',15)} Importar<input type="file" accept=".json,.mtb,.xml,application/json,application/xml,text/xml" id="imp" hidden></label></div></div>
<div class="setting" id="mcSyncPanel">
  <div>
    <h3>Sincronização com Syncthing</h3>
    <p>No Chrome, a sincronização funciona por arquivo JSON: exporte o backup, coloque-o na pasta compartilhada do Syncthing usando o gerenciador de arquivos e aguarde a sincronização. No outro dispositivo, importe o JSON recebido.</p>
    <small style="display:block;color:var(--muted);font-size:12px;margin-top:8px">A versão web não consegue acessar diretamente a pasta do Syncthing em segundo plano. A sincronização é manual e funciona mesmo sem conexão com a internet, desde que o arquivo seja transferido pelo Syncthing.</small>
  </div>
  <div class="hbtns" style="display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end">
    <button class="btn" id="mcWebSyncChoose">${ic('folder',15)} Escolher pasta</button>
    <button class="btn" id="mcWebSyncExport">${ic('download',15)} Exportar JSON</button>
    <button class="btn" id="mcWebSyncImport">${ic('upload',15)} Importar JSON</button>
  </div>
</div>
<div class="setting"><div><h3>Atalhos</h3><p><kbd>N</kbd> novo · <kbd>/</kbd> buscar · <kbd>Esc</kbd> fechar</p></div></div>`}
const T={timers:['Meus cronômetros','Controle vários tempos ao mesmo tempo'],favorites:['Favoritos','Acesso rápido aos mais usados'],groups:['Grupos','Organize por categoria'],history:['Histórico','Sessões e atividade dos últimos 7 dias'],archived:['Arquivados','Cronômetros guardados — restaure quando quiser'],trash:['Lixeira','Cronômetros excluídos — restaure ou apague definitivamente'],settings:['Ajustes','Personalize sua experiência']};
function renderQuickThemes(){const names=Object.fromEntries(THEMES.map(x=>[x.id,x.name]));const icons={light:'sun',dark:'moon',amoled:'moon',ocean:'pulse',forest:'leaf',rose:'heart',sunset:'sun',nord:'idea'};$('#quickThemes').innerHTML=(S.quickThemes||['light','dark']).map(id=>`<button data-theme="${id}" class="${S.theme===id?'on':''}">${ic(icons[id]||'palette',14)} ${names[id]||id}</button>`).join('')}
function editToolbar(){const n=selected.size;return `<div class="edit-toolbar"><span>${n} selecionado(s)</span><button class="btn" data-selectall>Selecionar todos</button>${['timers','favorites','archived'].includes(view)?`<button class="btn" data-bulkmove ${n?'':'disabled'}>Mover para grupo</button><button class="btn danger" data-bulkdelete ${n?'':'disabled'}>Mover para lixeira</button><button class="btn" data-bulkarchive ${n?'':'disabled'}>Arquivar</button>`:''}${view==='groups'?`<button class="btn danger" data-bulkgroupdel ${n?'':'disabled'}>Excluir grupos</button>`:''}<button class="btn primary" data-editdone>Concluir</button></div>`}
function renderTrash(){return `<div class="edit-toolbar"><span>${trash.length} item(ns) na lixeira</span><button class="btn danger" data-emptytrash ${trash.length?'':'disabled'}>Esvaziar lixeira</button></div><div class="grid">${trash.map(t=>`<article class="card"><div class="top"><span class="emo">${glyph(t.emoji,22)}</span><div class="id"><h3>${esc(t.name)}</h3><span class="tag">Excluído · ${t.deletedAt?new Date(t.deletedAt).toLocaleDateString('pt-BR'):'data desconhecida'}</span></div></div><div class="hbtns"><button class="btn" data-restore="${t.id}">Restaurar</button><button class="btn danger" data-permadelete="${t.id}">Excluir definitivamente</button></div></article>`).join('')||'<div class="empty">A lixeira está vazia.</div>'}</div>`}
function render(){applyTheme();renderQuickThemes();nav();$('#title').textContent=T[view][0];$('.edit-mode-btn').style.display=['timers','favorites','groups','history','archived','trash'].includes(view)?'inline-flex':'none';$('.edit-mode-btn').classList.toggle('on',editMode);$('.edit-mode-btn').title=editMode?'Concluir edição':'Modo de edição';$('#sub').textContent=T[view][1];root.innerHTML=view==='trash'?renderTrash():['timers','favorites','archived'].includes(view)?renderTimers():view==='groups'?renderGroups():view==='history'?renderHistory():renderSettings();if(editMode&&view!=='settings')root.insertAdjacentHTML('afterbegin',editToolbar());tick();save()}
const regrid=()=>{$('#grid').innerHTML=gridHtml()};
function modal(h){mr.innerHTML=`<div class="overlay" data-ov><section class="modal">${h}</section></div>`;const i=mr.querySelector('input');i&&i.focus()}
function form(t){const e=t?parts(t.elapsed):{d:0,h:0,m:0},th=e.d*24+e.h;modal(`<div class="mh"><h2>${t?'Editar':'Novo'} cronômetro</h2><button class="ib" data-close>${ic('x',16)}</button></div><form id="tf"><div class="field"><label>Nome</label><input name="name" required maxlength="50" value="${esc(t?.name||'')}" placeholder="Ex.: Projeto pessoal"></div><div class="field"><label>Ícone</label>${pick('emoji',t?.emoji||'ic:timer')}</div><div class="field"><label>Grupo</label><select name="group"><option value="" ${!t?.group?'selected':''}>Sem grupo</option>${groups.map(g=>`<option value="${g.id}" ${t?.group===g.id?'selected':''}>${gt(g)}${esc(g.name)}</option>`).join('')}</select></div><div class="field"><label>Cor</label><div class="co">${palette.map(c=>`<button type="button" class="cb ${(t?.color||palette[0])===c?'on':''}" style="background:${c}" data-color="${c}"></button>`).join('')}</div><input type="hidden" name="color" value="${t?.color||palette[0]}"></div><div class="field"><label>Meta de horas (opcional)</label><input name="target" type="number" min="0" step="1" value="${t?.target||''}" placeholder="Ex.: 40"></div>${t&&!t.running?`<div class="field"><label>Ajustar tempo acumulado</label><div class="two"><input name="th" type="number" min="0" value="${th}" title="horas"><input name="tm" type="number" min="0" max="59" value="${e.m}" title="minutos"></div><small style="color:var(--muted);font-size:10px">Horas · minutos</small></div>`:''}<input type="hidden" name="id" value="${t?.id||''}"><div class="ma"><button type="button" class="btn" data-close>Cancelar</button><button class="btn primary">${t?'Salvar':'Criar'}</button></div></form>`)}
function histModal(t){const ss=[...t.history].reverse();modal(`<div class="mh"><h2 style="display:flex;gap:10px;align-items:center"><span style="color:${t.color};display:inline-flex">${glyph(t.emoji,22)}</span>${esc(t.name)}</h2><button class="ib" data-close>${ic('x',16)}</button></div><div class="ht"><small>TEMPO TOTAL</small><strong>${short(el(t))}</strong></div>${ss.map((s,i)=>`<div class="ses"><div>${s.label||'Sessão'}<small>${new Date(s.start).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'})}</small></div><div><strong>${short(s.duration)}</strong> <button class="ib" data-dsess="${t.id}:${t.history.length-1-i}" title="Remover">${ic('x',14)}</button></div></div>`).join('')||'<p style="color:var(--muted);font-size:12px">Nenhuma sessão ainda.</p>'}`)}
function tick(){document.querySelectorAll('[data-time]').forEach(n=>{const t=by(n.dataset.time);if(!t)return;n.innerHTML=clock(el(t));const p=document.querySelector(`[data-prog="${t.id}"]`);if(p&&t.target){const v=Math.min(100,el(t)/(t.target*H)*100);p.style.width=v+'%';document.querySelector(`[data-pl="${t.id}"]`).textContent=Math.floor(v)+'%'}});
document.querySelectorAll('[data-st]').forEach(n=>{const t=by(n.dataset.st),s=state(t);n.className='status '+s;n.innerHTML=`<span class="dot"></span>${lbl[s]}`});
const s=stats();document.querySelectorAll('[data-s]').forEach(n=>n.textContent=n.dataset.s==='run'?s.run:short(s[n.dataset.s]));const r=timers.filter(t=>t.running);$('#rc').textContent=`${r.length} rodando`;$('#pulse').classList.toggle('off',!r.length);document.title=r.length?`${clock2(el(r[0]))} · ${r[0].name} — MultiCronos`:'MultiCronos'}
const clock2=ms=>{const{d,h,m,s}=parts(ms);return(d?d+'d ':'')+`${p2(h)}:${p2(m)}:${p2(s)}`};
const act=(fn,msg,undo)=>{const s=undo?snap():null;fn();render();if(msg)toast(msg,s)};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b){
 const card=e.target.closest('.card[data-id]');
 if(card&&!e.target.closest('input,select,textarea,label,.menu')){const timer=by(card.dataset.id);if(timer){toggle(timer);menu=null;render()}return}
 if(menu){menu=null;render()}return
}const d=b.dataset;let t;
if(d.editmode!==undefined){editMode=!editMode;selected.clear();render()}
else if(d.editdone!==undefined){editMode=false;selected.clear();render()}
else if(d.selectall!==undefined){const ids=view==='groups'?groups.map(g=>g.id):timers.filter(t=>view==='favorites'?t.favorite:!t.archived).map(t=>t.id);selected=new Set(ids);render()}
else if(d.bulkmove!==undefined){const opts=[`<option value="">Sem grupo</option>`,...groups.map(g=>`<option value="${esc(g.id)}">${gt(g)}${esc(g.name)}</option>`)].join('');modal(`<div class="mh"><h2>Mover cronômetros</h2><button class="ib" data-close>${ic('x',16)}</button></div><p>Escolha o grupo de destino para ${selected.size} cronômetro(s) selecionado(s).</p><form id="bulkMoveForm"><div class="field"><label>Grupo de destino</label><select name="destination">${opts}</select></div><div class="ma"><button type="button" class="btn" data-close>Cancelar</button><button class="btn primary">Mover cronômetros</button></div></form>`)}
else if(d.bulkdelete!==undefined){const ids=[...selected];timers=timers.filter(t=>{if(ids.includes(t.id)){pause(t);trash.unshift({...t,deletedAt:Date.now(),running:false,startedAt:null});return false}return true});selected.clear();render();toast('Itens movidos para a lixeira')}
else if(d.bulkarchive!==undefined){timers.forEach(t=>{if(selected.has(t.id)){pause(t);t.archived=true}});selected.clear();render();toast('Itens arquivados')}
else if(d.bulkgroupdel!==undefined){const ids=[...selected];groups=groups.filter(g=>!ids.includes(g.id));timers.forEach(t=>{if(ids.includes(t.group))t.group=''});selected.clear();render();toast('Grupos excluídos; cronômetros preservados')}
else if(d.emptytrash!==undefined){if(confirm('Esvaziar a lixeira permanentemente?')){trash=[];render();toast('Lixeira esvaziada')}}
else if(d.restore){const t=trash.find(x=>x.id===d.restore);if(t){const {deletedAt,...rest}=t;timers.unshift({...rest,archived:false});trash=trash.filter(x=>x.id!==d.restore);render();toast('Cronômetro restaurado')}}
else if(d.permadelete){if(confirm('Excluir este cronômetro definitivamente?')){trash=trash.filter(x=>x.id!==d.permadelete);render()}}
else if(d.undo){timers=JSON.parse($('#tr')._u);$('#tr').innerHTML='';render()}
else if(d.filter){filter=d.filter;render()}
else if(d.fav){t=by(d.fav);t.favorite=!t.favorite;if(t.favorite)t.favoriteAt=Date.now();else delete t.favoriteAt;render()}
else if(d.menu){menu=menu===d.menu?null:d.menu;render();e.stopPropagation()}
else if(d.toggle){toggle(by(d.toggle));menu=null;render()}
else if(d.reset){t=by(d.reset);if(el(t)>0)act(()=>{pause(t);t.elapsed=0},`“${esc(t.name)}” zerado`,1)}
else if(d.hist){menu=null;render();histModal(by(d.hist))}
else if(d.edit){menu=null;render();form(by(d.edit))}
else if(d.dup){t=by(d.dup);act(()=>{timers.splice(timers.indexOf(t)+1,0,{...JSON.parse(JSON.stringify(t)),id:crypto.randomUUID(),name:t.name+' (cópia)',running:false,startedAt:null,elapsed:0,history:[]})},'Cronômetro duplicado')}
else if(d.archive){t=by(d.archive);act(()=>{pause(t);t.archived=!t.archived},t.archived?'Arquivado':'Restaurado',1)}
else if(d.del){t=by(d.del);act(()=>{pause(t);timers=timers.filter(x=>x!==t);trash.unshift({...t,deletedAt:Date.now(),running:false,startedAt:null})},`“${esc(t.name)}” movido para a lixeira`,1)}
else if(d.og){gf=d.og;view='timers';filter='all';render()}
else if(d.newg!==undefined){modal(`<div class="mh"><h2>Novo grupo</h2><button class="ib" data-close>${ic('x',16)}</button></div><form id="gf"><div class="field"><label>Nome</label><input name="name" required maxlength="30"></div><div class="field"><label>Ícone</label>${pick('emoji','ic:folder')}</div><div class="ma"><button type="button" class="btn" data-close>Cancelar</button><button class="btn primary">Criar</button></div></form>`)}else if(d.editgroup){const g=grp(d.editgroup);if(g)modal(`<div class="mh"><h2>Editar grupo</h2><button class="ib" data-close>${ic('x',16)}</button></div><form id="gfe" data-id="${esc(g.id)}"><div class="field"><label>Nome</label><input name="name" required maxlength="30" value="${esc(g.name)}"></div><div class="field"><label>Ícone</label>${pick('emoji',g.emoji||'ic:folder')}</div><div class="ma"><button type="button" class="btn" data-close>Cancelar</button><button class="btn primary">Salvar alterações</button></div></form>`)}
else if(d.delgroup){const g=grp(d.delgroup);if(g)modal(`<div class="mh"><h2>Excluir grupo?</h2><button class="ib" data-close>${ic('x',16)}</button></div><p>O grupo <strong>${esc(g.name)}</strong> será removido. Os cronômetros e históricos serão preservados e ficarão em <strong>Sem grupo</strong>.</p><div class="ma"><button class="btn" data-close>Cancelar</button><button class="btn danger" data-confirmdelgroup="${esc(g.id)}">Excluir somente grupo</button></div>`)}
else if(d.confirmdelgroup){const g=grp(d.confirmdelgroup);if(g){timers.forEach(t=>{if(t.group===g.id)t.group='' });groups=groups.filter(x=>x.id!==g.id);mr.innerHTML='';render();toast('Grupo excluído; cronômetros preservados')}}
else if(d.delgroupall){const g=grp(d.delgroupall);if(g){const count=timers.filter(t=>t.group===g.id).length;modal(`<div class="mh"><h2>Excluir grupo e cronômetros?</h2><button class="ib" data-close>${ic('x',16)}</button></div><p>Isso excluirá <strong>${esc(g.name)}</strong> e ${count} cronômetro(s) associados, incluindo seus históricos. Essa ação não poderá ser desfeita sem um backup.</p><div class="ma"><button class="btn" data-close>Cancelar</button><button class="btn danger" data-confirmdelall="${esc(g.id)}">Excluir tudo</button></div>`)}}
else if(d.confirmdelall){const id=d.confirmdelall;timers=timers.filter(t=>t.group!==id);groups=groups.filter(g=>g.id!==id);mr.innerHTML='';render();toast('Grupo e cronômetros excluídos')}
else if(d.nav){view=d.nav;query='';filter='all';gf='';menu=null;render();document.body.classList.remove('nav-open')}
else if(d.quicktheme){const id=d.quicktheme;S.quickThemes=S.quickThemes||['light','dark'];if(S.quickThemes.includes(id)){if(S.quickThemes.length>1)S.quickThemes=S.quickThemes.filter(x=>x!==id)}else if(S.quickThemes.length<2)S.quickThemes.push(id);else{toast('Escolha somente dois temas principais');return}render()}
else if(d.theme){S.theme=d.theme;render()}
else if(d.accent){S.accent=d.accent;render()}
else if(d.excl!==undefined){S.exclusive=!S.exclusive;render()}
else if(d.close!==undefined){mr.innerHTML=''}
else if(d.ico){const f=b.closest('form');f.emoji.value=d.ico;f.querySelectorAll('[data-ico]').forEach(x=>x.classList.toggle('on',x===b))}
else if(d.color){const f=$('#tf');f.color.value=d.color;f.querySelectorAll('.cb').forEach(x=>x.classList.toggle('on',x===b))}
else if(d.dsess){const[id,i]=d.dsess.split(':'),t=by(id),s=t.history[i],sn=snap();t.elapsed=Math.max(0,t.elapsed-s.duration);t.history.splice(i,1);histModal(t);render();toast('Sessão removida',sn)}
else if(d.csv!==undefined){const rows=[['Cronômetro','Grupo','Início','Duração (s)'],...sessions(timers).map(s=>[s.t.name,grp(s.t.group)?.name||'',new Date(s.start).toISOString(),Math.round(s.duration/1e3)])];dl(rows.map(r=>r.map(c=>`"${String(c).replace(/"/g,'""')}"`).join(',')).join('\n'),'multicronos-historico.csv','text/csv')}
else if(d.clearh!==undefined){act(()=>timers.forEach(t=>t.history=[]),'Histórico limpo',1)}
else if(d.export!==undefined){dl(JSON.stringify({app:'MultiCronos',formatVersion:1,createdAt:new Date().toISOString(),timers,groups,trash,S},null,2),'MultiCronos_backup.json','application/json')}
else if(d.navtoggle!==undefined){document.body.classList.toggle('nav-open')}
else if(d.closenav!==undefined){document.body.classList.remove('nav-open')}
else if(d.searchtoggle!==undefined){document.body.classList.remove('nav-open');if(!['timers','favorites','archived'].includes(view)){view='timers';render()}const s=$('#search');if(s){s.scrollIntoView({behavior:'smooth',block:'center'});s.focus()}}});
function dl(txt,name,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type}));a.download=name;a.click();URL.revokeObjectURL(a.href)}
mr.addEventListener('click',e=>{if(e.target.dataset.ov!==undefined)mr.innerHTML=''});
document.addEventListener('submit',e=>{if(!e.target.matches('#mr form'))return;e.preventDefault();const f=new FormData(e.target);
if(e.target.id==='bulkMoveForm'){const destination=f.get('destination'),ids=new Set(selected);timers.forEach(t=>{if(ids.has(t.id))t.group=destination});selected.clear();editMode=false;mr.innerHTML='';render();toast('Cronômetros movidos')}
else if(e.target.id==='gf'){const name=f.get('name').trim();if(groups.some(g=>g.name.toLowerCase()===name.toLowerCase())){toast('Já existe um grupo com esse nome');return}groups.push({id:crypto.randomUUID(),name,emoji:f.get('emoji')||'ic:folder'});toast('Grupo criado')}
else if(e.target.id==='gfe'){const g=grp(e.target.dataset.id),name=f.get('name').trim();if(groups.some(x=>x.id!==g?.id&&x.name.toLowerCase()===name.toLowerCase())){toast('Já existe um grupo com esse nome');return}if(g){g.name=name;g.emoji=f.get('emoji')||'ic:folder'}}
else{const o={name:f.get('name').trim(),emoji:f.get('emoji')||'ic:timer',group:f.get('group'),color:f.get('color'),target:+f.get('target')||0},id=f.get('id');
if(id){const t=by(id);Object.assign(t,o);if(f.has('th'))t.elapsed=((+f.get('th')||0)*60+(+f.get('tm')||0))*6e4}else timers.unshift(mk(o))}
mr.innerHTML='';render()});
root.addEventListener('input',e=>{if(e.target.id==='search'){query=e.target.value;regrid()}});
root.addEventListener('change',e=>{if(e.target.dataset.selecttimer){e.target.checked?selected.add(e.target.dataset.selecttimer):selected.delete(e.target.dataset.selecttimer);render()}else if(e.target.dataset.selectgroup){e.target.checked?selected.add(e.target.dataset.selectgroup):selected.delete(e.target.dataset.selectgroup);render()}else if(e.target.dataset.quicktheme){const id=e.target.dataset.quicktheme;S.quickThemes=S.quickThemes||['light','dark'];if(e.target.checked){if(S.quickThemes.length<2)S.quickThemes.push(id);else{toast('Você pode escolher somente dois temas');}}else if(S.quickThemes.length>1){S.quickThemes=S.quickThemes.filter(x=>x!==id)}else{toast('Mantenha pelo menos um tema principal')}render()}else if(e.target.id==='gsel'){gf=e.target.value;regrid()}else if(e.target.id==='ssel'){sort=e.target.value;regrid()}else if(e.target.id==='imp'){
const file=e.target.files?.[0];if(!file)return;
const isMtb=/\.(mtb|xml)$/i.test(file.name);
const r=new FileReader();
r.onload=async()=>{try{
if(isMtb){
const doc=new DOMParser().parseFromString(String(r.result),'application/xml');
if(doc.querySelector('parsererror'))throw new Error('O XML do arquivo está inválido.');
const nodes=[...doc.querySelectorAll('Timer')].filter(n=>n.getAttribute('class')==='CountupTimer'||n.querySelector('Clock'));
if(!nodes.length)throw new Error('Nenhum cronômetro compatível foi encontrado.');
const iconMap={exercise:'ic:pulse',star:'ic:star',novel:'ic:book',planner:'ic:calendar',home:'ic:home',butterfly:'ic:butterfly'};
const imported=nodes.map((n,i)=>{
const name=(n.querySelector('Label')?.textContent||'').trim()||`Cronômetro importado ${i+1}`;
const color=(n.querySelector('Color')?.textContent||'').trim();
const raw=(n.querySelector('Clock')?.textContent||'').trim().split(';');
const seconds=Number(raw[3]);if(!Number.isFinite(seconds)||seconds<0)throw new Error(`Tempo inválido no cronômetro "${name}".`);
const url=(n.querySelector('Icon URL')?.textContent||n.querySelector('Icon > URL')?.textContent||'').trim();
let icon='ic:timer';if(url){const fileName=url.split('/').pop().toLowerCase();const key=Object.keys(iconMap).find(k=>fileName.includes(k));if(key)icon=iconMap[key];}
return mk({name,emoji:icon,color:/^#[0-9a-f]{6}$/i.test(color)?color:palette[0],elapsed:Math.round(seconds*1000),running:false,startedAt:null,history:[],target:0,group:''});
});
await mcCreateBackup('antes de importar MultiTimer');
timers.unshift(...imported);save();render();toast(`${imported.length} cronômetro(s) importado(s)`);
}else{
const j=JSON.parse(r.result);
if(!j||!Array.isArray(j.timers)||j.timers.some(t=>!t||typeof t!=='object'||typeof t.id!=='string'))throw new Error('Estrutura JSON inválida.');
await mcCreateBackup('antes de importar JSON');
timers=j.timers.map(t=>({target:0,archived:false,...t}));
groups=Array.isArray(j.groups)?j.groups:groups;trash=Array.isArray(j.trash)?j.trash:[];
if(j.S)S={...S,...j.S};save();render();toast('Backup importado');
}
}catch(err){toast('Arquivo inválido: '+(err.message||'erro na importação'));}finally{e.target.value='';}};
r.readAsText(file);
}
});
$('#newt').onclick=()=>form();$('#pauseall').onclick=()=>{if(timers.some(t=>t.running))act(()=>timers.forEach(pause),'Todos pausados')};
$('#navtoggle').innerHTML=ic('menu',20);$('#sidebarClose').innerHTML=ic('x',18);$('#searchToggle').innerHTML=ic('search',19);
$('#navBackdrop').onclick=()=>document.body.classList.remove('nav-open');
addEventListener('keydown',e=>{const typing=/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName);if(e.key==='Escape')mr.innerHTML='';else if(!typing&&!e.metaKey&&!e.ctrlKey){if(e.key==='n'||e.key==='N'){e.preventDefault();form()}else if(e.key==='/'){const s=$('#search');if(s){e.preventDefault();s.focus()}}}});
$('#logo').innerHTML=ic('timer',22);$('#pauseall').innerHTML=ic('pause',14)+' Pausar todos';$('#newt').innerHTML=ic('plus',16)+' Novo cronômetro';
setInterval(tick,500);render();

// API pública para a ponte nativa do Android.
window.MultiCronosSync = {
  getData(){
    return {app:'MultiCronos',formatVersion:1,createdAt:new Date().toISOString(),timers,groups,trash,S};
  },
  async importData(j){
    if(!j || !Array.isArray(j.timers) || j.timers.some(t=>!t || typeof t!=='object' || typeof t.id!=='string'))
      throw new Error('Estrutura JSON inválida.');
    await mcCreateBackup('antes de importar sincronização');
    timers=j.timers.map(t=>({target:0,archived:false,...t}));
    groups=Array.isArray(j.groups)?j.groups:groups;
    trash=Array.isArray(j.trash)?j.trash:[];
    if(j.S) S={...S,...j.S};
    save();render();
    return true;
  }
};

// API pública para ações acionadas fora do escopo principal do app.
window.MultiCronosBackup = {
  async create(){
    const data=window.MultiCronosSync.getData();
    const ok=await mcCreateBackup('manual');
    const content=JSON.stringify(data,null,2);
    const plugin=mcGetFolderPlugin();
    if(plugin && typeof plugin.saveBackupFile==='function'){
      try{
        await plugin.saveBackupFile({filename:'MultiCronos_backup.json',content});
        toast(ok?'Backup criado e arquivo salvo':'Arquivo salvo; histórico local indisponível');
        return true;
      }catch(err){
        toast('Não foi possível salvar o arquivo: '+(err?.message||'operação cancelada'));
        return false;
      }
    }
    mcDownloadData(data,'MultiCronos_backup_'+new Date().toISOString().replace(/[:.]/g,'-')+'.json');
    toast(ok?'Backup criado e JSON baixado':'JSON baixado; histórico local indisponível');
    return true;
  },
  async download(id){
    const list=await mcListBackups(),b=list.find(x=>x.id===id);
    if(!b)return false;
    mcDownloadData(b,`MultiCronos_backup_${b.createdAt.replace(/[:.]/g,'-')}.json`);
    return true;
  },
  async restore(id){
    if(!confirm('Restaurar esta versão? O estado atual será salvo antes da restauração.'))return false;
    const ok=await mcRestoreBackup(id);
    toast(ok?'Versão restaurada':'Não foi possível restaurar');
    return ok;
  }
};
})();


document.addEventListener('click',async e=>{
  const target=e.target instanceof Element?e.target:null;
  if(!target)return;
  const create=target.closest('[data-create-backup]');
  if(create){await window.MultiCronosBackup?.create();return;}
  const download=target.closest('[data-bkp-download]');
  if(download){await window.MultiCronosBackup?.download(download.dataset.bkpDownload);return;}
  const restore=target.closest('[data-bkp-restore]');
  if(restore){await window.MultiCronosBackup?.restore(restore.dataset.bkpRestore);}
});




// Syncthing: eventos delegados porque a tela de Ajustes é recriada dinamicamente.
function mcGetFolderPlugin(){
  const plugins=window.Capacitor?.Plugins;
  const plugin=plugins?.SyncthingFolder || plugins?.syncthingFolder || null;
  return plugin && typeof plugin.chooseFolder==='function' ? plugin : null;
}
document.addEventListener('click', async e => {
  const target=e.target instanceof Element?e.target:null;
  if(!target)return;
  const choose=target.closest('#mcWebSyncChoose');
  const exportBtn=target.closest('#mcWebSyncExport');
  const importBtn=target.closest('#mcWebSyncImport');
  if(!choose&&!exportBtn&&!importBtn)return;

  const status=document.querySelector('#mcSyncPanel small');
  const setStatus=t=>{if(status)status.textContent=t;};
  const plugin=mcGetFolderPlugin();

  if(choose){
    if(!plugin){
      setStatus('Plugin Android não carregado. Gere o APK com SyncthingFolderPlugin registrado na MainActivity.');
      return;
    }
    try{
      const result=await plugin.chooseFolder();
      setStatus('Pasta selecionada: '+(result?.name||'pasta compartilhada'));
      const current=await plugin.readBackup({filename:'MultiCronos_backup.json'});
      if(current?.content){
        const importIt=confirm('Já existe MultiCronos_backup.json nesta pasta. Deseja importar esse backup? Escolha Cancelar para manter os dados atuais.');
        if(importIt){
          await window.MultiCronosSync.importData(JSON.parse(current.content));
          setStatus('Backup importado com sucesso.');
        }else{
          await plugin.writeBackup({filename:'MultiCronos_backup.json',content:JSON.stringify(window.MultiCronosSync.getData(),null,2)});
          setStatus('Pasta conectada e backup atual gravado.');
        }
      }else{
        await plugin.writeBackup({filename:'MultiCronos_backup.json',content:JSON.stringify(window.MultiCronosSync.getData(),null,2)});
        setStatus('Pasta conectada. Backup inicial criado.');
      }
    }catch(err){
      setStatus('Não foi possível abrir/gravar a pasta: '+(err?.message||String(err)));
    }
    return;
  }

  if(exportBtn){
    const content=JSON.stringify(window.MultiCronosSync.getData(),null,2);
    if(plugin){
      try{
        await plugin.writeBackup({filename:'MultiCronos_backup.json',content});
        setStatus('Backup exportado para a pasta selecionada.');
      }catch(err){setStatus('Falha ao exportar: '+(err?.message||String(err)));}
    }else{
      mcDownloadData(JSON.parse(content),'MultiCronos_backup.json');
      setStatus('JSON baixado. Mova o arquivo para a pasta compartilhada do Syncthing.');
    }
    return;
  }

  if(importBtn){
    if(plugin){
      try{
        const result=await plugin.readBackup({filename:'MultiCronos_backup.json'});
        if(!result?.content){setStatus('Não existe MultiCronos_backup.json na pasta selecionada.');return;}
        await window.MultiCronosSync.importData(JSON.parse(result.content));
        setStatus('Backup importado com sucesso.');
      }catch(err){setStatus('Falha ao importar: '+(err?.message||String(err)));}
    }else{
      document.getElementById('imp')?.click();
      setStatus('Selecione o arquivo JSON recebido pelo Syncthing.');
    }
  }
});

// Atualiza a orientação quando Ajustes é renderizado novamente.
const mcSettingsObserver=new MutationObserver(()=>{
  const panel=document.getElementById('mcSyncPanel');
  if(panel && !panel.dataset.pluginHinted){
    panel.dataset.pluginHinted='1';
    const status=panel.querySelector('small');
    if(status && mcGetFolderPlugin()) status.textContent='APK: escolha a pasta compartilhada pelo Syncthing. O acesso fica salvo para os próximos usos.';
  }
});
mcSettingsObserver.observe(document.getElementById('content')||document.body,{childList:true,subtree:true});
