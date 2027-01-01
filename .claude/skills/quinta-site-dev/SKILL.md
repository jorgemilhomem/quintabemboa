---
name: quinta-site-dev
description: Use when building, running or checking the Quinta BemBoa site (Cloudflare Worker with static assets).
---

# Site Quinta BemBoa — desenvolvimento

Stack: Cloudflare Workers com assets estáticos. Sem Supabase nem Vercel por agora (ver AGENTS.md).

## Ficheiros

- `site/` — templates, textos PT/EN, CSS, JS, média (`media.js`) e dados da sociedade (`company.js`).
- `assets/` — fotos, vídeos e logótipo originais. `public/` é gerado (`npm run build`) e não entra no Git.
- `src/` — Worker: `/api/availability` (iCal) e `/api/request` (email). Especificação em `docs/site-spec.md`, operação em `docs/operacao-reservas.md`.

## Comandos

- `npm run dev` — correr localmente; verificar no browser antes de dar a tarefa como feita.
- `npm test` e `npm run check` — têm de passar antes de cada PR.
- `npm run build:provisional` — página provisória (`wrangler.provisional.jsonc`).
- `npm run check:publish` (`:provisional`) — falha enquanto houver dados em falta. Publicar só sem falhas.
- `npm run deploy` — só com autorização expressa do Jorge.

## Regras

- Conteúdo em PT-PT; EN só quando houver versão inglesa.
- Não pôr segredos em ficheiros. Usar `.dev.vars` local (ignorado pelo Git).
- Não deployar para produção sem autorização.
