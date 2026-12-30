/* Gift Box: the lid jumps off a wrapped present, balloons rise out of it and gather round the name. */
const FACES=[['400 80px Gloock','Ira 1'],['80px "Noto Serif Telugu"','ఐరా'],['400 80px "DM Sans"','Aa']],FONTS={name:'Gloock,Georgia,serif',en:'Gloock,Georgia,serif',body:'"DM Sans",system-ui,sans-serif',te:'"Noto Serif Telugu","Kohinoor Telugu",serif',teScale:.74};
const[HINT,DATE_HOW]=TAPS('Tap the present to open it','బహుమతిని తాకి తెరవండి','Peel back the wrapping paper','రంగు కాగితాన్ని పక్కకు లాగండి','Open the present again','బహుమతిని మళ్ళీ తెరవండి'),OUT=70,END=132;
const BL='#e9b3a6',CR='#f6e7d6',SG='#a9b79a',GO='#d2a055',RO='#cf8478';
scene.background=C('#f3dfd3');key.color.set('#fff0de');key.intensity=2.3;key.shadow.radius=LOW?4:8;R.toneMappingExposure=1.18;
const SET=new T.Group;scene.add(SET);

/* the corner of a bright room: wall and floor in one sweep, with window light on it */
const wallT=canvas(LOW?512:1024,LOW?512:1024,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#f7e8dc');g.addColorStop(.55,'#f0d8ca');g.addColorStop(1,'#e8c9ba');x.fillStyle=g;x.fillRect(0,0,w,h);x.filter=`blur(${w*.012}px)`;x.fillStyle='rgba(255,246,228,.62)';for(let i=0;i<2;i++)for(let j=0;j<3;j++){const X=w*(.34+i*.155),Y=h*(.10+j*.145)+i*w*.045;x.beginPath();x.moveTo(X,Y);x.lineTo(X+w*.135,Y+w*.040);x.lineTo(X+w*.135,Y+w*.040+h*.12);x.lineTo(X,Y+h*.12);x.fill()}x.filter='none'},1).t;
{const P=[],U=[],N=26,pr=[];for(let i=0;i<8;i++)pr.push([-1.55,3.4-i*.62]);for(let i=0;i<=10;i++){const a=i/10*PI/2;pr.push([-1.55+.6*(1-Math.cos(a)),-.94-.6*Math.sin(a)])}pr.push([1,-1.54],[3.6,-1.54]);pr.forEach(([z,y],j)=>{for(let i=0;i<N;i++){P.push((i/(N-1)-.5)*7,y,z);U.push(i/(N-1),1-j/(pr.length-1)*.98)}});const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(gridI(N,pr.length).reverse());g.computeVertexNormals();add(g,std({map:wallT,roughness:.95,envMapIntensity:.75}),[0,0,0],[0,0,0],1,SET).castShadow=false}

/* the present */
const paperM=emboss({w:LOW?256:512,k:3,ao:.2,round:2,rough:.55,height:x=>{const n=x.canvas.width;x.fillStyle='#777';for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.beginPath();x.arc((i+.5+(j%2)*.5)%4.0001*n/4,(j+.5)*n/4,n*.030,0,7);x.fill()}},color:x=>{const n=x.canvas.width;x.fillStyle=CR;x.fillRect(0,0,n,n);x.fillStyle='#dca45c';for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.beginPath();x.arc((i+.5+(j%2)*.5)%4.0001*n/4,(j+.5)*n/4,n*.028,0,7);x.fill()}},gold:x=>{const n=x.canvas.width;x.fillStyle='#777';for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.beginPath();x.arc((i+.5+(j%2)*.5)%4.0001*n/4,(j+.5)*n/4,n*.028,0,7);x.fill()}},rep:[1.6,1.6]}),ribM=satinM(RO),insideM=std({color:C('#f0cfc2'),roughness:.8,side:2});
{const m=paperM;m.map&&(m.map.needsUpdate=true)}
const BW=1.16,BH=.74,BOX=new T.Group;BOX.position.set(-.04,-1.53,-.10);BOX.rotation.set(.30,-.46,0,'XYZ');SET.add(BOX);
const wallOf=(w,h,to,m=paperM)=>{const g=sheet([[-w/2,0],[w/2,0],[w/2,h],[-w/2,h]],.012,.018,.006);return a=>{const o=new T.Group;o.rotation.y=a*PI/2;to.add(o);add(g,m,[0,0,w/2-.024],[0,0,0],1,o);add(new T.BoxGeometry(.17,h+.004,.006),ribM,[0,h/2,w/2+.004],[0,0,0],1,o);return o}};
for(const a of[0,1,2,3])wallOf(BW,BH,BOX)(a);add(new T.PlaneGeometry(BW*.97,BW*.97),insideM,[0,.03,0],[-PI/2,0,0],1,BOX);const inGlow=halo([0,BH*.75,0],1.5,'#ffcf8f',.0,BOX);
const LID=new T.Group;BOX.add(LID);const LW=BW+.075;for(const a of[0,1,2,3])wallOf(LW,.19,LID)(a);add(sheet([[-LW/2,-LW/2],[LW/2,-LW/2],[LW/2,LW/2],[-LW/2,LW/2]],.03,.014,.008),paperM,[0,.183,0],[-PI/2,0,0],1,LID);for(const a of[0,1])add(new T.BoxGeometry(.17,.005,LW+.02),ribM,[0,.209,0],[0,a*PI/2,0],1,LID);
const BOW=bowG(.74,ribM,LID);BOW.position.set(0,.30,.0);BOW.rotation.set(-.42,.46,0);
const shade0=contact([0,-1.525,0],2.5,1.9,.55,SET,'110,56,42');

