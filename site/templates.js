// Templates partilhados por todas as línguas. Sem estilos nem scripts inline (CSP estrita).
import * as media from './media.js';
import company, { contact, place, platforms, profiles } from './company.js';

const PHONES = contact.phones;
const EMAIL = contact.email;
const WHATSAPP = 'https://wa.me/351969696203';
const MAPS_LINK = `https://www.google.com/maps/place/Quinta+BemBoa/@${place.lat},${place.lng},17z`;
const MAPS_EMBED = `https://www.google.com/maps?q=${place.lat},${place.lng}&z=15&output=embed`;

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const phones = (t) => PHONES.map((p) => `<a class="tel" href="tel:${p.replace(/ /g, '')}">${p}</a> <span class="rate">${t.ui.mobileCall}</span>`).join(' · ');

/** Dados de registo da sociedade (sede, conservatória, matrícula, capital). Null = marcador ou asterisco. */
function registoLine(ctx) {
  const { t, provisional } = ctx;
  const pt = t.lang === 'pt';
  const complete = company.sede && company.conservatoria && company.matricula && company.capital;
  if (!complete && !provisional) return t.footer.registo;
  const value = (key, label) => company[key] ?? `<mark class="marker">[${label}]</mark>`;
  return pt
    ? `Sede: ${value('sede', 'SEDE')} · Conservatória do Registo Comercial de ${value('conservatoria', 'CONSERVATÓRIA')}, n.º ${value('matricula', 'MATRÍCULA')} · Capital social ${value('capital', 'CAPITAL')}`
    : `Registered office: ${value('sede', 'OFFICE')} · Commercial Registry of ${value('conservatoria', 'REGISTRY')}, no. ${value('matricula', 'REG. NO.')} · Share capital ${value('capital', 'CAPITAL')}`;
}

function header(ctx, page) {
  const { t, other, assets } = ctx;
  const p = t.paths;
  const n = t.ui.nav;
  const alt = other.paths[page] ?? other.paths.home;
  const otherLink = `<a href="${alt}" hreflang="${other.htmlLang}" lang="${other.htmlLang}">${t.other.label}</a>`;
  const lang = t.lang === 'pt' ? `<span aria-current="true">PT</span> · ${otherLink}` : `${otherLink} · <span aria-current="true">EN</span>`;
  const brand = `<a class="skip" href="#conteudo">${t.ui.skip}</a>
<header class="top">
 <a class="brand" href="${p.home}"><img src="${assets.logo}" alt="${t.alt.logo}" width="80" height="54"></a>`;
  if (ctx.provisional) {
    return `${brand}
 <div class="top-actions"><span class="lang">${lang}</span><a class="btn btn-sm" href="${WHATSAPP}" rel="noopener">WhatsApp</a></div>
</header>`;
  }
  return `${brand}
 <nav id="menu" aria-label="${t.ui.menu}"><a href="${p.stay}"${page === 'stay' ? ' aria-current="page"' : ''}>${n.stay}</a><a href="${p.home}#quinta">${n.farm}</a><a href="#contactos">${n.contact}</a></nav>
 <div class="top-actions"><span class="lang">${lang}</span><a class="btn btn-sm" href="${p.book}">${t.ui.book}</a>
  <button class="menu-btn" type="button" aria-controls="menu" aria-expanded="false"><span class="sr">${t.ui.menu}</span><span class="bars" aria-hidden="true"></span></button></div>
</header>`;
}

const INSTAGRAM_ICON = '<svg class="ig-icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.3" cy="6.7" r="1.2" fill="currentColor"/></svg>';

/** Grupo do rodapé: accordeon nativo no telemóvel; no ecrã largo fica aberto em colunas (ver styles.css). */
const footGroup = (title, body, key = '') => `<details class="foot-acc"${key ? ` data-group="${key}"` : ''} open>
   <summary><h2 class="foot-h">${title}</h2></summary>
   <div class="foot-body">${body}</div>
  </details>`;

