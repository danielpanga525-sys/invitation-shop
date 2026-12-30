const HERE=new URL('.',document.currentScript.src).href;
let lang='en';try{if(localStorage.getItem('invite-lang')=='te')lang='te'}catch{}if(new URLSearchParams(location.search).has('te'))lang='te';
const WORDS={en:EVENT.en.names,te:EVENT.te.names};
/* The same temple doors as doors.py, drawn live. Numbers are in metres, x right, y away from the guest, z up. */
const T=THREE,Q=new URLSearchParams(location.search);T.ColorManagement.legacyMode=false;
let sd=7;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},ru=(a,b)=>a+(b-a)*rnd(),pick=a=>a[Math.floor(rnd()*a.length)],PI=Math.PI;
const cv=document.getElementById('c'),R=new T.WebGLRenderer({canvas:cv,antialias:true,preserveDrawingBuffer:Q.has('rec')});
R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=.92;R.outputEncoding=T.sRGBEncoding;R.physicallyCorrectLights=true;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const scene=new T.Scene(),cam=new T.PerspectiveCamera(32.4,.5625,.25,40),W=new T.Group(),OUT=new T.Group(),IN=new T.Group();let G=OUT;W.add(OUT,IN);W.rotation.x=-PI/2;scene.add(W);scene.background=new T.Color(0x0c0605);const LOW=Q.has('low')||(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4;
const lin=(r,g,b)=>new T.Color().setRGB(r,g,b);
{const s=new T.Scene();s.background=lin(.05,.032,.03);const p=(c,w,h,x,y,z)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:lin(...c),side:2,toneMapped:false}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
p([9,5.2,2.4],2,3,-4,4,4);p([1,1.4,3],3,5,5,2,4);p([5,2.8,1.1],4,1,0,6,1);p([2.4,1.2,.45],7,2,0,-4,3);p([3.2,1.4,.4],1,2.5,-3,-1,2);p([3.2,1.4,.4],1,2.5,3,-1,2);p([.5,.3,.2],6,5,0,1,7);
scene.environment=new T.PMREMGenerator(R).fromScene(s,.02).texture}
const L=new T.TextureLoader(),tex=(n,rep)=>{const t=L.load(HERE+'maps/'+n+'.webp');t.anisotropy=8;t.wrapS=t.wrapT=T.RepeatWrapping;return t};
const img=n=>new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.src=HERE+'maps/'+n+'.webp'});
const std=o=>new T.MeshStandardMaterial(o),WC=lin(.150,.052,.018),SC=lin(.125,.108,.10),BC=lin(.80,.46,.145);
const wood=std({color:WC,map:tex('wood_c'),roughness:.44,envMapIntensity:.32}),stone=std({color:SC,map:tex('stone_c'),normalMap:tex('stone_n'),roughness:.72,envMapIntensity:.45}),
floorM=std({color:lin(.19,.135,.10),map:stone.map,roughness:.34,envMapIntensity:.75}),brass=std({color:BC,metalness:1,roughness:.27,vertexColors:true,envMapIntensity:1.15}),clay=std({color:lin(.3,.08,.03),roughness:.7}),
flowerM=std({emissive:lin(.09,.020,.0005),vertexColors:true,roughness:.7,envMapIntensity:.7,side:2}),leafM=std({color:lin(.022,.095,.015),roughness:.34,side:2,envMapIntensity:.9});
const rm=(k,c,o={})=>std({color:c,map:tex(k+'_c'),normalMap:tex(k+'_n'),roughness:.5,envMapIntensity:.28,...o});
const add=(g,m,p=[0,0,0],r=[0,0,0],s=1,par=G)=>{const o=new T.Mesh(g,m);o.position.set(...p);o.rotation.set(...r,'ZYX');Array.isArray(s)?o.scale.set(...s):o.scale.setScalar(s);o.castShadow=o.receiveShadow=true;par.add(o);return o};
/* many copies of one shape, drawn in one go */
const lots=(g,m,list,par=G)=>{const n=new T.InstancedMesh(g,m,list.length),d=new T.Object3D;list.forEach((a,i)=>{if(a.m)n.setMatrixAt(i,a.m);else{d.position.set(...a.p);d.rotation.set(...(a.r||[0,0,0]),'ZYX');Array.isArray(a.s)?d.scale.set(...a.s):d.scale.setScalar(a.s||1);d.updateMatrix();n.setMatrixAt(i,d.matrix)}if(a.c)n.setColorAt(i,a.c)});n.castShadow=n.receiveShadow=true;n.frustumCulled=false;par.add(n);return n};
const box=(x,y,z,m,p,par=G)=>{const g=new T.BoxGeometry(x,y,z),u=g.attributes.uv,n=g.attributes.normal,q=g.attributes.position,k=m===wood?[1/.45,1/1.1]:[1.6,1.6];for(let i=0;i<u.count;i++){const X=q.getX(i)+p[0],Y=q.getY(i)+p[1],Z=q.getZ(i)+p[2];Math.abs(n.getZ(i))>.5?u.setXY(i,X*k[0],Y*k[1]):Math.abs(n.getY(i))>.5?u.setXY(i,X*k[0],Z*k[1]):u.setXY(i,Y*k[0],Z*k[1])}return add(g,m,p,[0,0,0],1,par)};
const lathe=(pr,n=32,sm=true)=>{let p=pr;if(sm){let t=[0];for(let i=1;i<pr.length;i++)t.push(t[i-1]+Math.hypot(pr[i][0]-pr[i-1][0],pr[i][1]-pr[i-1][1]));const N=Math.max(18,Math.round(pr.length*(pr.length>40?2.2:3))),at=x=>{let i=1;while(i<t.length-1&&t[i]<x)i++;const f=(x-t[i-1])/(t[i]-t[i-1]||1);return[0,1].map(k=>pr[i-1][k]+(pr[i][k]-pr[i-1][k])*f)};p=[...Array(N+1)].map((_,i)=>at(t[t.length-1]*i/N));for(let r=0;r<2;r++)p=p.map((v,i)=>i&&i<N?[0,1].map(k=>.25*p[i-1][k]+.5*v[k]+.25*p[i+1][k]):v)}
const g=new T.LatheGeometry(p.map(v=>new T.Vector2(Math.max(v[0],0),v[1])),n);g.rotateX(PI/2);const c=[],M=p.length;for(let i=0;i<=n;i++)for(let j=0;j<M;j++){let a=0,k=0;for(let q=-4;q<=4;q++){const z=p[Math.min(M-1,Math.max(0,j+q))];a+=z[0];k++}const v=Math.min(1,Math.max(.22,.8+(p[j][0]-a/k)*24));c.push(v,v*.96,v*.9)}g.setAttribute('color',new T.Float32BufferAttribute(c,3));
if(p[0][1]>p[M-1][1]===false){}return g};
brass.side=2;
/* carved slab from a height picture */
function relief(im,w,h,dep,nx,nz,o={}){const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d',{willReadFrequently:true});x.filter='blur(1px)';x.drawImage(im,0,0);const d=x.getImageData(0,0,c.width,c.height).data,P=[],U=[],I=[];
const at=(u,v)=>d[4*(Math.min(c.height-1,Math.round(v*(c.height-1)))*c.width+Math.min(c.width-1,Math.round(u*(c.width-1))))]/255;
for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){let u=i/nx,v=j/nz,[a,b]=o.rot?[1-v,u]:[u,o.flip?1-v:v];P.push((u-.5)*w,-at(a,b)*dep,(.5-v)*h);U.push(a,1-b)}
const keep=o.keep||(()=>1),K=nx+1;for(let j=0;j<nz;j++)for(let i=0;i<nx;i++)if(keep((i+.5)/nx,(j+.5)/nz)){const q=j*K+i;I.push(q,q+K,q+1,q+1,q+K,q+K+1)}
const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setAttribute('normal',new T.Float32BufferAttribute(P.map((_,i)=>i%3==1?-1:0),3));g.setIndex(I);return g}
const FACE=[PI/2,0,0],LW=1.1,LH=4,doors=[],bells=[],flames=[],lampL=[];
const BELL=[[0,.105],[.012,.105],[.014,.092],[.022,.088],[.034,.070],[.040,.045],[.046,.018],[.060,.004],[.060,0],[.052,0],[.036,.03],[0,.06]];
const gBell=lathe(BELL,28),gClap=lathe([[0,.04],[.004,.035],[.004,-.002],[.012,-.008],[.012,-.018],[0,-.026]],12),gHook=lathe([[.0045,0],[.0045,.205]],6,false),gArm=lathe([[.012,0],[.012,.004],[.005,.008],[.005,.086],[.009,.09],[.009,.096],[0,.1]],10),
gBoss=lathe([[.04,0],[.04,.006],[.031,.01],[.03,.016],[.02,.026],[.01,.034],[.008,.042],[0,.046]],20),gStud=lathe([[.013,0],[.012,.006],[.007,.011],[0,.013]],8);
function flameTex(){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,175,75,.55)');g.addColorStop(.18,'rgba(255,130,35,.24)');g.addColorStop(.5,'rgba(255,95,15,.09)');g.addColorStop(1,'rgba(255,70,0,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new T.CanvasTexture(c)}
const glowT=flameTex(),gFlame=lathe([[0,0],[.007,.006],[.0115,.018],[.0105,.032],[.006,.052],[.002,.07],[0,.078]],12);
{const c=[],p=gFlame.attributes.position;for(let i=0;i<p.count;i++){const t=p.getZ(i)/.078;c.push(t<.15?.5:1.6,t<.15?.18:.95-.45*t,t<.15?.5:.30-.24*t)}gFlame.setAttribute('color',new T.Float32BufferAttribute(c,3))}
const flameM=new T.MeshBasicMaterial({vertexColors:true,toneMapped:false}),glowM=new T.SpriteMaterial({map:glowT,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false});
const flame=(p,s)=>{const g=new T.Group;g.position.set(...p);G.add(g);const m=add(gFlame,flameM,[0,0,0],[0,0,0],s,g);m.castShadow=m.receiveShadow=false;const h=new T.Sprite(glowM);h.position.z=.035*s;h.scale.setScalar(.42*s);g.add(h);flames.push({g,h,s,a:rnd()*6,b:rnd()*6})};
const pool=(p,r,s,k)=>{const m=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:glowT,blending:T.AdditiveBlending,depthWrite:false,transparent:true,opacity:k}));m.position.set(...p);m.rotation.set(...r);m.scale.set(...s,1);G.add(m);return m};
/* one marigold: about 90 ruffled petals */
function marigold(rings,seed,K=3,num=13,wide=.56){const CS=K==4?[-1,-.33,.33,1]:[-1,0,1];sd=seed*991+3;const P=[],C=[],I=[];for(let i=0;i<rings;i++){const t=i/(rings-1),el=-.75+t*(PI/2+.62),k=el<1.45?Math.max(4,Math.floor(num*Math.max(.05,Math.cos(Math.max(el,0)))**.8)):4;for(let j=0;j<k;j++){const a=(j+rnd()*.6+.5*(i%2))*2*PI/k,e=el+ru(-.1,.1),wd=wide*ru(.85,1.15),l=ru(.9,1.07),d=new T.Vector3(Math.cos(e)*Math.cos(a),Math.cos(e)*Math.sin(a),Math.sin(e)*.8),u=new T.Vector3(-Math.sin(a),Math.cos(a),0),w=d.clone().cross(u),b=P.length/3,ph=rnd()*6;
[[.45,.45,.38],[.86,.95,.85],[1.02,.8,1.25]].forEach(([r,ww,q],n)=>{for(const c of CS){const f=.06*Math.sin(c*5+ph)*(n/2)**1.5,v=d.clone().multiplyScalar(r*l+f*.7-(n==2?.05*Math.abs(c):0)).addScaledVector(u,wd*.5*ww*c).addScaledVector(w,f-(n==2?.08:0)-.05*c*c).multiplyScalar(.5);P.push(v.x,v.y,v.z);C.push(q,q*(.8+.2*q),q*.9)}});
for(let n=0;n<2;n++)for(let c=0;c<K-1;c++){const o=b+n*K+c;I.push(o,o+1,o+K+1,o,o+K+1,o+K)}}}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();
const N=g.attributes.normal,p=g.attributes.position,v=new T.Vector3,n=new T.Vector3;for(let i=0;i<N.count;i++){v.fromBufferAttribute(p,i).normalize();n.fromBufferAttribute(N,i);if(n.dot(v)<0)n.negate();n.lerp(v,.72).normalize();N.setXYZ(i,n.x,n.y,n.z)}return g}
const shadeM=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false}),FL=[1,2,3].map(s=>({g:marigold(7,s,3,14,.62),l:[]})),OR=lin(1.12,.20,.004),YE=lin(1.2,.56,.018),JA=lin(.8,.77,.66);
const flowerAt=(m,c)=>pick(FL).l.push({m,c:c.clone().multiplyScalar(ru(.72,1.12))});
function garland(pts,col,size=.078,gap=.72,jit=.006){const v=pts.map(p=>new T.Vector3(...p)),t=[0];for(let i=1;i<v.length;i++)t.push(t[i-1]+v[i].distanceTo(v[i-1]));const E=t[t.length-1],n=Math.max(1,Math.floor(E/(size*gap))),at=x=>{x=Math.min(E,Math.max(0,x));let i=1;while(i<t.length-1&&t[i]<x)i++;return v[i-1].clone().lerp(v[i],(x-t[i-1])/(t[i]-t[i-1]||1))};
for(let k=0;k<n;k++){const x=(k+.5)*E/n,p=at(x),d=at(x+.02).sub(at(x-.02)).normalize(),q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,0,1),d).multiply(new T.Quaternion().setFromEuler(new T.Euler(ru(-.35,.35)+(rnd()<.5?PI:0),0,rnd()*6.28)));p.add(new T.Vector3(ru(-jit,jit),ru(-jit,jit),ru(-jit,jit)));const s=size*ru(.92,1.1);flowerAt(new T.Matrix4().compose(p,q,new T.Vector3(s,s,s)),col(k,n))}}
const blk=(a,b,n)=>k=>Math.floor(k/n)%2?b:a;
let spotIn,ptIn,ready=false,plate=()=>{},lines=[],writeNames=()=>{},keySpot;
(async()=>{const[iL,iN,iV,iVL,iB,iM]=await Promise.all(['lotus_h','niche_h','vine_h','vineL_h','band_h','medal_h'].map(img));
const lotus=relief(iL,.43,.704,.036,26,42),niche=relief(iN,.43,.704,.036,26,42),mL=rm('lotus',lin(.215,.076,.026)),mN=rm('niche',lin(.215,.076,.026));
/* doors */
const words=document.createElement('canvas'),wx=words.getContext('2d'),im=await img('medal_c');words.width=words.height=960;const wt=new T.CanvasTexture(words);wt.anisotropy=8;
plate=()=>{wx.drawImage(im,0,0,960,960);wx.textAlign='center';wx.textBaseline='middle';const te=lang=='te';wx.font=te?'138px "Sree Krushnadevaraya","Kohinoor Telugu",serif':'600 118px Baskerville,"Libre Baskerville",Georgia,serif';
for(const[t,y]of(te?[['తాకి',415],['తెరవండి',548]]:[['Tap to',420],['open',535]])){wx.fillStyle='rgba(255,250,225,.9)';wx.fillText(t,480,y+4);wx.fillStyle='#160301';wx.fillText(t,480,y)}wt.needsUpdate=true};plate();
const medM=rm('medal',BC,{metalness:1,roughness:.4,envMapIntensity:.46});medM.map=wt;
const gRing=new T.TorusGeometry(.055,.0085,10,36);gRing.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(gRing.attributes.position.count*3).fill(.9),3));
for(const s of[-1,1]){const e=new T.Group;e.position.x=s*LW;OUT.add(e);doors.push({e,s});const X=x=>-s*x,xs=[.04,.55,1.06],zs=[0,1,2,3,4,5].map(k=>.04+.784*k),cz=z=>Math.min(Math.max(z,.045),LH-.045);
box(LW-.012,.05,LH,wood,[X(LW/2),.045,LH/2],e);for(const x of xs)box(.08,.05,LH-.002,wood,[X(x),0,LH/2],e);for(const z of zs)box(LW-.012,.044,.08,wood,[X(LW/2),.001,z],e);
const A=[],B=[],bo=[],st=[],ar=[];[.295,.805].forEach((x,i)=>{for(let j=0;j<5;j++){const z=zs[j]+.392,l=(i+j)%2==0||j==2;(l?A:B).push({p:[X(x),.018,z]});if(!l){ar.push({p:[X(x),.02,z+.205],r:FACE});const p=new T.Group;p.position.set(X(x),-.066,z+.205);e.add(p);add(gBell,brass,[0,0,-.3],[0,0,0],1.2,p);add(gClap,brass,[0,0,-.3],[0,0,0],1.2,p);add(gHook,brass,[0,0,-.205],[0,0,0],1,p);bells.push({p,s,r:x,k:ru(.94,1.06),u:0,w:0,q:0,v:0})}}});
lots(lotus,mL,A,e).castShadow=false;lots(niche,mN,B,e).castShadow=false;for(const x of xs)for(const z of zs)bo.push({p:[X(x),-.024,cz(z)],r:FACE});for(const x of xs)for(let j=0;j<5;j++)for(const t of[.2,.4,.6,.8])st.push({p:[X(x),-.024,zs[j]+.784*t],r:FACE});for(const z of zs)for(const x of[.17,.295,.42,.68,.805,.93])st.push({p:[X(x),-.021,cz(z)],r:FACE});
bo.push({p:[X(LW-.125),-.026,1.443],r:FACE,s:.95});lots(gBoss,brass,bo,e).castShadow=false;lots(gStud,brass,st,e).castShadow=false;lots(gArm,brass,ar,e);add(gRing,brass,[X(LW-.125),-.062,1.375],FACE,1.15,e);
add(relief(iM,.8,.8,.05,84,84,{keep:(u,v)=>Math.hypot(u-.5,v-.5)<.495&&(u-.5)*s>0}),medM,[X(LW),-.045,2],[0,0,0],1,e)}
/* frame, pillars, lintel */
const vine=relief(iV,.2,.4,.03,14,28),vh=relief(iV,.4,.2,.03,28,14,{rot:1}),mV=rm('vine',lin(.215,.076,.026)),VL=relief(iVL,.42,.8,.055,24,46),Lh=relief(iVL,.8,.42,.055,46,24,{rot:1}),mVL=rm('vineL',lin(.175,.152,.14),{roughness:.72}),bd=relief(iB,.13,.17,.06,10,12),bf=relief(iB,.13,.17,.06,10,12,{flip:1}),mB=rm('band',lin(.175,.152,.14),{roughness:.72,side:2});
const v=[],vl=[],lh=[],b1=[],b2=[],brassBox=std({color:BC,metalness:1,roughness:.3});
for(const s of[-1,1]){box(.2,.12,4.2,wood,[s*1.205,0,2.1]);for(let k=0;k<11;k++)if(.2+.4*k<4.3)v.push({p:[s*1.205,-.061,.2+.4*k]});box(.035,.17,4.3,brassBox,[s*1.322,-.02,2.15]);
box(.62,.5,5.6,stone,[s*1.655,.12,2.8]);for(let k=0;k<5;k++){const z=.9+.8*k;if(z<4.2)vl.push({p:[s*1.62,-.135,z]})}box(.72,.68,.36,stone,[s*1.655,.08,.18]);box(.68,.62,.06,stone,[s*1.655,.08,.4]);box(.7,.64,.07,stone,[s*1.655,.08,4.3]);for(let k=0;k<5;k++)b1.push({p:[s*(1.355+.13*k),-.262,.2]});for(let k=0;k<2;k++)lh.push({p:[s*(.8+.8*k),-.135,4.8]})}
lots(vine,mV,v).castShadow=false;const hv=[];for(let k=-3;k<4;k++)hv.push({p:[k*.4,-.063,4.105]});lots(vh,mV,hv);box(2.62,.12,.2,wood,[0,0,4.105]);box(2.68,.17,.035,brassBox,[0,-.02,4.222]);
lots(VL,mVL,vl).castShadow=false;lots(Lh,mVL,lh).castShadow=false;box(3.9,.5,1.6,stone,[0,.12,5.03]);box(3.9,.6,.05,stone,[0,.06,4.262]);box(3.9,.66,.05,stone,[0,.05,4.505]);box(3.9,.72,.06,stone,[0,.03,5.12]);for(let k=-15;k<16;k++){b2.push({p:[k*.13,-.15,4.385]});b1.push({p:[k*.13,-.16,5.24]})}lots(bd,mB,b1);lots(bf,mB,b2);
box(.74,.1,.6,stone,[0,-.15,4.81]);add(lathe([[0,0],[.075,0],[.08,.012],[.05,.03],[.045,.045],[.1,.075],[.135,.13],[.138,.17],[.115,.22],[.07,.25],[.055,.27],[.06,.285],[.085,.3],[.09,.31],[.075,.312]],40),brass,[0,-.27,4.545],[0,0,0],.98);
add(lathe([[0,-.06],[.05,-.045],[.075,0],[.066,.045],[.04,.085],[.012,.12],[0,.128]],24),std({color:lin(.16,.05,.018),roughness:.6,side:2}),[0,-.27,4.9],[0,0,0],.95);
/* leaves */
const lg=(()=>{const P=[],I=[];for(let j=0;j<12;j++)for(let i=0;i<7;i++){const a=j/11,q=-1+i/3,w=.055*Math.sin(PI*a**.72)**.85*(1-a*.25)+.0015;P.push(q*w,-.05*Math.sin(a*2.6)-.018*Math.abs(q)+.006*Math.sin(a*22)*Math.abs(q),-a*.3)}for(let j=0;j<11;j++)for(let i=0;i<6;i++){const o=j*7+i;I.push(o,o+7,o+1,o+1,o+7,o+8)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g})(),lf=[],ZT=4.2,Y=-.2;sd=77;
for(let k=0;k<9;k++){const a=2*PI*k/9+.17;lf.push({p:[.05*Math.cos(a),-.27+.05*Math.sin(a),4.86],r:[142*PI/180,0,a+PI/2],s:.86})}for(let k=0;k<27;k++)lf.push({p:[-1.3+.1*k,Y+.035+ru(-.01,.01),ZT-.02],r:[ru(-.08,.12),ru(-.13,.13),ru(-.45,.45)],s:ru(.9,1.1)});
lf.forEach(l=>l.c=lin(1,1,1).multiplyScalar(ru(.7,1.25)));lots(lg,leafM,lf);
/* garlands */
const gx=[-1.32,-.66,0,.66,1.32];for(let i=0;i<4;i++){const p=[];for(let k=0;k<30;k++){const t=k/29;p.push([gx[i]+.66*t,Y-.05,ZT-1.08*t*(1-t)])}garland(p,blk(OR,YE,4))}garland([[-1.36,Y,ZT],[1.36,Y,ZT]],blk(YE,OR,3),.07);
const tb=[];for(const[x,z]of[[-1.32,1.75],[-1.2,2.35],[1.32,1.75],[1.2,2.35],[-.66,3.42],[.66,3.42],[0,3.55]]){const y=Y-.05-(Math.abs(x)>1.3?.03:0);garland([[x,y,ZT-.05],[x,y,z+.12]],blk(OR,YE,5));garland([[x,y,z+.12],[x,y,z+.05]],()=>JA,.062);tb.push({p:[x,y,z-.055],s:1.1})}lots(gBell,brass,tb);lots(gClap,brass,tb);
/* lamps */
const lamp=lathe([[0,0],[.2,0],[.205,.012],[.19,.03],[.13,.05],[.07,.085],[.045,.12],[.035,.15],[.055,.17],[.06,.19],[.035,.21],[.024,.25],[.022,.33],[.045,.35],[.052,.37],[.045,.39],[.022,.41],[.02,.52],[.024,.6],[.05,.62],[.058,.645],[.05,.67],[.022,.69],[.02,.8],[.03,.86],[.05,.88],[.03,.9],[.028,.93],[.09,.95],[.15,.975],[.172,1],[.176,1.015],[.165,1.012],[.13,.99],[.05,.985],[.024,1],[.022,1.06],[.04,1.075],[.045,1.095],[.03,1.115],[.018,1.13],[.028,1.15],[.03,1.17],[.012,1.2],[.005,1.25],[0,1.265]],48);
for(const s of[-1,1]){const x=s*1.16,y=-1.02;add(lamp,brass,[x,y,0],[0,0,0],1.12);for(let k=0;k<5;k++){const a=-PI/2+(k-2)*2*PI/5;flame([x+.185*Math.cos(a),y+.185*Math.sin(a),1.135],1.25)}const l=new T.PointLight(lin(1,.42,.12),3.2,5,2);l.position.set(x,y-.02,1.42);W.add(l);lampL.push({l,a:rnd()*6});const r=[];for(let k=0;k<24;k++){const a=k*2*PI/23;r.push([x+.075*Math.cos(a),y+.075*Math.sin(a),.94])}garland(r,blk(OR,YE,2),.05)}
for(const[x,w,k]of[[-1.16,.8,1],[1.16,.8,1],[-.62,.4,1],[-.2,.34,.9],[.2,.34,.9],[.62,.4,1]])pool([x,-1.75,.0065],[0,0,0],[w,2.1],k);box(4.4,.62,.16,stone,[0,-.42,.08]);const dy=[];for(const x of[-.72,-.36,0,.36,.72]){dy.push({p:[x,-.6,.16]});flame([x,-.645,.195],1);pool([x,-.5,.163],[0,0,0],[.6,.5],.5)}clay.side=2;lots(lathe([[0,0],[.028,0],[.034,.006],[.055,.022],[.066,.036],[.063,.04],[.05,.028],[0,.018]],24),clay,dy);
for(let x=-4;x<5;x++)for(let y=0;y<8;y++)box(.895,.695,.1,floorM,[x*.9+(y%2?.45:0),-.95-.7*y,-.05+ru(-.0015,.0015)]);box(9,7,.02,std({color:lin(.012,.008,.006)}),[0,-3.5,-.06]);
const kt=L.load(HERE+'maps/kolam.webp');kt.encoding=T.sRGBEncoding;kt.anisotropy=8;const km=add(new T.PlaneGeometry(1.84,1.84),std({map:kt,transparent:true,roughness:.9,envMapIntensity:.6}),[0,-1.95,.004]);km.castShadow=false;
const pg=(()=>{const P=[],I=[];for(let j=0;j<5;j++)for(const x of[-1,0,1]){const t=j/4;P.push(x*.011*Math.sin(PI*(.12+.8*t)),t*.03,.006*Math.sin(3*t)+.004*x*x)}for(let j=0;j<4;j++)for(let i=0;i<2;i++){const o=j*3+i;I.push(o,o+1,o+3,o+1,o+4,o+3)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g})(),pl=[];
for(let k=0;k<300;k++){const on=k<90,x=on?ru(-1.3,1.3):(ru(-1,1)+ru(-1,1)+ru(-1,1))*.95,y=on?ru(-.7,-.15):ru(-3.2,-.78);if(!on&&Math.hypot(x,y+1.95)<.8&&rnd()<.85)continue;pl.push({p:[x,y,on?.163:.006],r:[ru(-.3,.3),ru(-.3,.3),rnd()*6.28],s:ru(.8,1.3),c:pick([OR,YE])})}lots(pg,std({roughness:.7,side:2}),pl);
for(let k=0;k<18;k++){const s=pick([-1,1]);flowerAt(new T.Matrix4().compose(new T.Vector3(s*ru(.82,1.5),ru(-1.5,-1.25),.03),new T.Quaternion().setFromEuler(new T.Euler(rnd(),rnd(),6*rnd())),new T.Vector3(.075,.075,.075)),pick([OR,YE]))}
FL.forEach(f=>{const o=lots(f.g,flowerM,f.l);o.receiveShadow=o.castShadow=false;const b=lots(new T.IcosahedronGeometry(.47,0),shadeM,f.l.map(q=>({m:q.m})));b.receiveShadow=false});
/* ---------- inside: a pillared hall leading to the wedding mandapam ---------- */
G=IN;FL.forEach(f=>f.l=[]);
const gold=std({color:lin(.78,.43,.11),metalness:1,roughness:.34,envMapIntensity:1.1}),goldV=std({color:lin(.78,.43,.11),metalness:1,roughness:.32,vertexColors:true,side:2,envMapIntensity:1.1}),mVG=rm('vine',lin(.80,.44,.115),{metalness:1,roughness:.36,envMapIntensity:1.0}),mBG=rm('band',lin(.80,.44,.115),{metalness:1,roughness:.36,envMapIntensity:1.,side:2});
const hallS=std({color:lin(.27,.20,.15),map:stone.map,normalMap:stone.normalMap,roughness:.75,envMapIntensity:.5}),marble=std({color:lin(.27,.17,.105),map:stone.map,roughness:.24,envMapIntensity:.8}),dark=std({color:lin(.045,.016,.013),roughness:.9,envMapIntensity:.4});
box(5,8.6,.1,marble,[0,4.2,-.05]);box(.2,8.6,5,hallS,[-2.05,4.2,2.4]);box(.2,8.6,5,hallS,[2.05,4.2,2.4]);box(5,8.6,.2,dark,[0,4.2,4.5]);box(4.3,.1,5,dark,[0,8.0,2.4]);
/* red carpet with a gold edge */
const cx2=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t};
const carpetT=cx2(256,256,(x,w,h)=>{x.fillStyle='#7d0f16';x.fillRect(0,0,w,h);for(let k=0;k<2600;k++){x.fillStyle=k%2?'rgba(0,0,0,.10)':'rgba(255,120,90,.06)';x.fillRect(rnd()*w,rnd()*h,2,3)}for(const s of[0,1]){x.fillStyle='#c98a35';x.fillRect(s?w-18:8,0,10,h);x.fillRect(s?w-30:27,0,3,h);for(let k=0;k<8;k++){x.beginPath();x.ellipse(s?w-42:42,16+k*32,5,10,0,0,7);x.fill()}}});carpetT.wrapT=T.RepeatWrapping;carpetT.repeat.set(1,9);
const cp=add(new T.PlaneGeometry(.96,5.3),std({map:carpetT,roughness:.95,envMapIntensity:.5}),[0,2.95,.006]);cp.castShadow=false;
/* hall pillars */
const diyaG=lathe([[0,0],[.028,0],[.034,.006],[.055,.022],[.066,.036],[.063,.04],[.05,.028],[0,.018]],20),hp=[],hb=[];for(const y of[1.9,3.45,5.0])for(const s of[-1,1]){const x=s*1.21;box(.40,.40,4.4,hallS,[x,y,2.2]);box(.52,.52,.34,hallS,[x,y,.17]);box(.48,.48,.08,gold,[x,y,.38]);box(.46,.46,.06,gold,[x,y,3.15]);hp.push({p:[x,y-.202,1.02],s:[1.5,1,1.6]},{p:[x,y-.202,1.66],s:[1.5,1,1.6]},{p:[x,y-.202,2.30],s:[1.5,1,1.6]},{p:[x,y-.202,2.90],s:[1.5,1,1.3]});for(const k of[-1.5,-.5,.5,1.5])hb.push({p:[x+k*.13,y-.262,.19]});
add(diyaG,clay,[x,y-.27,1.37],[0,0,0],1.1);flame([x,y-.32,1.405],1.2);add(gArm,brass,[x,y-.2,1.375],FACE,.8);pool([x,y-.262,1.55],FACE,[.9,1.3],.8);garland([[x-s*.245,y-.2,3.1],[x-s*.245,y-.2,1.5]],blk(OR,YE,5),.085);garland(Array.from({length:22},(_,k)=>{const a=k/21*2*PI;return[x+.27*Math.cos(a),y+.27*Math.sin(a),3.05]}),blk(YE,OR,3),.085)}
lots(vine,rm('vine',lin(.36,.27,.20),{roughness:.7}),hp).castShadow=false;lots(bd,rm('band',lin(.36,.27,.20),{roughness:.7,side:2}),hb).castShadow=false;
FL.forEach((f,i)=>{const o=lots(f.g,flowerM,f.l);o.receiveShadow=o.castShadow=false;f.l=[];f.g=marigold(LOW?7:8,i+1,4,16,.48)});
/* stage: two steps, four golden pillars, carved canopy */
box(2.7,2.1,.14,hallS,[0,6.95,.07]);box(2.4,1.8,.14,hallS,[0,7.1,.21]);box(2.72,.03,.03,gold,[0,5.9,.14]);box(2.42,.03,.03,gold,[0,6.2,.28]);
const gp=lathe([[.12,0],[.12,.05],[.09,.07],[.10,.12],[.07,.16],[.062,.2],[.075,.26],[.06,.32],[.056,.9],[.075,.95],[.08,.99],[.075,1.03],[.056,1.08],[.054,2.1],[.072,2.14],[.06,2.2],[.09,2.3],[.13,2.4],[.13,2.46]],24);
for(const y of[6.32,7.55])for(const x of[-.90,.90])add(gp,goldV,[x,y,.28],[0,0,0],1.12);
box(2.2,1.6,.10,gold,[0,6.95,3.06]);box(2.2,.06,.24,wood,[0,6.18,3.22]);const cf=[];for(let k=-3;k<3;k++)cf.push({p:[(k+.5)*.37,6.145,3.22],s:[.93,1,1.12]});lots(vh,mVG,cf).castShadow=false;box(2.3,.12,.05,gold,[0,6.16,3.36]);box(2.26,.10,.035,gold,[0,6.16,3.095]);const cb=[];for(let k=-9;k<10;k++)cb.push({p:[k*.118,6.13,3.47],s:.9});lots(bd,mBG,cb).castShadow=false;
/* silk backdrop with folds; the names are written on it */
const silk=cx2(1024,1536,(x,w,h)=>{const g=x.createRadialGradient(w/2,h*.45,60,w/2,h*.45,h*.62);g.addColorStop(0,'#8d1424');g.addColorStop(.55,'#6d0c1b');g.addColorStop(1,'#3d0610');x.fillStyle=g;x.fillRect(0,0,w,h);
x.fillStyle='#d9a04a';for(let r=0;r<17;r++)for(let c=0;c<12;c++){const X=(c+.5+(r%2?.5:0))*w/12,Y=(r+.5)*h/17,mid=Math.hypot((X-w/2)/330,(Y-h*.45)/480)<1;x.globalAlpha=mid?.10:.42;for(let k=0;k<6;k++){x.beginPath();x.ellipse(X+7*Math.cos(k*PI/3),Y+7*Math.sin(k*PI/3),6,2.8,k*PI/3,0,7);x.fill()}}
x.globalAlpha=1;for(const s of[0,1]){const b=x.createLinearGradient(s?w:0,0,s?w-74:74,0);b.addColorStop(0,'#8a5418');b.addColorStop(.5,'#e8b75f');b.addColorStop(1,'#9c641f');x.fillStyle=b;x.fillRect(s?w-74:0,0,74,h);x.fillStyle='#7a0f1c';for(let k=0;k<26;k++){x.beginPath();x.ellipse(s?w-37:37,30+k*60,13,22,0,0,7);x.fill()}x.fillStyle='#e8b75f';for(let k=0;k<52;k++){x.beginPath();const X=s?w-74:74,d=s?-1:1,Y=k*30;x.moveTo(X,Y);x.lineTo(X+d*24,Y+15);x.lineTo(X,Y+30);x.fill()}}});
const dg=new T.PlaneGeometry(1.86,2.86,120,4);{const p=dg.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),c=Math.min(1,Math.max(0,(Math.abs(x)-.42)/.35));p.setZ(i,(.006+.026*c)*Math.sin(x*46)+.012*c*Math.sin(x*19+1))}dg.computeVertexNormals()}
const dr=add(dg,std({map:silk,roughness:.52,envMapIntensity:.55,side:2}),[0,7.42,1.70],FACE);dr.castShadow=false;
/* side drapes tied back */
{const P=[],U=[],I=[],n=26,m=22;for(let j=0;j<=m;j++){const t=j/m,z=3.0-2.68*t,q=Math.exp(-(((t-.52)/.20)**2)),w=.30-.20*q;for(let i=0;i<=n;i++){const u=i/n;P.push(u*w,-.03*Math.sin(u*34)*(1-.55*q)-.02*q,z);U.push(.08+u*.3,1-t)}}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const o=j*(n+1)+i;I.push(o,o+n+1,o+1,o+1,o+n+1,o+n+2)}
const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();const cm=std({color:lin(.72,.40,.10),roughness:.45,metalness:.25,envMapIntensity:.8,side:2});for(const s of[-1,1]){const o=add(g,cm,[s*.86,6.42,0],[0,0,0],[-s,1,1]);o.castShadow=false;garland([[s*.88,6.40,1.62],[s*.74,6.36,1.58]],()=>YE,.07)}}
/* flowers of the mandapam */
const sw=[-.92,-.46,0,.46,.92];for(let i=0;i<4;i++){const p=[];for(let k=0;k<20;k++){const t=k/19;p.push([sw[i]+.46*t,6.06,3.08-.72*t*(1-t)])}garland(p,blk(OR,YE,3),.075)}garland([[-.98,6.07,3.09],[.98,6.07,3.09]],blk(YE,OR,3),.075);
const tb2=[];for(const[x,z]of[[-.92,1.35],[.92,1.35],[0,2.74]]){garland([[x,6.05,3.05],[x,6.05,z+.1]],blk(OR,YE,5),.075);garland([[x,6.05,z+.1],[x,6.05,z+.04]],()=>lin(1.3,1.25,1.1),.06);tb2.push({p:[x,6.05,z-.06],s:1})}lots(gBell,brass,tb2);
const l2=[];for(let k=0;k<19;k++)l2.push({p:[-.9+.1*k,6.09,3.07],r:[ru(-.08,.12),ru(-.13,.13),ru(-.4,.4)],s:ru(.62,.75),c:lin(1,1,1).multiplyScalar(ru(.7,1.25))});lots(lg,leafM,l2).castShadow=false;
/* two seats side by side, urli bowl, lamps */
const seatC=std({color:lin(.13,.012,.02),roughness:.6});for(const s of[-1,1]){const x=s*.27;box(.44,.34,.07,gold,[x,6.98,.42]);box(.40,.31,.06,seatC,[x,6.98,.475]);for(const a of[-1,1])for(const b of[-1,1])add(gBoss,brass,[x+a*.18,6.98+b*.13,.385],[PI,0,0],1.5)}
add(lathe([[0,0],[.12,0],[.13,.02],[.09,.045],[.17,.09],[.25,.13],[.275,.15],[.265,.152],[.2,.125],[0,.115]],36),brass,[0,5.25,.0],[0,0,0],1);const wat=add(new T.CircleGeometry(.235,32),std({color:lin(.02,.03,.03),roughness:.06,envMapIntensity:1.3}),[0,5.25,.138]);wat.castShadow=false;
for(let k=0;k<13;k++){const a=k*2.4,q=.055*Math.sqrt(k);flowerAt(new T.Matrix4().compose(new T.Vector3(q*Math.cos(a),5.25+q*Math.sin(a),.155),new T.Quaternion(),new T.Vector3(.07,.07,.07)),k%3?OR:YE)}
for(const s of[-1,1]){const x=s*.66,y=5.62;add(lamp,brass,[x,y,0],[0,0,0],.86);for(let k=0;k<5;k++){const a=-PI/2+(k-2)*2*PI/5;flame([x+.142*Math.cos(a),y+.142*Math.sin(a),.872],1.05)}
/* hanging lamps */const hx=s*.50,hy=5.35;add(gHook,brass,[hx,hy,2.62],[0,0,0],[1,1,9.2]);add(lathe([[0,0],[.02,.01],[.05,.03],[.085,.06],[.09,.07],[.05,.05],[.012,.06],[.01,.16],[.004,.18],[.004,.2]],24),brass,[hx,hy,2.44],[0,0,0],1);for(const q of[-1,0,1])flame([hx+q*.07,hy-(q?0:.075),2.505],.75)}
const d2=[];for(const x of[-.5,-.3,-.1,.1,.3,.5]){d2.push({p:[x,6.02,.14],s:.8});flame([x,5.985,.168],.8)}lots(lathe([[0,0],[.028,0],[.034,.006],[.055,.022],[.066,.036],[.063,.04],[.05,.028],[0,.018]],20),clay,d2);
for(let y=1.6;y<5;y+=.62)for(const s of[-1,1])pool([s*.74,y,.007],[0,0,0],[.5,.5],.55);
/* petals along the carpet */
const p2=[];for(let k=0;k<200;k++){const s=pick([-1,1]);p2.push({p:[s*(.5+Math.abs(ru(-1,1)*ru(0,1))*.34),ru(.3,5.7),.012],r:[ru(-.3,.3),ru(-.3,.3),rnd()*6.28],s:ru(.8,1.3),c:pick([OR,YE])})}lots(pg,std({roughness:.7,side:2,emissive:lin(.05,.018,.001)}),p2).castShadow=false;
FL.forEach(f=>{const o=lots(f.g,flowerM,f.l);o.receiveShadow=false;o.castShadow=false});
/* names: each line is its own small picture, so each can glow in gently */
await Promise.race([Promise.all(['80px "Pinyon Script"','40px Marcellus','80px "Sree Krushnadevaraya"','40px "Tiro Telugu"'].map(q=>document.fonts.load(q,q.includes('Telugu')||q.includes('Sree')?'అర్జున్':'Arjun'))),new Promise(r=>setTimeout(r,3500))]).catch(()=>{});plate();
const LY=[[2.62,.17],[2.24,.46],[1.925,.24],[1.60,.46],[1.26,.17]];for(const[z,h]of LY){const c=document.createElement('canvas');c.width=1024;c.height=Math.round(1024*h/1.26);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(1.26,h),new T.MeshBasicMaterial({map:t,transparent:true,opacity:0,toneMapped:false,depthWrite:false}));m.rotation.x=PI/2;m.position.set(0,7.33,z);m.renderOrder=5;IN.add(m);{const i=lines.length;lineIn(m.material,()=>Math.min(1,Math.max(0,(f-(222+i*13))/38)))}lines.push({m,c,t,z})}
writeNames=()=>{const near2=WORDS[lang][2]?0:1;lines.forEach((l,i)=>{l.z0??=l.z;l.m.position.z=l.z=l.z0+near2*[-.09,-.09,0,.09,.09][i]});   /* no middle word: bring the lines together */
let fit=[];const draw=cap=>lines.forEach(({c,t},i)=>{const x=c.getContext('2d'),w=c.width,h=c.height,te=lang=='te',big=i==1||i==3,str=WORDS[lang][i];x.clearRect(0,0,w,h);x.textAlign='center';x.textBaseline='middle';let z=big?(te?275:250):i==2?(str.length>1?88:135):(te?58:62);const ft=()=>x.font=big?(te?`${z}px "Sree Krushnadevaraya","Kohinoor Telugu",serif`:`${z}px "Pinyon Script","Snell Roundhand",cursive`):i==2?`${z}px Marcellus,Georgia,serif`:te?`${z}px "Tiro Telugu","Kohinoor Telugu",serif`:`${z}px Marcellus,Georgia,serif`;if(big&&cap)z=Math.min(z,cap);ft();while(x.measureText(str).width>w*.93){z-=2;ft()}if(big)fit.push(z);
const y=h*(te&&big?.56:.53),g=x.createLinearGradient(0,y-z*.45,0,y+z*.45);g.addColorStop(0,'#fff3c9');g.addColorStop(.45,'#ffd886');g.addColorStop(.62,'#f0b250');g.addColorStop(1,'#ffe6a6');x.shadowColor='rgba(40,0,4,.95)';x.shadowBlur=16;x.shadowOffsetY=5;x.fillStyle=g;x.fillText(str,w/2,y);x.shadowColor='transparent';if(big){x.lineWidth=2.2;x.strokeStyle=g;x.strokeText(str,w/2,y)}x.fillText(str,w/2,y);t.needsUpdate=true});draw();const lo=Math.min(...fit),hi=Math.max(...fit);if(hi>lo*1.2)draw(lo*1.2)};   /* a long and a short name stay close in size */
writeNames();
G=OUT;
/* light */
const spot=(c,I,p,to,ang,sz)=>{const l=new T.SpotLight(c,I,0,ang,.6,2);l.position.set(...p);l.target.position.set(...to);W.add(l,l.target);if(sz){l.castShadow=true;l.shadow.mapSize.set(sz,sz);l.shadow.bias=-.0004;l.shadow.normalBias=.03;l.shadow.radius=4;l.shadow.camera.near=1;l.shadow.camera.far=16}return l};
keySpot=spot(lin(1,.70,.42),140,[-3.2,-4.2,5.6],[0,0,2.4],.62,LOW?1024:2048);spotIn=spot(lin(1,.62,.28),0,[0,3.2,3.7],[0,-1.5,0],.6,LOW?512:1024);ptIn=new T.PointLight(lin(1,.62,.30),9,6.5,2);ptIn.position.set(0,5.5,2.35);W.add(ptIn);scene.add(new T.HemisphereLight(lin(.52,.46,.52),lin(.42,.22,.11),.62));
R.shadowMap.autoUpdate=false;
reset();size();OUT.visible=IN.visible=true;spotIn.intensity=1;lines.forEach(l=>l.m.material.opacity=1);R.shadowMap.needsUpdate=true;R.render(scene,cam);pose();ready=true;document.getElementById('wait').remove();requestAnimationFrame(loop)})();
/* movement: same timing as the Blender test */
const fps=24,F0=20,F1=116,N=138,MAX=84*PI/180,sm=t=>t*t*t*(t*(6*t-15)+10),ang=f=>MAX*sm(Math.min(Math.max((f-F0)/(F1-F0),0),1)**1.12);
let f=1,playing=false,last=0,clock=0;
/* near: 0 at the names, 1 when scrolling has brought the guest right up to the silk */
let near=0,nearTo=0;const WALK=246,END=330,ss=t=>{t=Math.min(Math.max(t,0),1);return t*t*(3-2*t)};
function reset(){f=1;playing=false;near=nearTo=0;bells.forEach(b=>b.u=b.w=b.q=b.v=0);pose()}
function pose(){const a=ang(f);doors.forEach(d=>d.e.rotation.z=-d.s*a);bells.forEach(b=>{b.p.rotation.set(-b.u,-b.s*b.q,0,'ZYX')});spotIn.intensity=42*ss((f-F0)/30)*(1-ss((f-150)/60));
const t=ss((f-30)/(WALK-30)),deep=ss(near),y=-10.6+11.35*t+4.35*deep;cam.position.set(0,2.05-.27*t-.05*deep,-y);cam.lookAt(0,2.22-.36*t,-y-10);OUT.visible=y<.1;IN.visible=f>F0-1;keySpot.intensity=140*(1-ss((y+2.6)/2.2));if(y<.3)R.shadowMap.needsUpdate=true;
lines.forEach((l,i)=>{const k=ss((f-(222+i*13))/26);l.m.material.opacity=ss((f-(222+i*13))/6)*(1-ss(near/.42));l.m.position.z=l.z-.05*(1-k)});
const cl=document.getElementById('c');cl.setAttribute('aria-label',f<2?'Tap to open the doors':WORDS[lang].join(' '))}
function physics(df){const n=Math.max(1,Math.ceil(df*12)),h=df/n,dt=h/fps,G=9.8/.24;for(let i=0;i<n;i++){f+=h;const A=(ang(f+.5)-2*ang(f)+ang(f-.5))*(fps/.5)**2,V=(ang(f+.5)-ang(f-.5))*fps;for(const b of bells){b.w+=(-G*b.k*Math.sin(b.u)-1.1*b.w+b.r*A/.24*1.6)*dt;b.u+=b.w*dt;b.v+=(-G*b.k*Math.sin(b.q)-1.1*b.v+b.r*V*V/.24*1.6)*dt;b.q+=b.v*dt;if(b.u<-.05){b.u=-.05;b.w*=-.35}}}}
function fire(c){for(const m of flames){const k=.5*Math.sin(c*13+m.a)+.3*Math.sin(c*30+m.b)+.2*Math.sin(c*50+m.a*2),w=OUT===m.g.parent?.16*Math.exp(-(((f-62)/24)**2))*(playing?1:0):0;m.g.scale.set(1,1,1+.13*k);m.g.rotation.set(.06*Math.sin(c*11+m.b)+w,.07*k,0);m.h.scale.setScalar(.42*m.s*(1+.08*k))}for(const m of lampL)m.l.intensity=3.2*(1+.07*Math.sin(c*13+m.a)+.03*Math.sin(c*31+m.a*3))}
const FULL=Math.min(devicePixelRatio||1,LOW?1.5:2);let dpr=FULL,moveDpr=FULL;
function size(){const s=document.getElementById('s'),rec=Q.has('rec'),w=rec?(+Q.get('w')||540):s.clientWidth,h=rec?(+Q.get('h')||960):s.clientHeight;R.setPixelRatio(rec?1:dpr);R.setSize(w,h,false);cam.aspect=w/h;cam.fov=w/h<.5625?2*Math.atan(Math.tan(16.2*PI/180)*.5625/(w/h)*.93)*180/PI:32.4;cam.updateProjectionMatrix()}addEventListener('resize',()=>ready&&size());
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,stage=$('s');
const arrive=()=>stage.classList.add('on'),go=()=>{if(!ready||f>1.01)return;if(calm){f=END;pose();arrive()}else playing=true};cv.onclick=go;cv.onkeydown=e=>(e.key=='Enter'||e.key==' ')&&(e.preventDefault(),go());
window.stats=()=>({tris:R.info.render.triangles,calls:R.info.render.calls,dpr,low:LOW,f});
let slow=0,cnt=0,skip=0;
function loop(t){if(Q.has('rec'))return;requestAnimationFrame(loop);const raw=t-last,gliding=Math.abs(nearTo-near)>.0008,moving=playing&&f<END||gliding;if(near>.995&&!gliding){last=t;return}   /* the silk covers everything: nothing to draw */
if(!moving&&raw<30)return;last=t;const d=Math.min(.05,raw/1000);clock+=d;
if(moving){if(raw<200){cnt++;if(raw>27)slow++;if(cnt>=24){if(slow>14&&dpr>1){moveDpr=dpr=Math.max(1,dpr-.35);size()}cnt=slow=0}}if(playing&&f<END)physics(d*fps);near=gliding?near+(nearTo-near)*Math.min(1,d*9):nearTo;$('silk').style.opacity=ss((near-.5)/.42);pose();if(f>=END-24)arrive()}
const want=moving?moveDpr:FULL;if(Math.abs(want-dpr)>.01){dpr=want;size()}   /* full sharpness whenever nothing is moving */
fire(clock);R.render(scene,cam)}
/* ?rec : draw the same 138 pictures one by one and hand them to the local helper */
window.record=async()=>{const t0=performance.now();let draw=0;reset();playing=true;for(let i=1;i<=END;i++){if(i>1)physics(1);pose();fire(i/fps);const a=performance.now();R.render(scene,cam);R.getContext().finish();draw+=performance.now()-a;const b=await new Promise(r=>cv.toBlob(r,'image/png'));await fetch('/save/'+String(i).padStart(4,'0'),{method:'POST',body:b})}return{draw_ms_total:draw,per:draw/END,all:performance.now()-t0}};
window.shot=async(i,n)=>{reset();playing=true;while(f<i-.01)physics(1);pose();fire(f/fps);R.render(scene,cam);const b=await new Promise(r=>cv.toBlob(r,'image/png'));await fetch('/save/'+n,{method:'POST',body:b})};
const GALLERY='wide';
const TEXT='write';