/* balloons */
const cols=[latexM(BL),latexM(CR),latexM(SG),pearlB('#f0d6c8'),chrome(GO),latexM(RO)];
const BAL=[[-.70,1.60,-.55,.27,0],[.74,1.52,-.50,.27,1],[-.40,1.88,-.80,.25,2],[.36,1.94,-.85,.25,0],[-.86,1.10,-.25,.21,1],[.88,1.02,-.25,.21,5],[-.58,1.14,.02,.155,4],[.60,1.10,.02,.145,3],[-.93,.68,-.10,.155,3],[.95,.60,-.12,.150,4],[-.73,.74,.10,.095,5],[.77,.70,.12,.090,2],[0,2.06,-1.0,.27,5],[-.10,1.60,-.95,.24,3]].map(([x,y,z,r,c],i)=>{const o=add(balloonG,cols[c],[x,y,z],[0,0,0],r,SET);return{o,x,y,z,r,d:i*2.1+(i%3)*1.5,p:i*1.7}});
const STR=strings(BAL.length+1,std({color:C('#e7c9a4'),roughness:.5,emissive:C('#e7c9a4'),emissiveIntensity:.25}),.0065,SET);
let NUMB=null;const goldF=foilM('#dca551');
const namesN=nameplate(1.92,1.24,{alpha:true,ink:'#7d4a3e',goldC:'#a85645',goldR:150,ys:YS(.47,.30,0,-.20,-.47),big:.285,small:.080,max:1.66,px:1300,bump:.006}),nm1=pane(1.92,1.24,namesN.m,[0,.10,.42],SET);
const writeNames=()=>{namesN.write();if(!NUMB&&AGE)NUMB=foilNum(AGE,.74,goldF,SET)};
const burst=paperFall(LOW?70:130,[GO,'#f3e2c8',BL,RO],{from:[0,-.75,.1],up:4.2,wide:1.25,size:.034,to:SET});

/* the pages below: warm paper with balloons and loose ribbons along both sides */
const wayM=std({map:wrap(canvas(256,256,(x,w)=>{x.fillStyle='#f6e6da';x.fillRect(0,0,w,w);x.globalAlpha=.10;x.globalCompositeOperation='multiply';x.drawImage(fibre.image,0,0,w,w)},1).t,.5,.5),roughness:.95,envMapIntensity:.8});
const way=makeWay(3.6,wayM,(g,len)=>{for(const s of[-1,1])for(const[x,y,r,c]of[[1.02,1.30,.20,0],[.98,.90,.12,4],[1.06,.62,.16,1],[1.05,-.55,.18,s>0?2:5],[.97,-.92,.10,3],[1.08,-1.15,.14,0]])add(balloonG,cols[(c+(s>0?1:0))%6],[s*x,y+(s>0?-.42:0),.12+r],[.15,0,-s*.25],r,g);
 for(const s of[-1,1])add(strip((t,u)=>[s*(1.0+.05*Math.sin(t*9))+u*.018*Math.cos(t*9),.15-t*.9+(s>0?-.42:0),.05+.03*Math.sin(t*11)],40,3),ribM,[0,0,0],[0,0,0],1,g)});

