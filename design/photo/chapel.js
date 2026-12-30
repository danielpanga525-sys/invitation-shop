/* Cathedral Veil: a pearl and lace bridal veil is lifted, and the couple walk up a cathedral aisle towards the coloured window. */
const END=172,FACES=[['30px "Pinyon Script"','Joel'],['400 30px "EB Garamond"','Wedding'],['30px Suranna','వివాహ'],['400 30px "Noto Serif Telugu"','తాకండి']],DATE_HOW={en:'Touch to let the window light in',te:'వెలుగు కోసం తాకండి'},TAPME={en:'Touch to lift the veil',te:'మేలిముసుగు తీయడానికి తాకండి'};
EVENT.te.dateTitle='వివాహ తేదీ';
const world=el('div','world',sceneEl),hall=pic('ch-hall','hall',world),win=el('div','win',world),beam=el('div','beam',world),pair=pic('ch-pair','pair',world),candle=el('div','glim',world),dusk=el('div','dusk',sceneEl);sceneEl.append(title);
const gl0=el('canvas','veil',sceneEl),still=pic('ch-veil','veil flat',sceneEl),words=el('div','words',sceneEl),AIR=air('petal',LOW?9:18,['#ffffff','#d9cfc0']);
/* the veil is a real cloth: a fine net of points that gathers into folds as it rises */
const cloth=(()=>{const g=gl0.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:!LOW});if(!g)return null;
 const sh=(k,s)=>{const o=g.createShader(k);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw g.getShaderInfoLog(o);return o},P=g.createProgram();
 g.attachShader(P,sh(g.VERTEX_SHADER,`attribute vec2 p;uniform float t,c;uniform vec4 fit;varying vec2 u,o;varying float s,a;
 void main(){vec2 q=vec2(mix(-.05,1.05,p.x),mix(-.03,1.045,p.y));float d=p.x*.30,g=smoothstep(0.,1.,clamp(t*1.62-d,0.,1.)),h=smoothstep(0.,1.,clamp(t*1.75-.45-d,0.,1.));
 float ph=p.y*30.+p.x*4.+sin(p.x*9.)*.9-t*3.;float amp=g*(1.-.25*h);
 float y=mix(q.y,q.y*.2,g)-h*.5+sin(p.x*9.42)*.035*g*p.y+sin(ph)*.011*amp;
 float x=q.x+sin(c*.7+p.y*3.2)*.0045*p.y*(1.+4.*g)-g*.05*(p.x-.2)*p.y;
 float br=cos(c*.7+p.y*2.6+p.x*7.)*.022;s=1.+br-.20*amp*(.5+.5*cos(ph))+.05*amp*sin(ph)-.10*g*(1.-p.y);a=1.-.16*g;
 o=p;u=fit.xy+p*fit.zw;gl_Position=vec4(x*2.-1.,1.-y*2.,0.,1.);}`));
 g.attachShader(P,sh(g.FRAGMENT_SHADER,`precision mediump float;uniform sampler2D m;varying vec2 u,o;varying float s,a;void main(){vec3 k=texture2D(m,u).rgb*s;float e=1.-.024*(1.-abs(sin(o.x*26.))),b=a*(1.-smoothstep(e-.003,e,o.y))*smoothstep(0.,.004,o.x)*(1.-smoothstep(.996,1.,o.x));gl_FragColor=vec4(k*b,b);}`));
 g.linkProgram(P);g.useProgram(P);const X=36,Y=110,v=[],ix=[];for(let j=0;j<=Y;j++)for(let i=0;i<=X;i++)v.push(i/X,j/Y);for(let j=0;j<Y;j++)for(let i=0;i<X;i++){const a=j*(X+1)+i;ix.push(a,a+1,a+X+1,a+1,a+X+2,a+X+1)}
 g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array(v),g.STATIC_DRAW);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),g.STATIC_DRAW);const l=g.getAttribLocation(P,'p');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
 const U=n=>g.getUniformLocation(P,n),T=U('t'),C=U('c'),F=U('fit');let up=false,W=0,H=0;
 return{draw(t){if(!still.naturalWidth)return false;if(!up){g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,still);for(const[k,z]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,z);up=true}
  const d=Math.min(devicePixelRatio||1,LOW?1.25:2),w=Math.round(stage.clientWidth*d),h=Math.round(stage.clientHeight*d);if(w!=W||h!=H){W=gl0.width=w;H=gl0.height=h;g.viewport(0,0,w,h);const A=w/h,B=still.naturalWidth/still.naturalHeight,fx=Math.min(1,A/B),fy=Math.min(1,B/A);g.uniform4f(F,(1-fx)/2,1-fy,fx,fy)}
  g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.uniform1f(T,t);g.uniform1f(C,clock);g.drawElements(g.TRIANGLES,ix.length,g.UNSIGNED_SHORT,0);return true}}})();
