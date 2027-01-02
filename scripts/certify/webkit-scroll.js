// Teste do scroll da caminhada em WebKit com perfil de iPhone, contra o site publicado.
// Uso: PW_DIR=<pasta com node_modules/playwright> node scripts/certify/webkit-scroll.js
// Escreve em OUT_DIR/notices.txt uma linha por anotação (máx. 4000 caracteres cada).
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync } from 'node:fs';

const require = createRequire(`${process.env.PW_DIR || process.cwd()}/`);
const pw = require('playwright');

const URL_ = process.env.TARGET_URL || 'https://staging.quintabemboa.com/home-b-chegada';
const OUT = process.env.OUT_DIR || '/tmp/wk-out';
const ENGINE = process.env.ENGINE || 'webkit';
// Posições no percurso e blocos de texto esperados em cada uma (intervalos data-from/data-to da página).
const POS = [0, 0.1, 0.28, 0.4, 0.52, 0.72, 0.9, 1];
const EXPECT = [[0], [0], [1], [], [2], [3], [4], [4]];
const TYPES = { webp: /^image\/webp/, jpg: /^image\/jpeg/, jpeg: /^image\/jpeg/, png: /^image\/png/, svg: /^image\/svg\+xml/, mp4: /^video\/mp4/, woff2: /^(font\/woff2|application\/font-woff2)/ };

// Limita o requestAnimationFrame a cerca de 15 fps.
const THROTTLE = () => {
  let last = 0;
  window.requestAnimationFrame = (cb) => {
    const wait = Math.max(0, last + 66 - performance.now());
    return setTimeout(() => { last = performance.now(); cb(last); }, wait);
  };
  window.cancelAnimationFrame = (id) => clearTimeout(id);
};
// Regista o último fotograma desenhado no canvas, sem alterar o desenho.
const SPY = () => {
  const draw = CanvasRenderingContext2D.prototype.drawImage;
  CanvasRenderingContext2D.prototype.drawImage = function (img, ...rest) {
    if (img instanceof HTMLImageElement && this.canvas.classList.contains('film')) {
      window.__frame = img.src.split('/').pop();
      window.__draws = (window.__draws || 0) + 1;
    }
    return draw.call(this, img, ...rest);
  };
};

const notices = [];
function emit(kind, name, payload) {
  const size = 3900;
  const parts = Math.max(1, Math.ceil(payload.length / size));
  for (let i = 0; i < parts; i++) notices.push(`WK|${kind}|${name}|${i + 1}|${parts}|${payload.slice(i * size, (i + 1) * size)}`);
}

