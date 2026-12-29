/* Shared by the birthday and housewarming designs: balloons, foil numbers, ribbons, light glows, falling paper, clouds and the camera. Loaded after ../royal/kit.js. */
const AGE=(()=>{const w=EVENT.en.names[3]||'',m=w.match(/\d+/);return m?m[0]:/First/.test(w)?'1':''})();
const PAINT=(w,h,d,o={})=>new T.MeshBasicMaterial({map:canvas(w,h,d,1).t,toneMapped:false,...o});
const blob=(c,mid=.3,k=.35)=>canvas(128,128,x=>{const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,`rgba(${c},1)`);g.addColorStop(mid,`rgba(${c},${k})`);g.addColorStop(.7,`rgba(${c},${k*.18})`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.fillRect(0,0,128,128)},1).t;
const GLOW=blob('255,255,255'),flat=o=>{o.castShadow=o.receiveShadow=false;return o};
/* a soft light in the air */
const halo=(p,s,c,k=1,to=scene)=>{const m=new T.MeshBasicMaterial({map:GLOW,color:C(c).multiplyScalar(k),transparent:true,depthWrite:false,blending:T.AdditiveBlending});const o=flat(add(new T.PlaneGeometry(1,1),m,p,[0,0,0],s,to));o.userData.c=C(c);o.lit=v=>m.color.copy(o.userData.c).multiplyScalar(v);return o};
const contact=(p,w,d,a=.5,to=scene,c='60,30,24')=>flat(add(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:blob(c,.45,.5),transparent:true,opacity:a,depthWrite:false}),p,[-PI/2,0,0],1,to));
const swing=(x,k=1.7)=>{x=cl(x);return x>=1?1:1+(k+1)*(x-1)**3+k*(x-1)**2};   /* arrives, goes a little past, settles */

/* ---- latex balloons, hanging the right way up ---- */
const balloonG=(()=>{const P=[[0,-1.33],[.07,-1.335],[.085,-1.31],[.045,-1.26],[.04,-1.23],[.08,-1.19]],n=LOW?18:26;for(let i=2;i<=n;i++){const q=PI*(1-i/n);let r=Math.sin(q),y=Math.cos(q);if(y<0){r*=1-.1*y*y;y*=1.22}P.push([Math.max(r,.0001),y])}return new T.LatheGeometry(P.map(p=>new T.Vector2(...p)),LOW?26:40)})();
const latexM=c=>phy({color:C(c),roughness:.30,clearcoat:.55,clearcoatRoughness:.10,emissive:C(c),emissiveIntensity:.10,envMapIntensity:.95}),pearlB=c=>phy({color:C(c),metalness:.45,roughness:.26,clearcoat:.7,clearcoatRoughness:.06}),chrome=c=>std({color:C(c),metalness:1,roughness:.14,envMapIntensity:1.2});
/* thin ribbons under the balloons, all drawn in one go */
const strings=(n,m,w=.006,to=scene,S=12)=>{const g=new T.BufferGeometry,P=new Float32Array(n*S*6),I=[];for(let k=0;k<n;k++)for(let i=0;i<S-1;i++){const a=(k*S+i)*2;I.push(a,a+1,a+2,a+1,a+3,a+2)}g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(P.length).map((_,i)=>i%3==2?1:0),3));g.setIndex(I);m.side=2;const o=add(g,m,[0,0,0],[0,0,0],1,to);flat(o).frustumCulled=false;
 return{o,set(k,a,b,sag=0,wave=0){for(let i=0;i<S;i++){const t=i/(S-1),q=(k*S+i)*6,x=mix(a.x,b.x,t)+sag*Math.sin(t*PI)+wave*Math.sin(t*9+k),y=mix(a.y,b.y,t),z=mix(a.z,b.z,t);P[q]=x-w/2;P[q+3]=x+w/2;P[q+1]=P[q+4]=y;P[q+2]=P[q+5]=z}g.attributes.position.needsUpdate=true}}};

