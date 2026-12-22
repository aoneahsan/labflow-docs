---
sidebar_position: 16
slug: /user-guide/billing
title: Cobrança, pagamentos e guias
description: "A cobrança no LabFlow: por que o saldo nunca é armazenado, por que uma fatura parcial e atrasada aparece como parcial, e por que rejeitada e glosada são distintas."
keywords:
  - faturamento do laboratório
  - saldo da fatura
  - alocação de pagamentos
  - guia do convênio
  - taxa de glosa
  - taxa de rejeição
image: /img/labflow-social-card.png
---

# Cobrança, pagamentos e guias

## O saldo nunca é armazenado {/* #the-balance-is-never-stored */}

**`/billing`**: *o que está a receber, calculado toda vez que alguém pergunta*.

O valor em aberto de uma fatura é um `SUM` dos seus pagamentos. Ele é **calculado no banco de dados e não é armazenado em lugar nenhum**, e isso é uma decisão, não uma otimização que ficou por fazer.

> Um saldo armazenado passa a ter dois autores assim que qualquer outra coisa puder pagar uma fatura, e dois autores em uma coluna de dinheiro é como um laboratório perde a conta do que tem a receber.

O mesmo raciocínio rege o estoque disponível e, pelo mesmo motivo, também está dito naquelas páginas.

## "Atrasado" é uma pergunta sobre uma data, não uma situação {/* #overdue-is-a-question-about-a-date-not-a-status */}

Uma **fatura atrasada e paga em parte aparece como `partial`**, não como `overdue`. As duas coisas são verdade, e a lista precisa escolher uma palavra; ela escolhe a que descreve o que a fatura *é*, e não o que o calendário diz dela.

Isso importa na hora de ler o resumo acima da tabela. O número de Atrasados e as linhas `overdue` da lista abaixo respondem a perguntas ligeiramente diferentes, e uma versão que os fizesse coincidir somando as mesmas linhas duas vezes estaria apresentando um número como se fossem dois.

## Os pagamentos são alocados, e a alocação fica registrada no seu nome {/* #payments-are-allocated-and-an-allocation-is-recorded-against-you */}

**`/billing/payments`**: um pagamento chega, e alguém decide qual fatura ele quita.

Quando um pagamento não traz a referência de uma fatura, ele pode ser associado à mão. **Nada nessa janela é sugerido, classificado ou ordenado por valor.**

> Contas mensais de valor redondo coincidem o tempo todo, então um total que bate até os centavos é coincidência quase tantas vezes quanto é pista. Alocar só com base nisso cria dois erros a partir de uma dúvida: uma conta creditada que não pagou, e outra ainda cobrada que pagou.

A lista de faturas em aberto começa pela **de vencimento mais antigo**, que é a ordem em que se cobra de verdade, e a página diz isso, para que a fatura mais atrasada no topo não seja lida como uma sugestão. Procurar por um valor não devolve nada, de propósito. A alocação é registrada no nome de quem a fez, e desfazê-la depois é um **novo evento**, não um "desfazer".

## Uma guia rejeitada e uma guia glosada são coisas diferentes {/* #a-rejected-claim-and-a-denied-claim-are-different-things */}

**`/billing/claims`**: e a distinção é imposta pelo banco de dados, não por um costume.

- **Rejeitada**: a guia não chegou à análise. Um campo estava errado, faltava um código, o arquivo não pôde ser lido. Ninguém decidiu nada sobre o tratamento.
- **Glosada**: ela foi analisada, e a resposta foi não. Uma glosa traz um motivo.

Uma guia glosada registra o motivo da glosa; uma rejeitada não pode ter motivo de glosa, e uma verificação recusa a linha que tentar. O sistema antigo juntava as duas e, por isso, informava glosas a menos.

## Duas taxas, dois denominadores {/* #two-rates-two-denominators */}

**`/billing/reports`** publica uma **taxa de glosa** sobre as guias analisadas e uma **taxa de rejeição** sobre as enviadas. Elas não são intercambiáveis e não têm o mesmo denominador.

As duas não informam **nada** quando o denominador é zero, nunca `0%`, que se leria como um mês perfeito em vez de um mês vazio.

## Uma fatura, e o lado do paciente {/* #one-invoice-and-the-patients-side */}

**`/billing/invoices/:invoiceId`** abre uma fatura com as suas linhas e os seus pagamentos. **Uma fatura de paciente nunca é paga com cartão no LabFlow** (só o plano do próprio laboratório é). No [portal do paciente](./patient-portal.md#invoices-without-a-checkout), um paciente pode avisar o laboratório de que pretende pagar; a fatura continua em aberto até o laboratório registrar o pagamento aqui.

Uma fatura parte de [um pedido](./orders.md), e um paciente vê a sua no [portal](./patient-portal.md#invoices-without-a-checkout). Os recebimentos ao longo do tempo estão em [relatórios e análises](./analytics.md).
