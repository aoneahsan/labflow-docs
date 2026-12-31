---
sidebar_position: 9
slug: /user-guide/result-entry
sidebar_label: "Registro de resultados"
title: "Registro de resultados pela lista da bancada"
description: "Registrar resultados no LabFlow: a lista de trabalho da bancada, cada valor julgado com o intervalo na tela, um só caminho de gravação e a busca por número."
keywords:
  - registro de resultados
  - lista de trabalho do laboratório
  - bancada
  - fila de envio sem conexão
  - sinal do resultado
image: /img/labflow-social-card.png
---

# Registro de resultados

**`/results/entry`**: *registre um valor com tudo o que é preciso para julgá-lo já na tela*.

**`/results`** lista os resultados, e **`/results/:resultId`** é um deles.

## A lista de trabalho da bancada {/* #the-bench-worklist */}

A tela de registro é limitada a uma **bancada**. As amostras aparecem no momento em que são registradas nela; leia uma para adicioná-la, ou troque de bancada.

O número da amostra é atribuído **no recebimento e não muda** quando um tubo é dividido para uma segunda bancada, então uma amostra que falta na sua lista costuma estar em outra bancada, e não perdida.

## Julgar um valor onde ele é registrado {/* #judging-a-value-where-it-is-entered */}

A razão de ser da tela é que o contexto chega junto com o campo. O intervalo de referência **já está resolvido para este paciente**, por idade, sexo e método, então o sinal faz parte do resultado em vez de ser algo que quem lê precisa deduzir de um intervalo impresso.

Veja em [painéis e intervalos de referência](./panels-and-reference-ranges.md) como o intervalo é escolhido.

## Resultados do arquivo de um analisador {/* #results-from-an-analysers-file */}

**De um arquivo**, nesta página, abre `/results/import`. Escolha o arquivo CSV ou de texto que o seu analisador exportou, diga uma única vez qual coluna é o número da amostra, o exame e o resultado, e o LabFlow se lembra disso no próximo arquivo. O arquivo é lido no seu navegador e não é guardado. O limite é de 1 MB e 1.000 resultados.

Em seguida você vê cada linha, com o motivo ao lado das que ficam de fora: uma amostra desconhecida, um exame que não foi pedido, outra unidade, um resultado que já tem valor. **Nada é convertido e nada é substituído.** O que entra fica *registrado*, como se você tivesse digitado, e continua aguardando [revisão](./result-review-and-release.md).

## Um só caminho de gravação, com ou sem conexão {/* #one-write-path-online-or-offline */}

Um registro é gravado por **uma única função**, e essa função é **idempotente para uma chave** criada antes da gravação.

É só isso que torna segura uma fila sem conexão. Quando uma gravação não pode ser enviada, ela fica na fila de envio, a tela diz quantos registros está guardando, e esvaziá-la depois não consegue produzir um resultado duplicado: repetir um registro que já chegou não faz nada, em vez de criar um segundo valor no mesmo exame.

O caminho com conexão e o caminho sem conexão rodam **o mesmo código**.

## Encontrar um resultado {/* #finding-a-result */}

Procure pelo **número da amostra**, não pelo nome do exame. Uma amostra traz vários exames, então o número encontra o tubo inteiro, enquanto o nome de um exame encontra um só analito em muitos pacientes.

## "Retificado" não é uma situação {/* #amended-is-not-a-status */}

Você não vai encontrar isso no filtro. Uma retificação é uma **nova versão** do resultado, que aponta para a que ela substitui: veja [revisão e liberação de resultados](./result-review-and-release.md).

Antes de digitar um valor, confira a [unidade e a precisão do exame](./test-catalogue.md) e o [intervalo com que ele será lido](./panels-and-reference-ranges.md).

**A seguir:** [Revisão e liberação de resultados →](./result-review-and-release.md)
