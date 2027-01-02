---
name: quinta-certificar-entregaveis
description: Use before handing anything to Jorge or publishing it (site, mockups, staging, previews, PDFs or documents), with or without a PR. Implemented by Haiku 5.5, certified by an independent Sonnet 5.6 agent that did not implement it.
---

# Certificar entregáveis — Quinta BemBoa

Aplica-se a tudo o que o Jorge vê: site, mockups, staging, pré-visualizações, PDFs e documentos. Haja ou não PR. Sem PR não há desculpa para saltar a revisão.

## Quem faz o quê

1. **Implementa:** Haiku 5.5. Corre `npm run build` e `npm run check`.
2. **Certifica:** um agente Sonnet 5.6 que não implementou. Não pode ser o mesmo agente, nem ler só o diff do implementador.
3. **Entrega:** só depois de aprovação. Sem aprovação não se entrega nem se publica.

## Prova visual obrigatória

- Capturas com `scripts/certify/shots.js` nas vistas 390x844, 375x667 e 1440x900, em PT e EN. Página inteira por scroll, não só o topo. Exige Playwright (ver cabeçalho do script).
- O certificador abre e olha cada captura. Descreve cada uma numa linha. Nunca reporta "passa" sobre uma captura que parece mal.
- Contraste medido pelos píxeis com `scripts/certify/contrast.js`: 4,5:1 para texto normal, 3:1 para texto grande (WCAG).
- Logótipo e imagens conferidos a olho: carregam, não estão cortados nem distorcidos.
- Todas as ligações com destino: internas e externas, PT e EN.
- Sem transbordo horizontal (`scrollWidth <= clientWidth`) em nenhuma vista.

## Se reprovar

Corrigir, e voltar a certificar o que mudou. Não basta corrigir o ponto apontado; o que mudou tem de ser verificado outra vez, com as mesmas vistas.

## Mensagem ao Jorge

Diz quem certificou (agente e modelo) e o que ficou por verificar. Exemplo: "não testado em Safari real". Nunca apresentar a certificação como completa se faltar algo.

## Depois de publicar

Confirmar no ar: abrir o URL publicado, repetir uma captura da página principal e comparar com a certificada. Se não bater, é uma falha de publicação, não de certificação.

Regras de publicação e requisitos legais: ver [quinta-requisitos-legais](../quinta-requisitos-legais/SKILL.md) e [ui-pr-verification-gate](../ui-pr-verification-gate/SKILL.md).
