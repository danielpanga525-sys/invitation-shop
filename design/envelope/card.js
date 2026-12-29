/* Royal Envelope: the guest presses the seal and pulls the card out. The guest looks down on a table. */
const HINT={en:['Press the seal','Pull the card up'],te:['ముద్రను నొక్కండి','కార్డును పైకి లాగండి']};
silk(31,-9);
const DATE_HOW={en:'Pull the scroll down',te:'పత్రాన్ని కిందికి లాగండి'},DATE_KIND=S=>{const o=scrollDate(S);o.mark=s=>{const h=s.children.filter(q=>q.visible&&!q.isLight);h.forEach(q=>q.visible=false);const g=new T.Group;for(const q of[up,low])q.children.forEach(m=>g.add(new T.Mesh(m.geometry,m.material)));g.scale.setScalar(5.4);s.add(g);return()=>{s.remove(g);h.forEach(q=>q.visible=true)}};return o};
const EW=1,EH=1.55;
add(sheet([[-EW,-EH],[EW,-EH],[EW,EH],[-EW,EH]],.03,.006,.003),paper,[0,0,.003],[0,0,0],1,env);
add(new T.PlaneGeometry(EW*2-.03,EH*2-.03),inner,[0,0,.0135],[0,0,0],1,env);
for(const s of[-1,1])add(sheet([[s*EW,s*-EH],[s*EW,s*EH],[s*-.05,0,.22]].map(p=>p),.03,.004,.003),paper,[0,-.02,.062],[0,0,0],1,env);
add(sheet([[-EW,-EH],[EW,-EH],[0,.30,.24]],.03,.005,.004),paper,[0,0,.075],[0,0,0],1,env);
/* soft shade where one fold lies on another */
const fold=(pts,z,a)=>{const t=canvas(512,794,(x,w,h)=>{const q=([X,Y])=>[(X/EW*.5+.5)*w,(.5-Y/EH*.5)*h];x.filter='blur(7px)';x.fillStyle=`rgba(4,16,10,${a})`;x.beginPath();pts.forEach((p,i)=>x[i?'lineTo':'moveTo'](...q(p)));x.fill()}).t,o=add(new T.PlaneGeometry(EW*2-.01,EH*2-.01),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}),[0,0,z],[0,0,0],1,env);o.castShadow=o.receiveShadow=false;return o};
fold([[-EW,-EH],[EW,-EH],[.04,.13],[-.04,.13]],.0703,.55);const flapS=fold([[-EW+.06,EH-.12],[EW-.03,EH-.12],[.13,-.19],[-.07,-.19]],.0862,.72);
{const t=canvas(256,384,(x,w,h)=>{x.filter='blur(17px)';x.fillStyle='rgba(44,26,14,.72)';x.fillRect(38,38,w-76,h-76)}).t;const o=add(new T.PlaneGeometry(2.62,3.94),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}),[.045,-.05,.0005]);o.castShadow=o.receiveShadow=false}

