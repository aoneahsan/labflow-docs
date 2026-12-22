---
sidebar_position: 6
slug: /user-guide/specimens
title: Muestras y cadena de custodia
description: "Cómo sigue LabFlow un tubo: seis estados de la muestra, siete eventos de custodia, un estado que se lee de la custodia en lugar de escribirse, y las rondas de toma."
keywords:
  - cadena de custodia
  - seguimiento de muestras
  - estado de la muestra
  - historial de custodia
  - rechazo de muestras
  - ronda de toma
image: /img/labflow-social-card.png
---

# Muestras y cadena de custodia

**`/samples`**: *todos los tubos que tiene el laboratorio, y dónde está ahora cada uno*. **`/samples/:accession`** es una muestra.

La dirección lleva el **número de muestra**, no un identificador interno. Es deliberado: ese número no es un nombre ni una fecha de nacimiento, y es el único identificador que puede teclear de verdad quien tiene el tubo en la mano.

## Una solicitud, más de un tubo {/* #one-order-more-than-one-tube */}

Los tubos tomados para una misma solicitud son **muestras separadas, con números separados, custodias separadas y resultados separados.** Uno se puede rechazar mientras se trabaja con el otro. Si se juntan en un solo registro, un sistema de laboratorio no puede expresar la mitad de un día real.

## La cadena de custodia {/* #the-custody-trail */}

Cada mano por la que pasa una muestra es una fila: quién, cuándo, dónde y en qué condición estaba. Ese registro es lo que lee una investigación seis meses después, cuando se cuestiona un resultado, y por eso **una muestra rechazada lleva un motivo y no solo un estado**.

A la cadena **solo se agrega**. No se edita nada de lo que contiene, y no se quita nada.

### Siete tipos de evento {/* #seven-event-kinds */}

| Tipo | ¿Cambia el estado? |
|---|---|
| `collected` | Sí |
| `received` | Sí |
| `stored` | Sí |
| `rejected` | Sí |
| `discarded` | Sí |
| `in_transit` | **No**: es una observación sobre dónde está |
| `temperature_excursion` | **No**: es una observación sobre su condición |

Una desviación de temperatura que se registra tarde se registra, **no sobrescribe nada**. LabFlow anota que hubo una desviación y quién o qué la informó; no lee su refrigerador.

### Seis estados {/* #six-statuses */}

`expected` · `collected` · `received` · `stored` · `rejected` · `discarded`

`expected` es el estado de una muestra que todavía no tiene eventos. Los otros cinco llegan cada uno del evento del mismo nombre.

:::info[El estado no es un campo que se pueda editar]
**El estado de una muestra es una copia calculada a partir de la última fila de custodia, y ningún rol tiene permiso para escribirlo directamente.** Se vuelve a calcular con toda la cadena cada vez que se agrega un evento. Por eso el estado y la cadena no pueden contradecirse, tampoco en una muestra rechazada, a la que no se le puede quitar el rechazo sin más escaneándola en un puesto.
:::

## Rondas de toma {/* #collection-runs */}

**`/samples/collections`**: *los circuitos que traen las muestras*. Una ronda está `scheduled`, `running` o `complete`; cada parada está `pending`, `en route` o `done`.

Este es el **tablero** de las rondas. La planificación de rutas y el optimizador están en [toma de muestras a domicilio](./home-collection.md); la conciliación de lo que se capturó fuera, en [capturas en campo](./field-captures.md).

La cadena de esta página es también lo que describen, desde el lado de la base de datos, los [registros de custodia](../architecture/records-and-trails.md).

**Siguiente:** [Registro de muestras y puesto de trabajo →](./accessioning.md)
