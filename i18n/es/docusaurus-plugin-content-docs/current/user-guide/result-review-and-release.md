---
sidebar_position: 10
slug: /user-guide/result-review-and-release
title: Revisión y emisión de resultados
description: "Cómo se emiten resultados en LabFlow: la cola de revisión, quién puede emitir y en qué áreas, el escalamiento de valores críticos, las reglas y las correcciones."
keywords:
  - emisión de resultados
  - validación de resultados
  - escalamiento de valores críticos
  - control delta
  - resultado corregido
  - control de emisión
image: /img/labflow-social-card.png
---

# Revisión y emisión de resultados

**`/results/review`**: *nada llega a un profesional clínico hasta que una persona lo diga aquí*.

Es la única pantalla de LabFlow que emite un resultado.

## La cola {/* #the-queue */}

Los resultados registrados llegan aquí **en el momento en que se registra un valor en el puesto**. No hay un proceso por lotes ni nada que espere un horario.

El control delta, que compara este resultado con el anterior del mismo paciente, **está aquí, no en un informe**. Una hemoglobina que se movió varias unidades desde ayer es una urgencia real o un tubo mal etiquetado, y las dos cosas necesitan a una persona ahora, antes de emitir y no después.

## Quién puede emitir {/* #who-may-release */}

Emitir es propio del rol. Lo tienen cuatro: **técnico principal, patólogo, gerente del laboratorio y responsable de calidad.**

Quien ingresó un resultado no puede emitirlo, sea cual sea su rol.

Al rol se suman las **áreas en las que puede emitir** una membresía concreta, que se conceden en [`/users`](./users-and-access.md) junto al rol. Si no hay ninguna, significa *solo registra*.

Las dos cosas se imponen **en la base de datos**, además de en la pantalla. Si alguien sin el rol, o fuera de sus áreas, intenta emitir, la base de datos lo rechaza aunque la petición nunca haya pasado por la página.

## Resultados críticos y escalamiento {/* #critical-results-and-escalation */}

Un valor crítico es una obligación de comunicar, no el color de una marca.

1. **Se registra el escalamiento**: a quién se avisó, cuándo y por qué canal. Registrarlo **no emite el resultado**.
2. **El resultado sigue bloqueado** hasta que el profesional clínico confirma la recepción. Un escalamiento que se hizo y se olvidó es un asunto abierto, y la cola lo muestra así.
3. **La confirmación cierra el escalamiento y desbloquea la emisión.** Regístrela solo cuando el profesional clínico lo haya confirmado de verdad: es el hecho en el que se apoya el control de emisión.

Los canales son teléfono, en persona, mensaje seguro u otro.

:::note[LabFlow registra la llamada; no la hace]
No hay llamadas automáticas ni fax automático.
:::

## Reglas de validación {/* #validation-rules */}

**`/results/validation-rules`**: *reglas que leen todos los resultados y no pueden emitir ninguno*.

Una regla puede **retener** un resultado o **escalarlo**. Ninguna puede emitirlo. No cambian quién puede emitir; cambian cuánto tiene que deducir un revisor por su cuenta.

Sin reglas definidas, cada resultado llega a la revisión sin ninguna sugerencia: es seguro pero lento, porque el revisor lee cada uno desde cero.

**Un cambio en una regla no se aplica hacia atrás.** Vale para los resultados producidos después, igual que un cambio en un intervalo de referencia.

## Corrección: una versión nueva, nunca una edición {/* #amendment-a-new-version-never-an-edit */}

A propósito no hay ningún estado llamado `amended`, y no está en el filtro.

Un resultado emitido que se corrige después pasa a ser una **versión nueva** con una referencia a la fila que sustituye, y **la fila sustituida sigue emitida y sigue siendo cierta en el momento en que se emitió**. Es el valor con el que actuó de verdad un profesional clínico, y es justo el que pide una investigación. Sobrescribirlo destruiría el registro de lo que se sabía entonces.

Toda versión posterior a la primera **exige un motivo**, y lo impone la base de datos y no una costumbre.

## Los estados en uso {/* #the-statuses-in-use */}

`pending` · `in_progress` · `entered` · `released` · `rejected` · `cancelled`

Otros dos valores, `preliminary` y `validated`, existen en el vocabulario y **hoy nunca se escriben**: vea [Estado y límites](../roadmap.md#two-result-statuses-that-exist-but-are-never-written).

Detrás de esta página hay otras dos: [registrar un resultado en el puesto](./result-entry.md), que va antes, y [control de calidad](./quality-control.md), que puede detenerla. Quién puede emitir en cada área se decide en [usuarios y acceso](./users-and-access.md).