/* the flap bends like paper: each row of the sheet has its own angle */
const FL=1.72,FN=40,FM=24,HZ=.090,HB=.012,row=j=>j<=6?.07*j/6:.07+(FL-.07)*(j-6)/(FN-6),half=s=>Math.min(EW*(1-s/1.88)-(s<.03?.03*(1-Math.sqrt(1-(1-s/.03)**2)):0),Math.sqrt(Math.max(0,.22*.22-Math.max(0,s-FL+.22)**2))+(s<FL-.22?9:0));
const flapG=new T.BufferGeometry,flapI=gridI(FM+1,FN+1);{const n=(FM+1)*(FN+1),u=new Float32Array(n*2);flapG.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));let k=0;for(let j=0;j<=FN;j++){const s=row(j);for(let i=0;i<=FM;i++){u[k++]=(i/FM*2-1)*half(s);u[k++]=EH-s}}flapG.setAttribute('uv',new T.BufferAttribute(u,2));flapG.setIndex(flapI.reverse())}
const flapA=add(flapG,paperF,[0,0,0],[0,0,0],1,env),flapB=add(flapG,liner,[0,0,0],[0,0,0],1,env);flapA.frustumCulled=flapB.frustumCulled=false;flapB.castShadow=false;
{const g=new T.BufferGeometry,I=[],n=FM+1;g.setAttribute('position',flapG.attributes.position);for(let j=0;j<FN;j++)I.push(j*n,j*n+n,j*n+FM,j*n+n+FM);for(let i=0;i<FM;i++)I.push(FN*n+i,FN*n+i+1);g.setIndex(I);const o=new T.LineSegments(g,new T.LineBasicMaterial({color:C('#6d9a80')}));o.frustumCulled=false;env.add(o)}
const seat={y:0,z:0,a:0},SEAL=1.50;
const bend=(A,lag,shut)=>{const p=flapG.attributes.position;let y=EH,z=HB,o=0,n=0;for(let j=0;j<=FN;j++){const s=row(j),ds=s-o,a=A-lag*Math.sin(cl(s/(SEAL-SR))*PI/2);y-=Math.cos(a)*ds;z+=Math.sin(a)*ds;const w=half(s),Z=Math.max(HB,z)+(HZ-HB)*shut*ss(s/.07);for(let i=0;i<=FM;i++)p.setXYZ(n++,(i/FM*2-1)*w,y,Z);if(o<=SEAL&&s>=SEAL){seat.y=y;seat.z=Z;seat.a=a}o=s}p.needsUpdate=true;flapG.computeVertexNormals()};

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

/* ---- jasmine garland and kumkum in a small brass bowl ---- */
jasmine(({flower,bud,strand})=>{strand([[-2.0,1.0,.05],[-1.36,1.70,.05],[-1.22,2.35,.05],[-1.36,3.1,.05],[-1.24,4.8,.05]],LOW?28:42);strand([[1.75,-1.05,.05],[1.28,-1.55,.05],[1.18,-2.1,.05],[.55,-2.42,.05],[.1,-3.2,.05]],LOW?24:36);
for(const[x,y]of[[-1.12,-1.86],[-.62,-2.12],[1.16,2.12]])flower(V(x,y,.03),V(ru(-.3,.3),ru(-.3,.3),1).normalize(),.085,1);
/* garlands on both sides of the pages below */
for(const s of[-1,1]){const p=[[s*2.1,-3.0-s*.35,.05]];for(let y=-3.9;y>-17;y-=.85)p.push([s*(1.19+.055*Math.sin(y*1.9+s)),y,.05]);strand(p,LOW?90:165)}for(let y=-4.6;y>-16;y-=1.7)flower(V((rnd()<.5?-1:1)*ru(.86,1.0),y,.03),V(ru(-.3,.3),ru(-.3,.3),1).normalize(),.075,1);bud(V(-.86,-1.98,.03),V(.7,.5,.12),.08);bud(V(1.2,1.88,.03),V(-.4,.8,.1),.075)});
{const bx=-1.02,by=-2.72;add(lathe([[0,.02],[.17,.02],[.18,.0],[.20,.0],[.21,.025],[.19,.05],[.27,.11],[.335,.19],[.36,.27],[.375,.285],[.36,.295],[.34,.28],[.31,.20],[.22,.12],[0,.10]],72),brass,[bx,by,-.02]);const kg=new T.CircleGeometry(.335,60);const kum=new T.SphereGeometry(.34,48,20,0,2*PI,0,PI/2);kum.rotateX(PI/2);add(kum,std({color:C('#a31621'),roughness:1,bumpMap:fibre,bumpScale:.02}),[bx,by,.215],[0,0,0],[.99,.99,.33])}

