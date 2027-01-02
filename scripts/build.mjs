// Gera public/ a partir de site/ e assets/.  SITE_PUBLIC=1 permite indexação.
// --provisional gera public-provisional/: a página "em breve", sempre indexável.
import { createHash } from 'node:crypto';
import { copyFile, mkdir, readdir, readFile, rm, stat, writeFile, access } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import * as media from '../site/media.js';
import * as tpl from '../site/templates.js';
import pt from '../site/content/pt.js';
import en from '../site/content/en.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const at = (...p) => join(root, ...p);
const provisional = process.argv.includes('--provisional');
const out = at(provisional ? 'public-provisional' : 'public');
const cache = at('node_modules/.cache/site-img');
const origin = 'https://quintabemboa.com';
const isPublic = provisional || process.env.SITE_PUBLIC === '1';
const WIDTHS = [480, 800, 1200, 1600, 2000];
const MAX_ASSET = 25 * 1024 * 1024; // limite por ficheiro nos assets da Cloudflare

const exists = (p) => access(p).then(() => true, () => false);
const hash = (data) => createHash('sha256').update(data).digest('hex').slice(0, 10);

async function emit(path, data) {
  const file = join(out, path);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, data);
}
/** Copia com o hash do conteúdo no nome; devolve o URL. */
async function hashed(dir, name, ext, data) {
  const url = `/${dir}/${name}.${hash(data)}.${ext}`;
  await emit(url, data);
  return url;
}

