---
sidebar_position: 9
slug: /user-guide/result-entry
sidebar_label: "Registro de resultados"
title: "Registro de resultados desde la lista de trabajo del puesto"
description: "Cómo se registran resultados en LabFlow: la lista de trabajo del puesto, cada valor junto a su intervalo de referencia y una sola vía de escritura, con o sin conexión."
keywords:
  - registro de resultados
  - lista de trabajo del laboratorio
  - puesto de trabajo
  - cola sin conexión
  - marca del resultado
image: /img/labflow-social-card.png
---

# Registro de resultados

**`/results/entry`**: *registre un valor con todo lo necesario para juzgarlo ya en pantalla*.

**`/results`** enumera los resultados, y **`/results/:resultId`** es uno de ellos.

## La lista de trabajo del puesto {/* #the-bench-worklist */}

La pantalla de registro se limita a un **puesto de trabajo**. Las muestras aparecen en cuanto se registran en él; escanee una para agregarla o cambie de puesto.

El número de muestra se asigna **en la recepción y no cambia** cuando una alícuota del tubo pasa a un segundo puesto, así que una muestra que falta en su lista suele estar en otro puesto y no perdida.

## Juzgar un valor donde se registra {/* #judging-a-value-where-it-is-entered */}

Lo importante de la pantalla es que el contexto llega con el campo. El intervalo de referencia está **ya resuelto para este paciente**, por edad, sexo y método, así que la marca es parte del resultado y nadie tiene que deducirla de un intervalo impreso.

En [perfiles e intervalos de referencia](./panels-and-reference-ranges.md) se explica cómo se elige el intervalo.

## Resultados desde el archivo de un analizador {/* #results-from-an-analysers-file */}

**Desde un archivo**, en esta página, abre `/results/import`. Elija el archivo CSV o de texto que exportó su analizador, indique una sola vez qué columna es el número de muestra, la prueba y el resultado, y LabFlow lo recuerda para el archivo siguiente. El archivo se lee en su navegador y no se guarda. El límite es 1 MB y 1000 resultados.

Después ve cada línea, con el motivo al lado de las que quedan fuera: una muestra desconocida, una prueba que no se solicitó, otra unidad, un resultado que ya tiene valor. **Nada se convierte y nada se reemplaza.** Lo que entra queda *registrado*, igual que si lo hubiera escrito, y sigue esperando [revisión](./result-review-and-release.md).

## Una sola vía de escritura, con o sin conexión {/* #one-write-path-online-or-offline */}

Un resultado lo escribe **una sola función**, y esa función es **idempotente respecto a una clave de registro** que se genera antes de escribir.

Ese único hecho es lo que hace segura una cola sin conexión. Cuando algo no se puede enviar, se queda en la cola, la pantalla dice cuántos registros guarda, y vaciarla después no puede producir un resultado duplicado: repetir un registro que ya llegó no hace nada, en lugar de crear un segundo valor en la misma prueba.

La vía con conexión y la vía sin ella ejecutan **el mismo código**.

## Encontrar un resultado {/* #finding-a-result */}

Busque por **número de muestra** y no por nombre de la prueba. Una muestra lleva varias pruebas, así que el número encuentra el tubo entero, mientras que el nombre encuentra un analito en muchos pacientes.

## “Corregido” no es un estado {/* #amended-is-not-a-status */}

No lo encontrará en el filtro. Una corrección es una **versión nueva** del resultado que apunta a la que sustituye: vea [revisión y emisión de resultados](./result-review-and-release.md).

Antes de escribir un valor, compruebe la [unidad y la precisión de la prueba](./test-catalogue.md) y el [intervalo con el que se leerá](./panels-and-reference-ranges.md).

**Siguiente:** [Revisión y emisión de resultados →](./result-review-and-release.md)
