/* Sita Rama Kalyanam: the great bow on crimson silk is drawn and breaks in a burst of light; Sita garlands Rama in the golden palace. */
const END=176,FACES=[['500 30px Cinzel','Raghuram'],['500 30px "Cormorant Garamond"','Wedding'],['30px Ramaraja','వివాహ'],['30px "Tiro Telugu"','తాకండి']],DATE_HOW={en:'Touch the river to bring the sunrise',te:'సూర్యోదయం కోసం నదిని తాకండి'},TAPME={en:'Touch the great bow',te:'శివధనుస్సును తాకండి'};
const world=el('div','world',sceneEl),hall=pic('sr-hall','hall',world),rays=el('canvas','rays',world),halo=el('div','halo',world),pair=pic('sr-pair','pair',world),lampL=el('div','lamp a',world),lampR=el('div','lamp b',world),dusk=el('div','dusk',sceneEl);sceneEl.append(title);
const cover=el('div','cover',sceneEl),silk=pic('sr-silk','silk',cover),glow=el('div','glow',cover),head=el('div','head',cover),bow=el('div','bow',sceneEl),up=el('div','half up',bow),dn=el('div','half dn',bow),ask=el('p','ask',sceneEl),rim=el('div','rim',sceneEl),burst=el('div','burst',sceneEl);
pic('sr-bow','',up);pic('sr-bow','',dn);const AIR=air('petal',LOW?12:26,['#ffb09a','#b3202f']);
{const n=rays.width=rays.height=640,x=rays.getContext('2d');x.translate(n/2,n/2);x.filter='blur(5px)';for(let i=0;i<20;i++){const a=i/20*2*PI,w=.075+.03*(i%3),g=x.createRadialGradient(0,0,30,0,0,300);g.addColorStop(0,'#ffe9b0d0');g.addColorStop(.45,'#ffd07a58');g.addColorStop(1,'#ffc05a00');x.fillStyle=g;x.beginPath();x.moveTo(0,0);x.arc(0,0,310,a-w,a+w);x.fill()}}
const plate=()=>{const[a,b]=INVITE[lang];head.innerHTML='';el('p','a',head).textContent=WORDS[lang][0];el('p','b',head).textContent=a+' '+b;ask.textContent=TAPME[lang];again()};
const pose=()=>{const br=calm?0:Math.sin(clock*.7),draw=ss(seg(3,34)),u=seg(38,72),fly=1-(1-u)**2.6,open=ss(seg(42,86)),far=ss(seg(44,170)),shake=u>0&&u<.5?Math.sin(f*3.1)*(1-u*2)*5:0,trem=draw*(u>0?0:1)*Math.sin(f*2.6)*.7;
 AIR.draw(clock,(1-near)*ss(seg(70,110))*.95);sceneEl.style.transform=near>0?`translateY(${-near*16}%)`:shake?`translate(${shake}px,${-shake*.6}px)`:'none';
 /* the palace comes slowly nearer; the two figures a little faster than the hall */
 world.style.transform=`translateX(-50%) scale(${mix(1.16,1,ss(seg(40,130)))+far*.015})`;pair.style.transform=`scale(${1+far*.022+br*.0014})`;hall.style.transform=`scale(${1+far*.004})`;
 rays.style.opacity=(.42+.1*br)*ss(seg(56,120));rays.style.transform=`translate(-50%,-50%) rotate(${clock*2.2}deg)`;halo.style.opacity=(.75+.12*br)*ss(seg(50,110));
 lampL.style.opacity=.72+(calm?0:.2*Math.sin(clock*7.3)*Math.sin(clock*3.1));lampR.style.opacity=.72+(calm?0:.2*Math.sin(clock*6.1+2)*Math.sin(clock*3.7));
 /* the silk opens like a ring of light */
 const r=open*150,m=open>0?`radial-gradient(circle at 50% 44%,transparent ${r-7}%,#000 ${r+1}%)`:'none';cover.style.webkitMaskImage=cover.style.maskImage=m;cover.style.visibility=open<1?'visible':'hidden';
 rim.style.opacity=open>0&&open<1?(1-open)*1.1:0;rim.style.background=`radial-gradient(circle farthest-corner at 50% 44%,#ffc45a00 ${Math.max(0,r-13)}%,#ff9a3ab0 ${Math.max(0,r-6)}%,#fff2c4 ${r-1}%,#ffc45a00 ${r+6}%)`;
 silk.style.transform=`scale(${1.03+.012*br+.05*draw})`;glow.style.opacity=.55+.12*br+.45*draw;head.style.opacity=ask.style.opacity=1-ss(seg(2,20));
 bow.style.visibility=u<1?'visible':'hidden';bow.style.transform=`translate(-50%,-50%) translateX(${trem}px) rotate(${12+br*.6*(1-draw)}deg) scale(${1+.05*draw},${1-.035*draw})`;bow.style.filter=draw>0?`brightness(${1+.32*draw})`:'none';
 up.style.transform=`translate(${-fly*34}%,${-fly*62}%) rotate(${-fly*58}deg)`;dn.style.transform=`translate(${fly*30}%,${fly*66}%) rotate(${-fly*49}deg)`;up.style.opacity=dn.style.opacity=1-ss(seg(56,72));
 const b=f<38?ss(seg(20,38))*.16:f<44?mix(.16,1,seg(38,44)):1-ss(seg(45,72));burst.style.opacity=b;burst.style.transform=`translate(-50%,-50%) scale(${.35+1.5*ss(seg(30,70))})`;burst.style.visibility=b>.004?'visible':'hidden';
 if(L.length){focusIn(L[0],104,120);focusIn(L[1],112,136);focusIn(L[2],128,138);focusIn(L[3]||[],134,158);focusIn(L[4]||[],154,172)}};
