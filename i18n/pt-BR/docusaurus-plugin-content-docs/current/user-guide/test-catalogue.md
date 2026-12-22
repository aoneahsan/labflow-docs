---
sidebar_position: 3
slug: /user-guide/test-catalogue
sidebar_label: "Catálogo de exames"
title: "Catálogo de exames: códigos LOINC e amostras"
description: "O catálogo de exames do LabFlow: códigos LOINC, amostra e tubo, unidades e precisão, setor e equipamento, valores críticos e como descontinuar um exame."
keywords:
  - catálogo de exames
  - código LOINC
  - lista de exames do laboratório
  - requisitos da amostra
  - valor crítico
image: /img/labflow-social-card.png
---

# Catálogo de exames

**`/tests`** é o catálogo: *o que este laboratório oferece, e quanto tempo cada exame custa*. **`/tests/new`** adiciona um, **`/tests/:testId`** o mostra e **`/tests/:testId/edit`** o altera.

Os pedidos apontam para o catálogo, não para um texto livre. É o que permite que uma hemoglobina pedida aqui seja reconhecida em outro lugar, e é o que faz de um painel mais do que uma lista de palavras.

:::info[O catálogo é seu]
O LabFlow **não traz um catálogo nacional de exames já carregado**. Entregar um seria entregar as decisões clínicas de outra pessoa como se fossem o seu padrão.
:::

## O que há em um item do catálogo {/* #what-a-catalogue-entry-carries */}

| Campo | Observações |
|---|---|
| **Nome** | O que aparece na lista de trabalho e no laudo |
| **Código** | Curto, em maiúsculas, único neste catálogo |
| **Código LOINC** | Formato `NNNNN-N`. O dígito verificador faz parte dele |
| **Setor** | De qual bancada ele é |
| **Equipamento** | Onde ele de fato roda. Dois analisadores podem usar o mesmo método: o intervalo segue o método, o controle de qualidade segue o equipamento |
| **Método** | Gravado em cada resultado, porque um intervalo pertence tanto a um método quanto a um paciente |
| **Tubo** | O tipo de tubo e a cor da tampa, como o flebotomista os vê |
| **Armazenamento** | Como a amostra precisa ser guardada |
| **Unidade** | Veja o aviso abaixo |
| **Precisão informada** | A precisão que sai no laudo, não a do analisador. Exibir mais dígitos do que o método sustenta cria uma falsa sensação de certeza |
| **Valor crítico** | Um valor em que a demora causa dano. Ele é escalado para um profissional de saúde nomeado e **retém a liberação até que alguém confirme o recebimento** |
| **Tempo de entrega** | Calculado a partir do tempo mediano de transporte medido nesta unidade |
| **Notas** | Texto formatado, mostrado na linha do catálogo e na tela de pedido |

:::danger[Mudar uma unidade não é uma conversão]
**Mudar uma unidade depois não converte os resultados liberados: muda o que o próximo significa.** Em geral, uma mudança de unidade é um novo exame, não uma edição.
:::

## Deixar o valor crítico em branco {/* #leaving-the-critical-value-blank */}

Em branco quer dizer que **este exame nunca é escalado**. É uma decisão, não um padrão, e vale a pena tomá-la de propósito.

## Três situações, e por que nada é excluído {/* #three-states-and-why-nothing-is-deleted */}

| Situação | Pode ser pedido | Observações |
|---|---|---|
| **Planejado** | Não | Definido e ainda não oferecido |
| **Ativo** | Sim | Em uso |
| **Descontinuado** | Não | **Não é excluído**: resultados antigos apontam para ele |

Um exame descontinuado não pode ser editado. A definição dele precisa continuar significando o que significava quando um resultado foi produzido com ela.

Os exames vendidos juntos são reunidos em [painéis e intervalos de referência](./panels-and-reference-ranges.md). O preço com que um exame é faturado é assunto da [cobrança](./billing.md), e o analisador em que ele roda está no [cadastro de equipamentos](./inventory-and-equipment.md).
