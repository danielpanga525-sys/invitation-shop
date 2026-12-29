/* Royal Envelope: drawn live by this code. The guest looks down on a table: x right, y up the screen, z towards the guest. */
let lang='en';try{if(localStorage.getItem('invite-lang')=='te')lang='te'}catch{}if(new URLSearchParams(location.search).has('te'))lang='te';
Object.assign(EVENT.en,{again:'Open the envelope again'});Object.assign(EVENT.te,{again:'మళ్ళీ కవరు తెరవండి'});
const WORDS={en:EVENT.en.names,te:EVENT.te.names},HINT={en:['Press the seal','Pull the card up'],te:['ముద్రను నొక్కండి','కార్డును పైకి లాగండి']};
const T=THREE,Q=new URLSearchParams(location.search),PI=Math.PI,$=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,stage=$('s');T.ColorManagement.legacyMode=false;
let sd=9;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},ru=(a,b)=>a+(b-a)*rnd(),mix=(a,b,t)=>a+(b-a)*t,cl=t=>Math.min(1,Math.max(0,t)),ss=t=>{t=cl(t);return t*t*(3-2*t)};
const LOW=Q.has('low')||(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4;
const cv=$('c'),R=new T.WebGLRenderer({canvas:cv,antialias:true,preserveDrawingBuffer:Q.has('rec')});R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1;R.physicallyCorrectLights=true;R.shadowMap.enabled=true;R.shadowMap.type=T.VSMShadowMap;
const scene=new T.Scene(),cam=new T.PerspectiveCamera(30,.5,.3,40),C=c=>new T.Color(c),V=(x,y,z)=>new T.Vector3(x,y,z);
/* room light: a tall window on the upper left, a dim room around it, so gold has something to reflect */
{const s=new T.Scene();s.background=new T.Color(.36,.31,.26);const p=(c,w,h,x,y,z)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(...c),side:2,toneMapped:false}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
for(const a of[-.6,.6])for(const b of[-.8,.8])p([9,8,6.7],1.05,1.4,-3.4+a,3+b,3.4+a*.6);p([2.2,2,1.8],3,3,1,2,6);p([.9,.95,1.05],2,4,5,-1,3);p([.10,.07,.05],5,2.4,0,-4.5,3);scene.environment=new T.PMREMGenerator(R).fromScene(s,.02).texture}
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

/* ---- table: raw silk with soft slubs ---- */
{const g=new T.PlaneGeometry(9,13,90,130),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),d=Math.exp(-((Math.max(0,Math.abs(x)-1.1)+Math.max(0,Math.abs(y)-1.8))**2)*-0)*1,k=cl((Math.max(Math.abs(x)-1.0,Math.abs(y)-1.65))/.5);p.setZ(i,-.03+k*(.030*Math.sin(x*2.1+y*1.3+.6)+.020*Math.sin(x*4.3-y*2.2)))}g.computeVertexNormals();
const w=canvas(512,512,(x,n)=>{x.fillStyle='#808080';x.fillRect(0,0,n,n);for(let i=0;i<n;i+=3){x.fillStyle=`rgba(${rnd()<.5?'40,40,40':'215,215,215'},${ru(.05,.28)})`;x.fillRect(0,i,n,ru(1,2.4))}for(let i=0;i<n;i+=3){x.fillStyle=`rgba(${rnd()<.5?'60,60,60':'200,200,200'},${ru(.04,.16)})`;x.fillRect(i,0,1.4,n)}for(let i=0;i<150;i++){x.fillStyle=`rgba(245,245,245,${ru(.12,.4)})`;x.beginPath();x.ellipse(rnd()*n,rnd()*n,ru(12,60),ru(.7,1.7),0,0,7);x.fill()}});
const col=canvas(512,512,(x,n)=>{x.fillStyle='#d3bfa3';x.fillRect(0,0,n,n);x.globalAlpha=.22;x.globalCompositeOperation='overlay';x.drawImage(w.c,0,0)},1);wrap(w.t,4.2,6);wrap(col.t,4.2,6);add(g,phy({map:col.t,bumpMap:w.t,bumpScale:.004,roughness:.62,sheen:.5,sheenRoughness:.45,sheenColor:C('#fff1dc')})).castShadow=false}

