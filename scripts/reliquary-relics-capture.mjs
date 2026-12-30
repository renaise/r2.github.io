import {createRequire} from 'module';import fs from 'fs';const require=createRequire('/Users/renaise/.claude/node_modules/');const p=require('puppeteer-core');const W=ms=>new Promise(r=>setTimeout(r,ms));
// Reliquary cover: 8 objects from the live tool, one full turn each, read straight off its canvas. Run in a scratch folder: node reliquary-relics-capture.mjs 240, then ffmpeg:
// 8 inputs (-framerate 30 -i rel/N/%03d.png) -> xstack=grid=4x2,hue=s=0.35,eq=gamma=1.15
const N=+process.argv[2],C=[['Arch gate','Washi'],['Pierced sphere','Concrete'],['Bone','Washi'],['Colonnade','Concrete'],['Oval form','Concrete'],['Totem','Washi'],['Halo','Concrete'],['Bust','Washi']];
const zs=[1.05,1.1,1,1.3,1.05,1,1.25,.95];const ph=[.06,0,.1,.08,.02,.05,.12,.07];
const b=await p.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:'new',protocolTimeout:120000,args:['--use-angle=metal','--enable-gpu']});
async function one(i){const[o,s]=C[i],d=`rel/${i}`;fs.mkdirSync(d,{recursive:true});const g=await (await b.createBrowserContext()).newPage();await g.setViewport({width:1440,height:810,deviceScaleFactor:1.5});
 await g.evaluateOnNewDocument(()=>{window.__m=null;window.__q=[];const R=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=f=>window.__m==null?R(f):(window.__q.push(f),0);
  for(const K of[WebGLRenderingContext,WebGL2RenderingContext]){const P=K.prototype,gu=P.getUniformLocation,u2=P.uniform2f,u2v=P.uniform2fv,u1=P.uniform1f;P.getUniformLocation=function(pr,n){const l=gu.call(this,pr,n);if(l)l.__n=n;return l};
  P.uniform2f=function(l,x,y){if(l&&l.__n==='u_mouse'&&window.__m!=null){x=window.__m;y=.62}return u2.call(this,l,x,y)};P.uniform2fv=function(l,v){if(l&&l.__n==='u_mouse'&&window.__m!=null)v=[window.__m,.62];return u2v.call(this,l,v)};
  P.uniform1f=function(l,x){if(l&&l.__n==='u_time'&&window.__m!=null)x=4;return u1.call(this,l,x)};
  for(const f of['drawArrays','drawElements']){const o=P[f];P[f]=function(...a){if(window.__m!=null){window.__c=this.canvas;const w=this.drawingBufferWidth,h=this.drawingBufferHeight;this.enable(this.SCISSOR_TEST);this.scissor(Math.floor(w*.26),Math.floor(h*.05),Math.ceil(w*.48),Math.ceil(h*.9))}return o.apply(this,a)}}}});
 await g.goto('https://artifactory.codexfoundry.com',{waitUntil:'domcontentloaded',timeout:45000});await g.waitForFunction(n=>[...document.querySelectorAll('button')].some(b=>(b.getAttribute('aria-label')||b.title||b.textContent).trim()===n),{timeout:40000,polling:300},o);await W(1500);
 const cl=n=>g.evaluate(n=>{const e=[...document.querySelectorAll('button')].filter(b=>(b.getAttribute('aria-label')||b.title||b.textContent).trim()===n);e[0]?.click();return e.length},n);
 const r=[await cl(o),await cl(s)];await W(1500);const info=await g.evaluate(()=>[...document.querySelectorAll('canvas')].map(c=>c.width+'x'+c.height).join());const t0=Date.now();
 await g.evaluate(()=>{window.__m=.5});await W(200);
 for(let k=0;k<N;k++){const u=await g.evaluate((m,Z)=>{window.__m=m;const q=window.__q.splice(0);const t=performance.now();q.forEach(f=>f(t));const c=window.__c;if(!c)return 'none'+q.length;const x=window.__o||(window.__o=Object.assign(document.createElement('canvas'),{width:480,height:540}));const z=x.getContext('2d');z.imageSmoothingQuality='high';const s=c.height/810;z.drawImage(c,(c.width-480*s*Z)/2,(810-540*Z)/2*s,480*s*Z,540*s*Z,0,0,480,540);return x.toDataURL('image/png').split(',')[1]},.5+(k/N+ph[i])*4.18879,zs[i]);
  if(u.startsWith('none')){console.log(o,u);break}fs.writeFileSync(`${d}/${String(k).padStart(3,'0')}.png`,Buffer.from(u,'base64'))}
 console.log(o,r,info,Date.now()-t0,'ms');await g.close()}
const q=[0,1,2,3,4,5,6,7];await Promise.all([0,1].map(async()=>{while(q.length)await one(q.shift())}));await b.close();