function footer(ctx, page) {
  const { t, other, provisional } = ctx;
  const p = t.paths;
  const f = t.footer;
  const alt = other.paths[page] ?? other.paths.home;
  const otherLink = `<a href="${alt}" hreflang="${other.htmlLang}" lang="${other.htmlLang}">${t.other.name}</a>`;
  const langs = t.lang === 'pt' ? `Português · ${otherLink}` : `${otherLink} · English`;
  const phoneItems = PHONES.map((x) => `<li><a href="tel:${x.replace(/ /g, '')}">${x}</a> <span class="rate">${t.ui.mobileCall}</span></li>`).join('');
  const house = [
    `<a href="${p.home}">${t.crumbs.home}</a>`,
    ...(provisional ? [] : [
      `<a href="${p.stay}">${t.ui.nav.stay}</a>`,
      `<a href="${p.winter}">${t.winter.link}</a>`,
      `<a href="${p.book}">${t.ui.book}</a>`,
    ]),
  ];
  const platformLinks = [['Airbnb', platforms.airbnb], ['Booking.com', platforms.booking], ['Vrbo', platforms.vrbo]];
  const legal = [
    `<a href="${p.legalNotice}">${f.legalNotice}</a>`,
    `<a href="${p.privacy}">${f.privacy}</a>`,
    `<a href="${p.cookies}">${f.cookies}</a>`,
    ...(provisional ? [] : [`<a href="${p.terms}">${f.terms}</a>`]),
    `<a href="https://www.cniacc.pt" rel="noopener">${f.cniacc}</a>`,
    `<a href="https://www.consumidor.gov.pt" rel="noopener">${f.consumer}</a>`,
  ];
  return `<footer id="contactos"><div class="wrap">
 <div class="foot-brand">
  <strong class="foot-name">Quinta BemBoa</strong>
  <p>${f.regime} · ${langs}</p>
 </div>
 <div class="foot-groups">
  ${footGroup(f.house, `<ul class="foot-list">${house.map((x) => `<li>${x}</li>`).join('')}</ul>`)}
  ${footGroup(f.contacts, `<ul class="foot-list">
    <li><a href="mailto:${EMAIL}">${EMAIL}</a></li>
    ${phoneItems}
    <li class="foot-addr">${f.address}</li>
   </ul>`, 'contactos')}
  ${footGroup(f.alsoBook, `<ul class="foot-list">${platformLinks.map(([label, url]) => `<li><a href="${url}" rel="noopener">${label}</a></li>`).join('')}</ul>`)}
 </div>
 <section class="foot-follow" aria-labelledby="foot-follow-h">
  <h2 class="foot-h" id="foot-follow-h">${f.follow}</h2>
  <a class="foot-social" href="${platforms.instagram}" rel="noopener" aria-label="${f.instagram}">${INSTAGRAM_ICON}</a>
 </section>
 <nav class="foot-legal" aria-label="${f.legal}">
  <h2 class="sr">${f.legal}</h2>
  <ul>${legal.map((x) => `<li>${x}</li>`).join('\n   ')}</ul>
  <p class="foot-complaints"><a class="complaints" href="https://www.livroreclamacoes.pt" rel="noopener">${f.complaints}</a></p>
  <p class="fine">${f.complaintsPhysical}</p>
 </nav>
 <div class="foot-end">
  <p class="foot-bottom">© 2027 Maçã BemBoa, Lda · NIPC 509983650 · ${registoLine(ctx)}<br><span class="tbc">${t.ui.tbc}</span></p>
  <a class="foot-top" href="#top">${f.top} <span aria-hidden="true">↑</span></a>
 </div>
</div></footer>`;
}

function factsBlock(ctx) {
  const { t } = ctx;
  return `<section class="house-facts"><div class="wrap">
 <h2 class="eyebrow">${t.facts.title}</h2>
 <ul>${t.facts.items.map((x) => `<li>${x}</li>`).join('')}</ul>
</div></section>`;
}

/** Regras da casa (texto em content/*.js). Mesmo bloco na página do alojamento e na provisória. */
function rulesBlock(ctx) {
  const { t } = ctx;
  return `<section class="house-facts"><div class="wrap">
 <h2 class="eyebrow">${t.rules.title}</h2>
 <ul>${t.rules.items.map((x) => `<li>${x}</li>`).join('')}</ul>
</div></section>`;
}