/* ---- numbers as real foil balloons: a fat tube along each figure ---- */
const DIG=(()=>{const A=(x,y,a,b,s,e,n=22)=>Array.from({length:n},(_,i)=>{const t=(s+(e-s)*i/(n-1))*PI/180;return[x+a*Math.cos(t),y+b*Math.sin(t)]}),L=(...p)=>{const o=[];for(let i=0;i<p.length-1;i++)for(let k=0;k<7;k++)o.push([mix(p[i][0],p[i+1][0],k/7),mix(p[i][1],p[i+1][1],k/7)]);o.push(p[p.length-1]);return o},six=[[.17,.47],[.06,.40],[-.06,.29],[-.17,.14],[-.24,.0],...A(0,-.2,.27,.29,165,-185,30)];
return{0:A(0,0,.27,.49,90,450,40),1:L([-.17,.27],[.03,.48],[.03,-.50]),2:[...A(0,.22,.26,.27,165,-32),...L([.12,-.06],[-.27,-.48]).slice(1),...L([-.27,-.48],[.29,-.48]).slice(2)],3:[...A(-.01,.25,.24,.24,150,-75),...A(0,-.22,.28,.27,78,-150)],4:L([.12,-.50],[.12,.48],[-.31,-.20],[.33,-.20]),5:[...L([.25,.48],[-.19,.48],[-.23,.06]),...A(0,-.18,.28,.31,128,-145)],6:six,7:L([-.28,.48],[.28,.48],[-.06,-.50]),8:[...A(0,-.23,.27,.27,90,-270,30),...A(0,.26,.21,.22,-90,270,30)],9:six.map(p=>[-p[0],-p[1]])}})();
const crease=canvas(256,64,(x,w,h)=>{x.fillStyle='#808080';x.fillRect(0,0,w,h);for(let i=0;i<150;i++){const y=rnd()<.5?0:h/2,X=rnd()*w,l=ru(5,17);x.strokeStyle=rnd()<.5?'rgba(255,255,255,.35)':'rgba(0,0,0,.35)';x.lineWidth=ru(1,3);for(const d of[y,y+h]){x.beginPath();x.moveTo(X,d-l);x.quadraticCurveTo(X+ru(-3,3),d,X+ru(-5,5),d+l);x.stroke()}}});
const foilM=(c='#d9a54c',r=.17)=>std({color:C(c),metalness:1,roughness:r,envMapIntensity:1.25,bumpMap:crease.t,bumpScale:.0022});
const foilNum=(txt,h,m,to=scene)=>{const G=new T.Group,D=[...txt].map(d=>{const P=DIG[d].map(p=>V(p[0],p[1],0)),closed=d=='0',c=new T.CatmullRomCurve3(closed?P.slice(0,-1):P,closed,'centripetal'),e=.085,g=tube(c,t=>closed?.132:.132*Math.sqrt(Math.max(.0004,1-Math.pow(Math.max(0,e-t,t-1+e)/e,2.4))),{n:LOW?70:120,m:LOW?12:20,closed});g.scale(1,1,.86);g.computeVertexNormals();return g});const st=.70,g0=new T.Group;D.forEach((g,i)=>{const o=add(g,m,[(i-(D.length-1)/2)*st,0,i%2*.02],[0,0,0],1,g0)});g0.scale.setScalar(h);G.add(g0);G.w=((D.length-1)*st+.8)*h;to.add(G);return G};

