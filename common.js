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

const TYPES=['Definition','Short question','Normal','Topical','Broad question'];
(()=>{const T={rose:'#c02660',blue:'#2a56d8',green:'#137a4b',violet:'#6d3fd1'},r=document.documentElement,box=document.createElement('div');box.className='dots';
const get=k=>{try{return localStorage[k]}catch(e){}},put=(k,v)=>{try{localStorage[k]=v}catch(e){}};
for(const n in T){const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',n);b.style.background=T[n];b.onclick=()=>{r.dataset.theme=n;put('hue',n)};box.append(b)}
const m=document.createElement('button');m.type='button';m.className='mode';m.setAttribute('aria-label','Light or dark');
const mode=v=>{r.dataset.mode=v;m.textContent=v==='dark'?'☀':'🌙'};
m.onclick=()=>{const v=r.dataset.mode==='dark'?'light':'dark';mode(v);put('mode',v)};box.append(m);$('main').prepend(box);
r.dataset.theme=get('hue')||'rose';mode(get('mode')||'light')})();

const math=el=>{if(window.renderMathInElement)renderMathInElement(el,{throwOnError:false,delimiters:[{left:'$$',right:'$$',display:true},{left:'\\[',right:'\\]',display:true},{left:'$',right:'$',display:false},{left:'\\(',right:'\\)',display:false}]})};
/* "/* link" = PDF, "/# link" = normal link */
function rich(html,full){return clean(html).replace(/\/([*#])(?:\s|&nbsp;)*(?:<a [^>]*>)?(https?:\/\/[^\s<"']+)(?:<\/a>)?/g,(m,kind,url)=>{
 const link=t=>`<a class="tab" href="${url}" target="_blank" rel="noopener">${t}</a>`;
 if(kind==='#')return link('Open link');
 const id=/drive\.google\.com/.test(url)&&(url.match(/\/d\/([\w-]+)/)||url.match(/[?&;]id=([\w-]+)/));
 if(!id)return link('Open PDF');
 if(!full)return '<span class="chip">PDF · tap to view</span>';
 return `<iframe class="pdf" src="https://drive.google.com/file/d/${id[1]}/preview" allowfullscreen></iframe>${link('Open in Drive')}`})}