/** Nada é pedido à Google até o visitante carregar no botão (ver js/main.js). */
function mapBlock(ctx) {
  const { t } = ctx;
  const m = t.map;
  return `<section class="pad-top pad-bottom" id="mapa"><div class="wrap">
 <div class="eyebrow">${m.eyebrow}</div>
 <h2 class="mid">${m.title}</h2>
 <p class="lead">${m.address}</p>
 <div class="map" data-src="${esc(MAPS_EMBED)}" data-title="${m.frame}">
  <button class="btn map-load" type="button">${m.load}</button>
  <p class="fine">${m.notice}</p>
 </div>
 <p class="map-link"><a href="${MAPS_LINK}" rel="noopener">${m.link}</a></p>
</div></section>`;
}

function stickyBar(ctx, page) {
  const { t, provisional } = ctx;
  const first = provisional
    ? `<a class="btn" href="tel:${PHONES[0].replace(/ /g, '')}">${t.sticky.call}</a>`
    : page === 'book'
      ? `<button class="btn" type="submit" form="request">${t.sticky.request}</button>`
      : `<a class="btn" href="${t.paths.book}">${t.sticky.request}</a>`;
  return `<div class="sticky-bar">${first}<a class="btn ghost" href="${WHATSAPP}" rel="noopener">WhatsApp</a></div>`;
}

const jsonLd = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

function structuredData(ctx, page) {
  const { t, origin, structuredImages } = ctx;
  const out = [];
  if (page === 'home' || page === 'stay') {
    const features = t.lang === 'pt'
      ? ['Pavimento radiante', 'Ar condicionado em todos os quartos', 'Cozinha', 'Internet', 'Estacionamento', 'Piscina exterior', 'Churrasqueira', 'Berço de viagem']
      : ['Radiant floor heating', 'Air conditioning in every bedroom', 'Kitchen', 'Internet', 'Parking', 'Outdoor pool', 'Grill', 'Travel crib'];
    out.push({
      '@context': 'https://schema.org',
      '@type': 'LodgingBusiness',
      '@id': `${origin}/#quinta`,
      name: 'Quinta BemBoa',
      description: t.home.description,
      url: origin + t.paths[page],
      telephone: '+351969696203',
      email: EMAIL,
      address: {
        '@type': 'PostalAddress', streetAddress: 'EM520 Lugar da Silveira, Arícera',
        postalCode: '5110-051', addressLocality: 'Armamar', addressRegion: 'Viseu', addressCountry: 'PT',
      },
      geo: { '@type': 'GeoCoordinates', latitude: place.lat, longitude: place.lng },
      hasMap: MAPS_LINK,
      image: structuredImages,
      ...(company.checkin ? { checkinTime: company.checkin } : {}),
      ...(company.checkout ? { checkoutTime: company.checkout } : {}),
      numberOfRooms: 5,
      petsAllowed: false,
      amenityFeature: features.map((name) => ({ '@type': 'LocationFeatureSpecification', name, value: true })),
      sameAs: profiles,
    });
  }
  if (page !== 'home' && t.crumbs[page]) {
    out.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [['home', 1], [page, 2]].map(([key, position]) => ({
        '@type': 'ListItem', position, name: t.crumbs[key],
        item: origin + (key === 'privacy' || t.paths[key] ? t.paths[key] : ''),
      })),
    });
  }
  return out.map(jsonLd).join('\n');
}

function cta(ctx, { href } = {}) {
  const { t } = ctx;
  return `<section class="cta reveal"><div class="wrap">
 <div class="eyebrow">${t.cta.eyebrow}</div>
 <h2>${t.cta.title}</h2>
 <p>${t.cta.text}</p>
 <div class="row"><a class="btn" href="${href ?? t.paths.book}">${t.ui.book}</a><a class="btn ghost" href="${WHATSAPP}" rel="noopener">WhatsApp</a></div>
 <div class="phones">${phones(t)}</div>
</div></section>`;
}