/* ---- satin ---- */
const satinM=(c,o={})=>phy({color:C(c),roughness:.34,sheen:.8,sheenRoughness:.3,sheenColor:C('#fff4ea'),clearcoat:.12,side:2,...o});
const strip=(f,n=26,A=7)=>{const P=[];for(let j=0;j<n;j++)for(let i=0;i<A;i++)P.push(...f(j/(n-1),i/(A-1)*2-1));const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(gridI(A,n));g.computeVertexNormals();return g};
/* a full bow, seen from the front: loops, a knot and two tails */
const bowG=(s,m,to)=>{const G=new T.Group;to.add(G);for(const[a,L,z]of[[.36,.62,0],[PI-.36,.62,0],[-.30,.50,.05],[PI+.30,.50,.05],[1.12,.44,.03],[PI-1.12,.44,.03]]){add(strip((t,u)=>{const q=t*2*PI,x=L*(1-Math.cos(q))/2,w=.15*(.30+.70*Math.pow(Math.sin(q/2),.7));return[x,.30*L*Math.sin(q)*(.3+.7*x/L)+.012*Math.cos(u*4+q),u*w]},34),m,[0,0,z],[0,0,a],1,G)}
 for(const s2 of[-1,1])add(strip((t,u)=>[s2*(.05+.36*t+.05*Math.sin(t*6)),-.05-.62*t,.10+.05*Math.sin(t*7)+u*.02+(0)].map((v,i)=>i==0?v+u*.085*(.7+.5*t):i==1&&t>.99?v-.07*Math.abs(u):v),20),m,[0,0,0],[0,0,0],1,G);
 add(ball,m,[0,0,.05],[0,0,0],[.10,.085,.13],G);G.scale.setScalar(s);return G};

/* ---- paper that falls after a burst ---- */
const paperFall=(n,cols,o={})=>{const{from=[0,0,0],up=3.2,wide=1.5,size=.030,to=scene,metal=.75,life=5.5}=o,q=seq(o.seed||71),L=Array.from({length:n},()=>({x:(q()-.5)*2,u:.45+.75*q(),z:(q()-.3)*1.0,s:.6+.8*q(),a:q()*6.3,b:2+5*q(),c:1+4*q(),d:.45*q(),g:.30+.35*q()})),K=cols.map(C),I=many(new T.PlaneGeometry(1,.62),std({metalness:metal,roughness:.30,side:2,envMapIntensity:1.3}),L.map(()=>at4(V(0,0,0),0)),to,i=>K[i%K.length]);flat(I);
 return t=>{I.visible=t>0&&t<life+1;if(!I.visible)return;L.forEach((e,i)=>{const k=t-e.d,a=1-Math.exp(-k*2.6);if(k<=0){I.setMatrixAt(i,at4(V(0,0,0),0));return}const y=from[1]+e.u*up*a*.62-e.g*k*.92,x=from[0]+e.x*wide*a+.07*Math.sin(k*2+e.a);I.setMatrixAt(i,at4(V(x,y,from[2]+e.z*a),size*e.s*(1-ss((k-life+1)/1)),new T.Quaternion().setFromEuler(new T.Euler(e.a+k*e.b,k*e.c,e.a))))});I.instanceMatrix.needsUpdate=true}};

/* ---- one white cloud, painted from many soft puffs with light from above ---- */
const cloudTex=(seed,{hi='255,252,246',lo='176,186,214',w=512,h=256}={})=>canvas(w,h,x=>{const q=seq(seed),P=[];for(let i=0;i<46;i++){const t=q(),X=.14+.72*t,e=Math.sin(PI*t),r=(.05+.13*q())*(.35+.75*e);P.push([X*w,(.70-.40*e*q()*1.1)*h,r*w*.52])}P.sort((a,b)=>b[1]-a[1]).reverse();for(const[X,Y,r]of P){const s=cl((Y/h-.30)/.45),g=x.createRadialGradient(X-r*.22,Y-r*.35,r*.05,X,Y,r);g.addColorStop(0,`rgba(${hi},${.80-.2*s})`);g.addColorStop(.45,`rgba(${hi},${.42-.14*s})`);g.addColorStop(1,`rgba(${hi},0)`);const d=x.createRadialGradient(X,Y+r*.35,0,X,Y+r*.35,r*.95);d.addColorStop(0,`rgba(${lo},${.10+.16*s})`);d.addColorStop(1,`rgba(${lo},0)`);x.fillStyle=d;x.fillRect(0,0,w,h);x.fillStyle=g;x.fillRect(0,0,w,h)}},1).t;

