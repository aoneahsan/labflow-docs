---
sidebar_position: 4
slug: /user-guide/panels-and-reference-ranges
title: Perfiles e intervalos de referencia
description: "Los perfiles e intervalos de referencia de LabFlow: pruebas que se solicitan juntas, intervalos resueltos para cada paciente y resultados que conservan el suyo."
keywords:
  - perfil de pruebas
  - intervalo de referencia
  - valores de referencia
  - intervalo personalizado
  - umbral de valor crítico
image: /img/labflow-social-card.png
---

# Perfiles e intervalos de referencia

## Perfiles {/* #panels */}

**`/tests/panels`**: *qué se solicita junto, y en qué orden se informa*.

Un perfil es un grupo con nombre de pruebas del catálogo, con un **orden de informe declarado** y una frase que dice por qué existe, escrita para quien revise la lista de perfiles dentro de tres años.

El orden se cambia con **dos botones, a propósito**: no hay un control para arrastrar, ni lo habrá. Si el orden cambia porque un dedo resbaló en una pantalla táctil, el informe se lee distinto sin ninguna razón registrada.

## Intervalos de referencia {/* #reference-ranges */}

**`/reference-ranges`**: *un intervalo de referencia es una función, no una columna*.

Es la diferencia entre un sistema que imprime un intervalo junto a un número y uno que ya lo ha resuelto:

| | |
|---|---|
| **Impreso** | `Haemoglobin 9.1 g/dL` · `Normal: 12.0–15.5`. Quien lee hace la cuenta. Nada dice a qué población pertenece ese intervalo, si corresponde a este paciente ni qué método lo produjo |
| **Resuelto** | `Haemoglobin 9.1 g/dL Low` · `ref 12.0 to 15.5 · adult female · this method`. El intervalo se eligió por edad, sexo y método, y la marca es parte del resultado y no una manera de mostrarlo |

Los intervalos se guardan en **bandas**. Una banda lleva su propio límite bajo y alto y, si se quiere, sus propios límites críticos: **si deja vacíos los dos campos críticos, esa banda nunca puede levantar una marca crítica.**

:::info[Los intervalos son suyos]
LabFlow usa los intervalos que su laboratorio ha verificado para sus propios métodos y su población. **No proporciona intervalos clínicos de referencia.**
:::

### Un resultado emitido conserva el intervalo con el que se leyó {/* #a-released-result-keeps-the-range-it-was-read-against */}

Los intervalos cambian. Editar una banda cambia lo que significa el **próximo** resultado; no actúa hacia atrás. Un resultado emitido guarda el intervalo que se aplicaba cuando se produjo, igual que una fila de auditoría guarda el rol que valía cuando se escribió.

## Intervalos personalizados {/* #personalised-ranges */}

**`/results/personalized-ranges`**: *los pacientes para quienes el intervalo de la población es la respuesta equivocada*.

Algunos pacientes necesitan su propio intervalo: la banda de la población marcaría todos sus resultados, o ninguno de los que importan. Un intervalo personalizado reemplaza la banda para ese paciente y esa prueba.

**Cambiar uno nunca reescribe un resultado que ya existe.** La comparación entre antes y ahora llega con los resultados emitidos, para que quien lee vea lo que se usó y lo que se usaría hoy.

El intervalo elegido aquí es el que ve un técnico durante el [registro de resultados](./result-entry.md), y se guarda con el resultado cuando un revisor lo [emite](./result-review-and-release.md).
