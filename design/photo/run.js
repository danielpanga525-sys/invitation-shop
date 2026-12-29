/* the opening, drawn from one number: f */
function reset(){f=1;playing=false;near=nearTo=0;stage.classList.remove('open');pose()}
const arrive=()=>stage.classList.add('on'),go=()=>{if(!ready||f>1.01)return;if(calm){f=END;pose();arrive()}else playing=true};cv.onclick=go;cv.onkeydown=e=>(e.key=='Enter'||e.key==' ')&&(e.preventDefault(),go());
function loop(t){requestAnimationFrame(loop);const raw=t-last,gliding=Math.abs(nearTo-near)>.0008,moving=playing||gliding;if(near>.995&&!gliding){last=t;return}if(!moving&&(raw<30||calm&&raw<500))return;last=t;const d=Math.min(.06,raw/1000);if(!calm)clock+=d;
 if(playing){f=Math.min(END,f+d*fps);if(f>=END-24)arrive();if(f>=END){playing=false;stage.classList.add('open')}}near=gliding?near+(nearTo-near)*Math.min(1,d*12):nearTo;pose()}
const size=()=>{AIR.size();if(ready)pose()};addEventListener('resize',size);
(async()=>{const pics=[...sceneEl.querySelectorAll('img')].map(i=>i.decode().catch(()=>{}));await Promise.race([Promise.all([...pics,...FACES.map(q=>document.fonts.load(...q))]),new Promise(r=>setTimeout(r,6000))]).catch(()=>{});
 size();writeNames();plate();ready=true;reset();$('wait').remove();requestAnimationFrame(loop)})();