export function layout(ctx, { page, title, description, body, scripts = [], bodyClass = '', noindex = false, preload = '' }) {
  const { t, other, assets, origin, isPublic } = ctx;
  const path = t.paths[page];
  const alternates = path
    ? `<link rel="canonical" href="${origin}${path}">
<link rel="alternate" hreflang="pt-PT" href="${origin}${(t.lang === 'pt' ? t : other).paths[page]}">
<link rel="alternate" hreflang="en-US" href="${origin}${(t.lang === 'en' ? t : other).paths[page]}">
<link rel="alternate" hreflang="x-default" href="${origin}${(t.lang === 'en' ? t : other).paths[page]}">
<meta property="og:url" content="${origin}${path}">` : '';
  return `<!DOCTYPE html>
<html lang="${t.htmlLang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description ?? t.home.description)}">
${!isPublic || noindex ? '<meta name="robots" content="noindex, nofollow">' : ''}
${alternates}
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description ?? t.home.description)}">
<meta property="og:locale" content="${t.ogLocale}">
<meta property="og:image" content="${origin}${assets.share}">
<meta name="theme-color" content="#f3eee4">
<link rel="icon" href="${assets.icon}" type="image/png">
${assets.preloadFonts.map((f) => `<link rel="preload" href="${f}" as="font" type="font/woff2" crossorigin>`).join('\n')}
${preload}
<link rel="stylesheet" href="${assets.css}">
${structuredData(ctx, page)}
<script src="${assets.boot}"></script>
<script src="${assets.main}" defer></script>
${scripts.map((s) => `<script type="module" src="${s}"></script>`).join('\n')}
</head>
<body id="top"${bodyClass ? ` class="${bodyClass}"` : ''}>
${header(ctx, page)}
<main id="conteudo">
${body}
</main>
${footer(ctx, page)}
${page === '404' ? '' : stickyBar(ctx, page)}
</body>
</html>
`;
}

/* ---------- páginas ---------- */

function hero(ctx, inner) {
  const { t, video, heroImg } = ctx;
  const videoAttr = video ? ` data-video="${esc(JSON.stringify(video))}" data-narrow="${esc(media.hero.narrowMedia)}"` : '';
  return `<section class="hero"${videoAttr}>
 <div class="hero-media">${heroImg}</div>
 ${inner}
 ${video ? `<button class="video-toggle" type="button" hidden data-pause="${t.ui.pauseVideo}" data-play="${t.ui.playVideo}" aria-label="${t.ui.pauseVideo}"><span aria-hidden="true"></span></button>` : ''}
</section>`;
}

export function homePage(ctx) {
  const { t, img } = ctx;
  const h = t.home;
  const dayFrames = media.day.map((d) => {
    const [title, text] = h.day.steps[d.id];
    return `<li class="day-step day-${d.id}">
  <div class="day-img">${img(d.image, t.alt[d.id], { sizes: '100vw', quality: d.quality })}</div>
  <div class="day-cap"><h3>${title}</h3><p>${text}</p></div>
 </li>`;
  }).join('\n');

  const body = `${hero(ctx, `<div class="hero-txt wrap"><div class="eyebrow">${h.eyebrow}</div>
  <h1>${h.h1}</h1>
  <div class="facts">${h.facts.map((f) => `<span>${f}</span>`).join('')}</div>
  <div class="row"><a class="btn" href="${t.paths.book}">${t.ui.book}</a><a class="btn ghost" href="${t.paths.stay}">${h.seeStay}</a></div>
 </div>`)}
<section id="quinta" class="pad"><div class="wrap split">
 <div class="reveal"><div class="eyebrow">${h.farm.eyebrow}</div><h2>${h.farm.title}</h2>
  ${h.farm.p.map((x) => `<p class="lead">${x}</p>`).join('\n  ')}
 </div>
 <figure class="frame ratio-4x3 reveal">${img(media.homeSplit.image, t.alt[media.homeSplit.id], { sizes: '(max-width:860px) 100vw, 600px' })}<figcaption class="tag">${h.farm.tag}</figcaption></figure>
</div></section>
<section class="day" aria-labelledby="day-title">
 <div class="day-head wrap"><div class="eyebrow">${h.day.eyebrow}</div><h2 id="day-title">${h.day.title}</h2></div>
 <div class="day-track"><div class="day-stage">
  <ol class="day-list">
 ${dayFrames}
  </ol>
 </div></div>
</section>
<section id="alojamento" class="pad"><div class="wrap">
 <div class="eyebrow reveal">${h.stay.eyebrow}</div>
 <h2 class="reveal narrow">${h.stay.title}</h2>
 <div class="cards">
  ${media.homeCards.map((c) => {
    const [eye, title, text] = h.stay.cards[c.id];
    return `<a class="card reveal" href="${t.paths.stay}"><div class="frame ratio-3x2">${img(c.image, t.alt[c.id], { sizes: '(max-width:860px) 100vw, 660px' })}</div>
   <div class="cap"><div class="eyebrow">${eye}</div><h3>${title}</h3><p class="small-lead">${text}</p></div></a>`;
  }).join('\n  ')}
 </div>
</div></section>
<section class="pad-bottom"><div class="wrap gallery">
 ${media.homeGallery.map((g) => `<figure class="reveal"><div class="frame">${img(g.image, t.alt[g.id], { sizes: '(max-width:860px) 100vw, 480px' })}</div><figcaption>${h.gallery[g.id]}</figcaption></figure>`).join('\n ')}
</div></section>
${factsBlock(ctx)}
<section class="winter-band"><div class="wrap reveal">
 <div class="eyebrow">${t.winter.eyebrow}</div>
 <h2 class="mid">${t.winter.h1}</h2>
 <p class="lead">${t.winter.lead}</p>
 <p class="row"><a class="btn" href="${t.paths.winter}">${t.winter.link}</a></p>
</div></section>
${mapBlock(ctx)}
${cta(ctx)}`;
  return layout(ctx, { page: 'home', title: h.title, description: h.description, body, bodyClass: 'has-hero' });
}