/* ---- envelope ---- */
const EW=1,EH=1.55,GREEN='#1d4536',env=new T.Group;scene.add(env);
const tone=canvas(512,512,(x,n)=>{x.fillStyle=GREEN;x.fillRect(0,0,n,n);buttis(x,n,'rgba(120,170,140,.30)',2.6,1.35)},1),em=canvas(512,512,(x,n)=>{x.fillStyle='#707070';x.fillRect(0,0,n,n);x.globalAlpha=.55;x.globalCompositeOperation='overlay';x.drawImage(fibre.image,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.filter='blur(1.2px)';buttis(x,n,'#c8c8c8',4,1.35)});for(const q of[tone,em])wrap(q.t,1.45,1.45);
const paper=std({map:tone.t,bumpMap:em.t,bumpScale:.006,roughness:.78,envMapIntensity:.9}),inner=std({color:C('#17382c'),roughness:.9,side:2});
const soft=(P,r)=>{const s=new T.Shape,n=P.length;for(let i=0;i<n;i++){const a=P[(i+n-1)%n],b=P[i],c=P[(i+1)%n],k=b[2]??r,u=Math.hypot(a[0]-b[0],a[1]-b[1]),v=Math.hypot(c[0]-b[0],c[1]-b[1]),p=[b[0]+(a[0]-b[0])/u*k,b[1]+(a[1]-b[1])/u*k],q=[b[0]+(c[0]-b[0])/v*k,b[1]+(c[1]-b[1])/v*k];i?s.lineTo(...p):s.moveTo(...p);s.quadraticCurveTo(b[0],b[1],...q)}s.closePath();return s};
const sheet=(P,r,d,b)=>new T.ExtrudeGeometry(soft(P,r),{depth:d,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:14});
add(sheet([[-EW,-EH],[EW,-EH],[EW,EH],[-EW,EH]],.03,.006,.003),paper,[0,0,.003],[0,0,0],1,env);
add(new T.PlaneGeometry(EW*2-.03,EH*2-.03),inner,[0,0,.0135],[0,0,0],1,env);
for(const s of[-1,1])add(sheet([[s*EW,s*-EH],[s*EW,s*EH],[s*-.05,0,.22]].map(p=>p),.03,.004,.003),paper,[0,-.02,.062],[0,0,0],1,env);
add(sheet([[-EW,-EH],[EW,-EH],[0,.30,.24]],.03,.005,.004),paper,[0,0,.075],[0,0,0],1,env);
/* soft shade where one fold lies on another */
const fold=(pts,z,a)=>{const t=canvas(512,794,(x,w,h)=>{const q=([X,Y])=>[(X/EW*.5+.5)*w,(.5-Y/EH*.5)*h];x.filter='blur(7px)';x.fillStyle=`rgba(4,16,10,${a})`;x.beginPath();pts.forEach((p,i)=>x[i?'lineTo':'moveTo'](...q(p)));x.fill()}).t,o=add(new T.PlaneGeometry(EW*2-.01,EH*2-.01),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}),[0,0,z],[0,0,0],1,env);o.castShadow=o.receiveShadow=false;return o};
fold([[-EW,-EH],[EW,-EH],[.06,.27],[-.06,.27]],.0703,.62);const flapS=fold([[-EW,EH],[EW,EH],[.13,-.19],[-.07,-.19]],.0862,.72);
{const t=canvas(256,384,(x,w,h)=>{x.filter='blur(17px)';x.fillStyle='rgba(44,26,14,.72)';x.fillRect(38,38,w-76,h-76)}).t;const o=add(new T.PlaneGeometry(2.62,3.94),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}),[.045,-.05,.0005]);o.castShadow=o.receiveShadow=false}