/* the date is under a sheet of wrapping paper that is peeled away */
const DATE_KIND=S=>{const G=new T.Group;S.add(G);const card=sheet([[-1.16,-1.30],[1.16,-1.30],[1.16,1.30],[-1.16,1.30]],.07,.03,.012);add(card,std({color:C('#fffaf3'),roughness:.8}),[0,0,-.06],[0,0,0],1,G);
 const rf=datePlate(2.2,{bg:'#fff8ef',goldC:'#a85645',goldR:140,ink:'#7d4a3e'}),pl=pane(2.2,2.2,rf.m,[0,.02,-.006],G);pl.receiveShadow=true;{const g=gold('#d2a055',.25);for(const[w,h,q]of[[2.16,2.42,.10],[2.06,2.32,.07]])add(tube(roundLine(w,h,q),q>.08?.010:.004,{closed:true,n:200,m:7}),g,[0,0,-.01],[0,0,0],1,G)}
 /* the paper curls round a roller that travels to the left */
 const A=LOW?70:110,B=6,Wp=2.46,Hp=2.74,geo=new T.BufferGeometry,P=new Float32Array(A*B*3),U=[];for(let j=0;j<B;j++)for(let i=0;i<A;i++)U.push(i/(A-1)*1.25,j/(B-1)*1.4);geo.setAttribute('position',new T.BufferAttribute(P,3));geo.setAttribute('uv',new T.Float32BufferAttribute(U,2));geo.setIndex(gridI(A,B));
 const wm=std({map:canvas(512,512,(x,w)=>{x.fillStyle='#d98f82';x.fillRect(0,0,w,w);x.fillStyle='#f7e6d8';const q=seq(17);for(let i=0;i<4;i++)for(let j=0;j<4;j++){const X=(i+.5+(j%2)*.5)*w/4,Y=(j+.5)*w/4;for(const d of[0,-w]){x.save();x.translate(X+d,Y);x.rotate((i+j)*.7);for(let k=0;k<5;k++){x.rotate(2*PI/5);x.beginPath();x.ellipse(0,-w*.030,w*.014,w*.026,0,0,7);x.fill()}x.fillStyle='#d2a055';x.beginPath();x.arc(0,0,w*.011,0,7);x.fill();x.fillStyle='#f7e6d8';x.restore()}}},1).t,roughness:.5,side:2,envMapIntensity:.9});wrap(wm.map,1,1);const pap=add(geo,wm,[0,0,.02],[0,0,0],1,G);
 const bow=bowG(.80,satinM('#f3e2cf'),G);bow.position.set(0,0,.12);const band=add(new T.PlaneGeometry(2.48,.17),satinM('#f3e2cf'),[0,0,.045],[0,0,0],1,G);
 const bl=[[-1.42,-1.0,.20,0],[1.46,-1.12,.22,2],[-1.60,-1.62,.24,1],[1.62,-1.70,.20,4],[-1.18,-1.86,.17,5],[1.20,-1.90,.18,3]].map(([x,y,r,c],i)=>({x,y,r,i,o:add(balloonG,cols[c],[x,-4,.3],[0,0,0],r,G)})),dust=goldDust(G,LOW?22:38,1.5);
 return{view:[3.75,4.3],cy:-.30,pan:'pan-y',gain:.75,secs:1.9,span:3.0,set(p,t,since){const e=cl(p*1.08),off=e*(Wp+1.4),X=Wp/2-off,r=.13+.05*e;for(let j=0;j<B;j++)for(let i=0;i<A;i++){const s=(i/(A-1)-.5)*Wp,y=(j/(B-1)-.5)*Hp,q=(j*A+i)*3,tl=.10*e*(y/Hp),d=s-(X+tl);let x=s,z=0;if(d>0){const a=d/r,R=r*(1+.012*a);x=X+tl+R*Math.sin(a);z=r-R*Math.cos(a)+.0}P[q]=x;P[q+1]=y;P[q+2]=z}geo.attributes.position.needsUpdate=true;geo.computeVertexNormals();pap.visible=p<.995;pap.position.x=-1.2*ss((p-.7)/.3);
   const b=ss(p*4);bow.position.set(-.0-2.6*ss(p*2.2),-.6*b*b,.12+.35*b);bow.rotation.z=.6*b;bow.visible=p<.5;band.position.x=-2.7*ss(p*2.4);band.visible=p<.5;
   bl.forEach(k=>{const u=act2(p,since,.2+k.i*.18,2.0+k.i*.2);k.o.position.set(k.x+.02*Math.sin(t+k.i),mix(-3.6,k.y,u)+.03*Math.sin(t*1.1+k.i*2),.3);k.o.rotation.z=.08*Math.sin(t*.8+k.i)});dust(since)},write(){rf.write()}}};