export function stayPage(ctx) {
  const { t, img } = ctx;
  const s = t.stay;
  const body = `<section class="wrap ihead">
 <div class="eyebrow">${s.eyebrow}</div>
 <h1>${s.h1}</h1>
 <p class="lead">${s.lead}</p>
</section>
<section class="wrap">
 <figure class="frame ratio-16x9">${img(media.stayHero.image, t.alt[media.stayHero.id], { sizes: '(max-width:1240px) 100vw, 1184px', eager: true })}<figcaption class="tag">${s.heroTag}</figcaption></figure>
</section>
${factsBlock(ctx)}
<section class="wrap pad-top">
 <div class="eyebrow reveal">${s.roomsEyebrow}</div>
 <h2 class="reveal mid">${s.roomsTitle}</h2>
 <div class="rooms reveal">
  ${media.rooms.map((r, i) => `<div><div class="frame ratio-4x3">${img(r, t.alt.room(i + 1), { sizes: '(max-width:860px) 50vw, 230px' })}</div><h3>${s.room} ${i + 1}</h3><p>${s.roomText}</p></div>`).join('\n  ')}
 </div>
 <div class="bath reveal"><div class="eyebrow">${s.bathsEyebrow}</div><div class="bgrid">${media.bathrooms.map((b, i) => `<div class="frame ratio-4x3">${img(b, t.alt.bathroom(i + 1), { sizes: '(max-width:860px) 50vw, 390px' })}</div>`).join('')}</div></div>
</section>
<section class="wrap pad-top">
 <h2 class="eyebrow reveal">${s.infoEyebrow}</h2>
 <table class="facts-t reveal">
  ${s.info.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join('\n  ')}
 </table>
 <div class="price reveal">
  <div><div class="eyebrow">${s.priceEyebrow}</div><div class="n">${s.price}</div></div>
  <div class="price-txt"><p class="small-lead">${s.priceText}</p><a class="btn" href="${t.paths.book}">${s.priceCta}</a></div>
 </div>
</section>
${rulesBlock(ctx)}
<section class="wrap pad-top pad-bottom">
 <h2 class="eyebrow reveal">${s.outdoorEyebrow}</h2>
 <div class="pair reveal">
  ${media.stayOutdoor.map((o) => `<figure class="frame ratio-4x3">${img(o.image, t.alt[o.id], { sizes: '(max-width:860px) 100vw, 580px' })}<figcaption class="tag">${s.outdoor[o.id]}</figcaption></figure>`).join('\n  ')}
 </div>
</section>
${mapBlock(ctx)}
${cta(ctx)}`;
  return layout(ctx, { page: 'stay', title: s.title, description: s.description, body });
}

