/* Shared by the code-made designs: language, drawing surface, light and small helpers. x right, y up the screen, z towards the guest. */
let lang='en';try{if(localStorage.getItem('invite-lang')=='te')lang='te'}catch{}if(new URLSearchParams(location.search).has('te'))lang='te';
const WORDS={en:EVENT.en.names,te:EVENT.te.names};
const T=THREE,Q=new URLSearchParams(location.search),PI=Math.PI,$=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,stage=$('s');T.ColorManagement.legacyMode=false;
let sd=9;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},ru=(a,b)=>a+(b-a)*rnd(),mix=(a,b,t)=>a+(b-a)*t,cl=t=>Math.min(1,Math.max(0,t)),ss=t=>{t=cl(t);return t*t*(3-2*t)};
const LOW=Q.has('low')||(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4;
const cv=$('c'),R=new T.WebGLRenderer({canvas:cv,antialias:true,preserveDrawingBuffer:Q.has('rec')});R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1;R.physicallyCorrectLights=true;R.shadowMap.enabled=true;R.shadowMap.type=T.VSMShadowMap;
const scene=new T.Scene(),cam=new T.PerspectiveCamera(30,.5,.3,40),C=c=>new T.Color(c),V=(x,y,z)=>new T.Vector3(x,y,z);
/* room light: a tall window on the upper left, a dim room around it, so gold has something to reflect */
const room=r=>{const s=new T.Scene();s.background=new T.Color(.36,.31,.26);const p=(c,w,h,x,y,z)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(...c),side:2,toneMapped:false}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
for(const a of[-.6,.6])for(const b of[-.8,.8])p([9,8,6.7],1.05,1.4,-3.4+a,3+b,3.4+a*.6);p([2.2,2,1.8],3,3,1,2,6);p([.9,.95,1.05],2,4,5,-1,3);p([.10,.07,.05],5,2.4,0,-4.5,3);return new T.PMREMGenerator(r).fromScene(s,.02).texture};scene.environment=room(R);
const canvas=(w,h,d,srgb)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});d&&d(x,w,h);const t=new T.CanvasTexture(c);t.anisotropy=8;if(srgb)t.encoding=T.sRGBEncoding;return{c,x,t}},wrap=(t,x,y)=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(x,y);return t};
const noise=(n,S,f=1)=>canvas(n,n,x=>{const d=x.createImageData(n,n),L=S.map(([a,b])=>[a,b,Array.from({length:a*b},rnd)]);for(let j=0;j<n;j++)for(let i=0;i<n;i++){let v=0,k=.5;for(const[a,b,g]of L){const u=i/n*a,w=j/n*b,X=u|0,Y=w|0,p=ss(u-X),q=ss(w-Y),G=(m,l)=>g[(l%b)*a+m%a];v+=k*mix(mix(G(X,Y),G(X+1,Y),p),mix(G(X,Y+1),G(X+1,Y+1),p),q);k*=.62}const o=(j*n+i)*4;d.data[o]=d.data[o+1]=d.data[o+2]=v*210*f;d.data[o+3]=255}x.putImageData(d,0,0)});
const std=o=>new T.MeshStandardMaterial(o),phy=o=>new T.MeshPhysicalMaterial(o);
const add=(g,m,p=[0,0,0],r=[0,0,0],s=1,to=scene)=>{const o=new T.Mesh(g,m);o.position.set(...p);o.rotation.set(...r);Array.isArray(s)?o.scale.set(...s):o.scale.setScalar(s);o.castShadow=o.receiveShadow=true;to.add(o);return o};
const gridI=(a,b)=>{const I=[];for(let j=0;j<b-1;j++)for(let i=0;i<a-1;i++){const k=j*a+i;I.push(k,k+1,k+a,k+1,k+a+1,k+a)}return I};
const lathe=(P,n=48)=>{const g=new T.LatheGeometry(P.map(p=>new T.Vector2(Math.max(p[0],.0001),p[1])),n);g.rotateX(PI/2);return g};

/* ---- patterns drawn by code ---- */
const petal=(x,l,w)=>{x.beginPath();x.moveTo(0,0);x.bezierCurveTo(-w,-l*.35,-w*.8,-l*.75,0,-l);x.bezierCurveTo(w*.8,-l*.75,w,-l*.35,0,0)};
const lotus=(x,cx,cy,s,fill)=>{x.save();x.translate(cx,cy);x.scale(s,s);for(const[a,l,w]of[[-1.25,30,9],[1.25,30,9],[-.85,38,11],[.85,38,11],[-.42,45,12],[.42,45,12],[0,50,13]]){x.save();x.rotate(a);petal(x,l,w);if(fill){x.fillStyle=fill;x.fill()}x.stroke();x.restore()}x.beginPath();x.moveTo(-30,7);x.quadraticCurveTo(0,16,30,7);x.stroke();for(const q of[-10,0,10]){x.beginPath();x.arc(q,20-Math.abs(q)*.25,1.8,0,7);x.stroke()}x.restore()};
const buttis=(x,n,line,lw,s)=>{x.strokeStyle=line;x.lineWidth=lw;x.lineJoin='round';for(const[i,j]of[[.25,.27],[.75,.77]])lotus(x,n*i,n*j,s);x.fillStyle=line;for(const[i,j]of[[.75,.22],[.25,.72]]){for(let k=0;k<4;k++){x.beginPath();x.arc(n*i+n*.022*Math.cos(k*PI/2),n*j+n*.022*Math.sin(k*PI/2),n*.008,0,7);x.fill()}}};
const fibre=wrap(noise(512,[[7,9],[31,37],[127,113],[256,256]]).t,1.1,1.1);

