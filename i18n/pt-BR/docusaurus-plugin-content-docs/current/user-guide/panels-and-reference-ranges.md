---
sidebar_position: 4
slug: /user-guide/panels-and-reference-ranges
title: Painéis e intervalos de referência
description: "Painéis e intervalos no LabFlow: exames pedidos juntos, o intervalo calculado para cada paciente, e um resultado liberado que guarda o intervalo com que foi lido."
keywords:
  - painel de exames
  - intervalo de referência
  - valores de referência
  - intervalo personalizado
  - limite de valor crítico
image: /img/labflow-social-card.png
---

# Painéis e intervalos de referência

## Painéis {/* #panels */}

**`/tests/panels`**: *o que é pedido junto, e em que ordem sai no laudo*.

Um painel é um grupo de exames do catálogo com nome e com uma **ordem declarada no laudo**, mais uma frase que diz por que o painel existe, escrita para quem for revisar a lista de painéis daqui a três anos.

A reordenação se faz com **dois botões, de propósito**: não há alça de arrastar, e não haverá. Uma ordem que muda porque um dedo escorregou na tela é um laudo que se lê de outro jeito sem nenhum motivo registrado.

## Intervalos de referência {/* #reference-ranges */}

**`/reference-ranges`**: *um intervalo de referência é uma função, não uma coluna*.

Esta é a diferença entre um sistema que imprime um intervalo ao lado de um número e um que já o resolveu:

| | |
|---|---|
| **Impresso** | `Haemoglobin 9.1 g/dL` · `Normal: 12.0–15.5`. Quem lê faz a conta. Nada diz a que população o intervalo pertence, se ele serve para este paciente ou que método o produziu |
| **Resolvido** | `Haemoglobin 9.1 g/dL Low` · `ref 12.0 to 15.5 · adult female · this method`. O intervalo foi escolhido por idade, sexo e método, e o sinal faz parte do resultado em vez de ser um enfeite dele |

Os intervalos são guardados como **faixas**. Uma faixa tem o seu próprio mínimo e máximo e, se você quiser, o seu mínimo e máximo críticos. **Deixe os dois campos críticos vazios, e essa faixa nunca poderá gerar um sinal crítico.**

:::info[Os intervalos são seus]
O LabFlow usa os intervalos que o seu laboratório verificou para os próprios métodos e a própria população. **Ele não fornece intervalos de referência clínicos.**
:::

### Um resultado liberado guarda o intervalo com que foi lido {/* #a-released-result-keeps-the-range-it-was-read-against */}

Os intervalos mudam. Editar uma faixa muda o que o **próximo** resultado significa; não volta atrás. Um resultado liberado guarda o intervalo que valia quando foi produzido, do mesmo jeito que uma linha de auditoria guarda a função que valia quando foi escrita.

## Intervalos personalizados {/* #personalised-ranges */}

**`/results/personalized-ranges`**: *os pacientes para quem o intervalo da população é a resposta errada*.

Alguns pacientes precisam de um intervalo próprio: a faixa da população sinalizaria todo resultado que eles produzem, ou nenhum dos que importam. Um intervalo personalizado substitui a faixa para aquele paciente e aquele exame.

**Mudar essa substituição nunca reescreve um resultado que já existe.** A comparação entre o antes e o agora acompanha os resultados liberados, então quem lê vê tanto o que foi usado quanto o que seria usado hoje.

O intervalo escolhido aqui é o que um técnico vê no [registro de resultados](./result-entry.md), e ele é guardado com o resultado quando quem revisa [o libera](./result-review-and-release.md).