// Limpa o conteúdo sem apagar a pasta (o wrangler dev está a observá-la).
await mkdir(out, { recursive: true });
for (const entry of await readdir(out)) await rm(join(out, entry), { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
await mkdir(cache, { recursive: true });

/* ---------- imagens ---------- */
const sources = new Map();
async function source(name) {
  if (!sources.has(name)) {
    const data = await readFile(at('assets', name.includes('/') ? `${name}.jpg` : `img/${name}.jpg`));
    const meta = await sharp(data).metadata();
    const rotated = (meta.orientation ?? 1) >= 5;
    sources.set(name, { data, id: hash(data), w: rotated ? meta.height : meta.width, h: rotated ? meta.width : meta.height });
  }
  return sources.get(name);
}

const variants = new Map();
function variant(name, width, format, quality, crop) {
  const cut = crop ? `-c${Math.round(crop.left * 100)}-${Math.round(crop.width * 100)}` : '';
  const key = `${name}${cut}-${width}-${quality}.${format}`;
  if (!variants.has(key)) {
    variants.set(key, (async () => {
      const src = await source(name);
      const file = `${media.names[name] ?? name}${cut}-${width}-q${quality}.${src.id}.${format}`;
      const cached = join(cache, file);
      if (!(await exists(cached))) {
        let img = sharp(src.data).rotate();
        if (crop) img = img.extract({ left: Math.round(crop.left * src.w), top: 0, width: Math.round(crop.width * src.w), height: src.h });
        const opts = format === 'avif' ? { quality: quality - 12, effort: 2 } : { quality };
        await writeFile(cached, await img.resize({ width })[format](opts).toBuffer());
      }
      await mkdir(join(out, 'img'), { recursive: true });
      await copyFile(cached, join(out, 'img', file));
      return `/img/${file} ${width}w`;
    })());
  }
  return variants.get(key);
}

/** Prepara todas as variantes de uma fotografia. */
async function picture(name, quality = 72, crop) {
  const src = await source(name);
  const w = crop ? Math.round(crop.width * src.w) : src.w;
  const widths = [...new Set([...WIDTHS.filter((x) => x < w), Math.min(w, WIDTHS.at(-1))])];
  const [avif, webp] = await Promise.all(['avif', 'webp'].map((f) => Promise.all(widths.map((x) => variant(name, x, f, quality, crop)))));
  return { w, h: src.h, avif, webp, fallback: webp[Math.min(2, webp.length - 1)].split(' ')[0] };
}

const slot = (name, crop) => (crop ? `${name}#crop` : name);
const wanted = new Map(); // posição -> pedido
const need = (name, quality = 72, crop) => {
  const prev = wanted.get(slot(name, crop));
  wanted.set(slot(name, crop), { name, crop, quality: Math.max(quality, prev?.quality ?? 0) });
};
if (provisional) {
  media.soonGallery.forEach((n) => need(n));
} else {
  [media.homeSplit, ...media.homeCards, ...media.homeGallery, media.stayHero, ...media.stayOutdoor].forEach((m) => need(m.image));
  media.day.forEach((d) => need(d.image, d.quality));
  [...media.rooms, ...media.bathrooms, ...media.winter.rooms].forEach((n) => need(n));
  const w = media.winter;
  need(w.hero.image);
  need(w.fire.image, 72, w.fire.crop);
  w.night.forEach((n) => need(n.image, n.quality));
}
media.structured.forEach((n) => need(n));

const pictures = new Map();
for (const [key, { name, quality, crop }] of wanted) pictures.set(key, await picture(name, quality, crop));

const pictureTag = (p, alt, sizes, loading) =>
  `<source type="image/avif" srcset="${p.avif.join(', ')}" sizes="${sizes}"><source type="image/webp" srcset="${p.webp.join(', ')}" sizes="${sizes}"><img src="${p.fallback}" alt="${tpl.esc(alt)}" width="${p.w}" height="${p.h}" decoding="async" ${loading}>`;

function img(name, alt, { sizes, eager = false, crop } = {}) {
  const p = pictures.get(slot(name, crop));
  if (!p) throw new Error(`Fotografia não declarada em site/media.js: ${name}`);
  return `<picture>${pictureTag(p, alt, sizes, eager ? 'fetchpriority="high"' : 'loading="lazy"')}</picture>`;
}

/* ---------- vídeo (opcional) ---------- */
const video = { wide: [], narrow: [] };
for (const [size, files] of Object.entries(media.hero.video)) {
  for (const file of files) {
    const path = at('assets/video', file);
    if (!(await exists(path))) continue;
    const { size: bytes } = await stat(path);
    if (bytes === 0) continue;
    if (bytes > MAX_ASSET) throw new Error(`${file}: ${(bytes / 1048576).toFixed(1)} MiB excede o limite de 25 MiB por ficheiro`);
    const [name, ext] = file.split('.');
    video[size].push({ src: await hashed('video', name, ext, await readFile(path)), type: `video/${ext}` });
  }
}
const hasVideo = video.wide.length + video.narrow.length > 0;

/* A imagem de entrada (LCP) é o primeiro fotograma do vídeo, se houver; senão, a fotografia. */
const posterFor = async (size) =>
  video[size].length && (await exists(at('assets', `${media.hero.poster[size]}.jpg`))) ? media.hero.poster[size] : null;
const widePoster = await posterFor('wide');
const narrowPoster = await posterFor('narrow');
const wideHero = await picture(widePoster ?? media.hero.image, 70);
const narrowHero = narrowPoster ? await picture(narrowPoster, 70) : null;
function heroImage(t) {
  const narrow = narrowHero
    ? ['avif', 'webp'].map((f) => `<source media="${media.hero.narrowMedia}" type="image/${f}" srcset="${narrowHero[f].join(', ')}" sizes="100vw" width="${narrowHero.w}" height="${narrowHero.h}">`).join('')
    : '';
  return `<picture>${narrow}${pictureTag(wideHero, widePoster ? t.alt.poster : t.alt.hero, '100vw', 'fetchpriority="high"')}</picture>`;
}

const structuredImages = media.structured.map((n) => origin + pictures.get(n).webp.at(-1).split(' ')[0]);
const altFor = (t) => (name) => {
  if (name.startsWith('quarto-')) return t.alt.room(Number(name.split('-')[1]));
  const ids = { DSC00749: 'poolHills', DSC00802: 'house', DSC00730: 'orchards', DSC00817: 'poolEvening', DSC00750: 'outdoor' };
  return t.alt[ids[name]];
};

/* ---------- fontes, CSS, JS, logótipo ---------- */
const fontFaces = [];
const preloadFonts = [];
const ranges = {
  latin: 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD',
  'latin-ext': 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF',
};
for (const [pkg, family, weights] of [['cormorant-garamond', 'Cormorant Garamond', [500]], ['inter', 'Inter', [400, 500]]]) {
  for (const weight of weights) {
    for (const [subset, range] of Object.entries(ranges)) {
      const file = `${pkg}-${subset}-${weight}-normal.woff2`;
      const url = await hashed('fonts', file.replace('.woff2', ''), 'woff2', await readFile(at('node_modules/@fontsource', pkg, 'files', file)));
      fontFaces.push(`@font-face{font-family:'${family}';font-style:normal;font-weight:${weight};font-display:swap;src:url(${url}) format('woff2');unicode-range:${range}}`);
      if (subset === 'latin' && (pkg === 'cormorant-garamond' || weight === 400)) preloadFonts.push(url);
    }
  }
}

if (!provisional) await emit('/js/rules.js', await readFile(at('src/shared/rules.js')));
// Recorta a margem vazia do viewBox para o logótipo se ler no cabeçalho.
const logo = Buffer.from((await readFile(at('assets/brand/quinta-bemboa-logo.svg'), 'utf8')).replace('viewBox="0 0 2000 1416"', 'viewBox="318 250 1363 915"'));
const share = await sharp((await source(media.shareImage)).data).rotate().resize(1200, 630).jpeg({ quality: 78 }).toBuffer();
const icon = await sharp(logo, { density: 96 }).resize(180, 180, { fit: 'contain', background: '#f3eee4' }).flatten({ background: '#f3eee4' }).png().toBuffer();
const js = async (name) => hashed('js', name, 'js', await readFile(at('site/js', `${name}.js`)));

const assets = {
  css: await hashed('css', 'styles', 'css', Buffer.from(`${fontFaces.join('\n')}\n${await readFile(at('site/styles.css'), 'utf8')}`)),
  boot: await js('boot'),
  main: await js('main'),
  booking: provisional ? null : await js('booking'), // importa ./rules.js, na mesma pasta
  logo: await hashed('brand', 'logo', 'svg', logo),
  share: await hashed('img', 'share', 'jpg', share),
  icon: await hashed('brand', 'icon', 'png', icon),
  preloadFonts,
};
await emit('/favicon.ico', icon);

/* ---------- páginas ---------- */
const fileFor = (path) => (path.endsWith('/') ? `${path}index.html` : `${path}.html`);
const sitemap = [];
for (const [t, other] of [[pt, en], [en, pt]]) {
  const ctx = {
    t, other, img, assets, origin, isPublic, provisional, structuredImages,
    video: hasVideo ? video : null, heroImg: heroImage(t), altFor: altFor(t),
  };
  const pages = provisional
    ? {
        home: tpl.soonPage(ctx),
        privacy: tpl.legalPage(ctx, 'privacy', 'soon'),
        cookies: tpl.legalPage(ctx, 'cookies'),
        legalNotice: tpl.legalPage(ctx, 'legalNotice'),
      }
    : {
        home: tpl.homePage(ctx),
        stay: tpl.stayPage(ctx),
        winter: tpl.winterPage(ctx),
        book: tpl.bookPage(ctx),
        privacy: tpl.legalPage(ctx, 'privacy'),
        cookies: tpl.legalPage(ctx, 'cookies'),
        terms: tpl.legalPage(ctx, 'terms'),
        legalNotice: tpl.legalPage(ctx, 'legalNotice'),
      };
  for (const [key, html] of Object.entries(pages)) {
    await emit(fileFor(t.paths[key]), html);
    sitemap.push({ key, path: t.paths[key] });
  }
  await emit(`${t.paths.home}404.html`, tpl.notFoundPage(ctx));
}

/* ---------- cabeçalhos e robots ---------- */
const csp = [
  "default-src 'none'", "script-src 'self'", "style-src 'self'", "img-src 'self' data:", "font-src 'self'",
  "media-src 'self'", "connect-src 'self'", 'frame-src https://www.google.com', "base-uri 'none'", "form-action 'self'", "frame-ancestors 'none'",
].join('; ');
const immutable = ['css', 'fonts', 'img', 'brand', 'video']
  .map((d) => `/${d}/*\n  Cache-Control: public, max-age=31536000, immutable`).join('\n');
await emit('/_headers', `/*
  Content-Security-Policy: ${csp}
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
  Strict-Transport-Security: max-age=31536000
${isPublic ? '' : '  X-Robots-Tag: noindex, nofollow\n'}${immutable}
# Endereços *.workers.dev e pré-visualizações nunca são indexados; o domínio próprio não é afetado.
https://:worker.:account.workers.dev/*
  X-Robots-Tag: noindex, nofollow
`);
await emit('/robots.txt', isPublic ? `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n` : 'User-agent: *\nDisallow: /\n');
const alternates = (key) => [['pt-PT', pt], ['en-US', en], ['x-default', en]]
  .map(([lang, t]) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${origin}${t.paths[key]}"/>`).join('');
await emit('/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemap.map(({ key, path }) => `<url><loc>${origin}${path}</loc>${alternates(key)}</url>`).join('\n')}
</urlset>
`);

console.log(`${provisional ? 'public-provisional' : 'public'}/ gerado: ${sitemap.length} páginas + 404, ${variants.size} variantes de imagem, vídeo: ${hasVideo ? 'sim' : 'não'}, indexável: ${isPublic ? 'sim' : 'não'}`);
