/* Moving text. A design sets TEXT to one of: write (gold runs along the words), pop (letters grow), rise (letters come up), spark (letters light up here and there), flip (letters turn over).
   1. page headings, as ordinary letters. Telugu moves word by word, so no letter ever breaks. */
const headText=()=>{document.body.dataset.text=TEXT;let seed=3;document.querySelectorAll('#walk h2,#place h3,#list h3').forEach(h=>{const s=h.textContent;if(!s)return;h.setAttribute('aria-label',s);if(TEXT=='write')return;h.textContent='';let n=0;const all=[];s.split(' ').forEach((w,k)=>{if(k)h.append(' ');const b=document.createElement('span');b.className='wd';b.setAttribute('aria-hidden','true');h.append(b);for(const c of lang=='te'?[w]:[...w]){const q=document.createElement('span');q.className='lt';q.textContent=c;q.style.setProperty('--n',n++);all.push(q);b.append(q)}});
 if(TEXT=='spark')all.forEach(q=>{seed=seed*73%101;q.style.setProperty('--n',(seed/101*n*.8).toFixed(1))})})};

/* 2. the names, which are painted on a 3D surface: the surface itself shows them letter by letter while the opening runs from a to b */
const cellsOf=(x,q,m)=>{let a=[...q];if(lang=='te')try{a=[...new Intl.Segmenter('te',{granularity:'grapheme'}).segment(q)].map(e=>e.segment)}catch{a=q.split(/(?<= )/)}let p='';return a.map(c=>{const l=x.measureText(p).width/m;p+=c;return[l,x.measureText(p).width/m]})};
const lettering=(P,mode,a,b)=>{const W=512,D=new Uint8Array(W*5*4),tx=new T.DataTexture(D,W,5);tx.magFilter=tx.minFilter=T.NearestFilter;const uL={value:Array.from({length:5},()=>new T.Vector4(-1,0,1,.5))},uM={value:Array.from({length:5},()=>new T.Vector2(.5,.1))},{w,h,alpha,paper,bg}=P.of,geo=P.geo,uBg={value:C(bg)};
 const fill=()=>{const L=geo.map((g,i)=>g&&{...g,i}).filter(Boolean),mid=!!geo[2],S=mid?[0,.13,.40,.46,.78]:[0,.14,0,.44,.77],U=mid?[.30,.40,.18,.40,.22]:[.32,.40,1,.40,.23];for(let i=0;i<5;i++)uL.value[i].set(-1,0,1,.5);
  L.forEach((g,j)=>{const up=L[j-1],top=up?((up.y-.26*up.s)+(g.y+.82*g.s))/2/h+.5:2,hw=g.m/2/w;uL.value[g.i].set(top,S[g.i],U[g.i],hw);uM.value[g.i].set((g.y+.30*g.s)/h+.5,g.s/h);
   for(let x=0;x<W;x++){const v=((x+.5)/W-.5+hw)/(2*hw);let c=g.c.find(q=>v<q[1])||g.c.at(-1);if(v<0)c=g.c[0];const at=e=>Math.round(Math.min(1,Math.max(0,.5-hw+e*2*hw))*65535),l=at(c==g.c[0]?-.2:c[0]),r=at(c==g.c.at(-1)?1.2:c[1]);D.set([l>>8,l&255,r>>8,r&255],(g.i*W+x)*4)}});tx.needsUpdate=true;
  if(!alpha){const c=P.m.map.image,d=c.getContext('2d').getImageData(c.width*.02|0,c.height*.3|0,8,c.height*.4|0).data,v=[0,0,0];for(let i=0;i<d.length;i++)if(i%4<3)v[i%4]+=d[i]/255/(d.length/4);uBg.value.setRGB(...v).convertSRGBToLinear()}};   /* the true colour of the empty surface */
 const wr=P.write;P.write=()=>{geo.length=0;wr();fill()};
 const m=P.m;m.defines={...m.defines,LMODE:['write','pop','rise','spark','flip'].indexOf(mode)};if(alpha)m.defines.LALPHA='';
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uL,uM,uC:{value:tx},uR:{get value(){return cl((f-a)/(b-a))}},uBg,uPa:{value:paper/255}});
  const at=k=>T.ShaderChunk[k].replace(/\bvUv\b/g,'nUv');
  s.fragmentShader='uniform vec4 uL[5];uniform vec2 uM[5];uniform sampler2D uC;uniform float uR,uPa;uniform vec3 uBg;float gR=1.;\n'+s.fragmentShader
  .replace('#include <bumpmap_pars_fragment>',T.ShaderChunk.bumpmap_pars_fragment.replace(/bumpScale \*/g,'gR * bumpScale *'))
  .replace('#include <map_fragment>',`vec2 nUv=vUv;float lR=1.,lG=0.;if(uR<1.){vec4 L=uL[0];vec2 M=uM[0];float row=0.,bot=-1.;for(int i=0;i<5;i++){if(uL[i].x<0.)continue;if(vUv.y<uL[i].x){L=uL[i];M=uM[i];row=float(i);bot=-1.;}else if(bot<0.)bot=uL[i].x;}
   float t=clamp((uR-L.y)/L.z,0.,1.);if(t<1.){vec4 c4=floor(texture2D(uC,vec2(vUv.x,(row+.5)/5.))*255.+.5);float l=(c4.x*256.+c4.y)/65535.,r=(c4.z*256.+c4.w)/65535.;
   #if LMODE==0
    float q=clamp((vUv.x-.5+L.w)/(2.*L.w),0.,1.),e=t*1.3-q;lR=smoothstep(0.,.12,e);lG=lR*(1.-smoothstep(.10,.30,e));
   #else
    vec2 o=vec2((max(l,.5-L.w)+min(r,.5+L.w))*.5,M.x);float q=clamp((o.x-.5+L.w)/(2.*L.w),0.,1.);
    #if LMODE==3
     q=fract(sin(o.x*91.7+row*7.3)*437.5);
    #endif
    float u=clamp((t*1.45-q)/.45,0.,1.),v=u-1.;
    #if LMODE==1
     float k=mix(.15,1.,1.+2.4*v*v*v+1.4*v*v);nUv=o+(vUv-o)/k;lR=smoothstep(0.,.3,u);
    #elif LMODE==2
     nUv.y+=-v*v*v*M.y*.75;lR=u*u*(3.-2.*u);
    #elif LMODE==3
     lR=smoothstep(0.,.45,u);lG=sin(u*3.1416);
    #else
     nUv.x=o.x+(vUv.x-o.x)/max(.03,sin(u*1.5708));lR=smoothstep(0.,.12,u);lG=.6*(1.-u);
    #endif
    if(nUv.x<l||nUv.x>r||nUv.y<bot||nUv.y>L.x)lR=0.;
   #endif
   }}gR=lR;
`+at('map_fragment')+`
   float lK=smoothstep(0.,.12,texture2D(metalnessMap,nUv).r);
   #ifdef LALPHA
    diffuseColor.a*=lR;
   #else
    diffuseColor.rgb=mix(diffuseColor.rgb,uBg,lK*(1.-lR));
   #endif`)
  .replace('#include <roughnessmap_fragment>',at('roughnessmap_fragment')+'\n#ifndef LALPHA\nroughnessFactor=mix(uPa,roughnessFactor,lR);\n#endif')
  .replace('#include <metalnessmap_fragment>',at('metalnessmap_fragment')+'\n#ifndef LALPHA\nmetalnessFactor*=lR;\n#endif')
  .replace('#include <emissivemap_fragment>',at('emissivemap_fragment')+'\n#ifndef LALPHA\ntotalEmissiveRadiance=mix(totalEmissiveRadiance,emissive*uBg,lK*(1.-lR));\n#endif\ntotalEmissiveRadiance+=(diffuseColor.rgb*.9+.10)*lG*lK*lR;')}};

/* 3. names made of separate lines (Temple Doors, Balloon Arch): the light runs along each line */
const lineIn=(m,get)=>{m.onBeforeCompile=s=>{s.uniforms.uR={get value(){return get()}};s.fragmentShader='uniform float uR;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\nfloat lE=uR*1.3-smoothstep(.05,.95,vUv.x),lR=smoothstep(0.,.12,lE);diffuseColor.a*=lR;diffuseColor.rgb+=diffuseColor.rgb*.8*lR*(1.-smoothstep(.1,.3,lE))*step(uR,.999);')}};
