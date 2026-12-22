---
sidebar_position: 8
slug: /user-guide/labels
title: Etiquetas y códigos de barras
description: "El diseñador de etiquetas y la cola de impresión de LabFlow: plantillas por laboratorio y tamaño, por qué se conservan los trabajos impresos y el generador de Code 128."
keywords:
  - etiqueta de muestra
  - plantilla de etiqueta
  - cola de impresión
  - Code 128
  - generador de códigos de barras
  - zona de silencio
image: /img/labflow-social-card.png
---

# Etiquetas y códigos de barras

## El diseñador de etiquetas {/* #the-label-designer */}

**`/labels`**: *qué se imprime en un tubo, y exactamente dónde*.

> Una etiqueta es lo último que hay entre un tubo y el resultado equivocado.

Una **plantilla** se guarda para este laboratorio, con un tamaño de etiqueta y en milímetros. Por eso dos tubos impresos con un mes de diferencia salen idénticos en el mismo rollo, y en el puesto se lee una posición en lugar de buscar un campo.

**Guardar una plantilla no cambia nada de lo que ya está en cola.** Un trabajo lleva la plantilla con la que se puso en cola.

## La cola de impresión {/* #the-print-queue */}

El registro de muestras le dice a quien sostiene la gradilla que las etiquetas están en cola. La cola es donde esperan, y eso hace que la frase sea cierta y no solo un buen deseo: el tubo se numera en el mostrador en una transacción, y la etiqueta se imprime en un lote un minuto después, sin que nadie espere junto a la impresora con una muestra en la mano.

Dos de sus reglas son deliberadas:

- **Un trabajo impreso se conserva, en gris y sin poder seleccionarse, en lugar de quitarse.** *“¿Se llegó a imprimir esta etiqueta?”* es una pregunta sobre un tubo que quizá todavía esté en camino.
- **Una reimpresión es un trabajo nuevo, nunca una repetición del anterior.** La primera etiqueta existe en algún sitio, tal vez en un tubo, tal vez en el suelo. Una cola que la volviera a emitir sin decirlo no podría responder cuántas etiquetas se hicieron para este número de muestra ni cuándo, que es lo único que se pregunta cuando aparecen dos tubos con el mismo número.

## El generador de códigos de barras {/* #the-barcode-generator */}

**`/tools/barcode-generator`**: *un símbolo Code 128 de verdad, no un dibujo de uno*.

También dice qué hace fallar un código de barras impreso, porque estas son las fallas que llegan a un puesto de trabajo:

| Falla | Por qué |
|---|---|
| **Sin zona de silencio** | Un símbolo pegado a un borde o a otro elemento no se escanea. El margen blanco alrededor de las barras es necesario, no un adorno |
| **Sin línea legible para las personas** | Los escáneres fallan y las etiquetas se manchan. Una muestra cuyo código no se lee y que no lleva el valor impreso debajo hay que rastrearla a mano |
| **Impreso demasiado pequeño** | Por debajo de la resolución del escáner, las barras se juntan |
| **Estirado fuera de proporción** | La proporción entre barra y espacio es la codificación; deformarla la destruye |

Las etiquetas se imprimen para un tubo que ya pasó por el [registro de muestras](./accessioning.md) y llevan el número que su [ficha](./specimens.md) conserva para siempre.
