/* Royal Jewel Box: a plum velvet casket. The lid swings up and outward, and the names are inside it; the jewels lie on satin in the box in front. */
Object.assign(EVENT.en,{again:'Open the jewel box again'});Object.assign(EVENT.te,{again:'మళ్ళీ నగల పెట్టె తెరవండి'});
const FACES=[['80px "Bodoni Moda"','Aa'],['italic 80px "Bodoni Moda"','&'],['80px "Tiro Telugu"','అర్జున్']],FONTS={name:'"Bodoni Moda",Didot,serif',amp:'"Bodoni Moda",Didot,serif',en:'"Bodoni Moda",Didot,serif',te:'"Tiro Telugu","Kohinoor Telugu",serif',teScale:.78};
const HINT={en:['Tap to open the jewel box',''],te:['నగల పెట్టెను తాకండి','']},OUT=70,END=116,DATE_HOW={en:'Touch the shell to open it',te:'ముత్యపు చిప్పను తాకండి'};
const G1=gold('#c9964a',.22),G2=gold('#b98238',.34),AM=gemM('#6a1f9a',.22),DI=gemM('#e9eefc',.10);
/* velvet: a deep pile that catches light at the edges */
const pile=wrap(noise(256,[[9,11],[61,67],[128,128]]).t,3,3),velvet=(c,s,o={})=>phy({color:C(c),roughness:.95,bumpMap:pile,bumpScale:.006,sheen:1,sheenRoughness:.38,sheenColor:C(s),envMapIntensity:.55,...o});
const plum=velvet('#2d0d2a','#a4568f');
/* table: dark plum silk moire with a printed trellis */
const damask=(x,n,S)=>{for(const[X,Y]of[[.25,.25],[.75,.75]]){x.save();x.translate(X*n,Y*n);for(const s of[-1,1]){x.save();x.scale(s,1);curl2(x,S,0,n*.17,-1.0,n*.13,1,1.1,n*.008);curl2(x,S,0,n*.02,-1.1,n*.12,1,1.1,n*.008);leaf2(x,S,0,n*.12,-.7,n*.13,n*.032,.1);leaf2(x,S,0,n*.0,-.9,n*.11,n*.028,.1);leaf2(x,S,0,n*.2,-.1,n*.09,n*.022,-.1);x.restore()}leaf2(x,S,0,-n*.04,-PI/2,n*.17,n*.05,0);bloom2(x,S,0,n*.04,n*.055,6,.2);x.restore()}};
const tableM=emboss({w:LOW?512:1024,k:2.4,ao:.5,rough:.62,round:4,height:x=>damask(x,x.canvas.width,HS),color:x=>{const n=x.canvas.width;x.fillStyle='#3d1838';x.fillRect(0,0,n,n);damask(x,n,CS('#54264c','#43193d'))},make:phy,extra:{sheen:.7,sheenColor:C('#c07ab0'),sheenRoughness:.5},rep:[.62,.62]});
const casket=new T.Group;scene.add(casket);let table;{const g=new T.PlaneGeometry(9,12);const u=g.attributes.uv,p=g.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,p.getX(i),p.getY(i));R.localClippingEnabled=true;tableM.clippingPlanes=[new T.Plane(V(0,1,0),-SEAM+.10)];table=add(g,tableM,[0,1.4,-.80],[0,0,0],1,casket);table.castShadow=false}
const wall=add(new T.PlaneGeometry(9,7),new T.MeshBasicMaterial({map:canvas(256,256,(x,n)=>{const g=x.createRadialGradient(128,140,8,128,140,140);g.addColorStop(0,'#8d4a74');g.addColorStop(.5,'#4a1c42');g.addColorStop(1,'#1d0819');x.fillStyle=g;x.fillRect(0,0,n,n)},1).t}),[0,.9,-5.4]);wall.castShadow=wall.receiveShadow=false;

