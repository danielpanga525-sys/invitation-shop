/* Birthday Cake: a tiered cake waits in a dark room; the candles catch one after another and their light brings up the name. */
const FACES=[['400 80px "Playfair Display"','Meera 16'],['80px "Noto Serif Telugu"','మీరా'],['400 80px Lato','Aa']],FONTS={name:'"Playfair Display",Georgia,serif',en:'"Playfair Display",Georgia,serif',body:'Lato,system-ui,sans-serif',te:'"Noto Serif Telugu","Kohinoor Telugu",serif',teScale:.76};
const[HINT,DATE_HOW]=TAPS('Tap to light the candles','తాకి కొవ్వొత్తులు వెలిగించండి','Lift the silver cover','వెండి మూతను పైకి ఎత్తండి','Light the candles again','కొవ్వొత్తులు మళ్ళీ వెలిగించండి'),OUT=74,END=128;
scene.background=C('#2b1420');key.color.set('#ffd9b0');key.shadow.radius=LOW?4:7;
const SET=new T.Group;scene.add(SET);
/* the wall, with panels just visible, and a curtain of small lights */
const wallM=PAINT(LOW?512:900,LOW?512:900,(x,w)=>{const g=x.createRadialGradient(w*.5,w*.52,w*.04,w*.5,w*.52,w*.62);g.addColorStop(0,'#8a3f4c');g.addColorStop(.35,'#5d2a3c');g.addColorStop(1,'#22101c');x.fillStyle=g;x.fillRect(0,0,w,w);x.lineWidth=w*.004;for(const[X,Y,a,b]of[[.19,.12,.62,.62],[-.48,.12,.60,.62],[.86,.12,.60,.62]])for(const[o,c]of[[0,'rgba(255,206,180,.16)'],[.006,'rgba(10,2,8,.40)'],[.022,'rgba(255,206,180,.10)'],[.028,'rgba(10,2,8,.30)']])x.strokeStyle=c,x.strokeRect(w*(X+o),w*(Y+o),w*(a-2*o),w*(b-2*o));x.globalAlpha=.08;x.globalCompositeOperation='overlay';x.drawImage(fibre.image,0,0,w,w)});
const wall=pane(6.4,6.4,wallM,[0,.35,-2.1],SET);
const bulbs=(()=>{const q=seq(23),L=[[],[],[]];for(let k=0;k<15;k++){const X=-1.75+k*.25+.03*q(),n=9+Math.floor(q()*8);for(let i=0;i<n;i++)L[(k+i)%3].push([X+.02*Math.sin(i*1.3),2.7-i*.20-.05*q(),-1.95+.1*q(),(.6+.8*q())*(Math.abs(X)<1.25&&i>3&&i<13?.34:1)])}return L.map((l,j)=>{const m=new T.MeshBasicMaterial({map:GLOW,color:'#000',transparent:true,depthWrite:false,blending:T.AdditiveBlending}),o=many(new T.PlaneGeometry(1,1),m,l.map(p=>at4(V(p[0],p[1],p[2]),.13*p[3])),SET);flat(o);return m})})();
/* the table */
const tableM=phy({color:C('#4a2430'),roughness:.30,clearcoat:.6,clearcoatRoughness:.2,envMapIntensity:.5});add(new T.CylinderGeometry(2.1,2.1,.06,90),tableM,[0,-1.72,-.35],[0,0,0],1,SET);contact([0,-1.685,-.1],1.9,1.5,.75,SET,'14,4,10');

