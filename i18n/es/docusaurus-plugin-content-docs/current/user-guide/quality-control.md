---
sidebar_position: 18
slug: /user-guide/quality-control
title: Control de calidad
description: "El control de calidad en LabFlow: gráficos de Levey-Jennings con la media y la DE propias de cada material, reglas de Westgard que impiden emitir y cuatro herramientas."
keywords:
  - control de calidad
  - Levey-Jennings
  - reglas de Westgard
  - material de control
  - tiempo de entrega
  - seis sigma
image: /img/labflow-social-card.png
---

# Control de calidad

## El gráfico se dibuja con las estadísticas propias del material {/* #the-chart-is-drawn-against-the-materials-own-statistics */}

**`/quality-control`**: las corridas de control, en un gráfico.

Un material de control lleva **guardadas su media y su desviación estándar**, establecidas con al menos veinte
corridas, junto con la cantidad de corridas de la que salieron. El gráfico se dibuja con **esas**, nunca con las
estadísticas de los puntos que hay en pantalla.

> Un gráfico ajustado a sus propios datos no puede detectar un desplazamiento.

En **`/quality-control/materials`** están esas cifras, con el vencimiento de cada lote. Se pueden filtrar los
lotes a los que les quedan menos de noventa días, el control que el propio estado vacío de la página siempre
había descrito.

## Incumplir una regla de Westgard bloquea; no se limita a avisar {/* #a-westgard-violation-blocks-it-does-not-notify */}

Cuando una corrida incumple una regla, su estado de control pasa a `out_of_control`, y **el control de emisión se
niega**. No es un mensaje que alguien quizá lea.

> Un aviso se puede pasar por alto; una barrera, no.

Una corrida que no se ha evaluado está en `not_run`, que **no** bloquea: que falte una comprobación no es lo mismo
que una que falló, y tratarlas igual detendría a un laboratorio que simplemente todavía no ha llegado a sus controles.

## Las cuatro herramientas de calidad {/* #the-four-quality-tools */}

**`/quality/tat-optimizer`**, **`/quality/six-sigma`**, **`/quality/inventory-forecast`** y
**`/quality/csat`** son una sola pantalla con cuatro contenidos, a los que se llega por sus pestañas.

Todas sus cifras son **aritmética sobre registros reales, calculada en SQL**. No hay ningún modelo, y nada de lo que
hay aquí se describe como IA: una afirmación así sería falsa y, además, no pasaría la revisión de una tienda.

La satisfacción es la única que necesitó una fuente propia: un laboratorio envía un enlace, quien lo recibe responde
en una página que no inicia la sesión de nadie ni revela nada de ningún episodio, y la herramienta publica recuentos y
una media. **Los comentarios se leen, nunca se puntúan.**

Una corrida fallida se nota en otras dos páginas: [revisión y emisión de resultados](./result-review-and-release.md), donde los resultados esperan, y el [registro de equipos](./inventory-and-equipment.md), donde un analizador averiado se retira del servicio. Para las reglas mismas, lea [las reglas de Westgard explicadas](/blog/westgard-rules-explained).