async function run(browser, name, opts) {
  const context = await browser.newContext({ ...pw.devices['iPhone 13'], reducedMotion: opts.reduced ? 'reduce' : 'no-preference' });
  await context.addInitScript(SPY);
  if (opts.throttle) await context.addInitScript(THROTTLE);
  const page = await context.newPage();
  const failed = [], badStatus = [], badType = [], consoleErrors = [];
  let frames = 0;
  page.on('requestfailed', (r) => failed.push(`${r.url().split('/').slice(3).join('/')} ${r.failure()?.errorText}`));
  page.on('response', (r) => {
    const path = new globalThis.URL(r.url()).pathname;
    if (r.status() >= 400) badStatus.push(`${r.status()} ${path}`);
    const ext = path.split('.').pop().toLowerCase();
    const type = r.headers()['content-type'] || '';
    if (TYPES[ext] && r.status() < 300 && !TYPES[ext].test(type)) badType.push(`${path} ${type}`);
    if (/\/media\/b\/m\d{3}\.webp/.test(path) && r.status() < 300) frames++;
  });
  page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text().slice(0, 160)); });
  page.on('pageerror', (e) => consoleErrors.push(`pageerror ${String(e.message).slice(0, 160)}`));

  const res = await page.goto(URL_, { waitUntil: 'load', timeout: 45000 });
  await page.waitForTimeout(2500);
  const info = await page.evaluate(() => ({
    walk: document.documentElement.classList.contains('walk'),
    reduced: matchMedia('(prefers-reduced-motion: reduce)').matches,
    vw: innerWidth, vh: innerHeight,
    arrivalH: Math.round(document.querySelector('.arrival')?.getBoundingClientRect().height || 0),
    stageH: document.querySelector('.stage')?.offsetHeight || 0,
    poster: document.querySelector('.poster')?.naturalWidth || 0,
    beats: [...document.querySelectorAll('.arrival .beat')].map((b) => b.textContent.trim().replace(/\s+/g, ' ').slice(0, 40)),
  }));
  const fps = await page.evaluate(() => new Promise((done) => {
    let n = 0; const t0 = performance.now();
    const step = () => { n++; if (performance.now() - t0 < 1000) requestAnimationFrame(step); else done(n); };
    requestAnimationFrame(step);
  }));

  const positions = [], shots = [];
  let prevY = 0;
  for (let i = 0; i < POS.length; i++) {
    const y = await page.evaluate((p) => {
      const a = document.querySelector('.arrival'), s = document.querySelector('.stage');
      const top = a.getBoundingClientRect().top + scrollY;
      const walk = document.documentElement.classList.contains('walk');
      const span = walk ? a.offsetHeight - s.offsetHeight : Math.max(0, a.offsetHeight - innerHeight);
      return Math.round(top + p * span);
    }, POS[i]);
    for (let k = 1; k <= 12; k++) {
      await page.evaluate((to) => scrollTo({ top: to, behavior: 'instant' }), Math.round(prevY + ((y - prevY) * k) / 12));
      await page.waitForTimeout(60);
    }
    prevY = y;
    await page.waitForTimeout(2500);
    const state = await page.evaluate(() => {
      const film = document.querySelector('.film');
      const c = document.createElement('canvas'); c.width = 24; c.height = 42;
      const x = c.getContext('2d'); x.drawImage(film, 0, 0, 24, 42);
      const d = x.getImageData(0, 0, 24, 42).data;
      let h = 2166136261, lum = 0, opaque = 0;
      for (let j = 0; j < d.length; j += 4) {
        for (let q = 0; q < 4; q++) h = Math.imul(h ^ d[j + q], 16777619) >>> 0;
        lum += (d[j] + d[j + 1] + d[j + 2]) / 3; if (d[j + 3] > 0) opaque++;
      }
      const visible = (el) => {
        const s = getComputedStyle(el), r = el.getBoundingClientRect();
        return s.visibility === 'visible' && +s.opacity > 0.9 && s.display !== 'none' && r.height > 0 && r.bottom > 0 && r.top < innerHeight;
      };
      return {
        y: Math.round(scrollY),
        stageTop: Math.round(document.querySelector('.stage').getBoundingClientRect().top),
        frame: window.__frame || null, draws: window.__draws || 0,
        hash: h.toString(16), lum: Math.round(lum / (d.length / 4)), opaque: Math.round((100 * opaque) / (d.length / 4)),
        filmOpacity: getComputedStyle(film).opacity,
        beats: [...document.querySelectorAll('.arrival .beat')].map((b, j) => (visible(b) ? j : -1)).filter((j) => j >= 0),
        walking: document.querySelector('.stage').classList.contains('walking'),
      };
    });
    positions.push({ p: POS[i], ...state });
    shots.push((await page.screenshot({ type: 'jpeg', quality: 60, scale: 'css' })).toString('base64'));
  }

  const missing = await context.request.get(new globalThis.URL('/media/b/nao-existe.webp', URL_).href);
  await context.close();

  const uniq = (a) => [...new Set(a)];
  const problems = [];
  if (res.status() !== 200) problems.push(`página ${res.status()}`);
  if (opts.reduced) {
    if (info.walk) problems.push('classe walk ativa com movimento reduzido');
    if (!info.poster) problems.push('imagem fixa não carregou');
    const seen = new Set(positions.flatMap((s) => s.beats));
    if (seen.size < info.beats.length) problems.push(`só ${seen.size}/${info.beats.length} textos visíveis`);
  } else {
    if (!info.walk) problems.push('classe walk ausente');
    const distinct = new Set(positions.filter((s) => s.opaque > 90 && +s.filmOpacity > 0.9).map((s) => s.hash)).size;
    if (distinct < 6) problems.push(`canvas com apenas ${distinct} imagens distintas (esperado 7)`);
    positions.forEach((s, i) => {
      if (s.beats.join() !== EXPECT[i].join()) problems.push(`p=${s.p} textos [${s.beats}] esperado [${EXPECT[i]}]`);
      if (s.p < 1 && Math.abs(s.stageTop) > 2) problems.push(`p=${s.p} palco não fixo (top ${s.stageTop})`);
    });
  }
  if (failed.some((f) => f.includes('media/b/'))) problems.push('pedidos de media falhados');
  if (badStatus.some((f) => f.includes('/media/'))) problems.push('media com estado >= 400');
  if (badType.length) problems.push('content-type errado');
  if (consoleErrors.length) problems.push('erros de consola');
  if (missing.status() !== 404) problems.push(`nao-existe.webp deu ${missing.status()}`);

  return {
    summary: {
      name, ok: !problems.length, problems: problems.slice(0, 20), engine: `${ENGINE} ${browser.version()}`, url: URL_, status: res.status(), ...info, rafPerSecond: fps,
      framesLoaded: frames, notFound: missing.status(), failed: uniq(failed).slice(0, 10), badStatus: uniq(badStatus).slice(0, 10),
      badType: uniq(badType).slice(0, 10), consoleErrors: uniq(consoleErrors).slice(0, 8),
    },
    positions, shots,
  };
}

