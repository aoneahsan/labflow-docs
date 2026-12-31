---
sidebar_position: 5
slug: /user-guide/orders
sidebar_label: "Solicitudes"
title: "Solicitudes de pruebas y sus cuatro estados"
description: "Hacer y seguir solicitudes de pruebas en LabFlow: sus cuatro estados, la prioridad como parte de la solicitud y por qué “requiere atención” es una pregunta."
keywords:
  - solicitud de prueba
  - estado de la solicitud
  - solicitud urgente STAT
  - formulario de solicitud de laboratorio
  - prueba solicitada
image: /img/labflow-social-card.png
---

# Solicitudes

**`/orders`**: *lo que se le ha pedido a este laboratorio, y hasta dónde ha llegado cada petición*. Al elegir una solicitud, se abre en un panel lateral, y su identidad queda en la dirección (`?order=`), así que se puede enlazar directamente.

`/tests/orders` y `/tests/orders/:orderId` son direcciones antiguas de lo mismo. Siguen funcionando: las dos llevan aquí, y la segunda **trae consigo la solicitud** en lugar de dejarlo en la lista sin más.

Cuando un informe se ha emitido, un técnico sénior, un patólogo, el gerente del laboratorio o el responsable de calidad pueden descargar cada versión en **PDF** desde el panel. Es el mismo archivo que descarga el paciente, con [un código que cualquiera puede comprobar](./patient-portal.md#the-code-on-a-printed-report).

## La forma de una solicitud {/* #the-shape-of-an-order */}

**Una solicitud puede necesitar tres tubos, y un tubo puede servir para seis pruebas.** Esa relación de muchos a muchos es el trabajo mismo, no un estorbo, así que LabFlow lleva tres registros separados: la solicitud, la muestra y la **prueba solicitada**.

La prueba solicitada importa más de lo que parece. *Una prueba que todavía no tiene resultado es un estado real*: se puede consultar, acumula tiempo de espera y es lo que enumera una lista de trabajo. Si se funde con el resultado, no hay nada que enumerar hasta que el trabajo ya está hecho.

## Cuatro estados {/* #four-statuses */}

| Estado | Qué significa |
|---|---|
| `awaiting` | Hecha, todavía sin trabajar |
| `working` | En curso |
| `complete` | Se ha producido todo lo que se pidió |
| `cancelled` | Retirada, con el registro del intento intacto |

**“Requiere atención” no es un quinto estado, es una pregunta**, y se deduce en lugar de guardarse. Una solicitud cuya muestra se rechazó requiere atención hasta que llega una nueva toma; guardarlo como estado la dejaría ahí para siempre, porque nada la movería de vuelta.

## Prioridad {/* #priority */}

`stat` · `urgent` · `routine`. La prioridad es **parte de la solicitud, no una nota sobre ella**, así que una toma de rutina y una STAT son objetos distintos para una lista de trabajo, y no la misma cosa dicha de otra manera a una persona.

La prioridad registra **lo que pidió el profesional clínico, nunca lo que logró el laboratorio.** Cuánto tardó de verdad es otra pregunta, y se responde en el [panel](./dashboard.md).

## Importar una solicitud HL7 {/* #importing-an-hl7-order */}

**Importar solicitud HL7**, en `/orders`, lee un mensaje de solicitud HL7 v2 (`ORM^O01`), pegado o elegido como archivo, **en el navegador**. Crea un **borrador** de solicitud y nada más: después, una persona elige **Hacer esta solicitud** o **Descartar borrador** en el panel. No hay conexión en tiempo real; vea [Interoperabilidad](./interoperability.md#hl7-v2-and-fhir-r4-as-files).

Las solicitudes llegan al laboratorio desde los formularios de los profesionales clínicos, la recepción, las peticiones aceptadas y los archivos HL7 importados, y una persona confirma cada una.

## Filtros {/* #filters */}

La lista de solicitudes se filtra por estado, prioridad y texto libre, y cada filtro queda en la dirección, así que una vista filtrada se puede compartir y sobrevive a una recarga.

Después de hacer una solicitud, el tubo recibe su propia ficha: [cómo se toma, se mueve y se rechaza una muestra](./specimens.md). Si alguien va a casa del paciente, empiece por [reservar una visita a domicilio](./home-collection.md). Lo que cuesta la solicitud está en [facturas y pagos](./billing.md).