export function bookPage(ctx) {
  const { t, assets } = ctx;
  const b = t.book;
  const f = b.f;
  const guests = Array.from({ length: 10 }, (_, i) => `<option value="${i + 1}"${i === 1 ? ' selected' : ''}>${i + 1}</option>`).join('');
  const body = `<section class="wrap ihead ihead-tight">
 <div class="eyebrow">${b.eyebrow}</div>
 <h1>${b.h1}</h1>
 <p class="lead">${b.lead}</p>
 <noscript><p class="notice">${b.noScript}</p></noscript>
</section>
<section class="wrap pad-bottom">
 <div class="bookgrid" id="pedido">
  <div class="cal">
   <div class="cal-nav"><button type="button" class="cal-arrow" data-dir="-1" aria-label="${b.prev}">&#8249;</button><button type="button" class="cal-arrow" data-dir="1" aria-label="${b.next}">&#8250;</button></div>
   <div class="months" id="months" role="group" aria-label="${b.calendarLabel}"></div>
   <div class="legend"><span><i class="lg-free"></i>${b.legend.free}</span><span><i class="lg-range"></i>${b.legend.yours}</span><span><i class="lg-booked"></i>${b.legend.booked}</span></div>
   <div class="summary" id="summary" aria-live="polite">${b.js.pickIn}</div>
   <p class="note" id="avail-note" role="status" hidden></p>
   <p class="note">${b.note}</p>
  </div>
  <form class="rf" id="request" method="post" action="/api/request" data-lang="${t.lang}">
   <div class="two"><label>${f.checkin}<input type="date" name="checkin" required></label><label>${f.checkout}<input type="date" name="checkout" required></label></div>
   <div class="two"><label>${f.name}<input name="name" required maxlength="100" autocomplete="name" placeholder="${f.namePh}"></label><label>${f.guests}<select name="guests">${guests}</select></label></div>
   <div class="two"><label>${f.email}<input type="email" name="email" required maxlength="200" autocomplete="email" placeholder="${f.emailPh}"></label><label>${f.phone}<input type="tel" name="phone" maxlength="40" autocomplete="tel" placeholder="${f.phonePh}"></label></div>
   <label>${f.country}<input name="country" maxlength="80" autocomplete="country-name" placeholder="${f.countryPh}"></label>
   <label>${f.source}<select name="source">${f.sources.map(([v, label]) => `<option value="${v}">${label}</option>`).join('')}</select></label>
   <label>${f.message}<textarea name="message" maxlength="2000" placeholder="${f.messagePh}"></textarea></label>
   <div class="hp" aria-hidden="true"><label>${f.website}<input name="website" tabindex="-1" autocomplete="off"></label></div>
   <label class="chk"><input type="checkbox" name="newsletter"><span>${f.newsletter}</span></label>
   <p class="fine">${f.privacy}</p>
   <div><button class="btn" type="submit" disabled>${f.submit}</button></div>
   <div id="status" class="status" role="status" tabindex="-1" hidden></div>
  </form>
 </div>
</section>
<script type="application/json" id="i18n">${JSON.stringify(b.js).replace(/</g, '\\u003c')}</script>
${cta(ctx, { href: '#pedido' })}`;
  return layout(ctx, { page: 'book', title: b.title, description: b.description, body, scripts: [assets.booking] });
}

export function legalPage(ctx, key, source = key) {
  const { t, provisional } = ctx;
  const l = t.legal[source];
  // Blocos <!--full-->…<!--/full--> só existem no site completo (o provisório não tem termos de reserva).
  const html = provisional ? l.html.replace(/<!--full-->[\s\S]*?<!--\/full-->/g, '') : l.html.replace(/<!--\/?full-->/g, '');
  const body = `<article class="wrap legal">
 <h1>${l.h1}</h1>
 <p class="notice">${t.ui.draft}</p>
 ${html}
</article>`;
  return layout(ctx, { page: key, title: l.title, description: l.description, body });
}

export function notFoundPage(ctx) {
  const { t } = ctx;
  const n = t.notFound;
  const body = `<section class="wrap ihead pad-bottom">
 <div class="eyebrow">404</div>
 <h1>${n.h1}</h1>
 <p class="lead">${n.lead}</p>
 <p class="row"><a class="btn" href="${t.paths.home}">${n.home}</a></p>
</section>`;
  return layout(ctx, { page: '404', title: n.title, description: n.lead, body, noindex: true });
}