const soft=(P,r)=>{const s=new T.Shape,n=P.length;for(let i=0;i<n;i++){const a=P[(i+n-1)%n],b=P[i],c=P[(i+1)%n],k=b[2]??r,u=Math.hypot(a[0]-b[0],a[1]-b[1]),v=Math.hypot(c[0]-b[0],c[1]-b[1]),p=[b[0]+(a[0]-b[0])/u*k,b[1]+(a[1]-b[1])/u*k],q=[b[0]+(c[0]-b[0])/v*k,b[1]+(c[1]-b[1])/v*k];i?s.lineTo(...p):s.moveTo(...p);s.quadraticCurveTo(b[0],b[1],...q)}s.closePath();return s};
const sheet=(P,r,d,b)=>new T.ExtrudeGeometry(soft(P,r),{depth:d,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:14});

/* ---- jasmine and brass ---- */
const jasmine=(build,to=scene)=>{const wh=std({color:C('#fffaf0'),roughness:.62,side:2}),gr=std({color:C('#8fa35f'),roughness:.7}),pg=(()=>{const P=[],n=7;for(let j=0;j<n;j++){const v=j/(n-1),w=.30*Math.sin(PI*Math.min(1,v*.92+.05))**.75;for(const u of[-1,-.4,.4,1])P.push(u*w,v,.16*Math.sin(v*PI*.8)-.10*u*u*(1-v)+.06*v)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(gridI(4,n));g.computeVertexNormals();return g})(),L=[],B=[],G=[],q=new T.Quaternion,m=(p,qq,s)=>new T.Matrix4().compose(p,qq,s),
flower=(p,n,s,open)=>{const base=new T.Quaternion().setFromUnitVectors(V(0,0,1),n.clone().normalize());for(let k=0;k<6;k++){const r=base.clone().multiply(new T.Quaternion().setFromEuler(new T.Euler(0,0,k*PI/3+ru(-.1,.1)))).multiply(new T.Quaternion().setFromEuler(new T.Euler(mix(1.15,.16,open)+ru(-.08,.08),0,0)));L.push(m(p,r,V(s,s,s)))}for(let k=0;k<4;k++){const r=base.clone().multiply(new T.Quaternion().setFromEuler(new T.Euler(0,0,k*PI/2+.4))).multiply(new T.Quaternion().setFromEuler(new T.Euler(mix(1.3,.75,open),0,0)));L.push(m(p.clone().addScaledVector(n,.02),r,V(s*.62,s*.62,s*.62)))}},
bud=(p,d,s)=>{const r=new T.Quaternion().setFromUnitVectors(V(0,0,1),d.clone().normalize());B.push(m(p,r,V(s*.30,s*.30,s*.62)));G.push(m(p.clone().addScaledVector(d,-s*.72),r,V(s*.12,s*.12,s*.34)))};
const strand=(pts,n)=>{const c=new T.CatmullRomCurve3(pts.map(p=>V(...p)));for(let i=0;i<n;i++){const p=c.getPointAt(i/(n-1)),t=c.getTangentAt(i/(n-1)),side=V(-t.y,t.x,0);for(const k of[-1,0,1]){const a=k*1.0+ru(-.3,.3),d=side.clone().multiplyScalar(Math.sin(a)).add(V(0,0,Math.cos(a))),o=p.clone().addScaledVector(d,.045);rnd()<.62?flower(o,d.add(V(ru(-.3,.3),ru(-.3,.3),0)).normalize(),ru(.062,.082),ru(.55,1)):bud(o.addScaledVector(d,.02),d,ru(.06,.08))}}};
build({flower,bud,strand});
const inst=(g,mt,A)=>{const o=new T.InstancedMesh(g,mt,A.length);A.forEach((a,i)=>o.setMatrixAt(i,a));o.castShadow=o.receiveShadow=true;o.frustumCulled=false;to.add(o)};const S=new T.SphereGeometry(1,12,9);inst(pg,wh,L);inst(S,wh,B);inst(S,gr,G);};
const brass=std({color:C('#c08f45'),metalness:1,roughness:.24});

/* ---- light ---- */
const key=new T.DirectionalLight(new T.Color(1,.92,.80),2.5);key.position.set(-3.4,3.6,5.2);key.target.position.set(0,.4,0);key.castShadow=true;key.shadow.mapSize.setScalar(LOW?1024:2048);Object.assign(key.shadow.camera,{left:-2.9,right:2.9,top:3.9,bottom:-3.6,near:1,far:14});key.shadow.radius=LOW?3:5;key.shadow.blurSamples=LOW?8:16;key.shadow.bias=-.0005;key.shadow.normalBias=.008;scene.add(key,key.target);
/* a loose petal, curved like a real one */
const looseG=(()=>{const P=[],A=7,B=9;for(let j=0;j<B;j++){const v=j/(B-1),w=.5*Math.pow(Math.sin(PI*Math.min(1,v*.86+.10)),.7);for(let i=0;i<A;i++){const u=i/(A-1)*2-1;P.push(u*w,v-.5,.16*u*u+.22*(v-.5)*(v-.5)*2-.05*Math.sin(v*7+u*2))}}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(gridI(A,B));g.computeVertexNormals();return g})(),roseM=std({color:C('#b32a4a'),roughness:.6,side:2});
/* a small warm light that passes over the gold now and then */
const glint=new T.PointLight(C('#fff0cc'),0,3,2);scene.add(glint);const sweep=(t,x0,x1,y,z,k)=>{const q=cl(t);glint.position.set(mix(x0,x1,ss(q)),y+.25*(.5-q),z);glint.intensity=k*Math.sin(q*PI)};
