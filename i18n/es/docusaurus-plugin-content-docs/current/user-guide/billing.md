---
sidebar_position: 16
slug: /user-guide/billing
title: Facturación, pagos y reembolsos
description: "La facturación en LabFlow: por qué el saldo de una factura nunca se guarda, por qué una factura con pago parcial y atrasada figura como parcial, y por qué rechazo y denegación son dos cosas."
keywords:
  - facturación de laboratorio
  - saldo de una factura
  - asignación de pagos
  - solicitud de reembolso al seguro
  - tasa de denegación
  - tasa de rechazo
image: /img/labflow-social-card.png
---

# Facturación, pagos y reembolsos

## El saldo nunca se guarda {/* #the-balance-is-never-stored */}

**`/billing`**: *lo que se debe, calculado cada vez que se pregunta*.

El importe pendiente de una factura es una `SUM` de sus pagos. Se **calcula en la base de datos y no se
guarda en ningún sitio**, y eso es una decisión deliberada, no una mejora que quedó sin hacer.

> Un saldo guardado tiene dos autores en cuanto cualquier otra cosa puede pagar una factura, y con dos
> autores en una columna de dinero un laboratorio pierde la cuenta de lo que le deben.

El mismo razonamiento rige las existencias disponibles y, por la misma razón, también se dice en esas páginas.

## Estar vencida es una pregunta sobre una fecha, no un estado {/* #overdue-is-a-question-about-a-date-not-a-status */}

Una **factura atrasada con un pago parcial figura como `partial`**, no como `overdue`. Las dos cosas son
ciertas, y la lista tiene que elegir una palabra; elige la que describe lo que la factura *es* y no lo
que el calendario dice de ella.

Esto importa al leer el resumen que está encima de la tabla. La cifra de facturas vencidas y las filas
`overdue` de la lista de abajo responden a preguntas ligeramente distintas, y una versión que las hiciera
coincidir sumando dos veces las mismas filas estaría dando un número como si fueran dos.

## Los pagos se asignan, y la asignación queda a su nombre {/* #payments-are-allocated-and-an-allocation-is-recorded-against-you */}

**`/billing/payments`**: llega un pago, y alguien decide qué factura salda.

Cuando un pago no trae referencia de factura, se puede asociar a mano. **En ese cuadro de diálogo nada se
sugiere, se clasifica ni se ordena por importe.**

> Las facturas mensuales de importe redondo coinciden todo el tiempo, así que un total que cuadra al
> centavo es una casualidad casi tantas veces como una pista. Asignar solo por eso crea dos errores a
> partir de una duda: una cuenta abonada que no pagó, y otra a la que se le sigue reclamando y sí pagó.

La lista de facturas abiertas va **de la que venció antes a la que venció después**, que es el orden en que
de verdad se reclaman, y la página lo dice, para que la más atrasada, al salir primera, no se lea como una
sugerencia. Buscar por un importe no devuelve nada, a propósito. La asignación se registra a nombre de quien
la hizo, y revertirla después es un **evento nuevo**, no un deshacer.

## Una solicitud rechazada y una denegada son cosas distintas {/* #a-rejected-claim-and-a-denied-claim-are-different-things */}

**`/billing/claims`**: la base de datos impone la diferencia; no depende de una costumbre.

- **Rechazada**: la solicitud de reembolso no llegó a evaluarse. Un campo estaba mal, faltaba un código o el
  archivo no se podía leer. Nadie ha decidido nada sobre el tratamiento.
- **Denegada**: se evaluó, y la respuesta fue no. Una denegación lleva un motivo.

Una solicitud denegada registra el motivo de la denegación; una rechazada no puede llevarlo, y una
comprobación rechaza la fila que lo intenta. El sistema anterior unía las dos y por eso informaba menos
denegaciones de las reales.

## Dos tasas, dos denominadores {/* #two-rates-two-denominators */}

**`/billing/reports`** publica una **tasa de denegación** sobre las solicitudes evaluadas y una **tasa de
rechazo** sobre las presentadas. No son intercambiables y no comparten denominador.

Ninguna muestra **nada** cuando su denominador es cero. Nunca un `0%`, que se leería como un mes perfecto y no
como un mes vacío.

## Una factura, y el lado del paciente {/* #one-invoice-and-the-patients-side */}

**`/billing/invoices/:invoiceId`** abre una factura con sus líneas y sus pagos. **En LabFlow, la factura de un paciente nunca se paga con tarjeta** (solo se paga así el plan del propio laboratorio). En el [portal del paciente](./patient-portal.md#invoices-without-a-checkout), un paciente puede decirle al laboratorio que piensa pagar; la factura sigue sin pagar hasta que el laboratorio registra aquí el pago.

Una factura empieza en [una solicitud](./orders.md), y el paciente ve la suya en [el portal](./patient-portal.md#invoices-without-a-checkout). Los ingresos a lo largo del tiempo están en [informes y análisis](./analytics.md).