export function winterPage(ctx) {
  const { t, img } = ctx;
  const w = t.winter;
  const m = media.winter;
  const body = `<section class="wrap ihead">
 <div class="eyebrow">${w.eyebrow}</div>
 <h1>${w.h1}</h1>
 <p class="lead">${w.lead}</p>
 <p class="row"><a class="btn" href="${t.paths.book}">${t.ui.book}</a></p>
</section>
<section class="wrap">
 <figure class="frame ratio-16x9">${img(m.hero.image, t.alt[m.hero.id], { sizes: '(max-width:1240px) 100vw, 1184px', eager: true })}</figure>
 <p class="note">${w.note}</p>
</section>
<section class="wrap pad-top">
 <div class="split">
  <div><h2>${w.warmTitle}</h2><p class="lead">${w.warm}</p></div>
  <div class="trio">${m.rooms.map((r) => `<div class="frame ratio-3x4">${img(r, t.alt.room(Number(r.split('-')[1])), { sizes: '(max-width:860px) 33vw, 190px' })}</div>`).join('')}</div>
 </div>
</section>
<section class="wrap pad-top">
 <div class="split">
  <figure class="frame ratio-4x3">${img(m.fire.image, t.alt[m.fire.id], { sizes: '(max-width:860px) 100vw, 550px', crop: m.fire.crop })}</figure>
  <div><h2>${w.fireTitle}</h2><p class="lead">${w.fire}</p></div>
 </div>
</section>
<section class="pad-top pad-bottom"><div class="wrap">
 <h2>${w.nightTitle}</h2>
 <p class="lead">${w.night}</p>
 <div class="nights">${m.night.map((n) => `<div class="frame ratio-4x3">${img(n.image, t.alt[n.id], { sizes: '(max-width:860px) 100vw, 390px' })}</div>`).join('')}</div>
 <p class="lead">${w.stay}</p>
</div></section>
${factsBlock(ctx)}
${cta(ctx)}`;
  return layout(ctx, { page: 'winter', title: w.title, description: w.description, body });
}

/* ---------- site provisório ---------- */
export function soonPage(ctx) {
  const { t, img } = ctx;
  const s = t.soon;
  const body = `${hero(ctx, `<div class="hero-txt wrap">
  <div class="eyebrow">${s.badge}</div>
  <h1>${t.home.h1}</h1>
  <div class="facts">${t.home.facts.map((f) => `<span>${f}</span>`).join('')}</div>
  <div class="row"><a class="btn" href="${WHATSAPP}" rel="noopener">WhatsApp</a><a class="btn ghost" href="#contacto">${s.contactTitle}</a></div>
 </div>`)}
<section class="pad"><div class="wrap">
 <h2 class="mid">${t.home.farm.title}</h2>
 <p class="lead">${s.about}</p>
 <div class="soon-gallery">${media.soonGallery.map((name) => `<div class="frame ratio-4x3">${img(name, ctx.altFor(name), { sizes: '(max-width:860px) 100vw, 390px' })}</div>`).join('')}</div>
</div></section>
<section class="wrap pad-bottom">
 <div class="price reveal">
  <div><div class="eyebrow">${t.stay.priceEyebrow}</div><div class="n">${t.stay.price}</div></div>
  <div class="price-txt"><p class="small-lead">${t.stay.priceText}</p><p class="small-lead">${t.stay.priceMin}</p></div>
 </div>
</section>
${factsBlock(ctx)}
${rulesBlock(ctx)}
<section class="cta" id="contacto"><div class="wrap">
 <h2>${s.contactTitle}</h2>
 <p>${s.contact}</p>
 <div class="row"><a class="btn" href="${WHATSAPP}" rel="noopener">WhatsApp</a><a class="btn ghost" href="mailto:${EMAIL}">${s.mailLabel}</a></div>
 <div class="phones">${phones(t)}<br><a href="mailto:${EMAIL}">${EMAIL}</a></div>
</div></section>
${mapBlock(ctx)}`;
  return layout(ctx, { page: 'home', title: s.title, description: t.home.description, body, bodyClass: 'has-hero' });
}
