/* everything below the names: date coins, photos, countdown, events, map, WhatsApp reply */
{
const walk=$('walk'),coins=[...document.querySelectorAll('.coin')],reel=$('reel'),smooth=calm?'auto':'smooth';let lastY=0;
/* on the shop's samples only: a button that goes back to the shop with this design chosen */
const pickB=CLIENT.pick&&(CLIENT.pick.open||/^(localhost|127\.0\.0\.1)$/.test(location.hostname))?document.createElement('a'):null;if(pickB){pickB.id='pickme';pickB.href=`../?design=${CLIENT.pick.design}&for=${CLIENT.pick.for}`;stage.append(pickB)}

/* scrolling the first screen moves the 3D view up to the silk */
walk.addEventListener('scroll',()=>{nearTo=Math.min(1,Math.max(0,walk.scrollTop/(walk.clientHeight*.92)));
 /* the language button steps aside while reading down and returns on scrolling up */
 const y=walk.scrollTop;if(Math.abs(y-lastY)>6){for(const b of[$('lang'),pickB])if(b)b.classList.toggle('away',y>lastY&&y>walk.clientHeight*.4);lastY=y}},{passive:true});
$('next').onclick=()=>$('date').scrollIntoView({behavior:smooth});

/* language */
function speak(){const w=EVENT[lang];document.documentElement.lang=lang;document.querySelectorAll('[data-k]').forEach(e=>e.textContent=w[e.dataset.k]);
 $('couple').textContent=w.names.join(' ');if(pickB)pickB.textContent=lang=='te'?'ఈ డిజైన్ కావాలి':'Choose this design';const b=$('lang');b.textContent=w.other;b.lang=lang=='en'?'te':'en';b.setAttribute('aria-label',w.otherLabel);
 for(const k of['prev','fwd','less','more'])$(k).setAttribute('aria-label',w[k]);reel.setAttribute('aria-label',w.photoTitle);
 document.querySelectorAll('#clock span').forEach((e,i)=>e.textContent=w.units[i]);reel.querySelectorAll('img').forEach((e,i)=>e.alt=EVENT.photos[i][lang=='en'?1:2]);
 $('list').replaceChildren(...w.events.map(([t,...rest])=>{const li=document.createElement('li'),h=document.createElement('h3');h.textContent=t;li.append(h,...rest.map(r=>{const p=document.createElement('p');p.textContent=r;return p}));return li}));
 if(typeof headText=='function')headText();   /* moving headings */
 reply();if(own)own.words();if(ready){plate();writeNames();pose()}}
$('lang').onclick=()=>{lang=lang=='te'?'en':'te';try{localStorage.setItem('invite-lang',lang)}catch{}speak()};

/* gold coins to scratch */
function foil(el){if(typeof drawFoil=='function'){el.classList.remove('done');return drawFoil(el.querySelector('canvas'),coins.indexOf(el))}   /* a design can draw its own */
const c=el.querySelector('canvas'),n=240,g=c.getContext('2d',{willReadFrequently:true});c.width=c.height=n;el.classList.remove('done');
 const a=g.createLinearGradient(20,0,210,n);[[0,'#fff0b8'],[.25,'#e2ab43'],[.48,'#fbdc8a'],[.72,'#c4872a'],[1,'#f3cd74']].forEach(q=>a.addColorStop(...q));g.fillStyle=a;g.fillRect(0,0,n,n);
 g.lineWidth=3;for(const[r,k]of[[112,'#9a6218'],[109,'#fff1c0'],[92,'#a56c1e'],[90,'#ffeeb4']]){g.strokeStyle=k;g.beginPath();g.arc(120,120,r,0,7);g.stroke()}
 for(const[r,l,w]of[[-1.25,62,15],[1.25,62,15],[-.85,72,17],[.85,72,17],[-.42,82,18],[.42,82,18],[0,90,19]])for(const[d,k]of[[2.5,'#fff3c4'],[0,'#a36a1c']]){g.save();g.translate(120+d,160+d);g.rotate(r);g.fillStyle=k;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-w*1.5,-l*.55,0,-l);g.quadraticCurveTo(w*1.5,-l*.55,0,0);g.fill();g.strokeStyle='#f6d684';g.lineWidth=1.5;g.stroke();g.restore()}}
const own=typeof dateBox=='function'&&dateBox($('coins'),()=>{$('date').classList.add('seen');const h=walk.clientHeight,b=$('when').getBoundingClientRect().bottom-walk.getBoundingClientRect().top;if(b>h*.84)walk.scrollBy({top:b-h*.84,behavior:smooth})});   /* a design can bring its own way to show the date */
const all=()=>{if(coins.every(c=>c.classList.contains('done')))$('date').classList.add('seen')};
coins.forEach(el=>{const c=el.querySelector('canvas'),g=c.getContext('2d',{willReadFrequently:true});let p=null;
 const at=e=>{const b=c.getBoundingClientRect();return[(e.clientX-b.left)/b.width*240,(e.clientY-b.top)/b.height*240]};
 const rub=e=>{if(!p)return;const q=at(e);g.globalCompositeOperation='destination-out';g.lineWidth=52;g.lineCap='round';g.beginPath();g.moveTo(...p);g.lineTo(q[0]+.1,q[1]);g.stroke();g.globalCompositeOperation='source-over';p=q;
  const d=g.getImageData(0,0,240,240).data;let n=0;for(let i=3;i<d.length;i+=64)if(d[i]<90)n++;if(n/(d.length/64)>.3){p=null;el.classList.add('done');all()}};
 el.onpointerdown=e=>{if(el.classList.contains('done'))return;if(typeof popFoil=='function'){popFoil(el);el.classList.add('done');all();return}e.preventDefault();try{el.setPointerCapture(e.pointerId)}catch{}p=at(e);rub(e)};el.onpointermove=rub;el.onpointerup=el.onpointercancel=()=>{p=null}});