/* the flap bends like paper: each row of the sheet has its own angle */
const FL=1.72,FN=40,FM=24,HZ=.090,HB=.012,row=j=>j<=6?.07*j/6:.07+(FL-.07)*(j-6)/(FN-6),half=s=>Math.min(EW*(1-s/1.88)-(s<.03?.03*(1-Math.sqrt(1-(1-s/.03)**2)):0),Math.sqrt(Math.max(0,.22*.22-Math.max(0,s-FL+.22)**2))+(s<FL-.22?9:0));
const lineC=canvas(1024,1024,(x,n)=>{x.fillStyle='#1b4334';x.fillRect(0,0,n,n);const L=(f)=>{x.strokeStyle=f;x.fillStyle=f;x.lineWidth=5;for(let j=-1;j<5;j++)for(let i=-1;i<5;i++){const X=(i+(j%2?.5:0))*n/4,Y=j*n/4+n*.16;lotus(x,X,Y,1.55);x.beginPath();x.moveTo(X-n/8,Y-n*.115);x.quadraticCurveTo(X-n*.03,Y-n*.14,X,Y-n*.235);x.quadraticCurveTo(X+n*.03,Y-n*.14,X+n/8,Y-n*.115);x.stroke()}};L('#d6a653')},1);
const lineK=canvas(1024,1024,(x,n)=>{x.drawImage(lineC.c,0,0);const d=x.getImageData(0,0,n,n);for(let i=0;i<d.data.length;i+=4){const k=cl((d.data[i]-27)/170);d.data[i]=0;d.data[i+1]=mix(215,72,k);d.data[i+2]=k*255}x.putImageData(d,0,0)});for(const q of[lineC,lineK])wrap(q.t,.62,-.62);
const liner=std({map:lineC.t,metalnessMap:lineK.t,roughnessMap:lineK.t,metalness:1,roughness:1,side:T.BackSide,envMapIntensity:1.2}),paperF=paper.clone();paperF.side=T.FrontSide;
const flapG=new T.BufferGeometry,flapI=gridI(FM+1,FN+1);{const n=(FM+1)*(FN+1),u=new Float32Array(n*2);flapG.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));let k=0;for(let j=0;j<=FN;j++){const s=row(j);for(let i=0;i<=FM;i++){u[k++]=(i/FM*2-1)*half(s);u[k++]=EH-s}}flapG.setAttribute('uv',new T.BufferAttribute(u,2));flapG.setIndex(flapI.reverse())}
const flapA=add(flapG,paperF,[0,0,0],[0,0,0],1,env),flapB=add(flapG,liner,[0,0,0],[0,0,0],1,env);flapA.frustumCulled=flapB.frustumCulled=false;flapB.castShadow=false;
{const g=new T.BufferGeometry,I=[],n=FM+1;g.setAttribute('position',flapG.attributes.position);for(let j=0;j<FN;j++)I.push(j*n,j*n+n,j*n+FM,j*n+n+FM);for(let i=0;i<FM;i++)I.push(FN*n+i,FN*n+i+1);g.setIndex(I);const o=new T.LineSegments(g,new T.LineBasicMaterial({color:C('#6d9a80')}));o.frustumCulled=false;env.add(o)}
const seat={y:0,z:0,a:0},SEAL=1.50;
const bend=(A,lag,shut)=>{const p=flapG.attributes.position;let y=EH,z=HB,o=0,n=0;for(let j=0;j<=FN;j++){const s=row(j),ds=s-o,a=A-lag*Math.sin(cl(s/(SEAL-SR))*PI/2);y-=Math.cos(a)*ds;z+=Math.sin(a)*ds;const w=half(s),Z=Math.max(HB,z)+(HZ-HB)*shut*ss(s/.07);for(let i=0;i<=FM;i++)p.setXYZ(n++,(i/FM*2-1)*w,y,Z);if(o<=SEAL&&s>=SEAL){seat.y=y;seat.z=Z;seat.a=a}o=s}p.needsUpdate=true;flapG.computeVertexNormals()};

