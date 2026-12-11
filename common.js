const YEARS={y1:'1st year',y2:'2nd year',y3:'3rd year',y4:'4th year'};
let D={folders:[],items:[]};
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const col=new Intl.Collator(['bn','en'],{numeric:true,sensitivity:'base'});
const folder=id=>D.folders.find(f=>f.id===id);
const kids=p=>D.folders.filter(f=>f.p===p).sort((a,b)=>col.compare(a.name,b.name));
const tree=id=>[id,...kids(id).flatMap(f=>tree(f.id))];
const sorted=a=>[...a].sort((x,y)=>col.compare(x.q,y.q));
const trail=id=>{const t=[];for(let f=folder(id);f;f=folder(f.p))t.unshift(f);return t};
const yearOf=id=>YEARS[id]?id:(trail(id)[0]||{}).p||'y1';
const when=t=>new Date(t).toLocaleString('en-GB',{dateStyle:'medium',timeStyle:'short'});
function clean(h){const d=new DOMParser().parseFromString(h,'text/html');
d.querySelectorAll('script,style,iframe,object,embed,form,link,meta').forEach(e=>e.remove());
d.querySelectorAll('*').forEach(e=>[...e.attributes].forEach(a=>{if(/^on/i.test(a.name)||/javascript:/i.test(a.value))e.removeAttribute(a.name)}));
d.querySelectorAll('img').forEach(i=>i.setAttribute('loading','lazy'));return d.body.innerHTML}

/* color themes */
(()=>{const T={blue:'#2a56d8',green:'#137a4b',rose:'#c02660',violet:'#6d3fd1',night:'#0f1624'};
const box=document.createElement('div');box.className='dots';
const set=n=>{document.documentElement.dataset.theme=n;[...box.children].forEach(b=>b.setAttribute('aria-pressed',b.title===n))};
for(const [n,c] of Object.entries(T)){const b=document.createElement('button');b.type='button';b.title=n;b.setAttribute('aria-label',n+' color');b.style.background=c;
b.onclick=()=>{set(n);try{localStorage.theme=n}catch(e){}};box.append(b)}
$('main').prepend(box);
let saved;try{saved=localStorage.theme}catch(e){}
set(T[saved]?saved:matchMedia('(prefers-color-scheme:dark)').matches?'night':'blue')})();

/* search box (viewer page only) */
if($('#app')){const s=document.createElement('input');s.id='search';s.type='search';s.placeholder='খুঁজুন…';
$('#app').before(s);
s.oninput=()=>{const t=s.value.trim().toLowerCase();document.querySelectorAll('#app article,#app .folder').forEach(e=>e.hidden=!e.textContent.toLowerCase().includes(t))};
addEventListener('hashchange',()=>s.value='')}
