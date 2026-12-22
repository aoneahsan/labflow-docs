---
sidebar_position: 15
slug: /user-guide/forms
sidebar_label: "Formulários"
title: "Formulários de requisição e versões publicadas"
description: "O editor de formulários do LabFlow: a requisição criada na primeira abertura, versões publicadas que nunca mudam, a partir da 1.0, e o rascunho no aparelho."
keywords:
  - editor de formulários
  - formulário de requisição
  - versões de formulário
  - versões imutáveis
image: /img/labflow-social-card.png
---

# Formulários

**`/forms/builder`** cria um formulário; **`/forms/builder/:formId`** abre um específico.

*Coloque uma pergunta e depois mova-a com as setas do teclado.* As perguntas são adicionadas a partir de uma paleta de tipos, redigidas no inspetor e reordenadas pelo teclado, sem alça de arrastar.

## O formulário de requisição {/* #the-requisition-form */}

Abrir o editor pela primeira vez cria um formulário, a **requisição**, com as cinco perguntas sobre a amostra do próprio desenho aprovado. Abri-lo de novo encontra esse formulário e não cria nada.

Um laboratório tem **uma requisição para começar**.

## As versões são imutáveis {/* #versions-are-immutable */}

A primeira versão de um formulário é a **1.0**, e cada salvamento publica a **próxima versão menor, inteira**. Nada jamais altera uma versão publicada.

O motivo é simples de dizer e caro de errar: *as respostas dadas à 5.2 continuam respondendo às perguntas da 5.2 para sempre*. Se uma versão publicada pudesse ser editada, uma resposta antiga passaria a responder, em silêncio, a perguntas que ninguém fez.

Os números de versão são criados sob uma trava do próprio formulário, então dois salvamentos simultâneos não podem produzir o mesmo número.

## O que não foi salvo fica no seu aparelho {/* #unsaved-edits-live-on-your-device */}

Um rascunho é guardado localmente até você salvar, identificado pelo formulário **e pela versão de que partiu**. Assim, um rascunho começado sobre a 1.1 nunca é oferecido por cima de uma 1.2 publicada em outro lugar.

## O que o salvamento recusa {/* #what-saving-refuses */}

Dito antes do envio, não depois:

- um formulário vazio: *publicar um colocaria diante das pessoas um formulário que não pergunta nada e mesmo assim registra uma resposta*
- uma pergunta em branco
- uma escolha sem opções
- uma opção em branco

Um formulário vazio é um **rascunho** legítimo. Só não pode ser publicado.

## Ler e gravar {/* #reading-and-writing */}

O navegador **lê** os formulários e nunca os grava. Os dois caminhos de gravação são funções do servidor, limitadas ao proprietário e aos gerentes do laboratório.

## A lista e as respostas {/* #the-list-and-the-submissions */}

**`/forms`** lista cada formulário com a versão, quantas perguntas faz, se alguma resposta identifica uma pessoa, quantas respostas recebeu e se está no ar ou é um rascunho. Um rascunho não mostra versão. **Criar um formulário** abre o editor.

**`/forms/:formId/submissions`** mostra as respostas a uma versão. *Uma resposta pertence à versão que estava na tela quando foi dada*, então editar um formulário no ar nunca reescreve uma resposta já dada.

Um formulário costuma ser preenchido ao lado do [registro de um paciente](./patients.md), na recepção. O que o aparelho de quem coleta registra na porta de casa é outra coisa: é comparado com o registro do laboratório em [registros em campo](./field-captures.md).