/* ---- the casket ---- */
const BW=.98,BH=1.42,box=new T.Group;casket.add(box);
const rrect=(w,h,r)=>soft([[-w,-h],[w,-h],[w,h],[-w,h]],r),ring2=(w,h,r,t,d,b)=>{const s=rrect(w,h,r);s.holes.push(new T.Path(rrect(w-t,h-t,Math.max(.02,r-t)).getPoints(10)));return new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:4,curveSegments:14})};
const roundPts=(w,h,r,n)=>{const c=new T.Path(rrect(w,h,r).getPoints(12));return c.getSpacedPoints(n).slice(0,-1).map(p=>[p.x,p.y])};
add(ring2(BW,BH,.16,.085,.60,.018),plum,[0,0,-.76],[0,0,0],1,box);add(ring2(BW-.074,BH-.074,.10,.012,.012,.005),G1,[0,0,-.142],[0,0,0],1,box);add(ring2(BW+.012,BH+.012,.17,.026,.016,.007),G1,[0,0,-.145],[0,0,0],1,box);
/* gold bands round the foot, ball feet, and stones along the front wall */
add(ring2(BW+.022,BH+.022,.17,.04,.045,.010),G1,[0,0,-.765],[0,0,0],1,box);for(const a of[-1,1])for(const b of[-1,1])add(ball,G1,[a*(BW-.10),b*(BH-.02),-.765],[0,0,0],.075,box);
for(let i=-4;i<=4;i++){const x=i*.185,g=new T.Group;g.position.set(x,-BH-.020,-.45);g.rotation.x=PI/2;box.add(g);const s=i%2?.040:.062;add(new T.TorusGeometry(s*1.16,.010,8,30),G1,[0,0,0],[0,0,0],[1,1.25,1],g);add(i%2?ball:cutG(12,1,1.25),i%2?pearlM:AM,[0,0,.004],[0,0,0],s,g)}
for(const z of[-.30,-.60]){const P=[];for(let i=0;i<(LOW?44:62);i++)P.push(V(-.80+1.6*i/(LOW?43:61),-BH-.024,z));pearls(P,.0115,box)}
const lidIn=new T.Group;lidIn.rotation.x=PI;
/* tufted satin: soft diamonds with a pearl at each knot */
for(const[to,w,h,z0,rel]of[[box,.90,1.34,-.44,.105],[lidIn,.855,1.295,.030,.045]]){const A=LOW?70:116,B=LOW?124:206,cx=.225,cy=.273,kn=[],g=new T.PlaneGeometry(w*2,h*2,A,B),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),a=x/cx+y/cy,b=x/cx-y/cy,u=Math.abs(Math.sin(a*PI/2)),v=Math.abs(Math.sin(b*PI/2));const e=cl(Math.min(w-Math.abs(x),h-Math.abs(y))/.12);p.setZ(i,z0+rel*Math.pow(u*v,.42)*(.55+.45*e)+(to==box?.10:.02)*(1-ss(e)))}g.computeVertexNormals();add(g,phy({color:C('#dcb3a8'),roughness:.36,sheen:.6,sheenColor:C('#fff0e6'),sheenRoughness:.3,envMapIntensity:.95}),[0,0,0],[0,0,0],1,to).castShadow=false;
 for(let i=-9;i<=9;i++)for(let j=-9;j<=9;j++)if((i+j)%2==0){const x=i*cx,y=j*cy;if(Math.abs(x)<w-.05&&Math.abs(y)<h-.05)kn.push(V(x,y,z0+.015))}pearls(kn,.017,to)}