/* ---- wax seal: a real relief, pressed with the couple's initials ---- */
const first=s=>{s=s.replace(/^(the|sri|smt|dr)\.?\s+/i,'').trim();return typeof Intl!='undefined'&&Intl.Segmenter?[...new Intl.Segmenter(lang).segment(s)][0].segment:[...s][0]};
const wax=phy({color:C('#b98a42'),metalness:.62,roughness:.36,clearcoat:.35,clearcoatRoughness:.22,side:2,envMapIntensity:1.15}),SR=.30,up=new T.Group,low=new T.Group;env.add(up,low);const press=canvas(320,320);
const crack=x=>.012*Math.sin(x*31+1)+.017*Math.sin(x*67)+.008*Math.sin(x*141+2)-.02*x;
const edge=a=>1+.035*Math.sin(a*3+.7)+.022*Math.sin(a*5+2.1)+.012*Math.sin(a*11);
function stamp(){const w=WORDS[lang],two=!!w[2]&&CLIENT.en.names[2]=='&',te=lang=='te',a=two?[first(w[1]),first(w[3])]:[first(w[1])],x=press.x,n=320;x.setTransform(1,0,0,1,0,0);x.filter='none';x.fillStyle='#000';x.fillRect(0,0,n,n);x.filter='blur(1.6px)';x.strokeStyle=x.fillStyle='#fff';x.lineWidth=3.5;x.beginPath();x.arc(160,160,103,0,7);x.stroke();for(let i=0;i<48;i++){x.beginPath();x.arc(160+94*Math.cos(i*PI/24),160+94*Math.sin(i*PI/24),1.9,0,7);x.fill()}
 x.textAlign='center';x.textBaseline='alphabetic';let s=two?(te?74:96):(te?110:140);const ft=()=>x.font=te?`${s}px "Tiro Telugu","Kohinoor Telugu",serif`:`${s}px Rosarivo,Georgia,serif`;ft();const mw=Math.max(...a.map(q=>x.measureText(q).width)),lim=two?66:130;if(mw>lim){s*=lim/mw;ft()}const Y=160+s*(te?.22:.33);if(two){x.fillText(a[0],117,Y-4);x.fillText(a[1],203,Y-4);x.save();x.translate(160,212);x.lineWidth=3;x.scale(.62,.62);x.lineWidth=4;lotus(x,0,10,.8);x.restore();x.fillRect(158.7,112,2.6,58)}else x.fillText(a[0],160,Y);
 const d=x.getImageData(0,0,n,n).data,at=(u,v)=>{const X=cl(u*.5+.5)*(n-2),Y=cl(.5-v*.5)*(n-2),i=X|0,j=Y|0,p=X-i,q=Y-j,g=(k,l)=>d[(l*n+k)*4]/255;return mix(mix(g(i,j),g(i+1,j),p),mix(g(i,j+1),g(i+1,j+1),p),q)};
 const NR=LOW?56:84,NA=LOW?170:250,P=[],I=[[],[]];for(let j=0;j<=NR;j++)for(let i=0;i<NA;i++){const t=i/NA*2*PI,q=j/NR,r=q*SR*(q>.72?mix(1,edge(t),(q-.72)/.28):1),X=r*Math.cos(t),Y=r*Math.sin(t);let h;if(q<.74)h=.030+.0125*at(X/SR,Y/SR);else{const k=(q-.74)/.26;h=k<.12?mix(.030,.046,ss(k/.12)):.052*Math.sqrt(Math.max(0,1-((k-.34)/.66)**2))+.001;if(k<.34&&k>=.12)h=mix(.046,.053,ss((k-.12)/.22))}P.push(X,Y,h+.0012*Math.sin(X*60+Y*31)*Math.sin(Y*47))}
 for(let j=0;j<NR;j++)for(let i=0;i<NA;i++){const a=j*NA+i,b=j*NA+(i+1)%NA,c=a+NA,e=b+NA,cx=(P[a*3]+P[e*3])/2,cy=(P[a*3+1]+P[e*3+1])/2;I[cy>crack(cx)?0:1].push(a,c,b,b,c,e)}
 [up,low].forEach((g,k)=>{g.clear();const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(P,3));q.setIndex([...I[0],...I[1]]);q.computeVertexNormals();q.setIndex(I[k]);add(q,wax,[0,0,0],[0,0,0],1,g)})}
const bits=Array.from({length:16},()=>{const r=ru(.006,.017),x=ru(-.26,.26),o=add(new T.IcosahedronGeometry(1,0),wax,[0,0,0],[0,0,0],[r,r*ru(.6,1),r*.6],env);return{o,x,y:crack(x),vx:ru(-.55,.55),vy:ru(-.75,.2),vz:ru(.7,1.7),q:ru(3,9)}});