const recoin=()=>{own?own.reset():coins.forEach(foil);$('date').classList.remove('seen')};recoin();
$('show').onclick=()=>{if(own){own.open();return}coins.forEach((c,i)=>{if(c.classList.contains('done'))return;if(typeof popFoil=='function')setTimeout(popFoil,i*170,c);c.classList.add('done')});all()};

/* photos */
for(const[src]of EVENT.photos){const q=document.createElement('figure'),i=new Image;i.src=src;i.draggable=false;q.append(i);reel.append(q)}
const tilt=()=>{const w=reel.clientWidth,m=reel.scrollLeft+w/2;for(const q of reel.children){const d=Math.max(-1.2,Math.min(1.2,(q.offsetLeft-reel.offsetLeft+q.offsetWidth/2-m)/q.offsetWidth));q.firstChild.style.transform=calm?'':`rotateY(${-d*42}deg) translateZ(${-Math.abs(d)*130}px)`}};
reel.addEventListener('scroll',tilt,{passive:true});const seeReel=new ResizeObserver(tilt);seeReel.observe(reel);
const slide=k=>{const w=reel.firstChild.offsetWidth,n=reel.children.length,i=Math.round(reel.scrollLeft/w);reel.scrollTo({left:((i+k+n)%n)*w,behavior:smooth})};
$('prev').onclick=()=>slide(-1);$('fwd').onclick=()=>slide(1);reel.onkeydown=e=>{if(e.key=='ArrowRight'||e.key=='ArrowLeft'){e.preventDefault();slide(e.key=='ArrowRight'?1:-1)}};

/* countdown */
$('clock').innerHTML='<div><b></b><span></span></div>'.repeat(4);const nums=[...document.querySelectorAll('#clock b')];
function tick(){const s=Math.floor((new Date(EVENT.start)-Date.now())/1000);$('clock').hidden=s<=0;$('today').hidden=s>0;if(s>0)[Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60].forEach((n,i)=>{const v=String(n).padStart(2,'0');if(nums[i].textContent!==v){nums[i].textContent=v;if(!calm)nums[i].animate([{transform:'translateY(-38%)',opacity:0},{transform:'none',opacity:1}],{duration:380,easing:'cubic-bezier(.2,.8,.3,1)'})}})}
tick();setInterval(tick,1000);$('map').href=EVENT.map;$('moments').hidden=!EVENT.photos.length;$('turn').hidden=EVENT.photos.length<2;$('events').hidden=!EVENT.en.events.length;
const past=Date.now()>new Date(EVENT.over);if(past)$('today').dataset.k='after';if(past||!CLIENT.replies)$('rsvpT').hidden=$('form').hidden=true;   /* the day after: a thank-you, and no more replies */

/* WhatsApp reply: the link carries the written message, the guest sends it */
let guests=2;const fields=['who','wish','come-yes','come-no'];
function reply(){const y=$('come-yes').checked,n=$('who').value.trim();$('many').hidden=!y;$('n').textContent=guests;$('less').disabled=guests<2;$('more').disabled=guests>19;if(n)$('need').hidden=true;
 $('send').href=`https://wa.me/${EVENT.whatsapp}?text=${encodeURIComponent(EVENT[lang].msg(n,y,guests,$('wish').value.trim()))}`;
 try{sessionStorage.setItem('reply '+location.pathname,JSON.stringify([$('who').value,$('wish').value,y,guests]))}catch{}}
try{const d=JSON.parse(sessionStorage.getItem('reply '+location.pathname));if(d){$('who').value=d[0];$('wish').value=d[1];$(d[2]?'come-yes':'come-no').checked=true;guests=Math.min(20,Math.max(1,+d[3]||2))}}catch{}
fields.forEach(i=>$(i).addEventListener('input',reply));$('less').onclick=()=>{guests=Math.max(1,guests-1);reply()};$('more').onclick=()=>{guests=Math.min(20,guests+1);reply()};
$('send').onclick=e=>{if(!$('who').value.trim()){e.preventDefault();$('need').hidden=false;$('who').focus()}};$('form').onsubmit=e=>{e.preventDefault();$('who').blur()};

$('again').onclick=e=>{walk.scrollTop=0;pages.forEach(s=>s.classList.remove('in'));stage.classList.remove('on');$('silk').style.opacity=0;recoin();reset();if(!e.detail)cv.focus({preventScroll:true})};
/* each page arrives gently as it comes into view */
const pages=[...walk.querySelectorAll('section:not(#names)')];if(!calm){stage.classList.add('mo');pages.forEach(s=>[...s.children].forEach((e,i)=>e.style.setProperty('--i',i)));const see=new IntersectionObserver(q=>q.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{root:walk,rootMargin:'0px 0px -16% 0px',threshold:.02});pages.forEach(s=>see.observe(s))}
speak();
}
if(typeof gallery=='function')gallery();   /* designs with the bigger photo page */