/* ---- the ivory plate with the names, in a scalloped gold frame ---- */
const frameP=(w,h,k=1)=>{const p=[],q=[[0,1],[.20,.965],[.36,.985],[.56,.925],[.70,.90],[.80,.80],[.86,.64],[.965,.52],[.975,.34],[.935,.17],[.97,0]];for(const[sx,sy,rev]of[[1,1,0],[1,-1,1],[-1,-1,0],[-1,1,1]]){let a=q.map(([x,y])=>[x*w*sx*k,y*h*sy*k]);if(rev)a=a.reverse();p.push(...a.slice(0,-1))}return p};
const PWd=.70,PHt=1.02,PY=0,NB=new T.Group;NB.position.set(0,.02,.395);NB.scale.setScalar(1.10);lidIn.add(NB);
{const c=line3(frameP(PWd,PHt).map(([x,y])=>[x,y,0]),1),s=new T.Shape(c.getSpacedPoints(180).map(p=>new T.Vector2(p.x,p.y)));const g=new T.ExtrudeGeometry(s,{depth:.05,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:3});add(g,std({color:C('#efe3d2'),roughness:.55}),[0,PY,-.34],[0,0,0],1,NB);
 for(const[k,r,z]of[[1.0,.021,-.275],[.93,.0065,-.272]])add(tube(frameP(PWd,PHt,k).map(([x,y])=>[x,y,0]),r,{n:LOW?220:360,m:9,closed:true}),G1,[0,PY,z],[0,0,0],1,NB);
 const L=line3(frameP(PWd,PHt,1.055).map(([x,y])=>[x,y+PY,-.29]),1).getSpacedPoints(LOW?90:128);L.pop();pearls(L,i=>i%8?.0165:.026,NB);
 /* a stone at the top, bottom and sides */
 for(const[x,y,s]of[[0,PHt,.075],[0,-PHt,.075],[PWd*.985,0,.055],[-PWd*.985,0,.055]]){add(new T.TorusGeometry(s*1.12,.011,10,36),G1,[x,PY+y,-.245],[0,0,0],[1,1.2,1],NB);add(cutG(14,1,1.2),AM,[x,PY+y,-.245],[0,0,0],s,NB);const o=[];for(let i=0;i<16;i++)o.push(V(x+Math.cos(i/16*2*PI)*s*1.38,PY+y+Math.sin(i/16*2*PI)*s*1.62,-.25));pearls(o,.0115,NB)}}
