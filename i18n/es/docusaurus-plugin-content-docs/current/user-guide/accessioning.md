---
sidebar_position: 7
slug: /user-guide/accessioning
title: Registro de muestras y puesto de trabajo
description: "Cómo recibir una entrega en LabFlow: un número por tubo, el formato del número de muestra y su dígito de control, y cómo escanear varios tubos en un puesto."
keywords:
  - registro de muestras
  - número de muestra
  - dígito de control
  - recepción de muestras
  - escaneo en el puesto de trabajo
image: /img/labflow-social-card.png
---

# Registro de muestras y puesto de trabajo

## Recibir una entrega {/* #receiving-a-delivery */}

**`/samples/register`**: *reciba una entrega, con un número de muestra por tubo*.

El registro es el momento en que el laboratorio asume la responsabilidad de una muestra. Agrega un único evento de custodia `received`, y desde ese punto se mide el tiempo de entrega.

**Un número por tubo.** Dos tubos de una misma solicitud reciben dos números, porque desde aquí tienen custodias separadas y pueden terminar de manera distinta.

### El número de muestra {/* #the-accession-number */}

El formato es `A-YY-NNNNNNN-C`: el año de emisión, una secuencia de siete dígitos que lleva **cada laboratorio** y un **dígito de control**.

Dos cosas de él son esenciales:

- **El número lo genera la base de datos, nunca el navegador.** Dos técnicos que reciben en el mismo segundo no deben poder producir el mismo.
- **El dígito de control está para cuando alguien se equivoca al teclear.** Así, un número mal escrito se detecta en el momento de introducirlo y no cuando un resultado cae en el paciente equivocado. El mismo algoritmo lo genera y lo vuelve a comprobar al escanear.

Un número que este laboratorio no tiene no coincide con nada. **No se inventa nada para llenar el hueco**: ni una coincidencia parcial, ni la más parecida.

## Escanear en un puesto de trabajo {/* #scanning-onto-a-bench */}

**`/samples/scan`**: *escanee tubos en el puesto*.

La sesión empieza vacía y la lista muestra **primero lo más reciente**, porque un técnico mira el principio de una lista y no el final. Si un tubo ya está en otro puesto, se avisa en lugar de moverlo en silencio.

Una muestra rechazada no se puede volver a escanear en un puesto como si no hubiera pasado nada. Ese rechazo está en la base de datos, además de en la pantalla que pregunta.

**Siguiente:** [Etiquetas y códigos de barras →](./labels.md)
