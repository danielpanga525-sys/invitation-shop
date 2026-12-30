/* Peacock Court: a fan of real-looking peacock feathers covers the names, then sweeps apart and frames them. */
Object.assign(EVENT.en,{again:'Close the feathers again'});Object.assign(EVENT.te,{again:'మళ్ళీ ఈకలను మూయండి'});
const FACES=[['80px Cinzel','Aa'],['80px Alegreya','Aa'],['80px Suranna','అర్జున్'],['80px "Tiro Telugu"','అర్జున్']],FONTS={name:'Cinzel,Georgia,serif',amp:'Cinzel,Georgia,serif',en:'Cinzel,Georgia,serif',body:'Alegreya,Georgia,serif',te:'"Tiro Telugu","Kohinoor Telugu",serif',teName:'Suranna,"Tiro Telugu",serif',teScale:.88,stroke:.008};
const HINT={en:['Tap to part the feathers',''],te:['ఈకలను తాకండి','']},OUT=74,END=122,DATE_HOW={en:'Touch the fan to open it',te:'విసనకర్రను తాకండి'};
const G1=gold('#cda04c',.22),EM=gemM('#046a48',.10),SA=gemM('#0d3192',.14),DI=gemM('#eaf3ff',.10);

/* ---- one feather, barb by barb ---- */
const FW=LOW?340:512,FH=FW*3,featherC=(()=>{const c=canvas(FW,FH,(x,w,h)=>{const u=w/512,q=seq(91),cx=256,ey=330;x.scale(u,u);x.lineCap='round';const barb=(y0,s,L,rise,cs,lw,al)=>{const x0=cx,g=x.createLinearGradient(x0,0,x0+s*L,0);cs.forEach(([o,k])=>g.addColorStop(o,k));x.strokeStyle=g;x.lineWidth=lw;x.globalAlpha=al;x.beginPath();x.moveTo(x0,y0);x.bezierCurveTo(x0+s*L*.35,y0-rise*.30,x0+s*L*.75,y0-rise*.62,x0+s*L,y0-rise);x.stroke()};
 /* soft down close to the stem, so the names do not show through */
 for(const s of[-1,1]){const g=x.createLinearGradient(cx,0,cx+s*120,0);g.addColorStop(0,'rgba(38,84,58,.95)');g.addColorStop(.6,'rgba(30,96,74,.72)');g.addColorStop(1,'rgba(30,96,74,0)');x.fillStyle=g;x.beginPath();x.moveTo(cx,430);x.quadraticCurveTo(cx+s*130,520,cx+s*112,760);x.quadraticCurveTo(cx+s*70,1200,cx+s*14,1500);x.lineTo(cx,1500);x.fill()}
 /* loose barbs down the stem, thin and airy */
 for(let y=1500;y>520;y-=5.2){const t=(1500-y)/980;for(const s of[-1,1]){const L=mix(66,176,Math.pow(t,.7))*(.82+.3*q()),r=mix(86,170,t)*(.85+.3*q());barb(y+q()*4,s,L,r,[[0,'#7d6a2c'],[.35,'#4f7c3a'],[.75,'#2f8f6a'],[1,'#c79a45']],1.5+q()*.9,.62+.3*q())}}
 /* dense barbs round the eye */
 for(let i=0;i<620;i++){const a=mix(-2.65,2.65,q()),R=mix(170,226,q())*(1-.10*Math.abs(a)/2.65),r0=70,X=Math.sin(a),Y=-Math.cos(a)*1.14,g=x.createLinearGradient(cx+X*r0,ey+Y*r0,cx+X*R,ey+Y*R);[[0,'#8b6a24'],[.45,'#4d8a3f'],[.75,'#2b9b78'],[1,'#d1a84f']].forEach(p=>g.addColorStop(...p));x.strokeStyle=g;x.lineWidth=1.3+q()*1.2;x.globalAlpha=.55+.4*q();x.beginPath();x.moveTo(cx+X*r0,ey+Y*r0);const b=a+(a>0?-.10:.10);x.quadraticCurveTo(cx+Math.sin(b)*R*.7,ey-Math.cos(b)*1.14*R*.7,cx+X*R,ey+Y*R);x.stroke()}
 x.globalAlpha=1;
 /* the eye: bronze, gold-green, turquoise, then a deep blue heart */
 const eye=(dy,a,b,stops,dent)=>{const g=x.createRadialGradient(cx-a*.2,ey+dy-b*.25,a*.05,cx,ey+dy,b);stops.forEach(p=>g.addColorStop(...p));x.fillStyle=g;x.beginPath();x.moveTo(cx,ey+dy+b*(1-dent));x.bezierCurveTo(cx+a*.7,ey+dy+b*1.02,cx+a*1.12,ey+dy+b*.2,cx+a*.86,ey+dy-b*.45);x.bezierCurveTo(cx+a*.55,ey+dy-b*1.1,cx-a*.55,ey+dy-b*1.1,cx-a*.86,ey+dy-b*.45);x.bezierCurveTo(cx-a*1.12,ey+dy+b*.2,cx-a*.7,ey+dy+b*1.02,cx,ey+dy+b*(1-dent));x.fill()};
 eye(0,152,168,[[0,'#7c8f35'],[.7,'#8a7a2b'],[1,'#5f7f35']],.02);eye(6,126,138,[[0,'#c8863a'],[.6,'#a8632a'],[1,'#7d4a1f']],.04);eye(20,92,100,[[0,'#46d5c9'],[.6,'#1fa5ad'],[1,'#0f7f93']],.08);eye(36,58,62,[[0,'#3a53c9'],[.55,'#1b2380'],[1,'#120f4e']],.30);
 /* fine barbs drawn over the eye, so it is feather and not paint */
 for(let i=0;i<760;i++){const a=mix(-3.0,3.0,q()),r1=12+q()*70,r2=r1+30+q()*60;if(r2>166)continue;const X=Math.sin(a),Y=-Math.cos(a)*1.1;x.strokeStyle=q()<.5?'rgba(255,236,180,.17)':'rgba(8,20,20,.20)';x.lineWidth=1.1;x.beginPath();x.moveTo(cx+X*r1,ey+30+Y*r1);x.lineTo(cx+X*r2,ey+18+Y*r2);x.stroke()}
 /* the stem */
 const g=x.createLinearGradient(cx-5,0,cx+5,0);[[0,'#6f5a2a'],[.4,'#f1e4b8'],[1,'#7a6230']].forEach(p=>g.addColorStop(...p));x.fillStyle=g;x.beginPath();x.moveTo(cx-1.5,ey+90);x.lineTo(cx+1.5,ey+90);x.lineTo(cx+6,1536);x.lineTo(cx-6,1536);x.fill()},1);return c})();
