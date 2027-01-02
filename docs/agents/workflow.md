# Fluxo de trabalho agentic — Quinta BemBoa

Base: os repositórios Originals e Numbelievable. Regra de modelos em [AGENTS.md](../../AGENTS.md#modelos).

## Tiers de revisão

- **L (leve):** texto, configuração, testes, pequenos ajustes visuais sem dados sensíveis. Implementa Haiku 5.5 e faz auto-verificação. Sem revisor.
- **S (padrão):** código normal. Implementa Haiku 5.5, corre `npm run check` e um revisor independente (Sonnet 5.6).
- **F (completo):** dados de contacto ou reservas, pagamentos, segredos, alterações de configuração de produção. Revisão independente mais verificação de segurança.

Na dúvida, usar o tier acima.

O tier L sem revisor não se aplica ao que o Jorge vai ver (site, mockups, staging, PDFs, documentos): esses seguem sempre a skill [quinta-certificar-entregaveis](../../.claude/skills/quinta-certificar-entregaveis/SKILL.md), com revisor independente.

## Contrato de PR

- Título: `tipo(âmbito): assunto`.
- Corpo: Porquê, O que mudou, Verificação. Omitir secções vazias.
- Abrir sempre como ready for review, nunca draft.
- Nenhum PR entra sem revisão independente. O merge faz-se depois de a revisão passar, sem pedir aprovação ao dono.

## Prova

- Execução real e artefactos: `npm run dev` a correr e a página verificada, ou `npm run check` a passar.
- Não contam como prova: "deve funcionar" ou só lint.

## Minutos do GitHub Actions

- Só runner `ubuntu-latest` e só disparo manual: `workflow_dispatch`, ou a etiqueta do próprio workflow num PR. Sem `schedule` nem `on: push`.
- `timeout-minutes: 10`, `concurrency` com `cancel-in-progress: true` e `permissions: contents: read`.
- No máximo 2 execuções por tarefa; registar no PR os minutos faturados.
- Teste WebKit do scroll: `.github/workflows/webkit.yml` (etiqueta `webkit`).

## Idioma

- Conteúdo do site em português europeu (PT-PT), com inglês quando houver versão EN.

## Estado

- Atualizar `docs/state/HANDOVER.md` ao terminar cada trabalho, com data e commit.