// Junta as 8 capturas numa folha 4x2, cada miniatura com 130 px de largura.
async function sheet(browser, shots) {
  const page = await browser.newPage();
  const data = await page.evaluate(async (list) => {
    const imgs = await Promise.all(list.map((b) => new Promise((ok, ko) => {
      const im = new Image(); im.onload = () => ok(im); im.onerror = ko; im.src = `data:image/jpeg;base64,${b}`;
    })));
    const w = 130, h = Math.round((imgs[0].height * w) / imgs[0].width);
    const c = document.createElement('canvas'); c.width = w * 4 + 6; c.height = h * 2 + 2;
    const x = c.getContext('2d'); x.fillStyle = '#f0f'; x.fillRect(0, 0, c.width, c.height);
    imgs.forEach((im, i) => x.drawImage(im, (i % 4) * (w + 2), Math.floor(i / 4) * (h + 2), w, h));
    let out = '';
    for (const q of [0.55, 0.45, 0.35, 0.25, 0.18]) {
      out = c.toDataURL('image/jpeg', q).split(',')[1];
      if (out.length <= 31000) break;
    }
    return out;
  }, shots);
  await page.close();
  return data;
}

mkdirSync(OUT, { recursive: true });
const browser = await pw[ENGINE].launch(process.env.BROWSER_PATH ? { executablePath: process.env.BROWSER_PATH } : {});
const verdict = [];
for (const [name, opts] of [['normal', {}], ['reduce', { reduced: true }], ['raf15', { throttle: true }]]) {
  try {
    const r = await run(browser, name, opts);
    emit('summary', name, JSON.stringify(r.summary));
    emit('positions', name, JSON.stringify(r.positions));
    emit('sheet', name, await sheet(browser, r.shots));
    verdict.push([name, r.summary.ok, r.summary.problems]);
  } catch (e) {
    emit('summary', name, JSON.stringify({ name, ok: false, error: String(e.message).slice(0, 600) }));
    verdict.push([name, false, [String(e.message).split('\n')[0]]]);
  }
}
await browser.close();
writeFileSync(`${OUT}/notices.txt`, notices.map((n) => n.replace(/%/g, '%25').replace(/\r?\n/g, ' ')).join('\n') + '\n');
for (const [name, ok, problems] of verdict) console.log(name, ok ? 'OK' : 'FALHOU', problems.join('; '));
console.log(`anotações: ${notices.length}`);
process.exitCode = verdict.every(([, ok]) => ok) && notices.length <= 50 ? 0 : 1;