const featherN=(()=>{const c=canvas(FW>>1,FH>>1,(x,w,h)=>{const d=x.createImageData(w,h);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const u=(i/w-.5)*512,v=j/h*1536,b=Math.sin((v+Math.abs(u)*.8)*.85),k=(j*w+i)*4;d.data[k]=127+Math.max(-1,Math.min(1,u/90))*(12+14*b);d.data[k+1]=127+34*b;d.data[k+2]=225;d.data[k+3]=255}x.putImageData(d,0,0)});return c.t})();
const featherM=phy({map:featherC.t,color:C('#c3d6cb'),normalMap:featherN,transparent:true,alphaTest:.10,side:2,roughness:.46,metalness:.30,iridescence:.55,iridescenceIOR:1.7,iridescenceThicknessRange:[220,420],sheen:.6,sheenColor:C('#59d8c0'),sheenRoughness:.4,envMapIntensity:1.0}),featherD=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:featherC.t,alphaTest:.45,side:2});
const featherG=(w,h,bow,cup)=>{const g=new T.PlaneGeometry(w,h,8,34),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),v=p.getY(i)/h+.5;p.setXYZ(i,x,v*h,bow*Math.sin(v*PI*.5)*v+cup*x*x/w-.02)}g.computeVertexNormals();return g};
const feather=(g,to)=>{const o=add(g,featherM,[0,0,0],[0,0,0],1,to);o.customDepthMaterial=featherD;return o};