const plateN=nameplate(1.44,2.12,{bg:'#f8f0e4',ink:'#4a1d44',goldC:'#b07c30',ys:[.50,.20,.02,-.20,-.50],big:.250,small:.066,amp:.15,max:1.12,extra(x,g,mode,k){if(mode=='gold'){divider(x,.66,.17,k);divider(x,-.62,.17,k)}}});
{const c=line3(frameP(PWd*.99,PHt*.99).map(([x,y])=>[x,y,0]),1),g=new T.ShapeGeometry(new T.Shape(c.getSpacedPoints(160).map(p=>new T.Vector2(p.x,p.y)))),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/1.44+.5,p.getY(i)/2.12+.5);add(g,plateN.m,[0,PY,-.2765],[0,0,0],1,NB).castShadow=false}
const writeNames=()=>plateN.write();
/* ---- jewels lying on the satin: a pearl necklace with a pendant, and two rings ---- */
{const jw=new T.Group;jw.position.set(0,.62,.02);box.add(jw);{const box=jw;const c=line3([[-.86,-.40,-.27],[-.80,-.80,-.27],[-.56,-1.06,-.265],[-.24,-1.20,-.26],[0,-1.245,-.255],[.24,-1.20,-.26],[.56,-1.06,-.265],[.80,-.80,-.27],[.86,-.40,-.27]]),n=LOW?46:58,P=c.getSpacedPoints(n);pearls(P,i=>.021+.017*Math.pow(Math.sin(i/n*PI),2),box);
 const c2=line3([[-.86,-.62,-.29],[-.62,-1.16,-.28],[0,-1.44,-.26],[.62,-1.16,-.28],[.86,-.62,-.29]]);pearls(c2.getSpacedPoints(LOW?70:90),.0135,box);
 const pend=new T.Group;pend.position.set(0,-1.345,-.23);box.add(pend);add(new T.TorusGeometry(.082,.012,10,40),G1,[0,0,0],[0,0,0],[1,1.18,1],pend);add(cutG(16,1,1.18),AM,[0,0,.0],[0,0,0],.076,pend);const o=[];for(let i=0;i<18;i++)o.push(at4(V(Math.cos(i/18*2*PI)*.107,Math.sin(i/18*2*PI)*.126,0),.016));many(cutG(8),DI,o,pend);add(ball,pearlM,[0,-.178,.01],[0,0,0],[.031,.039,.031],pend);add(new T.CylinderGeometry(.006,.006,.03,8),G1,[0,-.137,0],[0,0,0],1,pend);
 for(const[x,y,rz,rx,s]of[[-.55,-1.42,.5,-.75,1],[-.36,-1.47,-.35,-.95,1.12]]){const g=new T.Group;g.position.set(x,y,-.25);g.rotation.set(rx,.25,rz);box.add(g);add(new T.TorusGeometry(.082*s,.0125,14,54),G1,[0,0,0],[0,0,0],1,g);if(s==1){add(cutG(14),DI,[0,.108,0],[-PI/2,0,0],.036,g);for(let k=0;k<4;k++)add(new T.CylinderGeometry(.004,.004,.05,6),G1,[Math.cos(k*PI/2+.78)*.027,.098,Math.sin(k*PI/2+.78)*.027],[0,0,0],1,g)}else{const q=[];for(let i=0;i<30;i++){const a=i/30*2*PI;q.push(at4(V(Math.cos(a)*.082*s,Math.sin(a)*.082*s,.011),.0085))}many(cutG(6),DI,q,g)}}
 for(const[x,s]of[[.50,1],[.70,.92]]){const g=new T.Group;g.position.set(x,-1.40,-.25);g.rotation.z=x>.6?-.5:.25;box.add(g);add(cutG(10),DI,[0,.10,0],[0,0,0],.026,g);add(new T.TorusGeometry(.030,.005,8,24),G1,[0,.10,0],[0,0,0],1,g);add(cutG(12,.72,1),AM,[0,.015,.01],[0,0,0],.052*s,g);add(new T.TorusGeometry(.055,.006,8,28),G1,[0,.015,.01],[0,0,0],[.76,1.02,1],g);add(ball,pearlM,[0,-.075,.01],[0,0,0],[.024,.030,.024],g)}}}
 {const F=flora({rose:roseG('#5c1650','#c78fc0'),pale:roseG('#c79aa6','#f6e6e2'),bloom:blossomG('#e9d5de','#fffaf6'),bud:budG('#7c9a6a','#e8cfdc'),leaf:leafG('#1f3a2c','#5f8464')},box);for(const m of[-1,1])F.cluster(m*.60,-1.02,-.30,.17,{roses:m>0?['pale','rose']:['rose','pale'],n:5,lv:9});F.cluster(0,1.02,-.32,.18,{roses:['pale','rose'],n:5,lv:9});F.done()}

