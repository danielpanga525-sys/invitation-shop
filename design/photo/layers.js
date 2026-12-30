/* Shared by the Flow-artwork designs: the pictures and the names that come into focus. */
const pic=(n,c,to=sceneEl)=>{const i=new Image;i.src='../design/photo/'+n+'.webp';i.className=c;i.alt='';i.draggable=false;to.append(i);return i};
let L=[];const title=el('div','title');
const writeNames=()=>{title.innerHTML='';L=WORDS[lang].map((s,i)=>letters(el('p','l'+i,title),s));for(const i of[1,3]){const p=title.children[i];if(!p)continue;p.style.fontSize='';const r=document.createRange();r.selectNodeContents(p);const w=title.clientWidth*.88,q=r.getBoundingClientRect().width;if(q>w)p.style.fontSize=parseFloat(getComputedStyle(p).fontSize)*w/q+'px'}heads();month();eventDays()};
const again=()=>$('again').textContent=lang=='te'?'మళ్ళీ తెరవండి':'Open it again';
const dayWords=()=>{const e=EVENT[lang];return[['wk',e.when.split(',')[0]],['d',e.day],['mo',lang=='te'?e.month:new Intl.DateTimeFormat('en-GB',{month:'long',timeZone:'Asia/Kolkata'}).format(new Date(CLIENT.start))],['yr',e.year]]};
