---
name: quinta-pr-flow
description: Use when opening, reviewing or merging a pull request in the Quinta BemBoa repository.
---

# Fluxo de PR — Quinta BemBoa

Regras completas em `docs/agents/workflow.md`. Resumo:

1. Escolher o tier (L, S ou F). Na dúvida, subir um nível.
2. Implementar com Haiku 5.5 num ramo com nome claro. Correr `npm run check`.
3. Provar com execução real: `npm run dev` e página verificada, não só lint.
4. Abrir o PR como ready for review, nunca draft. Título `tipo(âmbito): assunto`. Corpo: Porquê, O que mudou, Verificação.
5. Revisão independente com Sonnet 5.6 (tiers S e F). Se a revisão encontrar problemas, corrigir e voltar a rever só o que mudou.
6. Merge depois de a revisão passar, sem pedir aprovação ao dono.
7. Atualizar `docs/state/HANDOVER.md` com data e commit.