/* ---- the wall: teal silk woven with gold ---- */
const weave=(x,n,S)=>{for(const[X,Y]of[[.25,.27],[.75,.77]]){x.save();x.translate(X*n,Y*n);const s=n/1024;x.scale(s,s);
  for(const m of[-1,1]){x.save();x.scale(m,1);curl2(x,S,0,150,-1.15,150,1,1.12,8);curl2(x,S,0,40,-.9,130,1,1.05,7);leaf2(x,S,0,96,-.75,120,30,.1);leaf2(x,S,0,0,-1.05,126,30,.1);x.restore()}
  x.fillStyle=S.f;x.strokeStyle=S.l;for(const[a,b,w]of[[86,120,7],[60,84,6],[34,48,0]]){x.lineWidth=w;x.beginPath();x.moveTo(0,-20);x.bezierCurveTo(a,-40,a,-b*1.5,0,-b*1.8);x.bezierCurveTo(-a,-b*1.5,-a,-40,0,-20);w?x.stroke():x.fill()}for(let i=-3;i<=3;i++){x.lineWidth=4;x.beginPath();x.moveTo(i*9,-205);x.lineTo(i*26,-262+Math.abs(i)*12);x.stroke();x.beginPath();x.arc(i*26,-266+Math.abs(i)*12,7,0,7);x.fill()}x.restore()}};
const silkM=emboss({w:LOW?512:1024,k:3.2,ao:.45,round:3,rough:.58,goldRough:.36,grain:.10,height:x=>weave(x,x.canvas.width,HS),color:x=>{const n=x.canvas.width;x.fillStyle='#08444a';x.fillRect(0,0,n,n);weave(x,n,CS('#1b6a69','#0d4b50'))},make:phy,extra:{sheen:.8,sheenColor:C('#2fb3a6'),sheenRoughness:.45,envMapIntensity:.9},rep:[.72,.72]});
{const g=new T.PlaneGeometry(7,9),u=g.attributes.uv,p=g.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,p.getX(i)+.3472,p.getY(i));add(g,silkM,[0,1.6,-.80]).castShadow=false}

let shield;
/* ---- names on an enamel shield edged with gold and pearls ---- */
const heart=(k=1)=>{const p=[];for(let i=0;i<72;i++){const a=i/72*2*PI,s=Math.sin(a)*.95,co=Math.cos(a)*.95,lob=1+.030*Math.cos(a*12),r=lob*(1+.05*Math.pow(Math.max(0,s),8));p.push([co*.70*k*r,s*.99*k*r])}return p};
const NY=.27,shieldS=k=>new T.Shape(line3(heart(k).map(([x,y])=>[x,y,0]),1).getSpacedPoints(160).map(p=>new T.Vector2(p.x,p.y)));
const enamel=nameplate(1.56,2.2,{bg:'#063036',ink:'#e8d9b0',goldC:'#e0b45c',goldR:62,paper:88,env:1.0,ys:[.47,.17,.0,-.215,-.49],big:.225,small:.076,amp:.135,max:1.02,line:.98,extra(x,g,mode,k){if(mode!='gold')return;divider(x,-.63,.15,k);x.lineWidth=.007*k;x.save();x.translate(0,-.70*k);x.scale(k/900,k/900);for(const[a,b]of[[50,70],[33,48]]){x.lineWidth=7;x.beginPath();x.moveTo(0,40);x.bezierCurveTo(a,28,a,-b,0,-b*1.35);x.bezierCurveTo(-a,-b,-a,28,0,40);x.stroke()}x.beginPath();x.arc(0,-6,14,0,7);x.fill();x.restore()}});
{const g=new T.Group;g.position.set(0,NY,-.16);scene.add(g);shield=g;add(new T.ExtrudeGeometry(shieldS(1.03),{depth:.04,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:3}),G1,[0,0,-.05],[0,0,0],1,g);const f=new T.ShapeGeometry(shieldS(.985)),p=f.attributes.position,u=f.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/1.56+.5,p.getY(i)/2.2+.5);add(f,enamel.m,[0,0,.004],[0,0,0],1,g).castShadow=false;
 for(const[k,r]of[[1.0,.016],[.915,.0055]])add(tube(heart(k).map(([x,y])=>[x,y,0]),r,{n:LOW?200:320,m:8,closed:true}),G1,[0,0,.012],[0,0,0],1,g);const L=line3(heart(1.055).map(([x,y])=>[x,y,.0]),1).getSpacedPoints(LOW?84:120);L.pop();pearls(L,.0165,g)}
const writeNames=()=>enamel.write();

