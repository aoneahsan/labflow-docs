---
sidebar_position: 18
slug: /user-guide/quality-control
title: Controle de qualidade
description: "Controle de qualidade no LabFlow: gráficos de Levey-Jennings com a média e o DP de cada material, regras de Westgard que barram a liberação e quatro ferramentas."
keywords:
  - controle de qualidade
  - Levey-Jennings
  - regras de Westgard
  - material de controle
  - tempo de entrega
  - seis sigma
image: /img/labflow-social-card.png
---

# Controle de qualidade

## O gráfico é desenhado com as estatísticas do próprio material {/* #the-chart-is-drawn-against-the-materials-own-statistics */}

**`/quality-control`**: as corridas de controle, em gráfico.

Um material de controle traz uma **média e um desvio padrão armazenados**, estabelecidos em pelo menos vinte corridas, junto com o número de corridas de que saíram. O gráfico é desenhado com base **neles**, nunca nas estatísticas dos pontos que estão na tela.

> Um gráfico ajustado aos próprios dados não consegue detectar um desvio.

**`/quality-control/materials`** é onde ficam esses números, com o vencimento de cada lote. Dá para filtrar os lotes que vencem em até noventa dias, que é o controle que a própria mensagem de página vazia sempre descreveu.

## Uma violação de Westgard barra; não avisa {/* #a-westgard-violation-blocks-it-does-not-notify */}

Quando uma corrida quebra uma regra, a situação dela passa a ser `out_of_control`, e **a trava de liberação recusa**. Não é uma mensagem que alguém talvez leia.

> Um aviso pode passar despercebido; uma trava, não.

Uma corrida que ainda não foi avaliada está em `not_run`, o que **não** barra: a ausência de uma verificação não é o mesmo fato que uma verificação que falhou, e tratá-las do mesmo jeito pararia um laboratório que simplesmente ainda não chegou aos seus controles.

## As quatro ferramentas de qualidade {/* #the-four-quality-tools */}

**`/quality/tat-optimizer`**, **`/quality/six-sigma`**, **`/quality/inventory-forecast`** e **`/quality/csat`** são uma tela com quatro conteúdos, a que se chega por uma faixa de abas.

Cada número delas é **aritmética sobre registros reais, calculada em SQL**. Não há nenhum modelo, e nada aqui é descrito como IA: uma afirmação dessas seria falsa e, além disso, reprovaria na revisão de uma loja.

A satisfação foi a que precisou de uma fonte feita para ela: o laboratório envia um link, quem o recebe responde em uma página que não pede login e não revela nada sobre nenhum atendimento, e a ferramenta publica contagens e uma média. **Os comentários são lidos, nunca pontuados.**

Uma corrida que falhou se faz sentir em outras duas páginas: [revisão e liberação de resultados](./result-review-and-release.md), onde os resultados esperam, e o [cadastro de equipamentos](./inventory-and-equipment.md), onde um analisador com defeito é retirado de uso. Para as regras em si, leia [as regras de Westgard explicadas](/blog/westgard-rules-explained).
