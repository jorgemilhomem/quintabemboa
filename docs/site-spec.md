# Site público — especificação (direção A)

Referência visual e de textos: mockups da direção A (`/tmp/mock/*.html` durante o desenvolvimento;
originais em `/mnt/project-files/quinta/mockups-artifact/`). Manter o aspeto e os textos, salvo o que aqui se diz.

## Páginas

| PT | EN |
|---|---|
| `/` | `/en/` |
| `/alojamento` | `/en/accommodation` |
| `/reserva` | `/en/booking` |
| `/privacidade` | `/en/privacy` |
| `/cookies` | `/en/cookies` |
| `/termos` | `/en/terms` |

Mais `404.html`. FR e DE virão depois: os textos ficam num sítio por língua.

## Estrutura

- `scripts/build.mjs` (Node, sem framework) gera `public/` (ignorado pelo Git) a partir de `site/`
  (templates, textos, CSS, JS) e `assets/` (fotos e logótipo originais). `wrangler.jsonc` corre-o em `build.command`.
- `src/index.js` + `src/*.js`: Worker (`/api/*`); o resto são assets estáticos. `src/shared/rules.js` tem as regras
  de estadia; o build copia-o para `public/js/rules.js`.
- Sem recursos externos (fontes auto-alojadas, sem cookies, sem analytics, sem embeds). Sem JS nem CSS inline (CSP estrita em `_headers`).
- Imagens responsivas (AVIF ou WebP, `srcset`, dimensões declaradas, lazy fora do topo). Menu também em telemóvel. `prefers-reduced-motion`.
- `noindex` e `robots.txt` a bloquear enquanto `SITE_PUBLIC` não for `1` no build.

## Factos e regras

- 500 € por noite, casa inteira, fixo todo o ano. Mínimo 2 noites; 3 em julho e agosto. Máximo 10 pessoas.
- Nada sobre pequeno-almoço. A vista não é o vale do Douro. Piscina não aquecida, nunca no inverno.
- O que está por confirmar leva um asterisco discreto, como nos mockups.
- Requisitos legais: `.claude/skills/quinta-requisitos-legais/`. Dados em falta (sede, capital, prazos, sinal, cancelamento)
  ficam como `[MARCADOR]` só nas páginas legais, marcadas como rascunho. Não inventar.
  `npm run check:publish` falha enquanto houver marcadores ou asteriscos.

## API

`GET /api/availability` → `200 {configured, complete, booked:[{start,end}]}` (datas `AAAA-MM-DD`, fim exclusivo).
Fontes: secret `ICAL_URLS` (URLs https separados por espaços ou vírgulas). Sem secret: `configured:false`.
Só datas saem do Worker; os URLs nunca.

`POST /api/request` (JSON) com `{lang:'pt'|'en', name, email, phone?, country?, guests, checkin, checkout, message?, newsletter?, website}`
(`website` é honeypot, vazio). Respostas: `200 {ok:true}`; `400 {ok:false,error:'invalid',fields:[…]}`;
`409 {ok:false,error:'unavailable'}`; `429 {ok:false,error:'rate_limited'}`;
`503 {ok:false,error:'not_configured'|'send_failed'}`. Em 503 a página mostra WhatsApp e email como alternativa,
com o pedido já preenchido; nunca diz que foi enviado sem ter sido.