/* the stand and three tiers of buttercream */
const G1=gold('#d8a65a',.2),CK=new T.Group;CK.position.set(0,-1.69,-.1);SET.add(CK);const turn=(P,m,to=CK,n=72)=>add(new T.LatheGeometry(P.map(p=>new T.Vector2(Math.max(.0001,p[0]),p[1])),n),m,[0,0,0],[0,0,0],1,to);
turn([[0,0],[.30,0],[.31,.012],[.27,.03],[.10,.06],[.055,.11],[.05,.16],[.075,.20],[.20,.235],[.74,.25],[.765,.262],[.765,.276],[.74,.282],[0,.282]],G1);pearls(Array.from({length:64},(_,i)=>{const a=i/64*2*PI;return V(Math.cos(a)*.766,.250,Math.sin(a)*.766)}),.011,CK);
const creamN=noise(LOW?128:256,[[2,31],[3,67],[5,127]]).t,cream=c=>phy({color:C(c),roughness:.52,sheen:.3,sheenRoughness:.5,sheenColor:C('#fff0e4'),bumpMap:wrap(creamN,2,1),bumpScale:.0035,envMapIntensity:.8,emissive:C(c),emissiveIntensity:.03});
const TI=[[.60,.282,.46,'#f7e7dc'],[.435,.742,.40,'#e9b9b0'],[.285,1.142,.34,'#f7e7dc']];
TI.forEach(([r,y,h,c],k)=>{const P=[[0,y],[r-.004,y]];for(let i=0;i<=8;i++){const a=i/8*PI/2,b=.035;P.push([r-b+b*Math.cos(a),y+h-b+b*Math.sin(a)])}P.push([0,y+h]);turn(P,cream(c),CK,96);const n=[74,56,38][k];pearls(Array.from({length:n},(_,i)=>{const a=i/n*2*PI;return V(Math.cos(a)*(r+.008),y+.018,Math.sin(a)*(r+.008))}),.0205,CK,k==1?cream('#f7e7dc'):cream('#e9b9b0'))});
/* warm caramel-gold drip over two of the tiers */
const dripM=phy({color:C('#b06a35'),roughness:.16,clearcoat:1,clearcoatRoughness:.05,metalness:.35,envMapIntensity:1});
for(const[r,y,sd2]of[[.285,1.482,5],[.435,1.142,11]]){const q=seq(sd2),N=Math.round(r*52),D=Array.from({length:N},()=>.05+.13*q()),A=LOW?140:240,B=16,P=[];for(let j=0;j<B;j++)for(let i=0;i<=A;i++){const a=i/A*2*PI,k=i/A*N,c=Math.floor(k),fr=k-c-.5,l=.030+D[c%N]*Math.pow(Math.max(0,1-Math.pow(Math.abs(fr)/.42,2.6)),.55),v=j/(B-1);let R,Y;if(v<.25){R=mix(0.02,r-.02,v/.25);Y=y+.012}else if(v<.42){const t=(v-.25)/.17*PI/2;R=r-.022+.036*Math.sin(t);Y=y-.018+.030*Math.cos(t)}else{const t=(v-.42)/.58;R=r+.014+.010*Math.sin(t*PI*.9)*(Math.abs(fr)<.4?1:.2)-(t>.96?.016:0);Y=y-.018-l*t}P.push(Math.cos(a)*R,Y,Math.sin(a)*R)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(gridI(A+1,B).reverse());g.computeVertexNormals();dripM.side=2;add(g,dripM,[0,0,0],[0,0,0],1,CK)}
/* sugar flowers climbing one side */
{const F=flora({rose:roseG('#c8727a','#f6cfc8',LOW?15:23),cream:roseG('#eabfa0','#fff4ea',LOW?15:23),deep:roseG('#7d2338','#c4566a',LOW?15:23),bloom:blossomG('#f3d2cc','#fffaf4','#d9a441'),bud:budG('#8fa37a','#f2d6cf'),leaf:leafG('#53684a','#93a67f')},CK),at=(a,r,y,s,k,o={})=>{F.cluster(Math.sin(a)*r,y,Math.cos(a)*r,s,{roses:k,n:6,lv:9,face:Math.sin(a)*1.6,...o})};
 at(-.62,.62,.52,.145,['rose','cream','deep']);at(-.30,.60,.40,.10,['cream','rose']);at(-1.0,.60,.70,.11,['deep','cream']);at(.52,.455,.90,.115,['cream','deep','rose']);at(.85,.44,1.06,.085,['rose','cream']);at(-.75,.30,1.20,.075,['deep','rose']);at(.95,.62,.34,.08,['rose','cream'],{n:4});F.done()}

/* candles: on the rim of every tier, lit from the top downwards */
const CA=[];for(let i=0;i<5;i++){const a=(i-2)*.62;CA.push([Math.sin(a)*.215,1.49,Math.cos(a)*.215-.02,.19])}for(let i=0;i<8;i++){const a=-1.52+i*.434;if(i!=5)CA.push([Math.sin(a)*.372,1.148,Math.cos(a)*.372,.17])}
const waxM=phy({color:C('#fff4e4'),roughness:.42,clearcoat:.3,emissive:C('#ffb56a'),emissiveIntensity:0});many(new T.CylinderGeometry(.0135,.0135,1,14),waxM,CA.map(c=>at4(V(c[0],c[1]+c[3]/2,c[2]),[1,c[3],1])),CK);many(new T.CylinderGeometry(.002,.002,.03,6),std({color:C('#2a1a14')}),CA.map(c=>at4(V(c[0],c[1]+c[3]+.012,c[2]),1)),CK);
many(new T.TorusGeometry(.0145,.0032,6,16),G1,CA.flatMap(c=>[.25,.5,.75].map(k=>at4(V(c[0],c[1]+c[3]*k,c[2]),1,new T.Quaternion().setFromEuler(new T.Euler(PI/2+.35,0,0))))),CK);
const flameG=new T.LatheGeometry(Array.from({length:14},(_,i)=>{const t=i/13;return new T.Vector2(.0145*Math.pow(Math.max(.0001,Math.sin(PI*Math.pow(t,.72))),.9),.072*t)}),14),flameM=new T.MeshBasicMaterial({color:new T.Color(3.6,1.75,.55)}),flames=many(flameG,flameM,CA.map(()=>at4(V(0,0,0),0)),CK);flat(flames);
const FL=CA.map(c=>halo([c[0],c[1]+c[3]+.045,c[2]+.03],.36,'#ff9d45',0,CK)),big=halo([0,-.0,-1.2],4.2,'#ff8a48',0,SET),cand=new T.PointLight(C('#ffb066'),0,5,2);cand.position.set(0,.34,.75);SET.add(cand);
let NUMB=null;const numM=foilM('#e6ae5c',.16);
const namesN=nameplate(1.92,1.30,{alpha:true,ink:'#ffe9d6',goldC:'#ffd591',goldR:70,glow:'#8a5a24',ys:YS(.50,.31,0,-.20,-.48),big:.275,small:.078,max:1.62,px:1300,bump:.007});namesN.m.emissiveIntensity=.6;const nm1=pane(1.92,1.30,namesN.m,[0,1.08,.05],SET);
const writeNames=()=>{namesN.write();if(!NUMB&&AGE){NUMB=foilNum(AGE,.27,numM,CK);NUMB.position.set(0,1.66,-.10)}};
const dust=dustUp(SET,LOW?26:46,1.1,'#ffcf7a');

/* below: the same dark wall with candles in glass and flowers at both sides */
const wayM=std({map:wrap(canvas(256,256,(x,w)=>{x.fillStyle='#3c1a2a';x.fillRect(0,0,w,w);x.globalAlpha=.16;x.globalCompositeOperation='overlay';x.drawImage(fibre.image,0,0,w,w)},1).t,.5,.5),roughness:.9,envMapIntensity:.55});
const way=makeWay(3.4,wayM,(g,len)=>{const F=flora({rose:roseG('#c8727a','#f6cfc8',LOW?13:19),cream:roseG('#eabfa0','#fff4ea',LOW?13:19),deep:roseG('#7d2338','#c4566a',LOW?13:19),bloom:blossomG('#f3d2cc','#fffaf4','#d9a441'),bud:budG('#8fa37a','#f2d6cf'),leaf:leafG('#41543c','#7f936c')},g);for(const s of[-1,1]){const h=s>0?.5:0;F.cluster(s*1.02,1.2-h,0,.18,{roses:['rose','cream','deep'],n:7,face:-s*.5});F.cluster(s*1.02,-.55-h,0,.15,{roses:['cream','deep'],n:6,face:-s*.5});F.vine([[s*1.02,1.0-h,.01],[s*.95,.6-h,.02],[s*.99,.15-h,.02],[s*1.02,-.35-h,.01]],14,.095);for(const y of[.28,-1.25]){const Y=y-h;halo([s*.97,Y,.08],.5,'#ff9d45',.55,g);add(flameG,flameM,[s*.97,Y-.02,.06],[0,0,0],1.25,g).castShadow=false;add(new T.CylinderGeometry(.034,.034,.13,16),waxM,[s*.97,Y-.10,.05],[0,0,0],1,g)}}F.done()},-.06);

/* the date waits on a plate under a silver cover */
const DATE_KIND=S=>{const G=new T.Group;S.add(G);const t2=(P,m,n=100)=>add(lathe(P,n),m,[0,0,0],[0,0,0],1,G),china=phy({color:C('#fbf3ea'),roughness:.22,clearcoat:.8,clearcoatRoughness:.08}),gd=gold('#d8a65a',.2);
 t2([[0,-.10],[1.0,-.10],[1.62,.02],[1.66,.045],[1.62,.055],[1.30,-.02],[0,-.02]],china);add(new T.TorusGeometry(1.64,.018,10,140),gd,[0,0,.045],[0,0,0],1,G);add(new T.TorusGeometry(1.30,.007,8,130),gd,[0,0,-.012],[0,0,0],1,G);
 t2([[1.18,-.02],[1.18,.05],[1.16,.085],[1.10,.10],[0,.10]],cream('#f3cfc6'));const rf=datePlate(2.1,{alpha:true,goldC:'#7d2338',goldR:150,ink:'#5a1f30'}),pl=pane(2.1,2.1,rf.m,[0,0,.108],G);
 const N=22,rg=roseG('#c8727a','#f9d9d2',LOW?13:19),cg=roseG('#eabfa0','#fff4ea',LOW?13:19),fm=floraM(),ros=[rg,cg].map((g,k)=>many(g,fm,Array.from({length:N/2},()=>at4(V(0,0,0),0)),G)),pr=pearls(Array.from({length:66},()=>V(0,0,0)),.02,G),dst=goldDust(G,LOW?20:34,1.6);
 const D=new T.Group;G.add(D);const silver=phy({color:C('#e4e3e6'),metalness:1,roughness:.13,clearcoat:.4,envMapIntensity:1.15,transparent:true}),dome=[];for(let i=0;i<=22;i++){const a=i/22*PI/2;dome.push([1.42*Math.sin(a),.86*Math.cos(a)])}dome.push([1.50,-.01],[1.53,.0],[1.53,.02]);add(lathe(dome,LOW?64:110),silver,[0,0,.06],[0,0,0],1,D).material.side=2;add(new T.TorusGeometry(1.45,.028,10,120),silver,[0,0,.09],[0,0,0],1,D);for(const[r,z]of[[1.06,.63],[.52,.86]])add(new T.TorusGeometry(r,.010,8,100),silver,[0,0,z],[0,0,0],1,D);add(lathe([[.0,1.22],[.09,1.20],[.13,1.12],[.09,1.03],[.045,.99],[.06,.94],[.16,.915]],40),silver,[0,0,.0],[0,0,0],1,D);
 return{view:[3.75,4.1],cy:-.05,pan:'pan-y',gain:.7,secs:2.1,span:3.7,set(p,t,since){const e=ss(p);D.position.set(.25*e,3.9*Math.pow(e,1.5),1.35*Math.sin(Math.min(1,e*1.3)*PI/2));D.rotation.set(-.95*ss(p*1.5),0,-.12*e);silver.opacity=1-ss((p-.42)/.3);D.visible=p<.72;
   for(let i=0;i<N;i++){const k=swing((p>=1&&since<0?9:since-.5-i*.075)/.55),a=i/N*2*PI+PI/2;ros[i%2].setMatrixAt(i>>1,at4(V(Math.cos(a)*1.36,Math.sin(a)*1.36,.05),(i%2?.32:.38)*k,new T.Quaternion().setFromEuler(new T.Euler(-.35*Math.sin(a),.35*Math.cos(a),a+(1-k)*3))))}ros.forEach(o=>o.instanceMatrix.needsUpdate=true);
   for(let i=0;i<66;i++){const k=act2(p,since,1.4+i*.015,1.7+i*.015),a=i/66*2*PI;pr.setMatrixAt(i,at4(V(Math.cos(a)*1.19,Math.sin(a)*1.19,.05),.021*k))}pr.instanceMatrix.needsUpdate=true;dst(since)},write(){rf.write()}}};

const tmpC=new T.Color;
function pose(){const c=clock,lit=i=>ss((f-6-i*4.6)/7),all=CA.reduce((a,_,i)=>a+lit(i),0)/CA.length,fl=.94+.06*Math.sin(c*9)*Math.sin(c*5.3),B=ss(span(40,96));
 CA.forEach((k,i)=>{const l=lit(i),w=.10*Math.sin(c*7+i*2.1)+.05*Math.sin(c*13+i);flames.setMatrixAt(i,at4(V(k[0],k[1]+k[3]+.012,k[2]),[l,l*(1+.12*Math.sin(c*11+i*1.7)),l],new T.Quaternion().setFromEuler(new T.Euler(0,0,w*.6))));FL[i].lit(.42*l*fl)});flames.instanceMatrix.needsUpdate=true;
 R.toneMappingExposure=mix(mix(.62,1.12,all),1.05,ss(near));cand.intensity=9*all*fl;big.lit(.36*all*fl);waxM.emissiveIntensity=.30*all;key.intensity=mix(.75,1.55,all);key.color.set('#8d9bd0').lerp(tmpC.set('#ffdcb8'),Math.max(all,ss(near)));wallM.color.setScalar(mix(.34,1,all));
 bulbs.forEach((m,j)=>m.color.set('#ffb566').multiplyScalar((.05+1.0*B)*(.75+.25*Math.sin(c*1.4+j*2.1))));
 CK.rotation.y=mix(-.5,0,ss(span(1,100)))+.05*Math.sin(c*.35);if(NUMB)NUMB.rotation.y=-CK.rotation.y*.8;
 const up=ss(span(4,86));SET.position.y=.72*(1-up);namesN.m.opacity=ss(span(66,73));nm1.visible=f>65;nm1.position.y=1.08+.06*(ss(span(66,116))-1);dust(f<60?-1:f<END?(f-60)/fps:9);
 const{go}=shot(way,mix(1.78,2.02,up),{sun:[-3.2,3.6,5.2]});SET.visible=go<4.3;glint.intensity=0}
const GALLERY='stack';
lettering(namesN,'rise',66,126);
const TEXT='rise';
