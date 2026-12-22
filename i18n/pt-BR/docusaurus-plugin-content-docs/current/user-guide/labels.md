---
sidebar_position: 8
slug: /user-guide/labels
title: Etiquetas e códigos de barras
description: "O editor de etiquetas e a fila de impressão do LabFlow: modelos por laboratório e tamanho, por que a reimpressão é um trabalho novo, e o gerador de Code 128."
keywords:
  - etiqueta de amostra
  - modelo de etiqueta
  - fila de impressão
  - Code 128
  - gerador de códigos de barras
  - zona de silêncio
image: /img/labflow-social-card.png
---

# Etiquetas e códigos de barras

## O editor de etiquetas {/* #the-label-designer */}

**`/labels`**: *o que é impresso em um tubo, e exatamente onde*.

> A etiqueta é a última coisa entre um tubo e o resultado errado.

Um **modelo** é salvo para este laboratório, em um tamanho de etiqueta, em milímetros. É o que faz dois tubos impressos com um mês de diferença saírem idênticos no mesmo rolo, para que a bancada leia uma posição em vez de procurar um campo.

**Salvar um modelo não muda nada que já esteja na fila.** Um trabalho leva o modelo com que entrou.

## A fila de impressão {/* #the-print-queue */}

O registro de amostras avisa a pessoa com a estante na mão de que há etiquetas na fila. É na fila que elas esperam, e é isso que torna a frase verdadeira e não só um desejo: o tubo recebe o número no balcão em uma transação, e o adesivo é impresso em lote um minuto depois, sem ninguém parado em frente à impressora segurando uma amostra.

Duas regras dela são de propósito:

- **Um trabalho impresso é mantido, em cinza e sem poder ser selecionado, em vez de removido.** *"Esta etiqueta chegou a ser produzida?"* é uma pergunta sobre um tubo que talvez ainda esteja viajando.
- **Uma reimpressão é um trabalho novo, nunca a repetição do antigo.** A primeira etiqueta existe em algum lugar, talvez em um tubo, talvez no chão. Uma fila que a reemitisse em silêncio não saberia responder quantas etiquetas deste número foram produzidas, nem quando, que é a única pergunta que alguém faz depois que dois tubos aparecem com o mesmo número.

## O gerador de códigos de barras {/* #the-barcode-generator */}

**`/tools/barcode-generator`**: *um símbolo Code 128 de verdade, não o desenho de um*.

Ele também diz o que faz um código impresso falhar, porque são essas as falhas que chegam à bancada:

| Falha | Por quê |
|---|---|
| **Sem zona de silêncio** | Um símbolo encostado em uma borda ou em outro elemento não é lido. A margem branca em volta das barras é essencial, não decorativa |
| **Sem linha legível por pessoas** | Leitores falham e etiquetas borram. Uma amostra cujo código não é lido e cujo valor não está impresso embaixo precisa ser rastreada à mão |
| **Impresso pequeno demais** | Abaixo da resolução do leitor, as barras se fundem |
| **Esticado fora de proporção** | A proporção entre barras e espaços é a própria codificação; distorcê-la a destrói |

As etiquetas são impressas para um tubo que passou pelo [registro de amostras](./accessioning.md) e trazem o número que o [registro da amostra](./specimens.md) guarda para sempre.
