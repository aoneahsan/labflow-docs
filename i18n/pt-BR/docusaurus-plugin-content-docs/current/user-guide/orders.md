---
sidebar_position: 5
slug: /user-guide/orders
sidebar_label: "Pedidos"
title: "Pedidos de exame e as suas quatro situações"
description: "Fazer e acompanhar pedidos de exame no LabFlow: as quatro situações, a prioridade como parte do pedido, e por que “exige atenção” é uma pergunta."
keywords:
  - pedido de exame
  - situação do pedido
  - pedido de emergência
  - requisição de laboratório
  - exame pedido
image: /img/labflow-social-card.png
---

# Pedidos

**`/orders`**: *o que foi pedido a este laboratório, e até onde cada pedido chegou*. Selecionar um pedido o abre em uma gaveta, e a identidade da gaveta está no endereço (`?order=`), então dá para criar um link direto para um pedido.

`/tests/orders` e `/tests/orders/:orderId` são endereços mais antigos da mesma coisa. Ainda funcionam: os dois trazem para cá, e o segundo **traz o pedido junto** em vez de deixar você na lista vazia.

Quando um laudo foi liberado, um técnico sênior, um patologista, o gerente do laboratório ou o responsável pela qualidade pode baixar cada versão em **PDF** pelo painel. É o mesmo arquivo que o paciente baixa, com [um código que qualquer pessoa pode conferir](./patient-portal.md#the-code-on-a-printed-report).

## A forma de um pedido {/* #the-shape-of-an-order */}

**Um pedido pode precisar de três tubos, e um tubo pode servir a seis exames.** Essa relação de muitos para muitos é a realidade do laboratório, não um incômodo, e por isso o LabFlow mantém três registros separados: o pedido, a amostra e o **exame pedido**.

O exame pedido importa mais do que parece. *Um exame ainda sem resultado é uma situação real*: pode ser consultado, envelhece, e é o que uma lista de trabalho lista. Junte-o ao resultado, e não há nada para listar até o trabalho já estar feito.

## Quatro situações {/* #four-statuses */}

| Situação | Significa |
|---|---|
| `awaiting` | Feito, ainda sem nenhum trabalho |
| `working` | Em andamento |
| `complete` | Tudo o que foi pedido foi produzido |
| `cancelled` | Retirado, com o registro da tentativa intacto |

**"Exige atenção" não é uma quinta situação: é uma pergunta**, calculada em vez de guardada. Um pedido cuja amostra foi rejeitada exige atenção até chegar uma nova coleta; guardar isso como situação deixaria o pedido preso ali para sempre, porque nada o traria de volta.

## Prioridade {/* #priority */}

`stat` · `urgent` · `routine`. A prioridade é **parte do pedido, não uma anotação nele**, então uma coleta de rotina e uma de emergência são objetos diferentes para uma lista de trabalho, e não apenas palavras diferentes para uma pessoa.

A prioridade registra **o que o profissional pediu, nunca o que o laboratório conseguiu.** Quanto tempo de fato levou é outra pergunta, respondida no [painel](./dashboard.md).

## Importar um pedido HL7 {/* #importing-an-hl7-order */}

**Importar um pedido HL7**, em `/orders`, lê uma mensagem de pedido HL7 v2 (`ORM^O01`), colada ou escolhida como arquivo, **no navegador**. Cria um pedido em **rascunho** e nada mais: depois, uma pessoa escolhe **Fazer este pedido** ou **Descartar o rascunho** na gaveta. Não há envio ao vivo; veja [Interoperabilidade](./interoperability.md#hl7-v2-and-fhir-r4-as-files).

Os pedidos chegam ao laboratório pelos formulários dos profissionais de saúde, pela recepção, por solicitações aceitas e por arquivos de pedido HL7 importados, e uma pessoa confirma cada um.

## Filtros {/* #filters */}

A lista de pedidos filtra por situação, prioridade e texto livre, e cada filtro fica no endereço, então uma visão filtrada pode ser compartilhada e sobrevive a uma atualização da página.

Depois de feito o pedido, o tubo ganha o seu próprio registro: [como uma amostra é coletada, movida e rejeitada](./specimens.md). Se alguém vai até o paciente, comece por [agendar uma visita domiciliar](./home-collection.md). Quanto custa o pedido está em [faturas e pagamentos](./billing.md).
