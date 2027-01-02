# Retoma — estado atual

**Data:** 2027-01-01. Repositório criado e vazio; setup inicial mínimo.

## Feito

- Repositório `jorgemilhomem/quintabemboa` (privado), ligado ao projeto Quinta BemBoa.
- Estrutura agentic copiada de Originals e Numbelievable: AGENTS.md, CLAUDE.md, handover.
- Regra de modelos: Haiku 5.5 implementa, Sonnet 5.6 revê.

## Certificação (2027-01-02)

- Certificação independente obrigatória de todo o entregável ao Jorge, com ou sem PR (skill `quinta-certificar-entregaveis`; scripts `scripts/certify/`). Os mockups em staging foram publicados antes disto, sem revisão, e o título não se lia no iPhone.

## Decisões

- **Alojamento (2027-01-01, decisão do Jorge):** só Cloudflare. Site rápido e de baixo custo. Sem Supabase nem Vercel por agora. A base de dados fica para quando for precisa.

## Base técnica

- Cloudflare Workers com assets estáticos (`wrangler.jsonc`, `src/index.js`, `public/`). `npm run check` passa (dry-run de deploy).
- Fluxo agentic em `docs/agents/workflow.md`.
- Skills de UI copiadas do Numbelievable (anti-AI-slop e animação): `frontend-unslop`, `emil-design-eng`, `creative-ui-direction`, `ui-pr-verification-gate`. Skill de segurança pública copiada do Originals: `public-appsec-guard`.

## Requisitos legais (2027-01-01)

- 2027-01-01: auditoria legal revista (2.ª passagem) e bloqueios de publicação atualizados. Validação final: Jorge ou advogado.
- Auditoria na skill `quinta-requisitos-legais`: ler antes de criar ou publicar qualquer página. RNET n.º 7580 (agroturismo), Maçã BemBoa, Lda, NIPC 509983650.

## Site (2027-01-01)

- Direção A implementada: PT e EN, reserva por email, disponibilidade iCal, página de inverno, SEO, mapa após clique, vídeo de entrada.
- Página provisória preparada; só se publica quando o Jorge enviar a certidão permanente (`site/company.js`).
- Nada publicado. Falta: dados da sociedade, textos legais por preencher, email no domínio (`docs/operacao-reservas.md`), links iCal.
- Por decidir antes de publicar: mostrar o preço de tabela na página provisória.

## Em aberto

- Conteúdo real do site (páginas, reservas, contactos).
- Conteúdo: referências, funcionalidades e mockups (aguarda respostas do Jorge).

- Comprar quintabemboa.pt.
- Definir o primeiro âmbito do site.
