---
name: quinta-site-dev
description: Use when building, running or checking the Quinta BemBoa site (Cloudflare Worker with static assets).
---

# Site Quinta BemBoa — desenvolvimento

Stack: Cloudflare Workers com assets estáticos. Sem Supabase nem Vercel por agora (ver AGENTS.md).

## Ficheiros

- `public/` — páginas e recursos estáticos servidos pelo Worker.
- `src/index.js` — entrada do Worker; só encaminha para `env.ASSETS`.
- `wrangler.jsonc` — nome, assets e observabilidade.

## Comandos

- `npm install` — instalar dependências.
- `npm run dev` — correr localmente com `wrangler dev`. Verificar a página no browser antes de dar a tarefa como feita.
- `npm run check` — dry-run de deploy. Tem de passar antes de cada PR.
- `npm run deploy` — só com autorização expressa do Jorge.

## Regras

- Conteúdo em PT-PT; EN só quando houver versão inglesa.
- Não pôr segredos em ficheiros. Usar `.dev.vars` local (ignorado pelo Git).
- Não deployar para produção sem autorização.
