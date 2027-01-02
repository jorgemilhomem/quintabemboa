// Contraste medido pelos píxeis por baixo de cada texto (ver skill quinta-certificar-entregaveis).
// Uso: NODE_PATH=$(npm root -g) node scripts/certify/contrast.js <pasta-public> <saida.json> <pagina>...
// Ex.: NODE_PATH=$(npm root -g) node scripts/certify/contrast.js public /tmp/cert/contrast.json index en/index
// Limiares WCAG: 4.5:1 texto normal, 3:1 texto grande (>=24px, ou >=18.66px a negrito). Precisa de Playwright (não está no package.json).
// Vistas: mob 390x844, peq 375x667, desk 1440x900. Também assinala transbordo horizontal (overflow).
import { createRequire } from 'node:module';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const [root,out,...pages]=process.argv.slice(2);
if(!root||!out||!pages.length){console.error('Uso: node scripts/certify/contrast.js <pasta> <saida.json> <pagina>...');process.exit(1)}
const T={'.html':'text/html; charset=utf-8','.svg':'image/svg+xml','.jpg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2','.mp4':'video/mp4','.css':'text/css','.js':'text/javascript'};
const s=http.createServer((q,r)=>{let p=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(!fs.existsSync(p))p+='.html';if(!fs.existsSync(p)){r.statusCode=404;return r.end()}r.setHeader('content-type',T[path.extname(p)]||'application/octet-stream');r.end(fs.readFileSync(p))});
const lum=(r,g,b)=>{const f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(r)+.7152*f(g)+.0722*f(b)};
s.listen(0,async()=>{const b=await chromium.launch({proxy:process.env.HTTPS_PROXY?{server:process.env.HTTPS_PROXY,bypass:'localhost,127.0.0.1'}:undefined});const res=[];
for(const [n,o] of [['mob',{viewport:{width:390,height:844},isMobile:true,hasTouch:true}],['peq',{viewport:{width:375,height:667},isMobile:true,hasTouch:true}],['desk',{viewport:{width:1440,height:900}}]]){
 const c=await b.newContext(o),m=await(await b.newContext()).newPage();
 for(const pg of pages){const p=await c.newPage();await p.goto(`http://127.0.0.1:${s.address().port}/${pg}`,{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(2600);
  const h=await p.evaluate(()=>document.documentElement.scrollHeight),vh=o.viewport.height,seen={};
  const ov=await p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);if(ov>0)res.push({pg,n,overflow:ov});
  for(let y=0,i=0;y<h&&i<60;y+=Math.round(vh*.6),i++){await p.evaluate(y=>window.scrollTo({top:y,behavior:'instant'}),y);await p.waitForTimeout(900);
   const els=await p.evaluate(()=>{const out=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let t,id=0;
    while(t=w.nextNode()){const e=t.parentElement;if(!t.textContent.trim()||!e||e.closest('#maquete-aviso,script,style'))continue;
     let op=1,vis=true;for(let a=e;a;a=a.parentElement){const cs=getComputedStyle(a);op*=+cs.opacity;if(cs.visibility==='hidden'||cs.display==='none')vis=false}
     if(!vis||op<.5)continue;const r=document.createRange();r.selectNodeContents(t);const cs=getComputedStyle(e);
     const rects=[...r.getClientRects()].filter(q=>q.width>4&&q.height>6&&q.top>=0&&q.bottom<=innerHeight&&q.left>=0&&q.right<=innerWidth)
      .filter(q=>{const hit=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return hit&&(hit===e||e.contains(hit)||hit.contains(e))});
     if(!rects.length)continue;const col=cs.color.match(/[\d.]+/g).map(Number);
     out.push({text:t.textContent.trim().slice(0,60),sel:e.tagName.toLowerCase()+(e.className&&typeof e.className==='string'?'.'+e.className.trim().split(/\s+/).join('.'):''),col,alpha:(col[3]??1)*op,size:parseFloat(cs.fontSize),weight:+cs.fontWeight,rects:rects.map(q=>[q.left,q.top,q.width,q.height])})}
    return out});
   const st=await p.addStyleTag({content:'*,*::before,*::after{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important;text-decoration-color:transparent!important;caret-color:transparent!important;transition:none!important}#maquete-aviso{visibility:hidden!important}'});
   const png=(await p.screenshot()).toString('base64');await st.evaluate(e=>e.remove());
   const r=await m.evaluate(async({png,els})=>{const im=new Image();im.src='data:image/png;base64,'+png;await im.decode();const cv=document.createElement('canvas');cv.width=im.width;cv.height=im.height;const x=cv.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);
     return els.map(e=>{const px=[];for(const [l,t,w,h] of e.rects){const d=x.getImageData(l|0,t|0,Math.max(1,w|0),Math.max(1,h|0)).data;for(let i=0;i<d.length;i+=16)px.push([d[i],d[i+1],d[i+2]])}return px})},{png,els});
   els.forEach((e,k)=>{const rs=r[k].map(bg=>{const fg=[0,1,2].map(i=>e.col[i]*e.alpha+bg[i]*(1-e.alpha));const a=lum(...fg),z=lum(...bg);return (Math.max(a,z)+.05)/(Math.min(a,z)+.05)}).sort((a,b)=>a-b);
    const worst=rs[Math.floor(rs.length*.1)];const need=(e.size>=24||(e.size>=18.66&&e.weight>=700))?3:4.5;const key=e.sel+'|'+e.text;
    if(worst<need&&(!seen[key]||worst<seen[key].ratio))seen[key]={pg,n,y,sel:e.sel,text:e.text,ratio:+worst.toFixed(2),need}})}
  res.push(...Object.values(seen));await p.close()}
 await c.close()}
fs.writeFileSync(out,JSON.stringify(res,null,1));const by={};res.forEach(r=>{const k=r.pg+' '+r.n;by[k]=(by[k]||0)+1});console.log(by);await b.close();s.close()});
