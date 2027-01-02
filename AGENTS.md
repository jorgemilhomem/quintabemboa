# Quinta BemBoa — entry point (canonical for every harness)

## Modelos

Claude Code: **Haiku 5.5** (`claude-haiku-5-5`) implementa e desenvolve; **Sonnet 5.6** (`claude-sonnet-5-6`) revê. Outros modelos só com autorização expressa do dono (Jorge).

## Start

1. Ler este ficheiro e depois [HANDOVER](docs/state/HANDOVER.md).
2. Antes de editar, ver `git status`, branch e HEAD. O Git é a fonte de verdade.

## Work

- Um PR por tema. Abrir sempre como ready for review, nunca draft.
- Nenhum PR entra sem revisão independente (Sonnet 5.6). Não pedir ao dono aprovação de merge.
- Qualquer entregável ao Jorge (site, mockups, staging, pré-visualizações, PDFs, documentos), com ou sem PR, passa por certificação independente antes de chegar ao dono: ver [quinta-certificar-entregaveis](.claude/skills/quinta-certificar-entregaveis/SKILL.md).
- Prova de funcionamento: execução real e artefactos, não checks de proxy ("deve funcionar" ou só lint não contam.)
- Português europeu (PT-PT) no conteúdo do site, com EN quando houver versão inglesa.
- Nunca commitar segredos (chaves, tokens, .env).
- GitHub Actions gasta minutos: só disparo manual, ver [regra dos minutos](docs/agents/workflow.md#minutos-do-github-actions).

## Stack

- Alojamento: **só Cloudflare** (decisão do Jorge, 2027-01-01). Sem Supabase nem Vercel por agora; base de dados só quando for precisa.

## Requisitos legais

- Antes de criar ou publicar qualquer página, ler a skill [quinta-requisitos-legais](.claude/skills/quinta-requisitos-legais/SKILL.md); os bloqueios lá listados impedem a publicação.

## Produto

- Site institucional e de reservas direto para a quinta, para complementar Booking e Airbnb.
- Domínio principal: quintabemboa.com. quintabemboa.pt ainda por comprar.

## Comandos

Por definir quando houver stack escolhida.
