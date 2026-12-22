---
sidebar_position: 5
slug: /developers/webhooks/
sidebar_label: "Webhooks"
title: "Webhooks: avisos assinados do LabFlow"
description: "Webhooks do LabFlow para laudos, pedidos e faturas, e alertas de controle, equipamentos e estoque: assinados com Standard Webhooks e nunca com um resultado."
keywords:
  - api do labflow
  - api de laboratório
image: /img/labflow-social-card.png
---

# Webhooks

**O LabFlow avisa o seu servidor quando algo acontece, com uma assinatura para você conferir que veio de nós.** Um webhook leva só ids, situações e horários, nunca o valor de um resultado nem algo que identifique um paciente; leia o registro pela [API](./api.md) com a sua própria chave quando precisar de mais.

## Eventos {/* #events */}

| Evento | Quem recebe | Enviado quando |
|---|---|---|
| `report.released` | O paciente | Um laboratório libera um laudo para você (id e hora da liberação) |
| `order.status_changed` | O paciente | Um dos seus pedidos avança |
| `invoice.issued` | O paciente | Uma fatura é emitida para você (id, datas de emissão e de vencimento) |
| `qc.out_of_control` | Equipe cuja função abre o controle de qualidade | Uma corrida de controle fica fora de controle |
| `equipment.status_changed` | Equipe cuja função abre os equipamentos | Um equipamento entra em uso ou sai de uso |
| `inventory.low_stock` | Equipe cuja função abre o estoque | O estoque disponível chega ao ponto de reposição |
| `webhook.test` | Você | Você aperta **Enviar um evento de teste** |

## Endereços {/* #addresses */}

Só `https://`, nas portas 443 ou 8443. Endereços privados, locais, de rede local e de metadados de nuvem são recusados, também quando o nome de um servidor leva a um deles.

## Conferir um pedido {/* #checking-a-request */}

O LabFlow segue o <a href="https://www.standardwebhooks.com/" target="_blank" rel="noopener noreferrer nofollow">Standard Webhooks</a>: `webhook-id` (o mesmo em cada nova tentativa), `webhook-timestamp` e `webhook-signature` (`v1,` e um HMAC-SHA256 em base64). O segredo começa com `whsec_`.

```js
import { Webhook } from 'standardwebhooks';
const wh = new Webhook(process.env.LABFLOW_WEBHOOK_SECRET);
const event = wh.verify(rawBody, headers); // throws on a bad signature or an old timestamp
```

Confira os bytes exatos que você recebeu, antes de interpretá-los. Recuse um horário a mais de 300 segundos de agora.

## Novas tentativas {/* #retries */}

Qualquer `2xx` conta como entregue. Caso contrário, o LabFlow tenta de novo na hora e depois de 5 segundos, 5 minutos, 30 minutos, 2 horas, 5 horas, 10 horas e 10 horas. Um endereço só é desligado por `410 Gone` ou depois de 5 dias de falhas, e você recebe um e-mail quando isso acontece. **Enviar novamente**, o registro de entregas e **Pausar** ficam na linha do endereço.