/* ---- the lid ---- */
const lid=new T.Group;lid.position.set(0,BH,-.13);casket.add(lid);const LB=new T.Group;LB.position.y=-BH;lid.add(LB);LB.add(lidIn);add(ring2(BW-.095,BH-.095,.09,.05,.13,.008),plum,[0,0,-.155],[0,0,0],1,LB);add(ring2(BW-.090,BH-.090,.10,.022,.010,.006),G1,[0,0,-.170],[0,0,0],1,LB);
const ZW=(BW-.07)*2,ZH=(BH-.07)*2,zw=LOW?640:1000,zh=Math.round(zw*ZH/ZW);
const zari=(x,S)=>{const w=zw,h=zh,u=w/1000;x.save();x.scale(u,u);const H=h/u;x.strokeStyle=S.l;for(const[i,t]of[[54,7],[74,3],[128,3]]){x.lineWidth=t;x.beginPath();x.roundRect(i,i,1000-2*i,H-2*i,70);x.stroke()}
 /* running leaves between the two lines */
 const run=(X,Y,dx,dy,n)=>{for(let i=0;i<n;i++){const s=i%2?1:-1,a=Math.atan2(dy,dx);leaf2(x,S,X+dx*i,Y+dy*i,a+s*.62,34,9,s*.1)}};run(150,101,34,0,21);run(150,H-101,34,0,21);run(101,150,0,34,Math.floor((H-300)/34));run(899,150,0,34,Math.floor((H-300)/34));
 for(const[a,b,X,Y]of[[1,1,140,140],[-1,1,860,140],[1,-1,140,H-140],[-1,-1,860,H-140]])corner2(x,S,X,Y,a,b,.86);
 for(const s of[-1,1]){x.save();x.translate(500,H/2);x.scale(.84,.84*s);for(const m of[-1,1]){x.save();x.scale(m,1);vine2(x,S,[[6,-300],[60,-400],[150,-430],[205,-520],[150,-610],[70,-600]],{n:15,l:56,w:15,lw:5,seed:11,flowers:[[7,1]],r:34});vine2(x,S,[[285,-60],[330,-170],[290,-270],[215,-330]],{n:10,l:48,w:13,lw:4,seed:21,flowers:[[5,.9]],r:30});curl2(x,S,10,-330,-1.3,120,-1,1.15,6);x.restore()}leaf2(x,S,0,-330,-PI/2,120,32,0);bloom2(x,S,0,-640,52,7,.2,3);leaf2(x,S,0,-690,-PI/2,70,18,0);x.restore()}x.restore()};