const tmpA=V(0,0,0),tmpB=V(0,0,0);
function pose(){const c=clock,wig=f<2?Math.max(0,Math.sin(c*1.6))**14:0,sh=span(2,14)*(1-span(14,20)),lt=span(15,48),up=ss(span(10,74));SET.position.y=.72*(1-up);
 BOX.rotation.z=.022*Math.sin(c*38)*wig+.03*Math.sin(f*2.1)*sh;
 /* the lid jumps, turns over once and comes to rest behind the box */
 const a=lt,h=Math.sin(PI*Math.min(1,a*.93));LID.position.set(1.02*ss(a)+0,BH-.13+.05*sh*Math.abs(Math.sin(f*1.3))+2.0*h*(1-.12*a)-.52*ss(a),-.92*ss(a));LID.rotation.set(-.55*ss(a),.2*ss(a),-(2*PI+1.16)*ss(Math.pow(a,.9)));if(a>=1)LID.rotation.z=-1.16;
 BOW.rotation.z=.03*Math.sin(c*1.3);inGlow.lit(.42*ss(span(14,26))*(1-.6*ss(span(60,120))));
 BAL.forEach((b,i)=>{const t=cl((f-19-b.d*.75)/44),e=1-Math.pow(1-t,2.6),y0=-1.05,k=mix(.45,1,ss(t*2)),x=mix(0,b.x,ss(t*1.15)),y=mix(y0,b.y,e),z=mix(-.1,b.z,ss(t*1.4)),d=t>0?1:0;b.o.visible=t>0;b.o.scale.setScalar(b.r*k);b.o.position.set(x+.022*Math.sin(c*.8+b.p)*d,y+.028*Math.sin(c*1.05+b.p*2)*d,z);b.o.rotation.set(0,b.p,(-x*.16+.05*Math.sin(c*.7+b.p)));
  tmpA.copy(b.o.position);tmpA.y-=b.r*k*1.33;tmpB.set(-.02+b.x*.15,-.98,-.16);STR.set(i,t>0?tmpA:tmpB,tmpB,-b.x*.18*e,.008)});
 if(NUMB){const t=cl((f-34)/50),e=swing(t,.9);NUMB.visible=t>0;const y=mix(-1.0,1.22,e);NUMB.position.set(.015*Math.sin(c*.9),y+.02*Math.sin(c*1.1),mix(-.1,-.02,t));NUMB.scale.setScalar(mix(.35,1,ss(t*1.6)));NUMB.rotation.set(0,.24*Math.sin(c*.55)+(1-e)*3,.03*Math.sin(c*.8));tmpA.copy(NUMB.position);tmpA.y-=.40;STR.set(BAL.length,t>0?tmpA:tmpB,tmpB,.03,.0)}else STR.set(BAL.length,tmpB,tmpB);
 namesN.m.opacity=ss(span(74,81));nm1.visible=f>73;nm1.position.y=.10+.06*(ss(span(74,120))-1);burst(f<18?0:f<END?(f-18)/fps:9);
 const{go}=shot(way,mix(1.86,2.02,ss(span(8,90))),{sun:[-3.0,3.4,5.6]});SET.visible=go<4.3;sweep(((c+2)%7)/2.2,-.8,.8,1.2,.9,1.6)}
const GALLERY='stack';
lettering(namesN,'pop',74,130);
const TEXT='pop';
