---
sidebar_position: 17
slug: /user-guide/inventory-and-equipment
title: Existencias y equipos
description: "Los registros de existencias y analizadores de LabFlow: ninguna cantidad guardada, el estado de un equipo leído de su historial de servicio y qué implica un lote vencido."
keywords:
  - inventario de laboratorio
  - lote de reactivo
  - existencias disponibles
  - estado del analizador
  - calibración
  - mantenimiento preventivo
image: /img/labflow-social-card.png
---

# Existencias y equipos

## No hay ninguna columna `expired` {/* #there-is-no-expired-column */}

**`/inventory`**: los lotes de reactivos y de control, con lo que queda de cada uno.

El vencimiento es **una comparación entre una fecha y hoy**, así que se pregunta en lugar de guardarse. Una
columna sería una segunda respuesta a una pregunta que la fecha ya resuelve, y estaría mal todos los días en
que nadie ejecutara la tarea que la actualiza.

**Las existencias disponibles son lo mismo**: una `SUM` de los movimientos, a los que solo se agrega, que se
calcula y no se guarda en ningún sitio. Se agregan entradas, salidas y ajustes; la cantidad es lo que suman.

> Una cantidad guardada junto a un registro de movimientos son dos autores para un mismo número, y se
> contradicen la primera vez que uno de ellos falla a mitad de camino.

## Un lote vencido no puede demostrar que hay control {/* #an-expired-lot-cannot-establish-control */}

Es una afirmación sobre la seguridad del paciente, no sobre el orden del almacén. Un control de calidad hecho
con un lote vencido no demuestra que un analizador esté bajo control, así que **los resultados producidos con
ese lote no se pueden emitir**, y lo impone el control de emisión, en lugar de confiar en que lo diga la página.

## El estado de un analizador se deduce, no se escribe {/* #an-analysers-status-is-a-fold-not-a-field */}

**`/equipment`**: el registro de equipos.

El estado se **deriva del historial de servicio** y lo escribe una sola función mediante un disparador. Nadie lo
fija directamente, y ningún rol del lado del navegador puede hacerlo:

- `calibration_verified` devuelve un analizador al servicio;
- `taken_out_of_service` lo retira;
- `preventive_service` no mueve nada: que un equipo haya recibido mantenimiento no significa que esté verificado.

El último es el caso interesante, y es la razón por la que este valor es una **caché con reglas** y no una simple
derivación: la respuesta depende del *orden* de lo que pasó y se usa para filtrar, así que se guarda, pero solo a
través de esa función y nunca por quien la llama.

> Una caché se justifica cuando el valor tiene reglas, no simplemente porque sea derivado.

## Un analizador fuera de servicio tampoco puede demostrar que hay control {/* #an-out-of-service-analyser-cannot-establish-control-either */}

Es la misma regla que la del lote vencido, por la misma razón, y se impone en el mismo lugar: los resultados
producidos en un equipo fuera de servicio no se pueden emitir.

Un analizador de este registro es aquel con el que se registra una [corrida de control](./quality-control.md) y el que nombra una prueba en el [catálogo](./test-catalogue.md).
