/* Black & White: the couple's own photograph slowly develops, like in a darkroom, then fills the screen. */
const END=150,FACES=[['300 30px Jost','Aditya'],['30px "Noto Sans Telugu"','వివాహ']],DATE_HOW={en:'Touch to bring it into focus',te:'స్పష్టంగా చూడటానికి తాకండి'},TAPME={en:'Touch the photograph',te:'ఫోటోను తాకండి'},COLOUR={en:'Touch a photo to see its colours',te:'రంగుల్లో చూడటానికి ఫోటోను తాకండి'};
const P0=EVENT.photos.length?EVENT.photos[0][0]:'../design/photo/rings.webp',PZ=EVENT.photos.length?EVENT.photos.at(-1)[0]:P0;
const head=el('div','head',sceneEl),print=el('div','print',sceneEl),im=(()=>{const i=new Image;i.src=P0;i.alt='';i.draggable=false;print.append(i);return i})(),fog=el('div','fog',print),night=el('div','night',print),title=el('div','title',sceneEl),ask=el('p','ask',sceneEl),AIR=air('petal',LOW?7:12);
let L=[];const plate=()=>{const[a,b]=INVITE[lang];head.textContent=a+' '+b;ask.textContent=TAPME[lang];$('again').textContent=lang=='te'?'మళ్ళీ తెరవండి':'Open it again';hint.textContent=COLOUR[lang]};
const writeNames=()=>{title.innerHTML='';L=WORDS[lang].map((s,i)=>letters(el('p','l'+i,title),s));for(const i of[1,3]){const p=title.children[i];if(!p)continue;p.style.fontSize='';const r=document.createRange();r.selectNodeContents(p);const w=title.clientWidth*.88,q=r.getBoundingClientRect().width;if(q>w)p.style.fontSize=parseFloat(getComputedStyle(p).fontSize)*w/q+'px'}heads();month();eventDays()};
const pose=()=>{const dev=ss(seg(6,66)),gr=ss(seg(58,108)),b=calm?0:Math.sin(clock*.6),still=1-gr;
 AIR.draw(clock,.85*(1-near)*ss(seg(100,130)));sceneEl.style.transform=near>0?`translateY(${-near*16}%)`:'none';
 /* the picture rocks gently, as in a tray, while the dark tones come up */
 const rock=still*Math.sin(seg(4,60)*PI*4)*1.1*(1-seg(4,60));
 print.style.transform=`perspective(1100px) translateY(${mix(-1.5,0,gr)}%) scale(${mix(.60,1,gr)}) rotateZ(${still*(-2.6+b*.3)+rock}deg) rotateX(${still*(5+b*.8)}deg) rotateY(${still*-5}deg)`;
 im.style.filter=`grayscale(1) contrast(${mix(.42,1.06,dev).toFixed(3)}) brightness(${mix(1.38,.94,dev).toFixed(3)})`;im.style.transform=`scale(${mix(1.0,1.07,ss(seg(60,150)))+b*.003*gr})`;
 fog.style.opacity=.55*(1-dev);night.style.opacity=ss(seg(84,118));head.style.opacity=ask.style.opacity=1-ss(seg(0,14));if(f>58)head.style.opacity=0;
 if(L.length){focusIn(L[0],98,112);focusIn(L[1],102,122);focusIn(L[2],116,124);focusIn(L[3]||[],118,138);focusIn(L[4]||[],132,148)}};
/* date: out of focus until the guest touches it, then the lens finds the rings and the day */
const dateBox=(host,done)=>{const sec=$('date'),ph=el('div','lens'),b=el('div','bigday'),fr=el('div','finder',null,'<i></i><i></i><i></i><i></i>'),fla=el('div','flash');sec.prepend(ph,fr);sec.append(fla);host.after(b);host.hidden=true;b.id='bloom';b.tabIndex=0;b.setAttribute('role','button');let on=false,t1,t2;
 const o={words(){const e=EVENT[lang];b.setAttribute('aria-label',DATE_HOW[lang]);document.querySelector('[data-k=dateHow]').textContent=DATE_HOW[lang];b.innerHTML='';const m=CLIENT.start.slice(5,7);for(const t of[e.day.padStart(2,'0'),m,e.year.slice(2)])el('span','',b).textContent=t},
 reset(){on=false;clearTimeout(t1);clearTimeout(t2);sec.classList.remove('sharp','shot')},open(){if(on)return;on=true;sec.classList.add('sharp');t1=setTimeout(()=>sec.classList.add('shot'),calm?0:2100);t2=setTimeout(done,calm?0:2250)}};
 sec.addEventListener('click',e=>{if(!e.target.closest('.btn'))o.open()});b.onkeydown=e=>(e.key=='Enter'||e.key==' ')&&(e.preventDefault(),o.open());return o};
const hint=el('p','hint');$('turn').after(hint);$('reel').addEventListener('click',e=>{const q=e.target.closest('figure');q&&q.classList.toggle('colour')});
$('count').style.setProperty('--last',`url("${new URL(PZ,location.href).href}")`);
