/* Made Only for You: one long walk through a palace, from the gate at dawn to the last lamp at night.
   The family's own pictures and words come from CLIENT (see "more" in make.py); the gate, arch and night palace belong to the design. */
const END=196,GALLERY='album',FACES=[['30px "Viaoda Libre"','Avantika'],['400 30px "Crimson Pro"','Wedding'],['30px "Sree Krushnadevaraya"','వివాహ'],['400 30px "Noto Serif Telugu"','తాకండి']],DATE_HOW={en:'Touch the night sky',te:'ఆకాశాన్ని తాకండి'};
const X={en:{tap:'Touch to walk in',to:'For',story:'How it began',kin:'Our two families',wear:'What to wear',cal:'Add to calendar',hours:'The wedding day',travel:'Getting here',call:'Call',which:'Which celebrations will you join?',live:'Watch live',come:'Coming to',dock:['Story','Date','Events','Travel','Reply'],near:'Next photo',nav:'Pages of this invitation'},
 te:{tap:'లోపలికి రావడానికి తాకండి',to:'ఆహ్వానితులు',story:'మా కథ ఇలా మొదలైంది',kin:'మా ఇరు కుటుంబాలు',wear:'ఏం వేసుకోవాలి',cal:'క్యాలెండర్‌లో చేర్చండి',hours:'పెళ్ళి రోజు',travel:'ఎలా రావాలి',call:'ఫోన్ చేయండి',which:'ఏ వేడుకలకు వస్తారు?',live:'లైవ్ చూడండి',come:'వచ్చే వేడుకలు',dock:['కథ','తేదీ','వేడుకలు','దారి','జవాబు'],near:'తరువాతి ఫోటో',nav:'ఆహ్వాన పేజీలు'}};
const GUEST=(Q.get('to')||'').replace(/\s+/g,' ').trim().slice(0,40),more=()=>EVENT[lang].more,W=$('walk');
const art=(src,c,to,lazy)=>{const i=new Image;if(lazy)i.loading='lazy';i.src=src;i.className=c;i.alt='';i.draggable=false;to.append(i);return i},own3=n=>`../design/made/${n}.webp`;

/* the opening, from far to near: courtyard, light, inner arch, light, gate */
const court=art(EVENT.en.more.cover,'court',sceneEl),sky=el('div','sky',sceneEl),haze1=el('div','haze',sceneEl),arch=art(own3('arch'),'way',sceneEl),haze2=el('div','haze two',sceneEl),gate=art(own3('gate'),'way',sceneEl),hello=el('div','hello',sceneEl),ask=el('p','ask',sceneEl);sceneEl.append(title);
const AIR=air('petal',LOW?10:22,['#ffffff','#e9dcc0']);
const crest=()=>{const N=EVENT.en.names;return`<svg class="crest" viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke="currentColor"><circle cx="60" cy="60" r="47" stroke-width="1"/><circle cx="60" cy="60" r="43" stroke-width=".5"/>${Array.from({length:24},(_,i)=>`<path d="M60 13c3-4 3-7 0-11c-3 4-3 7 0 11z" stroke-width=".7" transform="rotate(${i*15} 60 60)"/>`).join('')}</g><g fill="currentColor" font-family="Viaoda Libre" text-anchor="middle"><text x="45" y="73" font-size="38">${N[1][0]}</text><text x="76" y="73" font-size="38">${N[3][0]}</text></g></svg>`};
const plate=()=>{const[a,b]=INVITE[lang];hello.innerHTML=crest();el('p','b',hello).textContent=a+' '+b;if(GUEST){el('p','t',hello).textContent=X[lang].to;el('p','g',hello).textContent=GUEST}ask.textContent=X[lang].tap;again()};
const pose=()=>{const br=calm?0:Math.sin(clock*.6),z=2.1*ss(seg(8,132))**1.15,s1=1/Math.max(.06,1-z),s2=1.62/Math.max(.09,2.2-z),far=ss(seg(60,190));
 AIR.draw(clock,(1-near)*(.55+.45*ss(seg(90,130))));sceneEl.style.transform=near>0?`translateY(${-near*14}%)`:'none';
 gate.style.transform=`scale(${Math.min(s1,14)*(1+br*.0015)})`;gate.style.opacity=1-cl((z-.74)/.18);gate.style.visibility=z<.92?'visible':'hidden';
 arch.style.transform=`scale(${Math.min(s2,14)})`;arch.style.opacity=1-cl((z-1.88)/.2);arch.style.visibility=z<2.08&&z>.02?'visible':'hidden';
 haze2.style.opacity=1-ss(seg(22,70));haze1.style.opacity=1-ss(seg(72,124));court.style.transform=`translate(-50%,-50%) scale(${mix(.84,.96,ss(seg(60,140)))+far*.03})`;
 sky.style.opacity=ss(seg(108,140));hello.style.opacity=1-ss(seg(4,26));hello.style.transform=`scale(${1+.5*ss(seg(2,34))})`;ask.style.opacity=1-ss(seg(1,14));
 if(L.length){focusIn(L[0],122,138);focusIn(L[1],130,156);focusIn(L[2],148,158);focusIn(L[3]||[],154,178);focusIn(L[4]||[],174,192)}};

