---
sidebar_position: 10
slug: /user-guide/result-review-and-release
title: Revisão e liberação de resultados
description: "Liberar resultados no LabFlow: a fila de revisão, quem pode liberar em qual setor, o escalonamento de críticos, regras que sugerem e retificações em novas versões."
keywords:
  - liberação de resultados
  - validação de resultados
  - escalonamento de valor crítico
  - verificação delta
  - resultado retificado
  - trava de liberação
image: /img/labflow-social-card.png
---

# Revisão e liberação de resultados

**`/results/review`**: *nada chega a um profissional de saúde antes que uma pessoa aqui diga que sim*.

Esta é a única tela do LabFlow que libera um resultado.

## A fila {/* #the-queue */}

Os resultados registrados chegam aqui **no momento em que um valor é registrado na bancada**. Não há processamento em lote, e nada espera por um horário.

A verificação delta, este resultado comparado com o anterior do mesmo paciente, **fica aqui, não no laudo**. Uma hemoglobina que variou várias unidades desde ontem ou é uma emergência real ou é um tubo mal etiquetado, e as duas coisas precisam de uma pessoa agora, antes da liberação e não depois.

## Quem pode liberar {/* #who-may-release */}

Liberar é uma propriedade da função. Quatro funções a têm: **técnico sênior, patologista, gerente do laboratório e responsável pela qualidade.**

Quem lançou um resultado não pode liberá-lo, seja qual for a sua função.

Além da função há o **alcance de liberação**: os setores em que um vínculo específico pode liberar, dado em [`/users`](./users-and-access.md) junto com a função. Um alcance vazio significa *só registra*.

As duas coisas são impostas **no banco de dados**, não só na tela. Uma pessoa sem a função, ou que tenta liberar fora dos seus setores, é recusada pelo banco de dados mesmo que o pedido nunca tenha passado pela página.

## Resultados críticos e escalonamento {/* #critical-results-and-escalation */}

Um valor crítico é uma obrigação de comunicar, não uma cor de sinal.

1. **O escalonamento é registrado**: quem foi avisado, quando, por qual canal. Registrá-lo **não libera o resultado**.
2. **O resultado continua retido** até o profissional de saúde confirmar o recebimento. Um escalonamento disparado e esquecido é uma pendência, e a fila o mostra assim.
3. **A confirmação encerra o escalonamento e destrava a liberação.** Registre-a só quando o profissional tiver de fato confirmado: é nesse fato que a trava de liberação se apoia.

Os canais são telefone, pessoalmente, mensagem segura ou outro.

:::note[O LabFlow registra a ligação; não a faz]
Não há telefonia automática de saída nem envio automático de fax.
:::

## Regras de validação {/* #validation-rules */}

**`/results/validation-rules`**: *regras que leem todos os resultados e não têm permissão para liberar nenhum*.

Uma regra pode **reter** um resultado ou **escaloná-lo**. Nenhuma regra pode liberar um. Elas não mudam quem pode liberar; mudam o quanto quem revisa precisa descobrir por conta própria.

Sem nenhuma regra definida, todo resultado chega à revisão sem sugestão: seguro, mas lento, porque quem revisa lê cada um do zero.

**Uma mudança de regra não se aplica para trás.** Ela vale para os resultados produzidos depois, exatamente como uma mudança de intervalo de referência.

## Retificação: uma nova versão, nunca uma edição {/* #amendment-a-new-version-never-an-edit */}

De propósito, não existe uma situação chamada `amended`, e ela não está no filtro.

Um resultado liberado que é corrigido depois vira uma **nova versão**, com uma referência à linha que ela substitui, e **a linha substituída continua liberada e continua verdadeira para o momento em que foi liberada**. É o valor com base no qual um profissional de fato agiu, e é exatamente o valor que uma investigação pede. Sobrescrevê-lo destruiria o registro do que se sabia na época.

Toda versão depois da primeira **exige um motivo**, imposto pelo banco de dados e não por um costume.

## As situações em uso {/* #the-statuses-in-use */}

`pending` · `in_progress` · `entered` · `released` · `rejected` · `cancelled`

Outros dois valores, `preliminary` e `validated`, existem no vocabulário e **nunca são gravados hoje**: veja [Situação e limites](../roadmap.md#two-result-statuses-that-exist-but-are-never-written).

Duas páginas estão por trás desta: [registrar um resultado na bancada](./result-entry.md), que vem antes, e [controle de qualidade](./quality-control.md), que pode barrá-la. Quem pode liberar qual setor é decidido em [usuários e acesso](./users-and-access.md).