const plate=()=>{const[a,b]=INVITE[lang];words.innerHTML='';el('p','a',words).textContent=WORDS[lang][0];el('p','b',words,`<span>${a}</span><span>${b}</span>`);el('p','c',words).textContent=TAPME[lang];again()};
const pose=()=>{const br=calm?0:Math.sin(clock*.6),u=seg(12,84),far=ss(seg(30,168));
 AIR.draw(clock,(1-near)*ss(seg(84,116))*.8);sceneEl.style.transform=near>0?`translateY(${-near*16}%)`:'none';
 words.style.opacity=1-ss(seg(1,16));words.style.filter=f>1&&f<17?`blur(${seg(1,16)*7}px)`:'none';words.style.transform=`translateY(${-seg(1,16)*14}px)`;
 const on=u<1;gl0.style.visibility=on?'visible':'hidden';if(on){const ok=cloth&&cloth.draw(u);still.style.visibility=ok?'hidden':'visible';if(!ok)still.style.transform=`translateY(${-ss(u)*104}%)`}else still.style.visibility='hidden';
 world.style.transform=`translateX(-50%) scale(${mix(1.12,1,ss(seg(14,120)))+far*.02})`;pair.style.transform=`scale(${mix(1.014,.994,far)+br*.0012})`;
 win.style.opacity=.5+.14*br+.3*(1-ss(seg(40,120)));beam.style.opacity=(.5+.12*br)*ss(seg(50,130));candle.style.opacity=.7+(calm?0:.16*Math.sin(clock*5.7)*Math.sin(clock*2.9));
 if(L.length){focusIn(L[0],96,112);focusIn(L[1],104,128);focusIn(L[2],120,130);focusIn(L[3]||[],126,150);focusIn(L[4]||[],148,168)}};
/* date: light from the coloured window passes over the lace, and the day is written in ink behind it */
const dateBox=(host,done)=>{const sec=$('date'),book=el('div','book'),sweep=el('div','sweep',null,'<div class="book lit"></div><div class="glass"></div>'),ray=el('div','ray'),b=el('div','bigday');sec.prepend(book,sweep,ray);host.after(b);host.hidden=true;b.id='bloom';b.tabIndex=0;b.setAttribute('role','button');let on=false,t1;
 const o={words(){b.setAttribute('aria-label',DATE_HOW[lang]);document.querySelector('[data-k=dateHow]').textContent=DATE_HOW[lang];b.innerHTML='';dayWords().forEach(([c,t])=>{const p=el('p',c,b);el('span','',p).textContent=t})},
 reset(){clearTimeout(t1);on=false;sec.classList.remove('lighted')},open(){if(on)return;on=true;sec.classList.add('lighted');t1=setTimeout(done,calm?0:3300)}};
 sec.addEventListener('click',e=>{if(!e.target.closest('.btn'))o.open()});b.onkeydown=e=>(e.key=='Enter'||e.key==' ')&&(e.preventDefault(),o.open());return o};
for(const[i,c]of[['moments','l'],['moments','r'],['place','l'],['place','r']])$(i).prepend(el('div','leaf '+c));
{const a=el('div','arch');a.setAttribute('aria-hidden','true');$('place').querySelector('h2').before(a)}
const GALLERY='wide';
