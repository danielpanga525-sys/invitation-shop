/* Bigger photo pages. A design sets GALLERY='wide' (edge to edge, whole set below), 'book' (pages turn),
   'peek' (big cards, the next one showing at the side) or 'stack' (a pile of prints, the top one slides away).
   Rule: never flames, garlands, flower rings or a heavy frame round a person's photo. */
function gallery(){const box=$('moments'),figs=[...reel.children],n=figs.length;if(!n)return;box.classList.add('g-'+GALLERY);let cur=0;
 /* tap a photo: it fills the height of the phone and slides sideways under the finger */
 const v=document.createElement('div'),vb=document.createElement('button'),vs=document.createElement('div'),vi=new Image;v.id='full';v.hidden=true;v.setAttribute('role','dialog');v.setAttribute('aria-modal','true');vs.tabIndex=0;vs.append(vi);vb.textContent='×';v.append(vs,vb);stage.append(v);
 const shut=()=>{if(v.hidden)return;v.hidden=true;reel.focus({preventScroll:true})},open=i=>{vb.setAttribute('aria-label',lang=='te'?'మూసివేయండి':'Close');v.setAttribute('aria-label',figs[i].firstChild.alt);vi.src=figs[i].firstChild.src;vi.alt=figs[i].firstChild.alt;v.hidden=false;const mid=()=>vs.scrollLeft=(vs.scrollWidth-vs.clientWidth)/2;mid();vi.decode().then(mid,()=>{});vb.focus({preventScroll:true})};
 vb.onclick=shut;v.onkeydown=e=>{if(e.key=='Escape')shut();if(e.key=='Tab'){e.preventDefault();(document.activeElement==vb?vs:vb).focus()}};
 const key=go=>e=>{if(e.key=='ArrowRight'||e.key=='ArrowLeft'){e.preventDefault();go(cur+(e.key=='ArrowRight'?1:-1))}else if(e.key=='Enter')open(cur)};

 /* an album page: every photo at once, in different sizes; the big view has arrows */
 if(GALLERY=='album'){let at=0;const go=i=>{at=(i+n)%n;open(at)},mk=(c,t,k)=>{const b=document.createElement('button');b.className=c;b.textContent=t;b.onclick=()=>go(at+k);v.append(b);return b};
  const a=mk('back','‹',-1),b=mk('next','›',1),name=()=>{a.setAttribute('aria-label',$('prev').getAttribute('aria-label')||'Previous');b.setAttribute('aria-label',$('fwd').getAttribute('aria-label')||'Next')};$('turn').hidden=true;reel.tabIndex=-1;
  figs.forEach((q,i)=>{q.tabIndex=0;q.setAttribute('role','button');q.onclick=()=>{name();go(i)};q.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();e.stopPropagation();name();go(i)}}});
  v.onkeydown=e=>{if(e.key=='Escape')shut();if(e.key=='ArrowRight')go(at+1);if(e.key=='ArrowLeft')go(at-1);if(e.key=='Tab'){e.preventDefault();const o=[vb,a,b];o[(o.indexOf(document.activeElement)+(e.shiftKey?2:1))%3].focus()}};return}

 if(GALLERY=='wide'){
  const set=document.createElement('div');set.id='set';const th=figs.map((q,i)=>{const b=document.createElement('button'),m=new Image;m.src=q.firstChild.src;m.alt='';b.append(m);b.onclick=()=>go(i);q.onclick=()=>open(i);set.append(b);return b});$('turn').hidden=true;if(n>1)$('turn').after(set);   /* the arrows stay in the page, unseen, because the language button names them */
  const go=i=>{i=(i+n)%n;reel.scrollTo({left:i*reel.clientWidth,behavior:calm?'auto':'smooth'})},look=()=>{const w=reel.clientWidth||1,x=reel.scrollLeft/w;cur=Math.max(0,Math.min(n-1,Math.round(x)));figs.forEach((q,i)=>q.firstChild.style.translate=calm?'':`${(x-i)*32}% 0`);th.forEach((b,i)=>{b.setAttribute('aria-current',i==cur);b.setAttribute('aria-label',figs[i].firstChild.alt)})};
  reel.addEventListener('scroll',look,{passive:true});new ResizeObserver(look).observe(reel);reel.onkeydown=key(go);look();return}

 const num=document.createElement('span'),count=()=>num.textContent=`${cur+1} / ${n}`;num.id='num';$('prev').after(num);if(n<2)$('turn').hidden=true;
 const arrows=go=>{$('prev').onclick=()=>go(cur-1);$('fwd').onclick=()=>go(cur+1);reel.onkeydown=key(go)};

 if(GALLERY=='peek'){
  const step=()=>n>1?figs[1].offsetLeft-figs[0].offsetLeft:1,look=()=>{const x=reel.scrollLeft/(step()||1);cur=Math.max(0,Math.min(n-1,Math.round(x)));figs.forEach((q,i)=>q.firstChild.style.scale=calm?'':1-.07*Math.min(1,Math.abs(x-i)));count()};
  const go=i=>reel.scrollTo({left:(i+n)%n*step(),behavior:calm?'auto':'smooth'});
  figs.forEach((q,i)=>q.onclick=()=>i==cur?open(i):go(i));reel.addEventListener('scroll',look,{passive:true});new ResizeObserver(look).observe(reel);arrows(go);look();return}

 if(GALLERY=='stack'){
  let d=null,busy=false;const R=[0,4.5,-5,3];
  const lay=(x=0)=>{figs.forEach((q,i)=>{const k=(i-cur+n)%n;q.style.zIndex=n-k;q.style.visibility=k>3?'hidden':'visible';q.style.transform=k?`translate(${(k%2?1:-1)*5}px,${k*3}px) rotate(${R[k]||0}deg)`:`translateX(${x}px) rotate(${x*.035-1}deg)`});count()};
  const out=(q,dir,next)=>{busy=true;q.style.transform=`translateX(${dir*122}%) rotate(${dir*13}deg)`;setTimeout(()=>{cur=(next+n)%n;busy=false;lay()},calm?0:330)};
  const go=(i,dir=-1)=>{if(busy||n<2)return;i<cur?out(figs[(cur-1+n)%n],-1,cur-1):out(figs[cur],dir,cur+1)};
  reel.onpointerdown=e=>{if(busy)return;d={x:e.clientX,m:0,t:performance.now()};try{reel.setPointerCapture(e.pointerId)}catch{}};
  reel.onpointermove=e=>{if(!d)return;const x=e.clientX-d.x;d.m=Math.max(d.m,Math.abs(x));if(d.m<8||n<2)return;reel.classList.add('held');lay(x)};
  reel.onpointerup=e=>{if(!d)return;const q=d,x=e.clientX-q.x;d=null;reel.classList.remove('held');if(q.m<8)open(cur);else if(Math.abs(x)>70||Math.abs(x)>28&&performance.now()-q.t<320)go(cur+1,Math.sign(x));else lay()};
  reel.onpointercancel=()=>{d=null;reel.classList.remove('held');lay()};
  arrows(go);lay();return}

 /* the photo book */
 let pos=0,run=0,d=null;
 figs.forEach(q=>{const s=document.createElement('i'),b=document.createElement('b');s.className='shade';b.className='back';q.append(s,b)});
 const draw=()=>{figs.forEach((q,i)=>{const t=Math.max(0,Math.min(1,pos-i)),a=t*180;q.style.zIndex=t>.5?n+i:n-i;q.style.transform=`rotateY(${-a}deg) skewY(${-Math.sin(t*Math.PI)*3.2}deg)`;q.style.visibility=t>=1||i>pos+1.001?'hidden':'visible';q.children[1].style.opacity=t?.55*Math.sin(Math.min(1,t*1.5)*Math.PI/2):i>pos?.42*Math.min(1,i-pos):0});count()};
 const go=i=>{cur=i>=n?0:i<0?n-1:i;cancelAnimationFrame(run);const a=pos,T=calm?1:Math.min(1500,850*Math.max(.35,Math.abs(cur-a))),t0=performance.now(),st=t=>{const u=Math.min(1,Math.max(0,(t-t0)/T)),e=u<.5?2*u*u:1-2*(1-u)*(1-u);pos=a+(cur-a)*e;draw();if(u<1)run=requestAnimationFrame(st)};run=requestAnimationFrame(st)};
 reel.onpointerdown=e=>{cancelAnimationFrame(run);d={x:e.clientX,p:pos,m:0,t:performance.now()};try{reel.setPointerCapture(e.pointerId)}catch{}};
 reel.onpointermove=e=>{if(!d)return;const x=e.clientX-d.x;d.m=Math.max(d.m,Math.abs(x));if(d.m<8)return;pos=Math.max(0,Math.min(n-1,d.p-x/reel.clientWidth*1.15));draw()};
 reel.onpointerup=e=>{if(!d)return;const q=d,x=e.clientX-q.x;d=null;if(q.m<8){if(Math.abs(q.p-cur)<.02)open(cur);else go(cur);return}const fast=Math.abs(x)>28&&performance.now()-q.t<320;go(Math.max(0,Math.min(n-1,fast?Math.round(q.p)+(x<0?1:-1):Math.abs(x)>reel.clientWidth*.26?Math.round(q.p)+(x<0?1:-1):Math.round(q.p))))};
 reel.onpointercancel=()=>{if(d){d=null;go(Math.round(pos))}};
 arrows(go);draw()}