const lidM=emboss({w:zw,h:zh,k:7,ao:.9,round:3,wide:10,rough:.95,goldRough:.36,grain:.10,height:x=>zari(x,HS),color:x=>{x.fillStyle='#2d0d2a';x.fillRect(0,0,zw,zh);zari(x,CS('#d6a04e','#7d4a16','#e0b364'))},gold:x=>zari(x,MS),make:phy,extra:{sheen:1,sheenColor:C('#a4568f'),sheenRoughness:.38,envMapIntensity:1.0}});
{const s=rrect(BW-.03,BH-.03,.14),g=new T.ExtrudeGeometry(s,{depth:.10,bevelEnabled:true,bevelSize:.045,bevelThickness:.045,bevelSegments:6,curveSegments:16});add(g,plum,[0,0,.03],[0,0,0],1,LB);
 const f=new T.ShapeGeometry(rrect(BW-.07,BH-.07,.10),16),p=f.attributes.position,u=f.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/ZW+.5,p.getY(i)/ZH+.5);add(f,lidM,[0,0,.1775],[0,0,0],1,LB);
 add(ring2(BW+.012,BH+.012,.17,.05,.03,.009),G1,[0,0,-.004],[0,0,0],1,LB);
 const rim=roundPts(BW-.052,BH-.052,.12,LOW?150:212).map(([x,y])=>V(x,y,.172));pearls(rim,.0165,LB);
 /* the inside of the lid: buttoned satin */
 add(new T.ShapeGeometry(rrect(BW-.05,BH-.05,.12)),phy({color:C('#cf9f97'),roughness:.4,side:T.BackSide,sheen:.6,sheenColor:C('#fff0e6')}),[0,0,-.006],[0,0,0],1,LB).castShadow=false;
 /* gold corners with a small stone */
 for(const a of[-1,1])for(const b of[-1,1]){const g=new T.Group;g.position.set(a*(BW-.20),b*(BH-.20),.185);g.scale.set(a,b,1);LB.add(g);for(const m of[0,1]){const f=(x,y)=>m?[y,x,.0]:[x,y,.0];add(tube([f(.125,.125),f(.02,.150),f(-.10,.125),f(-.165,.07),f(-.145,.02),f(-.105,.03),f(-.11,.062)],t=>.0125*(1-.55*t),{n:44}),G1,[0,0,.01],[0,0,0],1,g);add(tube([f(.06,.06),f(-.02,.07),f(-.06,.02),f(-.03,-.015),f(-.005,.01)],t=>.009*(1-.5*t),{n:30}),G1,[0,0,.012],[0,0,0],1,g)}add(cutG(12),AM,[.075,.075,.022],[0,0,0],.036,g);add(new T.TorusGeometry(.039,.0075,8,28),G1,[.075,.075,.022],[0,0,0],1,g)}
 /* the great medallion */
 const M=new T.Group;M.position.set(0,0,.19);M.scale.setScalar(.86);LB.add(M);const el=(a,b,n,z)=>Array.from({length:n},(_,i)=>[Math.cos(i/n*2*PI)*a,Math.sin(i/n*2*PI)*b,z]);
 add(new T.CircleGeometry(1,64),velvet('#4a1546','#c878b4'),[0,0,.004],[0,0,0],[.335,.425,1],M);for(const[a,b,r,z]of[[.345,.435,.017,.012],[.262,.345,.008,.014],[.176,.236,.014,.03]])add(tube(el(a,b,48,0),r,{n:150,closed:true}),G1,[0,0,z],[0,0,0],1,M);
 pearls(el(.303,.390,LOW?34:46,.022).map(p=>V(...p)),.0215,M);pearls(el(.374,.464,LOW?56:80,.012).map(p=>V(...p)),.0125,M);
 {const L=[];for(const p of el(.219,.290,26,.026))L.push(at4(V(...p),.0195));many(cutG(8),DI,L,M)}add(cutG(20,1,1.34),AM,[0,0,.035],[0,0,0],.168,M);
 for(const s of[-1,1]){const g=new T.Group;g.scale.y=s;M.add(g);for(const m of[-1,1]){add(tube([[0,.475,0],[m*.06,.545,0],[m*.145,.535,0],[m*.165,.47,0],[m*.12,.455,0],[m*.108,.492,0]],t=>.013*(1-.5*t),{n:40}),G1,[0,0,.012],[0,0,0],1,g);add(tube([[m*.012,.50,0],[m*.05,.60,0],[m*.02,.67,0],[0,.70,0]],t=>.010*(1-.4*t),{n:26}),G1,[0,0,.012],[0,0,0],1,g)}add(ball,pearlM,[0,.585,.022],[0,0,0],[.030,.038,.030],g);add(cutG(10),DI,[0,.505,.022],[0,0,0],.028,g);add(ball,pearlM,[0,.728,.014],[0,0,0],.018,g)}
 /* the clasp */
 const K=new T.Group;K.position.set(0,-BH+.0,.10);LB.add(K);add(new T.SphereGeometry(.105,32,20),G1,[0,-.02,.03],[0,0,0],[1,.85,.62],K);add(cutG(14),AM,[0,-.02,.098],[0,0,0],.046,K);add(new T.TorusGeometry(.050,.008,8,30),G1,[0,-.02,.098],[0,0,0],1,K)}