/* ---- the card: thick cotton paper, green ink, raised gold ---- */
const CW=.90,CH=1.44,card=new T.Group;scene.add(card);const TW=LOW?768:1152,TH=Math.round(TW*CH/CW),K=TW/1152,cm=canvas(TW,TH,null,1),ck=canvas(TW,TH),cb=canvas(TW,TH);
const face=new T.PlaneGeometry(CW*2-.008,CH*2-.008);add(sheet([[-CW,-CH],[CW,-CH],[CW,CH],[-CW,CH]],.022,.010,.004),std({color:C('#f3eadb'),roughness:.9}),[0,0,0],[0,0,0],1,card);
add(face,std({map:cm.t,metalnessMap:ck.t,roughnessMap:ck.t,bumpMap:cb.t,bumpScale:.007,metalness:1,roughness:1,envMapIntensity:1.12}),[0,0,.0143],[0,0,0],1,card).castShadow=false;
const writeNames=()=>{const te=lang=='te',w=WORDS[lang],gold='#c4994f',ink='#1d4536',H=1152*CH/CW,mid=H/2;
 const body=(x,g,i,mode)=>{x.strokeStyle=g;x.fillStyle=g;x.lineJoin='round';if(mode!='ink'){x.lineWidth=5;const fr=(m,r)=>{x.beginPath();const a=m,b=m,c=1152-m,d=H-m;x.moveTo(a+r,b);x.lineTo(c-r,b);x.quadraticCurveTo(c-r,b+r,c,b+r);x.lineTo(c,d-r);x.quadraticCurveTo(c-r,d-r,c-r,d);x.lineTo(a+r,d);x.quadraticCurveTo(a+r,d-r,a,d-r);x.lineTo(a,b+r);x.quadraticCurveTo(a+r,b+r,a+r,b);x.closePath();x.stroke()};fr(56,74);x.lineWidth=2.4;fr(74,74);x.lineWidth=4.2;lotus(x,576,372,2.5);x.lineWidth=3;for(const s of[-1,1]){x.beginPath();x.moveTo(576+s*60,H-330);x.lineTo(576+s*215,H-330);x.stroke();x.beginPath();x.arc(576+s*228,H-330,5,0,7);x.fill()}x.lineWidth=3.4;lotus(x,576,H-318,.8)}
 x.textAlign='center';x.textBaseline='alphabetic';const two=w[2]?0:1,Y=two?[mid-250,mid-40,mid,mid+140,mid+320]:[mid-352,mid-140,mid-4,mid+168,mid+348];w.forEach((q,k)=>{if(!q)return;const big=k==1||k==3;if((mode=='ink')==(big||k==2)&&mode!='all')return;let s=big?(te?150:172):k==2?(te?84:96):(te?46:47);const ft=()=>x.font=te&&k!=2?`${s}px "Tiro Telugu","Kohinoor Telugu",serif`:`${k==2?'italic ':''}${s}px Rosarivo,Georgia,serif`;ft();const m=x.measureText(q).width,mx=big?880:820;if(m>mx){s*=mx/m;ft()}x.fillText(q,576,Y[k])})};
 const run=(q,bg,f)=>{const x=q.x;x.setTransform(1,0,0,1,0,0);x.filter='none';x.fillStyle=bg;x.fillRect(0,0,TW,TH);x.setTransform(K,0,0,K,0,0);f(x);q.t.needsUpdate=true};
 run(cm,'#f5eddf',x=>{x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=.10;x.globalCompositeOperation='multiply';x.drawImage(fibre.image,0,0,TW,TW);x.drawImage(fibre.image,0,TW,TW,TW);x.restore();body(x,gold,0,'gold');body(x,ink,0,'ink')});
 run(ck,'rgb(0,226,0)',x=>body(x,'rgb(0,74,255)',0,'gold'));
 run(cb,'#5a5a5a',x=>{x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=.4;x.globalCompositeOperation='overlay';x.drawImage(fibre.image,0,0,TW,TW);x.drawImage(fibre.image,0,TW,TW,TW);x.restore();x.filter=`blur(${1.7*K}px)`;body(x,'#f0f0f0',0,'gold');body(x,'#303030',0,'ink');x.filter='none'})};

