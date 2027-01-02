// Capturas por viewport para certificação independente de entregáveis (ver skill quinta-certificar-entregaveis).
// Uso: NODE_PATH=$(npm root -g) node scripts/certify/shots.js <pasta-public> <pasta-saida> <pagina>...
// Ex.: NODE_PATH=$(npm root -g) node scripts/certify/shots.js public /tmp/cert/pt index en/index
// Precisa de Playwright instalado (global ou local); não está no package.json.
// Vistas: mob 390x844, peq 375x667 (ecrã pequeno), desk 1440x900. Captura por scroll, página inteira em fatias de viewport.
import { createRequire } from 'node:module';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const [root, out, ...pages] = process.argv.slice(2);
if (!root || !out || !pages.length) { console.error('Uso: node scripts/certify/shots.js <pasta> <saida> <pagina>...'); process.exit(1); }
const T={'.html':'text/html; charset=utf-8','.svg':'image/svg+xml','.jpg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2','.mp4':'video/mp4','.css':'text/css','.js':'text/javascript'};
const s=http.createServer((q,r)=>{let p=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(!fs.existsSync(p))p+='.html';if(!fs.existsSync(p)){r.statusCode=404;return r.end()}r.setHeader('content-type',T[path.extname(p)]||'application/octet-stream');r.end(fs.readFileSync(p))});
s.listen(0,async()=>{const b=await chromium.launch({proxy:process.env.HTTPS_PROXY?{server:process.env.HTTPS_PROXY,bypass:'localhost,127.0.0.1'}:undefined});
fs.mkdirSync(out,{recursive:true});
for(const [n,o] of [['mob',{viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true}],['peq',{viewport:{width:375,height:667},deviceScaleFactor:1,isMobile:true,hasTouch:true}],['desk',{viewport:{width:1440,height:900}}]]){
 const c=await b.newContext({...o,ignoreHTTPSErrors:false});
 for(const pg of pages){const p=await c.newPage();await p.goto(`http://127.0.0.1:${s.address().port}/${pg}`,{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(2600);
  const h=await p.evaluate(()=>document.documentElement.scrollHeight),vh=o.viewport.height;let i=0;
  for(let y=0;y<h&&i<40;y+=Math.round(vh*0.85),i++){await p.evaluate(y=>window.scrollTo({top:y,behavior:'instant'}),y);await p.waitForTimeout(700);await p.screenshot({path:`${out}/${pg.replace(/\//g,'_')}-${n}-${String(i).padStart(2,'0')}.png`})}
  console.log(pg,n,h,i);await p.close()}
 await c.close()}
await b.close();s.close()});