/* ---- the extra pages ---- */
const page=(id,before)=>{const s=el('section');s.id=id;W.insertBefore(s,before);return s};
const D=EVENT.en.more,story=D.story&&page('story',$('date')),kin=D.family&&page('kin',$('date')),worlds=D.worlds&&page('worlds',$('moments')),hours=D.hour&&page('hours',$('moments'));
W.insertBefore($('count'),worlds||$('moments'));W.insertBefore($('events'),worlds||$('moments'));
const film=story&&el('div','film',story),way=D.travel&&el('div','way-list'),map=D.map&&art(D.map,'mapart',$('place'),true);if(map)$('place').prepend(map);if(way)$('place').append(way);
const lastNight=art(own3('night'),'dream',document.querySelector('footer'),true);document.querySelector('footer').prepend(lastNight);
const line=(c,to,t,tag='p')=>{const e=el(tag,c,to);e.textContent=t;return e};
/* a calendar entry for one celebration */
const calendar=i=>{const e=D.worlds[i],a=new Date(e.at+':00+05:30'),b=new Date(+a+3*36e5),f=d=>d.toISOString().replace(/[-:]|\.\d+/g,''),n=EVENT[lang].events[i];return'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(`${n[0]}: ${EVENT[lang].who}`)+`&dates=${f(a)}/${f(b)}&location=`+encodeURIComponent(n[3]+', '+EVENT[lang].place)};
let shots=[],halls=[];
function headText(){const x=X[lang],m=more(),E=EVENT[lang].events;
 if(story){film.innerHTML='';shots=m.story.map((s,i)=>{const d=el('div','shot',film),im=art(s.pic,'',d,i>1),t=el('div','say',d);if(!i)el('h2','',t).textContent=x.story;line('yr',t,s.when);line('ti',t,s.title,'h3');line('tx',t,s.text);return{d,im,t}});story.style.setProperty('--n',shots.length)}
 if(kin){kin.innerHTML='';el('h2','',kin).textContent=x.kin;m.family.forEach((q,i)=>{const d=el('div','side s'+i%2,kin);art(q.pic,'',d,true).alt=q.names;const t=el('div','who',d);line('of',t,q.side);line('nm',t,q.names,'h3');line('mo',t,q.more)})}
 if(worlds){worlds.innerHTML='';halls=m.worlds.map((w,i)=>{const d=el('article','world',worlds),im=art(w.pic,'',d,i>0),c=el('div','card',d),e=E[i];const h=el('div','top',d);line('dy',h,e[1]);line('nm',h,e[0],'h3');
   line('ti',c,e[2]);line('pl',c,e[3]);line('no',c,w.note);const r=el('div','wear',c),sw=el('span','sw',r);w.colours.forEach(k=>el('i','',sw).style.background=k);const wt=el('span','',r);line('wl',wt,x.wear,'b');line('wt',wt,w.wear,'span');const b=el('a','btn',c);b.textContent=x.cal;b.href=calendar(i);b.target='_blank';b.rel='noopener';return{d,im}})}
 if(hours){hours.innerHTML='';el('h2','',hours).textContent=x.hours;const o=el('ol','',hours);m.hour.forEach(h=>{const li=el('li',h.main?'main':'',o);line('t',li,h.t);line('w',li,h.what)})}
 if(way){way.innerHTML='';el('h2','',way).textContent=x.travel;m.travel.forEach(t=>{const d=el('div','leg',way);line('',d,t.name,'h3');line('',d,t.text)});(m.contact||[]).forEach(t=>{const d=el('div','man',way),q=el('div','',d);line('n',q,t.name);line('f',q,t.for);if(t.phone){const a=el('a','btn',d);a.textContent=x.call;a.href='tel:+'+t.phone}});if(m.live){const d=el('div','live',way);line('',d,m.live.text);if(m.live.link){const a=el('a','btn',d);a.textContent=x.live;a.href=m.live.link;a.target='_blank';a.rel='noopener'}}}
 which();dock.setAttribute('aria-label',x.nav);[...dock.children].forEach((b,i)=>b.textContent=x.dock[i]);
 /* the short list of celebrations leads to each page */
 setTimeout(()=>document.querySelectorAll('#list li').forEach((li,i)=>{const b=el('button','',null);b.type='button';b.append(...li.childNodes);li.append(b);b.onclick=()=>W.scrollTo({top:worlds.offsetTop+i*W.clientHeight,behavior:calm?'auto':'smooth'})}));
 walkPose()}

/* which celebrations a guest will join goes into the WhatsApp reply */
const pickBox=el('fieldset','which');$('many').after(pickBox);const chosen=new Set(EVENT.en.events.map((_,i)=>i)),poke=()=>$('who').dispatchEvent(new Event('input'));
const which=()=>{pickBox.innerHTML='';el('legend','',pickBox).textContent=X[lang].which;EVENT[lang].events.forEach((e,i)=>{const l=el('label','',pickBox),c=el('input','',l);c.type='checkbox';c.checked=chosen.has(i);el('span','',l).textContent=e[0];c.onchange=()=>{c.checked?chosen.add(i):chosen.delete(i);poke()}})};
for(const l of['en','te']){const say=EVENT[l].msg;EVENT[l].msg=function(n,y,g,w){const list=EVENT[l].events.filter((_,i)=>chosen.has(i)).map(e=>e[0]).join(', '),t=say.call(this,n,y,g,'');return t+(y&&list?`\n${X[l].come}: ${list}`:'')+(w?`\n${w}`:'')}}
for(const r of['come-yes','come-no'])$(r).addEventListener('input',()=>pickBox.hidden=!$('come-yes').checked);
if(GUEST&&!$('who').value)$('who').value=GUEST;

/* a small menu that comes back whenever the guest scrolls up */
const dock=el('nav','',stage);dock.id='dock';['story','date','events','place','rsvp'].forEach(i=>{const b=el('button','',dock);b.type='button';b.onclick=()=>$(i).scrollIntoView({behavior:calm?'auto':'smooth'})});if(!story)dock.children[0].hidden=true;

/* pages that move with the finger */
let was=0,wait=0;
function walkPose(){wait=0;const h=W.clientHeight,w=W.clientWidth,y=W.scrollTop;if(!h)return;W.style.setProperty('--h',h+'px');
 if(story&&shots.length){const p=(y-story.offsetTop)/h;if(p>-1.2&&p<shots.length+.2)shots.forEach((s,i)=>{const t=i?ss((p-i+.82)/.7):1,out=cl((p-i-.12)/.55),v=calm?+(p>i-.5):t;s.d.style.visibility=v>0&&p<i+1.05?'visible':'hidden';s.d.style.clipPath=v<1?`inset(${(1-v)*34}% ${(1-v)*30}% ${(1-v)*22}% round ${(1-v)*w*.5+2}px ${(1-v)*w*.5+2}px 0 0)`:'none';if(!calm)s.im.style.transform=`scale(${1.14-.1*cl((p-i+1)/1.6)+out*.05})`;const o=i==shots.length-1?0:out;s.t.style.opacity=(i?ss((p-i+.34)/.3):1)*(1-ss(o*1.25))})}
 if(worlds&&halls.length){const p=(y-worlds.offsetTop)/h;if(p>-1.2&&p<halls.length+.2)halls.forEach((s,i)=>{const t=calm?1:cl(p-i+1),out=calm?0:cl(p-i);s.d.style.borderRadius=t<1?`${(1-t)*w*.5}px ${(1-t)*w*.5}px 0 0`:'0';s.im.style.transform=`scale(${1.16-.12*ss(t)+out*.06})`;s.d.style.setProperty('--dim',(i<halls.length-1?out*.72:0).toFixed(3))})}
 const up=y<was-3,dn=y>was+3;if(up||dn){dock.classList.toggle('show',up&&y>h*1.2&&y<$('rsvp').offsetTop-h*.4);was=y}}
W.addEventListener('scroll',()=>{if(!wait)wait=requestAnimationFrame(walkPose)},{passive:true});new ResizeObserver(walkPose).observe(W);

/* the date: rockets rise over the lake, and their sparks settle into the day, month and year */
const dateBox=(host,done)=>{const sec=$('date'),view=el('div','night'),dark=art(own3('night'),'n',view),lit=art(own3('night'),'l',view),c=el('canvas','',view),b=el('div','bigday',view);sec.prepend(view);host.hidden=true;b.id='bloom';b.tabIndex=0;b.setAttribute('role','button');
 const spark=document.createElement('canvas');spark.width=spark.height=32;{const g=spark.getContext('2d'),r=g.createRadialGradient(16,16,0,16,16,15);r.addColorStop(0,'#fff');r.addColorStop(.18,'#ffe9b4');r.addColorStop(.5,'#ffb84a66');r.addColorStop(1,'#ff8a2a00');g.fillStyle=r;g.fillRect(0,0,32,32)}
 let on=false,raf=0,t1,t2;const TINT=['#7fe0b0','#ffd27a','#ff9db0','#ffffff'];
 const tinted=TINT.map(k=>{const q=document.createElement('canvas');q.width=q.height=32;const g=q.getContext('2d');g.drawImage(spark,0,0);g.globalCompositeOperation='source-atop';g.globalAlpha=.55;g.fillStyle=k;g.fillRect(0,0,32,32);return q});
 const targets=(S)=>{const v=view.getBoundingClientRect(),o=document.createElement('canvas');o.width=v.width;o.height=v.height;const x=o.getContext('2d',{willReadFrequently:true}),P=[];x.fillStyle='#fff';x.textAlign='center';for(const p of b.children){const r=p.getBoundingClientRect(),k=getComputedStyle(p);x.font=`${k.fontWeight} ${k.fontSize} ${k.fontFamily}`;const m=x.measureText(p.textContent);x.fillText(p.textContent,r.left-v.left+r.width/2,r.top-v.top+(r.height+m.fontBoundingBoxAscent-m.fontBoundingBoxDescent)/2)}
  const d=x.getImageData(0,0,o.width,o.height).data;for(let j=0;j<o.height;j+=3)for(let i=0;i<o.width;i+=3)if(d[(j*o.width+i)*4+3]>120)P.push([i,j]);const n=LOW?620:1150;while(P.length>n)P.splice(Math.random()*P.length|0,1);return P};
 const show=()=>{const v=view.getBoundingClientRect(),s=Math.min(devicePixelRatio||1,LOW?1:2),w=c.width=v.width*s,h=c.height=v.height*s,x=c.getContext('2d'),T=targets(),B=[[.5,.3,0],[.24,.22,.45],[.77,.25,.8],[.36,.42,1.15],[.68,.44,1.5]].map(([a,q,t])=>({x:a*w,y:q*h,t:t+.55}));
  const G=T.map((q,i)=>{const k=B[i%B.length],a=Math.random()*2*PI,r=(.25+.75*Math.sqrt(Math.random()))*w*.36;return{k,ex:Math.cos(a)*r,ey:Math.sin(a)*r,tx:q[0]*s,ty:q[1]*s,c:tinted[(i%B.length)%4],d:Math.random()*.5,z:.7+Math.random()*.7,a:Math.random()*7}}),t0=performance.now();
  const st=t=>{const e=(t-t0)/1000;x.globalCompositeOperation='source-over';x.clearRect(0,0,w,h);x.globalCompositeOperation='lighter';let flash=0;
   for(const k of B){const u=(e-k.t+.55)/.55;if(u>0&&u<1)for(let i=0;i<9;i++){const q=cl(u-i*.035),y=mix(h*.78,k.y,1-(1-q)**2);x.globalAlpha=(1-i/9)*.8;const z=(9-i*.7)*s;x.drawImage(spark,k.x-z/2+Math.sin(q*9)*2*s,y-z/2,z,z)}if(e>k.t)flash=Math.max(flash,Math.exp(-(e-k.t)*3))}
   for(const p of G){const u=e-p.k.t;if(u<0)continue;const o=1-Math.exp(-u*3.4),g=.5*h*.1*u*u,m=ss((u-.75-p.d)/1.25),X=mix(p.k.x+p.ex*o,p.tx,m),Y=mix(p.k.y+p.ey*o+g*(1-m),p.ty,m);const fade=e>4.4?1-ss((e-4.4)/1.3)*.72:1;x.globalAlpha=fade*(m>.98?.62+.38*Math.sin(e*6+p.a):.95);const z=(m>.9?5:8)*p.z*s;x.drawImage(m>.6?spark:p.c,X-z/2,Y-z/2,z,z)}
   lit.style.opacity=Math.min(1,.55*ss(e/3.5)+flash*.55);if(e<7&&on)raf=requestAnimationFrame(st);else if(on){c.style.opacity=0}};c.style.opacity=1;raf=requestAnimationFrame(st)};
 const o={words(){b.setAttribute('aria-label',DATE_HOW[lang]);document.querySelector('[data-k=dateHow]').textContent=DATE_HOW[lang];b.innerHTML='';dayWords().forEach(([k,t])=>line(k,b,t))},
 reset(){cancelAnimationFrame(raf);clearTimeout(t1);clearTimeout(t2);on=false;lit.style.opacity=0;c.style.opacity=0;sec.classList.remove('lighted','told')},open(){if(on)return;on=true;sec.classList.add('lighted');if(calm){lit.style.opacity=.7;sec.classList.add('told');done();return}show();t1=setTimeout(()=>sec.classList.add('told'),3900);t2=setTimeout(done,4300)}};
 sec.addEventListener('click',e=>{if(!e.target.closest('.btn'))o.open()});b.onkeydown=e=>(e.key=='Enter'||e.key==' ')&&(e.preventDefault(),o.open());return o};