/* ---- the fan ---- */
const PV=[0,-1.78,-.02],fan=new T.Group;fan.position.set(...PV);scene.add(fan);
const shapes=[featherG(.86,2.58,.10,.12),featherG(.86,2.58,.17,.10),featherG(.80,2.40,.05,.14)],plumes=[];
/* where each feather starts (closed) and rests (open): behind the shield, or swept to one side */
{const N=LOW?17:23;for(let i=0;i<N;i++){const u=i/(N-1)*2-1,s=u<0?-1:1,g=new T.Group;fan.add(g);const len=mix(1.36,1.06,Math.pow(Math.abs(u),1.2))*ru(.97,1.03);const mid=i==(N-1)/2,o=feather(shapes[mid?1:i%3],g);o.scale.set(1.0,len,1);o.renderOrder=20+i;plumes.push({g,o,a0:mid?0:u*.30+ru(-.02,.02),a1:s*mix(.47,1.56,Math.pow(Math.abs(u),.9)),z0:.10+(mid?.05:0)+.012*(N-Math.abs(i-(N-1)/2)*2),z1:.02+.010*Math.abs(i-(N-1)/2),d:(1-Math.abs(u))*.32,ph:ru(0,6)})}
 /* a still row behind, that stays standing around the shield */
 const M=LOW?9:13;for(let i=0;i<M;i++){const u=i/(M-1)*2-1,g=new T.Group;g.position.z=-.56+.004*(M-Math.abs(i-(M-1)/2));g.rotation.z=-u*.98;const o=feather(shapes[i%2],g);o.scale.set(1.05,(i%2?1.50:1.68)*mix(1,.84,Math.abs(u)),1);o.renderOrder=i;fan.add(g);plumes.push({g,still:1,ph:ru(0,6),a:-u*.98})}}
/* ---- the jewel that holds the feathers ---- */
const jewel=new T.Group;jewel.position.set(0,-1.70,.30);scene.add(jewel);
{const s=new T.Shape;s.moveTo(0,-.42);s.bezierCurveTo(.20,-.34,.40,-.16,.40,.06);s.bezierCurveTo(.40,.26,.22,.30,.13,.27);s.bezierCurveTo(.08,.36,.04,.38,0,.42);s.bezierCurveTo(-.04,.38,-.08,.36,-.13,.27);s.bezierCurveTo(-.22,.30,-.40,.26,-.40,.06);s.bezierCurveTo(-.40,-.16,-.20,-.34,0,-.42);add(new T.ExtrudeGeometry(s,{depth:.05,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:5,curveSegments:22}),G1,[0,0,-.05],[0,0,0],1,jewel);
 const f2=new T.ShapeGeometry(s,24);add(f2,phy({color:C('#052a3a'),roughness:.18,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.3}),[0,.004,.034],[0,0,0],[.88,.90,1],jewel).castShadow=false;for(const m of[-1,1])for(const w of[[[.02,.27],[.12,.24],[.22,.25],[.33,.19],[.35,.08],[.29,-.02],[.23,.01]],[[.03,-.33],[.14,-.27],[.27,-.15],[.31,-.06],[.25,-.07]],[[.05,-.27],[.11,-.24],[.17,-.25],[.20,-.20],[.17,-.17]]])add(tube(w.map(([x,y])=>[m*x,y,0]),t=>.0095*(1-.45*t),{n:40}),G1,[0,0,.045],[0,0,0],1,jewel);
 const P=s.getSpacedPoints(LOW?46:64).slice(0,-1).map(p=>V(p.x*1.03,p.y*1.03,.035));pearls(P,.0185,jewel);add(cutG(18,1,1.22),EM,[0,.02,.05],[0,0,0],.145,jewel);add(new T.TorusGeometry(.150,.016,10,46),G1,[0,.02,.05],[0,0,0],[1,1.22,1],jewel);const L=[];for(let i=0;i<20;i++)L.push(at4(V(Math.cos(i/20*2*PI)*.192,.02+Math.sin(i/20*2*PI)*.230,.05),.0175));many(cutG(8),DI,L,jewel);
 for(const m of[-1,1]){add(cutG(12,.8,1.1),SA,[m*.295,.06,.045],[0,0,m*.3],.052,jewel);add(new T.TorusGeometry(.056,.008,8,26),G1,[m*.295,.06,.045],[0,0,m*.3],[.8,1.1,1],jewel)}add(cutG(10),SA,[0,.325,.045],[0,0,0],.038,jewel);add(cutG(10),SA,[0,-.315,.045],[0,0,0],.036,jewel);
 for(const x of[-.16,0,.16]){const y=-.36-(x?0:.075);add(new T.CylinderGeometry(.006,.006,.10,6),G1,[x,y-.03+(x?.06:.03),.02],[0,0,0],1,jewel);add(ball,EM,[x,y-.085+(x?.05:0),.03],[0,0,0],[.030,.044,.030],jewel);add(ball,pearlM,[x,y-.145+(x?.05:0),.03],[0,0,0],.020,jewel)}}

