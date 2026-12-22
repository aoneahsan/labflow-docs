---
sidebar_position: 3
slug: /architecture/records-and-trails
title: Registros e historiales
description: "Las reglas de los registros de LabFlow: un solo autor por valor, valores deducidos de historiales a los que solo se agrega y correcciones como versiones nuevas."
keywords:
  - registro de auditoría al que solo se agrega
  - un solo autor por valor
  - modelo de estados del resultado
  - versiones de un resultado
  - resultado corregido
  - integridad de los datos
image: /img/labflow-social-card.png
---

# Registros e historiales

Tres reglas deciden cómo guarda LabFlow todo lo que importa. Cada una existe porque en la aplicación a la que esta reemplaza se midió lo que pasa cuando falta.

## Un solo autor por valor {/* #one-writer-per-value */}

**Todo lo que se deduce se escribe por un único camino, y ningún rol del lado del navegador puede escribirlo directamente.**

El caso más claro es el estado de una muestra. Es una copia calculada a partir de la última fila de custodia, y **ningún rol tiene permiso para modificarla**: una sola función la vuelve a calcular con toda la cadena cada vez que se agrega un evento. Por eso el estado y la cadena no pueden contradecirse.

La regla que se sigue de ahí es menos evidente, y es la que suele pasarse por alto: **la restricción está en la deducción, no en quien la llama.** Rechazar en la pantalla un evento que no corresponde arregla el camino que toma una persona; no hace nada con los demás caminos. Una regla que solo se cumple donde alguien la ve no es una regla de los datos.

## A los historiales se agrega, nunca se editan {/* #trails-are-appended-never-edited */}

| Historial | Qué registra |
|---|---|
| **Custodia** | Cada mano por la que pasó una muestra: quién, cuándo, dónde, en qué condición |
| **Eventos de membresía** | Invitación, aceptación, inicio de sesión, cambio de rol, cambio o eliminación de las áreas en que puede emitir, acceso retirado o restablecido |
| **Eventos de resultado** | Registro, cambio de estado, corrección y cada regla que se activó |
| **Eventos de autenticación** | Inicios de sesión y alertas de seguridad, **escritos solo por el servidor** |

Nada edita una fila en ninguno de ellos, y ningún rol del lado del navegador puede insertar, modificar ni eliminar en ellos. El historial de membresía lo escribe un **disparador de la base de datos**, así que queda registrado todo el que escribe, no solo quien pasó por la página.

El historial de autenticación es a propósito solo del servidor: la alerta de dispositivo nuevo se decide a partir de esas filas, y un navegador que pudiera escribir su propio historial de dispositivos podría silenciar la alerta que avisaba de él.

Cada fila **deja escrito además el rol que valía en ese momento**, en lugar de dejarlo para consultarlo después. Un rol leído al hacer la consulta responde “qué puede hacer esta persona ahora”, que es la pregunta equivocada sobre algo que pasó en marzo.

## El modelo de estados del resultado {/* #the-result-status-model */}

Un tipo enumerado, **una función de cambio de estado, un solo autor**. Ningún rol del lado del navegador puede insertar, modificar ni eliminar resultados: todo cambio pasa por la función, que es donde están de verdad las reglas sobre quién puede emitir y en qué áreas.

Cuando esto no se hace, es lo que más daño causa en un sistema de laboratorio. En la aplicación a la que LabFlow reemplaza, el estado de un resultado tenía **tres autores que usaban dos vocabularios**, uno de ellos una escritura directa desde una página, y el campo que decide si un resultado puede llegar a un profesional clínico era lo que hubiera puesto el último en escribir.

### Una corrección es una versión nueva {/* #an-amendment-is-a-new-version */}

No hay ningún estado `amended`, ni lo habrá.

Un resultado corregido es una **fila nueva con la versión siguiente**, que apunta a la fila que sustituye. La fila sustituida **sigue emitida y sigue siendo cierta en el momento en que se emitió**: es el valor con el que actuó un profesional clínico, y es lo que pide una investigación. Marcar la fila anterior como “corregida” destruiría justamente eso.

Toda versión posterior a la primera exige un motivo, y lo impone la base de datos. Un índice único garantiza que en todo momento haya exactamente una versión vigente de cada prueba solicitada.

## No se elimina nada {/* #nothing-is-deleted */}

Una membresía retirada, una muestra rechazada, una prueba retirada, una ficha de paciente fusionada y un resultado sustituido siguen existiendo. A cada uno apunta algo que un laboratorio quizá tenga que explicar algún día, y un registro que desaparece es un laboratorio que no puede explicarlo.

Puede ver estas reglas en acción en la [cadena de custodia de una muestra](../user-guide/specimens.md) y en un [resultado corregido](../user-guide/result-review-and-release.md).
