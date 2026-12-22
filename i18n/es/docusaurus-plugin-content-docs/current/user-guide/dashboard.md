---
sidebar_position: 11
slug: /user-guide/dashboard
sidebar_label: "Panel"
title: "Panel: lo que está pendiente y lo que va con retraso"
description: "El panel de LabFlow: lo pendiente y lo atrasado, con cada cifra calculada en la base de datos y sin mostrar nunca un número adivinado."
keywords:
  - panel del laboratorio
  - tiempo de entrega
  - mediana de recepción a resultado
  - críticos sin confirmar
  - operaciones del laboratorio
image: /img/labflow-social-card.png
---

# Panel

**`/dashboard`**: *lo que está pendiente y lo que va con retraso*.

Todo en la página se limita a **un laboratorio y un día**.

## Qué muestra {/* #what-it-shows */}

| Recuadro | Qué responde |
|---|---|
| **Muestras recibidas hoy** | Cuánto trabajo llegó |
| **Críticos sin confirmar** | Qué está esperando a una persona |
| **Mediana de recepción a resultado** | Cuánto está tardando de verdad el laboratorio |
| **De recepción a resultado, por día** | La misma cifra a lo largo del tiempo |
| **Carga por área** | Dónde está acumulado el trabajo |
| **Resultados sin emitir más antiguos** | Qué lleva más tiempo esperando, con enlace directo a la revisión |

## Cada cifra se calcula en la base de datos {/* #every-figure-is-computed-in-the-database */}

Ni un solo número de esta página se calcula en el navegador. Cada uno es una consulta acotada y filtrada por laboratorio, y por eso los recuadros, las barras por área, la tabla y el gráfico no pueden contradecirse.

## Cuando no puede calcular una cifra, lo dice {/* #a-figure-it-cannot-compute-says-so */}

**El recuadro de la mediana del tiempo de entrega no muestra un número que no puede obtener**, y *“sin medir”* es una pregunta aparte, que nunca se deduce de un gráfico vacío. *“No hubo emisiones esta semana”* y *“no hay historial suficiente para una mediana”* son afirmaciones distintas, y mostrar una cuando la cierta es la otra es la manera callada en que un panel engaña.

Esta regla tiene un origen concreto: la aplicación a la que LabFlow reemplaza producía esa cifra con una función aleatoria, detrás de un error de permisos que nadie veía, y el resultado no se distinguía de uno real.

Por la misma razón **no hay recuadro de ingresos**: un total en dinero es el número que más a menudo se le pide inventar a un panel, y lo que se debe está en [facturación](./billing.md), calculado cada vez que se pregunta. **Tampoco hay aquí ninguna previsión.** Cuando se usa aritmética, se describe como aritmética.

## Críticos sin confirmar {/* #unacknowledged-criticals */}

Los nuevos aparecen en el momento en que se marcan, y **se escalan esté o no abierta esta página**. El panel informa de la cola; no es el mecanismo.

Para cifras de un período más largo que hoy, abra [informes y análisis](./analytics.md). Un recuento que parece equivocado suele ser una cola, así que empiece por [la cola de emisión](./result-review-and-release.md) o por [las muestras en tránsito](./specimens.md).