/* ---- the date in raised lettering, on any plate ---- */
const datePlate=(size,o)=>nameplate(size,size,{px:900,bump:.008,ys:[9,9,9,9,9],...o,extra(x,g,mode,k){k*=size/2.2*(o.k||1);const d=dateWords(),te=lang=='te';x.textAlign='center';if(mode=='ink'){fit(x,d.week,(te?.15:.18)*k,1.4*k);x.fillText(d.week,0,-.60*k);x.font=`${.20*k}px ${NUM}`;x.fillText(d.year,0,.84*k)}else{x.font=`${(o.day||.92)*k}px ${NUM}`;x.fillText(d.day,0,.24*k);fit(x,d.month,(te?.22:.29)*k,1.6*k);x.fillText(d.month,0,.57*k)}}});
const pane=(w,h,m,p,to)=>flat(add(new T.PlaneGeometry(w,h),m,p,[0,0,0],1,to));

/* ---- camera: the first picture, then down the page ---- */
const shot=(way,W,o={})=>{const n=ss(near),c=clock,{H,go}=travel(W),live=(1-n)*(o.live??1);way.at(-go,H);follow(-go,o.sun||[-3.0,3.8,5.6]);cam.position.set(live*(sx*.5+.20*Math.sin(c*.40)),live*(-sy*.26+.09*Math.sin(c*.33+1))-go,W/.30);cam.lookAt(0,-go,o.z||0);tapHint();return{H,go,n}};
const TAPS=(en,te,dEn,dTe,aEn,aTe)=>{Object.assign(EVENT.en,{again:aEn});Object.assign(EVENT.te,{again:aTe});return[{en:[en,''],te:[te,'']},{en:dEn,te:dTe}]};

/* gold dust that rises and falls once, for the opening */
const dustUp=(G,n,R,c='#f0c469')=>{const q=seq(91),L=Array.from({length:n},()=>({a:q()*2*PI,r:R*(.2+.5*q()),v:.5+.9*q(),u:.5+.9*q(),l:1.6+1.6*q(),d:.5*q(),s:.010+.016*q(),w:q()*6})),o=many(new T.OctahedronGeometry(1),std({color:C(c),metalness:.6,roughness:.25,emissive:C(c),emissiveIntensity:.5}),L.map(()=>at4(V(0,0,0),0)),G);o.castShadow=false;return since=>{o.visible=since>=0&&since<4;if(!o.visible)return;L.forEach((e,i)=>{const t=since-e.d,k=t<0||t>e.l?0:Math.sin(t/e.l*PI),r=e.r+e.v*t*.8;o.setMatrixAt(i,at4(V(Math.cos(e.a)*r,Math.sin(e.a)*r+e.u*t-.55*t*t,.5),e.s*k,new T.Quaternion().setFromEuler(new T.Euler(t*3+e.w,t*4,0))))});o.instanceMatrix.needsUpdate=true}};
const roundLine=(w,h,r,z=0,n=10)=>{const P=[];for(const[X,Y,a]of[[w/2-r,h/2-r,0],[-w/2+r,h/2-r,1],[-w/2+r,-h/2+r,2],[w/2-r,-h/2+r,3]]){for(let i=0;i<=n;i++){const t=(a+i/n)*PI/2;P.push([X+r*Math.cos(t),Y+r*Math.sin(t),z])}const nx=[-1,0,1,0][a],ny=[0,-1,0,1][a],L=(nx?w:h)-2*r;for(let i=1;i<8;i++){const b=[[w/2-r,h/2],[-w/2,h/2-r],[-w/2+r,-h/2],[w/2,-h/2+r]][a];P.push([b[0]+nx*L*i/8,b[1]+ny*L*i/8,z])}}return P};
/* line heights on a name plate; the Telugu letters hang lower, so the last line steps down a little */
const YS=(...a)=>Object.defineProperty(a,4,{enumerable:true,get:(v=>()=>v-(lang=='te'?.05:0))(a[4])});