/* ---- the pages below ---- */
const wayN=LOW?512:1024,side2=(x,S)=>{const u=wayN/1024;x.save();x.scale(u,u);for(const m of[0,1]){x.save();if(m){x.translate(1024,0);x.scale(-1,1)}vine2(x,S,[[104,0],[82,130],[126,260],[88,390],[112,512],[82,640],[126,770],[88,900],[104,1024]],{n:44,l:34,w:10,lw:4,seed:15,flowers:[[8,.9],[30,.9]],r:28});x.restore()}x.restore()};
const wayM=emboss({w:wayN,k:5,ao:.7,rough:.60,goldRough:.36,grain:.10,height:x=>side2(x,HS),color:x=>{x.fillStyle='#06373d';x.fillRect(0,0,wayN,wayN);side2(x,CS('#c79a48','#6d4a18','#d5ab5c'))},gold:x=>side2(x,MS),make:phy,extra:{sheen:.7,sheenColor:C('#2fb3a6'),sheenRoughness:.45,envMapIntensity:.9},rep:[1/2.2,1/2.2]});['map','normalMap','roughnessMap'].forEach(k=>wayM[k].offset.x=.5);
const way=makeWay(3.4,wayM,(g,len)=>{let n=40;for(const s of[-1,1])for(const[y,a,l]of[[1.35,.62,.62],[.55,.30,.54],[-.35,.62,.62],[-1.15,.30,.54]]){const o=feather(shapes[n%3],g);o.position.set(s*1.13,y-.62,.04+.004*(n%5));o.rotation.z=s*a*.55;o.scale.set(l*.62,l*.52,l*.5);o.renderOrder=n++}
 for(const s of[-1,1]){const P=[];for(let i=0;i<=8;i++)P.push([s*(.955+.018*Math.sin(i/8*PI*4)),len/2-i/8*len,.10]);pearls(line3(P).getSpacedPoints(LOW?64:96),.013,g);for(const y of[len/4,-len/4]){add(cutG(12,.8,1.15),EM,[s*.955,y,.12],[0,0,0],.050,g);add(new T.TorusGeometry(.054,.009,8,28),G1,[s*.955,y,.12],[0,0,0],[.82,1.15,1],g)}}},-.06);
{const L=line3([[-1.15,SEAM-.02,.05],[-.5,SEAM-.10,.06],[0,SEAM-.13,.07],[.5,SEAM-.10,.06],[1.15,SEAM-.02,.05]]);pearls(L.getSpacedPoints(LOW?46:70),.016);add(cutG(16,1,1.1),EM,[0,SEAM-.13,.09],[0,0,0],.08);add(new T.TorusGeometry(.088,.014,10,36),G1,[0,SEAM-.13,.09],[0,0,0],[1,1.1,1])}

const DATE_KIND=S=>fanDate(S);
function pose(){const c=clock,n=ss(near);plumes.forEach(p=>{const w=.012*Math.sin(c*1.15+p.ph);if(p.still){p.g.rotation.z=p.a+w;return}const t=cl((span(6,76)*1.32-p.d)),o=t<=0?0:1-Math.pow(1-ss(t),1.35),k=Math.sin(o*PI);p.g.rotation.z=-mix(p.a0,p.a1,o)+w+.03*Math.sin(Math.max(0,f-70)/fps*6)*Math.exp(-Math.max(0,f-70)/fps*2.2)*(f>70?1:0);p.g.position.z=mix(p.z0,p.z1,o)+.10*k;p.g.rotation.x=-.05*k});
 const W=mix(1.92,2.02,ss(span(10,110))),{H,go}=travel(W),live=(1-n)*(.4+.6*ss(span(60,110)));way.at(-go,H);follow(-go);fan.visible=jewel.visible=go<5.5;shield.visible=go<5.5&&f>3;
 const g=f<2?(c%4.2)/1.6:((c+2)%6)/2;f<2?sweep(g,-.8,.8,-.2,.7,1.6):sweep(n>.4?2:g,-.8,.8,NY,.3,1.6);
 cam.position.set(live*(sx*.55+.24*Math.sin(c*.45)),live*(-sy*.3+.10*Math.sin(c*.37+1))-go,W/.30);cam.lookAt(0,-go,-.2*(1-n));tapHint()}
const GALLERY='peek';
lettering(enamel,'write',56,116);
const TEXT='write';