/* ---- jasmine and brass ---- */
{const wh=std({color:C('#fffaf0'),roughness:.62,side:2}),gr=std({color:C('#8fa35f'),roughness:.7}),pg=(()=>{const P=[],n=7;for(let j=0;j<n;j++){const v=j/(n-1),w=.30*Math.sin(PI*Math.min(1,v*.92+.05))**.75;for(const u of[-1,-.4,.4,1])P.push(u*w,v,.16*Math.sin(v*PI*.8)-.10*u*u*(1-v)+.06*v)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(gridI(4,n));g.computeVertexNormals();return g})(),L=[],B=[],G=[],q=new T.Quaternion,m=(p,qq,s)=>new T.Matrix4().compose(p,qq,s),
flower=(p,n,s,open)=>{const base=new T.Quaternion().setFromUnitVectors(V(0,0,1),n.clone().normalize());for(let k=0;k<6;k++){const r=base.clone().multiply(new T.Quaternion().setFromEuler(new T.Euler(0,0,k*PI/3+ru(-.1,.1)))).multiply(new T.Quaternion().setFromEuler(new T.Euler(mix(1.15,.16,open)+ru(-.08,.08),0,0)));L.push(m(p,r,V(s,s,s)))}for(let k=0;k<4;k++){const r=base.clone().multiply(new T.Quaternion().setFromEuler(new T.Euler(0,0,k*PI/2+.4))).multiply(new T.Quaternion().setFromEuler(new T.Euler(mix(1.3,.75,open),0,0)));L.push(m(p.clone().addScaledVector(n,.02),r,V(s*.62,s*.62,s*.62)))}},
bud=(p,d,s)=>{const r=new T.Quaternion().setFromUnitVectors(V(0,0,1),d.clone().normalize());B.push(m(p,r,V(s*.30,s*.30,s*.62)));G.push(m(p.clone().addScaledVector(d,-s*.72),r,V(s*.12,s*.12,s*.34)))};
const strand=(pts,n)=>{const c=new T.CatmullRomCurve3(pts.map(p=>V(...p)));for(let i=0;i<n;i++){const p=c.getPointAt(i/(n-1)),t=c.getTangentAt(i/(n-1)),side=V(-t.y,t.x,0);for(const k of[-1,0,1]){const a=k*1.0+ru(-.3,.3),d=side.clone().multiplyScalar(Math.sin(a)).add(V(0,0,Math.cos(a))),o=p.clone().addScaledVector(d,.045);rnd()<.62?flower(o,d.add(V(ru(-.3,.3),ru(-.3,.3),0)).normalize(),ru(.062,.082),ru(.55,1)):bud(o.addScaledVector(d,.02),d,ru(.06,.08))}}};
strand([[-1.75,2.75,.05],[-1.05,2.30,.05],[-.35,2.42,.05],[.5,2.18,.05],[1.7,2.72,.05]],LOW?30:44);strand([[1.75,-1.05,.05],[1.28,-1.55,.05],[1.18,-2.1,.05],[.55,-2.42,.05],[.1,-3.2,.05]],LOW?24:36);
for(const[x,y]of[[-1.12,-1.86],[-.62,-2.12],[-1.02,1.98]]){flower(V(x,y,.03),V(ru(-.3,.3),ru(-.3,.3),1).normalize(),.085,1)}bud(V(-.86,-1.98,.03),V(.7,.5,.12),.08);bud(V(-1.18,-2.15,.03),V(-.4,.8,.1),.075);
const inst=(g,mt,A)=>{const o=new T.InstancedMesh(g,mt,A.length);A.forEach((a,i)=>o.setMatrixAt(i,a));o.castShadow=o.receiveShadow=true;o.frustumCulled=false;scene.add(o)};const S=new T.SphereGeometry(1,12,9);inst(pg,wh,L);inst(S,wh,B);inst(S,gr,G);
/* kumkum in a small brass bowl */
const brass=std({color:C('#c08f45'),metalness:1,roughness:.24}),bx=-1.02,by=-2.72;add(lathe([[0,.02],[.17,.02],[.18,.0],[.20,.0],[.21,.025],[.19,.05],[.27,.11],[.335,.19],[.36,.27],[.375,.285],[.36,.295],[.34,.28],[.31,.20],[.22,.12],[0,.10]],72),brass,[bx,by,-.02]);const kg=new T.CircleGeometry(.335,60);const kum=new T.SphereGeometry(.34,48,20,0,2*PI,0,PI/2);kum.rotateX(PI/2);add(kum,std({color:C('#a31621'),roughness:1,bumpMap:fibre,bumpScale:.02}),[bx,by,.215],[0,0,0],[.99,.99,.33])}

/* ---- light ---- */
const key=new T.DirectionalLight(new T.Color(1,.92,.80),2.5);key.position.set(-3.4,3.6,5.2);key.target.position.set(0,.4,0);key.castShadow=true;key.shadow.mapSize.setScalar(LOW?1024:2048);Object.assign(key.shadow.camera,{left:-2.9,right:2.9,top:3.9,bottom:-3.6,near:1,far:14});key.shadow.radius=LOW?3:5;key.shadow.blurSamples=LOW?8:16;key.shadow.bias=-.0005;key.shadow.normalBias=.008;scene.add(key,key.target);

/* ---- movement: 1-96 seal and flap, 96-146 the guest pulls the card, then it comes up to the guest ---- */
const fps=24,WAIT=96,OUT=146,END=216;let f=1,playing=false,last=0,clock=0,near=0,nearTo=0,ready=false,drag=null,sx=0,sy=0,tx=0,ty=0;
const plate=()=>{stamp();$('tap').textContent=HINT[lang][f<WAIT-1?0:1]};
function pose(){const c=clock,o=cl((f-15)/66),op=o*o*(3-2*o),A=op*(PI-.032);bend(A,.62*Math.sin(op*PI)*(1-.25*op),1-ss(op*1.3));flapS.material.opacity=1-ss(op*5);
 const pr=ss((f-1)/4)*(1-ss((f-6)/4)),ck=ss((f-6)/3),gap=.0035*ck;{const k=.002-.012*pr;up.position.set(0,seat.y+gap*Math.cos(seat.a)-k*Math.sin(seat.a),seat.z+k*Math.cos(seat.a))}up.rotation.x=seat.a;low.position.set(0,EH-SEAL-gap,HZ+.001-.012*pr);
 const a=Math.max(0,(f-7)/fps);bits.forEach(b=>{const v=a>0;b.o.visible=v;if(!v)return;const g=5.5,te=(b.vz+Math.sqrt(b.vz*b.vz+2*g*.045))/g,t=Math.min(a,te);b.o.position.set(b.x+b.vx*t*.6,EH-SEAL+b.y+b.vy*t*.6,.135+b.vz*t-g/2*t*t);b.o.rotation.set(b.q*t,b.q*t*.7,b.q)});
 const pull=ss((f-WAIT)/(OUT-WAIT)),peek=.30*ss((f-62)/34),L=ss((f-OUT+6)/(END-OUT-4)),Y0=EH-CH-.05-.02,yo=mix(Y0+peek,EH+CH+.06,pull),n=ss(near);
 card.position.set(0,mix(yo,.10,L),mix(.034+CH*.022*ss(pull*4)+.05*ss((pull-.72)/.28),1.15,L));const live=L*(1-n);card.rotation.set(.022*ss(pull*4)*(1-L)+.32*Math.sin(L*PI)+live*(.030*Math.sin(c*.8)-sy*.07),live*(.045*Math.sin(c*.62+1)+sx*.10),.02*Math.sin(L*PI));
 const op2=ss((f-22)/60),W=mix(mix(mix(2.62,3.0,op2),3.12,pull),2.10,L),cy=mix(mix(mix(0,.66,op2),1.62,pull),.10,L),D=W/.30,z=L*1.15,tl=mix(mix(.30,.16,op2),.02,L),d=D*(1-.62*n);cam.position.set(0,cy-Math.sin(tl)*d,z+Math.cos(tl)*d);cam.up.set(0,1,0);cam.lookAt(0,cy,z*.98);
 const h=$('tap');h.style.opacity=(f<1.01||!playing&&f>=WAIT-1&&f<WAIT+4&&!drag)?1:0;
 cv.setAttribute('aria-label',f<2?HINT[lang][0]:f<OUT-10?HINT[lang][1]:WORDS[lang].filter(Boolean).join(' '))}
function reset(){f=1;playing=false;drag=null;near=nearTo=0;if($('tap'))$('tap').textContent=HINT[lang][0];pose()}
const FULL=Math.min(devicePixelRatio||1,LOW?1.5:2);let dpr=FULL,moveDpr=FULL;
function size(){const rec=Q.has('rec'),w=rec?(+Q.get('w')||540):stage.clientWidth,h=rec?(+Q.get('h')||960):stage.clientHeight,a=w/h;R.setPixelRatio(rec?1:dpr);R.setSize(w,h,false);cam.aspect=a;cam.fov=2*Math.atan(.15/a)*180/PI;cam.updateProjectionMatrix()}addEventListener('resize',()=>ready&&size());
const arrive=()=>stage.classList.add('on');
/* pressing and pulling */
const press1=()=>{if(calm){f=END;pose();arrive()}else playing=true},act=()=>{if(!ready||playing||f>=END)return;press1()};
const inv=x=>.5-Math.sin(Math.asin(1-2*cl(x))/3);
cv.style.touchAction='none';cv.onpointerdown=e=>{if(!ready||playing||f>=END)return;try{cv.setPointerCapture(e.pointerId)}catch{}drag={y:e.clientY,t:performance.now(),m:0}};
cv.onpointermove=e=>{const b=cv.getBoundingClientRect();tx=(e.clientX-b.left)/b.width*2-1;ty=(e.clientY-b.top)/b.height*2-1;if(!drag||f<WAIT-1)return;const k=(drag.y-e.clientY)/(b.height*.5);drag.m=Math.max(drag.m,Math.abs(k));f=WAIT+(OUT-WAIT)*.98*inv(cl(k))};
cv.onpointerup=cv.onpointercancel=e=>{if(!drag)return;const d=drag;drag=null;if(e.type=='pointercancel'&&f<WAIT+6){return}if(f<WAIT-1||d.m<.03||f>WAIT+9)act()};cv.onkeydown=e=>(e.key=='Enter'||e.key==' '||e.key=='ArrowUp')&&(e.preventDefault(),act());
let slow=0,cnt=0;
function loop(t){if(Q.has('rec'))return;requestAnimationFrame(loop);const raw=t-last,gliding=Math.abs(nearTo-near)>.0008,back=!playing&&!drag&&f>WAIT&&f<END,moving=playing||gliding||drag||back;if(near>.995&&!gliding){last=t;return}if(!moving&&(f<END&&raw<90||raw<30||calm&&raw<500))return;last=t;const d=Math.min(.05,raw/1000);if(!calm)clock+=d;
 if(moving&&raw<200){cnt++;if(raw>27)slow++;if(cnt>=24){if(slow>14&&dpr>1){moveDpr=dpr=Math.max(1,dpr-.35);size()}cnt=slow=0}}
 if(playing){const was=f;f=Math.min(END,f+d*fps);if(was<WAIT&&f>=WAIT){f=WAIT;playing=false;$('tap').textContent=HINT[lang][1]}if(f>=END){playing=false}if(f>=END-24)arrive()}else if(back)f=Math.max(WAIT,f-d*fps*2);
 sx+=(tx-sx)*Math.min(1,d*4);sy+=(ty-sy)*Math.min(1,d*4);near=gliding?near+(nearTo-near)*Math.min(1,d*9):nearTo;$('silk').style.opacity=ss((near-.45)/.42);const want=moving?moveDpr:FULL;if(Math.abs(want-dpr)>.01){dpr=want;size()}pose();R.render(scene,cam)}
window.stats=()=>({tris:R.info.render.triangles,calls:R.info.render.calls,dpr,low:LOW,f});

(async()=>{const ft=()=>Promise.all([['80px Rosarivo','Aa'],['italic 80px Rosarivo','&'],['80px "Tiro Telugu"','అర్జున్']].map(q=>document.fonts.load(...q)));await Promise.race([ft(),new Promise(r=>setTimeout(r,3500))]).catch(()=>{});
const b=document.createElement('p');b.id='tap';b.setAttribute('aria-hidden','true');stage.insertBefore(b,$('walk'));plate();writeNames();size();f=END;pose();R.render(scene,cam);reset();R.render(scene,cam);ready=true;$('wait').remove();document.fonts.addEventListener('loadingdone',()=>{plate();writeNames()});requestAnimationFrame(loop)})();
