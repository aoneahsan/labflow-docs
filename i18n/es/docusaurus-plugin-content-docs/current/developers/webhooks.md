---
sidebar_position: 5
slug: /developers/webhooks/
sidebar_label: "Webhooks"
title: "Webhooks: avisos firmados de LabFlow"
description: "Los webhooks de LabFlow sobre informes, solicitudes, facturas, control de calidad, equipos y existencias: firmados, con reintentos y nunca con un resultado dentro."
keywords:
  - API de LabFlow
  - API de laboratorio
image: /img/labflow-social-card.png
---

# Webhooks

**LabFlow avisa a su servidor cuando pasa algo, con una firma para que pueda comprobar que el aviso es nuestro.** Un
webhook lleva solo identificadores, estados y horas, nunca el valor de un resultado ni nada que identifique a un
paciente; cuando necesite más, lea el registro por la [API](./api.md) con su propia clave.

## Eventos {/* #events */}

| Evento | Quién lo recibe | Cuándo se envía |
|---|---|---|
| `report.released` | El paciente | Un laboratorio le emite un informe (identificador y hora de emisión) |
| `order.status_changed` | El paciente | Una de sus solicitudes avanza |
| `invoice.issued` | El paciente | Se le dirige una factura (identificador, fecha de emisión y de vencimiento) |
| `qc.out_of_control` | El personal cuyo rol abre control de calidad | Una corrida de control queda fuera de control |
| `equipment.status_changed` | El personal cuyo rol abre equipos | Un instrumento entra en servicio o sale de él |
| `inventory.low_stock` | El personal cuyo rol abre existencias | Las existencias disponibles llegan al punto de pedido |
| `webhook.test` | Usted | Pulsa **Enviar un evento de prueba** |

## Direcciones {/* #addresses */}

Solo `https://`, en el puerto 443 u 8443. Se rechazan las direcciones privadas, locales, de enlace local y de metadatos de la nube, también cuando un nombre de servidor lleva a una de ellas.

## Comprobar una petición {/* #checking-a-request */}

LabFlow sigue <a href="https://www.standardwebhooks.com/" target="_blank" rel="noopener noreferrer nofollow">Standard Webhooks</a>: `webhook-id` (el mismo en cada reintento),
`webhook-timestamp` y `webhook-signature` (`v1,` y un HMAC-SHA256 en base64). El secreto empieza por `whsec_`.

```js
import { Webhook } from 'standardwebhooks';
const wh = new Webhook(process.env.LABFLOW_WEBHOOK_SECRET);
const event = wh.verify(rawBody, headers); // throws on a bad signature or an old timestamp
```

Verifique los bytes exactos que recibió, antes de interpretarlos. Rechace una hora que difiera más de 300 segundos de la actual.

## Reintentos {/* #retries */}

Cualquier `2xx` cuenta como entregado. Si no, LabFlow reintenta enseguida y después a los 5 segundos, 5 minutos, 30 minutos, 2 horas, 5
horas, 10 horas y 10 horas. Una dirección solo se desactiva con `410 Gone` o después de 5 días de fallas, y cuando eso
pasa recibe un correo. **Enviar de nuevo**, el registro de entregas y **Pausar** están en la fila de la dirección.