/* date: the river sleeps under the stars; a touch brings the sun up behind the temple, and the day is written on the sun */
const dateBox=(host,done)=>{const sec=$('date'),view=el('div','dawn'),v=el('div','view',view),night=pic('sr-river','n',v),lit=pic('sr-river','d',v),b=el('div','bigday',view),v2=el('div','view',view),ln=pic('sr-land','n l',v2),ll=pic('sr-land','d l',v2);sec.prepend(view);host.hidden=true;b.id='bloom';b.tabIndex=0;b.setAttribute('role','button');let on=false,raf=0,t1;
 const set=e=>{lit.style.opacity=ll.style.opacity=ss(e*1.1);view.style.setProperty('--up',e.toFixed(4))};
 const o={words(){b.setAttribute('aria-label',DATE_HOW[lang]);document.querySelector('[data-k=dateHow]').textContent=DATE_HOW[lang];b.innerHTML='';dayWords().forEach(([c,t])=>letters(el('p',c,b),t))},
 reset(){cancelAnimationFrame(raf);clearTimeout(t1);on=false;set(0);sec.classList.remove('lighted')},open(){if(on)return;on=true;sec.classList.add('lighted');if(calm){set(1);done();return}const t0=performance.now(),st=t=>{const q=cl((t-t0)/3200);set(1-(1-q)**2.6);if(q<1)raf=requestAnimationFrame(st)};raf=requestAnimationFrame(st);t1=setTimeout(done,2300)}};
 sec.addEventListener('click',e=>{if(!e.target.closest('.btn'))o.open()});b.onkeydown=e=>(e.key=='Enter'||e.key==' ')&&(e.preventDefault(),o.open());return o};
for(const[i,c]of[['moments','l'],['moments','r'],['place','l'],['place','r']])$(i).prepend(el('div','leaf '+c));
{const a=el('div','arch');a.setAttribute('aria-hidden','true');$('place').querySelector('h2').before(a)}
const GALLERY='wide';
