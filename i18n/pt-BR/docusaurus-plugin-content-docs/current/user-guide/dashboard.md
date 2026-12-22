---
sidebar_position: 11
slug: /user-guide/dashboard
sidebar_label: "Painel"
title: "Painel: o que está aguardando e o que atrasou"
description: "O painel do LabFlow: o que está aguardando e o que atrasou, cada número calculado no banco de dados, e um quadro que prefere não mostrar número a adivinhar um."
keywords:
  - painel do laboratório
  - tempo de entrega
  - mediana do recebimento ao resultado
  - críticos sem confirmação
  - operação do laboratório
image: /img/labflow-social-card.png
---

# Painel

**`/dashboard`**: *o que está aguardando, e o que está atrasado*.

Tudo na página é limitado a **um laboratório e um dia**.

## O que ele mostra {/* #what-it-shows */}

| Quadro | O que responde |
|---|---|
| **Amostras recebidas hoje** | Quanto trabalho chegou |
| **Críticos sem confirmação** | O que está esperando por uma pessoa |
| **Mediana do recebimento ao resultado** | Quanto tempo o laboratório está de fato levando |
| **Do recebimento ao resultado, por dia** | O mesmo número ao longo do tempo |
| **Carga por setor** | Onde o trabalho está parado |
| **Resultados não liberados mais antigos** | O que espera há mais tempo, com link direto para a revisão |

## Cada número é calculado no banco de dados {/* #every-figure-is-computed-in-the-database */}

Nem um número desta página é calculado no navegador. Cada um é uma consulta com limite, filtrada pelo laboratório, e é isso que impede que os quadros, as barras dos setores, a tabela e o gráfico discordem entre si.

## Um número que ele não consegue calcular diz isso {/* #a-figure-it-cannot-compute-says-so */}

**O quadro da mediana recusa um número que não consegue produzir**, e *"não medido"* é uma pergunta à parte, nunca deduzida de um gráfico vazio. *"Nenhuma liberação nesta semana"* e *"histórico insuficiente para uma mediana"* são afirmações diferentes, e mostrar uma quando a verdade é a outra é como um painel engana em silêncio.

Esta regra tem uma origem concreta: o aplicativo que o LabFlow substitui produzia esse número com uma função aleatória por trás de um erro de permissão engolido, e o resultado não se distinguia de um verdadeiro.

Pelo mesmo motivo **não há um quadro de receita**: um total em dinheiro é o número que mais se pede a um painel que invente, e o que está a receber fica na [cobrança](./billing.md), calculado toda vez que alguém pergunta. E **nada aqui faz previsões**. Onde se usa aritmética, ela é descrita como aritmética.

## Críticos sem confirmação {/* #unacknowledged-criticals */}

Os novos aparecem no momento em que são sinalizados, e **são escalados esteja esta página aberta ou não**. O painel informa a fila; não é o mecanismo.

Para números de um período maior do que hoje, abra [relatórios e análises](./analytics.md). Uma contagem que parece errada costuma ser uma fila, então comece pela [fila de liberação](./result-review-and-release.md) ou pelas [amostras em trânsito](./specimens.md).