/* ---- movement: 1-96 seal and flap, 96-146 the guest pulls the card, then it comes up to the guest ---- */
/* rose petals scattered on the silk */
{const n=LOW?40:70,o=new T.InstancedMesh(looseG,roseM,n),m=new T.Matrix4;for(let i=0;i<n;i++){const y=i<9?ru(-2.6,2.3):ru(-16.5,-3),x=(i%2?1:-1)*(i<9?ru(1.08,1.4):ru(.93,1.32)),s=ru(.10,.16);m.compose(V(x,y,.035),new T.Quaternion().setFromEuler(new T.Euler(ru(-.35,.35),ru(-.35,.35),ru(0,6.3))),V(s,s,s));o.setMatrixAt(i,m)}o.castShadow=o.receiveShadow=true;o.frustumCulled=false;scene.add(o)}
const fps=24,WAIT=96,OUT=146,END=216;let f=1,playing=false,last=0,clock=0,near=0,nearTo=0,ready=false,drag=null,sx=0,sy=0,tx=0,ty=0;
function pose(){const c=clock,o=cl((f-15)/66),op=o*o*(3-2*o),A=op*(PI-.032);bend(A,.62*Math.sin(op*PI)*(1-.25*op),1-ss(op*1.3));flapS.material.opacity=1-ss(op*5);
 const pr=ss((f-1)/4)*(1-ss((f-6)/4)),ck=ss((f-6)/3),gap=.0035*ck;{const k=.002-.012*pr;up.position.set(0,seat.y+gap*Math.cos(seat.a)-k*Math.sin(seat.a),seat.z+k*Math.cos(seat.a))}up.rotation.x=seat.a;low.position.set(0,EH-SEAL-gap,HZ+.001-.012*pr);
 const a=Math.max(0,(f-7)/fps);bits.forEach(b=>{const v=a>0;b.o.visible=v;if(!v)return;const g=5.5,te=(b.vz+Math.sqrt(b.vz*b.vz+2*g*.045))/g,t=Math.min(a,te);b.o.position.set(b.x+b.vx*t*.6,EH-SEAL+b.y+b.vy*t*.6,.135+b.vz*t-g/2*t*t);b.o.rotation.set(b.q*t,b.q*t*.7,b.q)});
 const pull=ss((f-WAIT)/(OUT-WAIT)),peek=.30*ss((f-62)/34),L=ss((f-OUT+6)/(END-OUT-4)),Y0=EH-CH-.05-.02,yo=mix(Y0+peek,EH+CH+.06,pull),n=ss(near);
 card.position.set(0,mix(yo,.10,L),mix(.034+CH*.022*ss(pull*4)+.05*ss((pull-.72)/.28),1.15,L));const live=L*(1-n);card.rotation.set(.022*ss(pull*4)*(1-L)+.32*Math.sin(L*PI)+live*(.030*Math.sin(c*.8)-sy*.07),live*(.045*Math.sin(c*.62+1)+sx*.10),.02*Math.sin(L*PI));
 const op2=ss((f-22)/60),vh=stage.clientHeight||800,sp=roll/vh,go=(Math.min(sp,.92)*1.42+Math.max(0,sp-.92)*.20)*2.35/cam.aspect,W=mix(mix(mix(mix(2.62,3.0,op2),3.12,pull),2.10,L),2.62,n),cy=mix(mix(mix(0,.66,op2),1.62,pull),.10,L)-go,D=W/.30,z=L*1.15*(1-n),tl=mix(mix(.30,.16,op2),.02,L),d=D;key.position.y=3.6-go;key.target.position.y=.4-go;{const g=f<2?(c%4.2)/1.3:L>.98?((c+3)%6.5)/1.9:2;f<2?sweep(g,-.6,.6,EH-SEAL+.1,.55,1.1):sweep(g,-1.2,1.2,.35,1.62,2.2)}cam.position.set(0,cy-Math.sin(tl)*d,z+Math.cos(tl)*d);cam.up.set(0,1,0);cam.lookAt(0,cy,z*.98);
 const h=$('tap');h.style.opacity=(f<1.01||!playing&&f>=WAIT-1&&f<WAIT+4&&!drag)?1:0;
 cv.setAttribute('aria-label',f<2?HINT[lang][0]:f<OUT-10?HINT[lang][1]:WORDS[lang].filter(Boolean).join(' '))}
