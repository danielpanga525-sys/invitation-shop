/* Shared by the envelope designs: pressing, pulling and the drawing loop. */
let roll=0,dateMoving=false;   /* the background rests while the date is opening */
const PULLS=typeof PULL=='number'?PULL:1,IDLE=typeof LIVELY=='boolean'?30:90;   /* which way the guest pulls; how often the closed scene is drawn */
const plate=()=>{stamp();$('tap').textContent=HINT[lang][f<=1||f<WAIT-1?0:1]};
function reset(){f=1;playing=false;drag=null;near=nearTo=roll=0;stage.classList.remove('read');if($('tap'))$('tap').textContent=HINT[lang][0];pose()}
const FULL=Math.min(devicePixelRatio||1,LOW?1.5:2);let dpr=FULL,moveDpr=FULL;
function size(){const rec=Q.has('rec'),w=rec?(+Q.get('w')||540):stage.clientWidth,h=rec?(+Q.get('h')||960):stage.clientHeight,a=w/h;R.setPixelRatio(rec?1:dpr);R.setSize(w,h,false);cam.aspect=a;cam.fov=2*Math.atan(.15/a)*180/PI;cam.updateProjectionMatrix()}addEventListener('resize',()=>ready&&size());
const arrive=()=>stage.classList.add('on');
/* pressing and pulling */
const press1=()=>{if(calm){f=END;pose();arrive()}else playing=true},act=()=>{if(!ready||playing||f>=END)return;press1()};
const inv=x=>.5-Math.sin(Math.asin(1-2*cl(x))/3);
cv.style.touchAction='none';cv.onpointerdown=e=>{if(!ready||playing||f>=END)return;try{cv.setPointerCapture(e.pointerId)}catch{}drag={y:e.clientY,t:performance.now(),m:0}};
cv.onpointermove=e=>{const b=cv.getBoundingClientRect();tx=(e.clientX-b.left)/b.width*2-1;ty=(e.clientY-b.top)/b.height*2-1;if(!drag||f<WAIT-1)return;const k=PULLS*(drag.y-e.clientY)/(b.height*.5);drag.m=Math.max(drag.m,Math.abs(k));f=WAIT+(OUT-WAIT)*.98*inv(cl(k))};
cv.onpointerup=cv.onpointercancel=e=>{if(!drag)return;const d=drag;drag=null;if(e.type=='pointercancel'&&f<WAIT+6){return}if(f<WAIT-1||d.m<.03||f>WAIT+9)act()};cv.onkeydown=e=>(e.key=='Enter'||e.key==' '||e.key=='ArrowUp')&&(e.preventDefault(),act());
let slow=0,cnt=0,still=0;
function loop(t){if(Q.has('rec'))return;requestAnimationFrame(loop);const raw=t-last,gliding=Math.abs(nearTo-near)>.0008,back=!playing&&!drag&&f>WAIT&&f<END,moving=playing||gliding||drag||back;const st=$('walk').scrollTop,rolled=Math.abs(st-roll)>.3;if(near>.9&&(LOW||dateMoving)&&!gliding&&!rolled){last=t;return}if(!moving&&!rolled&&(f<END&&raw<IDLE||raw<30||calm&&raw<500))return;last=t;roll=st;const d=Math.min(.11,raw/1000);if(!calm)clock+=d;
 if(moving&&raw<200){cnt++;if(raw>27)slow++;if(cnt>=24){if(slow>14&&dpr>1){moveDpr=dpr=Math.max(1,dpr-.35);size()}cnt=slow=0}}
 if(playing){const was=f;f=Math.min(END,f+d*fps);if(was<WAIT&&f>=WAIT){f=WAIT;playing=false;$('tap').textContent=HINT[lang][1]}if(f>=END){playing=false}if(f>=END-24)arrive()}else if(back)f=Math.max(WAIT,f-d*fps*2);
 sx+=(tx-sx)*Math.min(1,d*4);sy+=(ty-sy)*Math.min(1,d*4);near=gliding?near+(nearTo-near)*Math.min(1,d*9):nearTo;stage.classList.toggle('read',near>.5);const want=moving?moveDpr:FULL;if(Math.abs(want-dpr)>.01){dpr=want;size()}pose();
 /* shadows are the costly part, so while nothing moves they are redrawn on every fourth picture only */
 R.shadowMap.autoUpdate=false;R.shadowMap.needsUpdate=moving||rolled||++still%4==0;R.render(scene,cam)}
window.stats=()=>({tris:R.info.render.triangles,calls:R.info.render.calls,dpr,low:LOW,f});

(async()=>{const ft=()=>Promise.all(FACES.map(q=>document.fonts.load(...q)));await Promise.race([ft(),new Promise(r=>setTimeout(r,3500))]).catch(()=>{});
const b=document.createElement('p');b.id='tap';b.setAttribute('aria-hidden','true');stage.insertBefore(b,$('walk'));plate();writeNames();size();f=END;pose();R.render(scene,cam);reset();R.render(scene,cam);ready=true;$('wait').remove();document.fonts.addEventListener('loadingdone',()=>{plate();writeNames()});requestAnimationFrame(loop)})();