/* ---- the pages below: plum velvet, gold embroidery, pearl strands and roses ---- */
const wayN=LOW?512:1024,side2=(x,S)=>{const n=wayN,u=n/1024;x.save();x.scale(u,u);for(const m of[0,1]){x.save();if(m){x.translate(1024,0);x.scale(-1,1)}vine2(x,S,[[112,0],[84,130],[130,260],[92,390],[118,512],[84,640],[130,770],[92,900],[112,1024]],{n:46,l:34,w:10,lw:4,seed:5,flowers:[[6,1],[17,.8],[29,1],[40,.8]],r:30});x.restore()}x.restore()};
const wayM=emboss({w:wayN,k:6,ao:.8,rough:.95,goldRough:.4,grain:.08,height:x=>side2(x,HS),color:x=>{x.fillStyle='#34102f';x.fillRect(0,0,wayN,wayN);side2(x,CS('#c08d44','#6d3f16','#cda055'))},gold:x=>side2(x,MS),make:phy,extra:{sheen:.8,sheenColor:C('#9a4f86'),sheenRoughness:.42},rep:[1/2.2,1/2.2]});['map','normalMap','roughnessMap'].forEach(k=>wayM[k].offset.x=.5);
const way=makeWay(3.6,wayM,(g,len)=>{const F=flora({rose:roseG('#5c1650','#c78fc0'),pale:roseG('#c79aa6','#f6e6e2'),bloom:blossomG('#e9d5de','#fffaf6'),bud:budG('#7c9a6a','#e8cfdc'),leaf:leafG('#1f3a2c','#5f8464')},g);
 for(const s of[-1,1]){for(const[y,k,r]of[[1.35,.17,1],[-.45,.13,0]]){F.cluster(s*.99,y-(s>0?.5:0),0,k,{roses:r?['pale','rose']:['rose','pale'],n:6,face:-s})}
  const P=[];for(let i=0;i<=8;i++)P.push([s*(.93+.035*Math.sin(i/8*PI*4)),len/2-i/8*len,.0]);const c=line3(P);pearls(c.getSpacedPoints(LOW?70:104),.0145,g);
  for(let k=0;k<3;k++){const y=len/2-(k+.5)*len/3,A=line3([[s*1.06,y+.56,.03],[s*.86,y+.18,.05],[s*.84,y-.12,.05],[s*1.06,y-.52,.03]]);pearls(A.getSpacedPoints(LOW?28:40),i=>.0145+.008*Math.sin(i/40*PI),g);add(cutG(12,.8,1.1),AM,[s*.838,y-.02,.06],[0,0,0],.036,g);add(new T.TorusGeometry(.040,.007,8,26),G1,[s*.838,y-.02,.06],[0,0,0],[.82,1.12,1],g)}}F.done()},-.06);
/* the seam between the casket and the pages: a swag of roses */
const seam=new T.Group;scene.add(seam);{const F=flora({rose:roseG('#5c1650','#c78fc0'),pale:roseG('#c79aa6','#f6e6e2'),bloom:blossomG('#e9d5de','#fffaf6'),bud:budG('#7c9a6a','#e8cfdc'),leaf:leafG('#1f3a2c','#5f8464')},seam);for(let i=0;i<7;i++)F.cluster(-1.08+i*.36,SEAM+.06*Math.sin(i*2.2),-.02,i%2?.16:.21,{roses:i%2?['pale','rose']:['rose','pale'],n:6});F.done()}

const DATE_KIND=S=>shellDate(S,{bg:'#f8f0e8',gold:'#a8752a',dark:'#4a1d44'});
function pose(){const c=clock,n=ss(near),k=ss(span(1,10)),o=ss(span(8,66)),B=ss(span(10,84)),TH=mix(.34,1.02,B),q=Math.max(0,(f-66)/fps),A=o*2.20-.05*Math.exp(-3*q)*Math.sin(q*9)*(f>66?1:0);
 /* the lid swings up toward the guest and stands open behind the box */
 lid.rotation.x=-A;lid.position.z=-.13+.03*k;casket.rotation.x=-TH;casket.position.set(0,mix(.10,-.82,B),mix(-.25,-.95,B));
 const W=mix(mix(2.34,Math.max(2.16,4.6*cam.aspect),ss(span(30,100))),2.16,ss(roll/(stage.clientHeight||800))),{H,go}=travel(W),live=(1-n)*(.35+.65*ss(span(60,110))),up=.16*B*(1-n);way.at(-go,H);seam.visible=go<6.6;casket.visible=go<5;wall.visible=go<5&&B>.02;table.receiveShadow=go<1.4;
 follow(-go,[-2.6,3.6,6]);const g=f<2?(c%4.4)/1.6:((c+2)%6)/2;f<2?sweep(g,-.9,.9,.1,.75,1.5):sweep(n>.4?2:g,-.9,.9,.7,.25,1.5);
 cam.position.set(live*(sx*.75+.40*Math.sin(c*.42)),live*(-sy*.35+.14*Math.sin(c*.37+1))-go+up,W/.30);cam.lookAt(0,-go+up,-1.1*B*(1-n));tapHint()}
const GALLERY='stack';
lettering(plateN,'write',60,112);
const TEXT='write';
