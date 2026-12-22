---
slug: westgard-rules-explained
title: Las reglas de Westgard para el control de calidad clínico, explicadas
authors: [labflow-team]
topics: [quality-control, lims, healthcare]
description: "Las seis reglas básicas de Westgard, de 1-2s a 10-x: qué detecta cada una, cómo combinarlas, por qué 1-2s avisa y no rechaza, y cómo leer un Levey-Jennings."
keywords:
  - reglas de Westgard
  - regla 1-3s
  - regla 2-2s
  - regla R-4s
  - regla 4-1s
  - regla 10-x
  - gráfico de Levey-Jennings
  - reglas múltiples de control de calidad
  - control de calidad en el laboratorio
---

**Las reglas de Westgard son los patrones estadísticos con los que un laboratorio clínico decide si una corrida de control de calidad (QC) está bajo control o fuera de control.** James Westgard las publicó por primera vez en *Clinical Chemistry* en 1981. Las seis reglas básicas, `1-2s`, `1-3s`, `2-2s`, `R-4s`, `4-1s` y `10-x`, se combinan en conjuntos que detectan errores analíticos tanto aleatorios como sistemáticos con una tasa baja de falsos rechazos. Esta entrada es una referencia de trabajo: la condición exacta que activa cada regla, su interpretación clínica, por qué `1-2s` es un aviso y no un rechazo, el conjunto habitual de varias reglas y cómo leer un gráfico de Levey-Jennings, que lo reúne todo a la vista. Es una introducción independiente de cualquier producto, para quien necesite las reglas.

:::note[Esto es una introducción]
Esta entrada explica las reglas de Westgard en general. Cómo las aplica LabFlow (un incumplimiento impide emitir los resultados de pacientes de esa corrida) está en [control de calidad](/docs/user-guide/quality-control).
:::

{/* truncate */}

---

## Primero, el vocabulario {/* #the-vocabulary-first */}

Una medición de control es una sola lectura de un material de control: una sustancia fabricada cuya concentración esperada se conoce. El laboratorio pasa el control por su analizador igual que pasa la muestra de un paciente, coloca el valor medido en un gráfico de Levey-Jennings y comprueba las reglas. El vocabulario:

| Término | Significado |
|---|---|
| **Material de control** | Un líquido comprado (o liofilizado) con una concentración esperada y conocida de un analito (p. ej., glucosa a 60 mg/dL) |
| **Nivel de control** | Un control concreto a una concentración concreta. Un laboratorio suele pasar dos o tres niveles por analito (bajo, normal, alto) |
| **Lote de control** | Una partida fabricada de un material de control, con su número de lote, su vencimiento y la media y la DE asignadas por el fabricante |
| **Media** | El valor medido promedio de este lote en este analizador, a lo largo de muchas corridas de control |
| **DE (desviación estándar)** | Una medida de cuánto se dispersan las mediciones alrededor de la media |
| **Puntuación z** | `(measured − mean) / SD`: a cuántas desviaciones estándar de la media está la medición actual |
| **Bajo control** | La corrida de control actual está dentro de lo que se espera estadísticamente; se siguen informando pacientes |
| **Fuera de control** | La corrida actual incumple una regla de rechazo; los informes de pacientes se bloquean hasta que haya una acción correctiva |
| **Gráfico de Levey-Jennings** | Un gráfico de puntos en el tiempo con las mediciones de control y bandas horizontales a ±1 DE, ±2 DE y ±3 DE |

La media y la DE salen de una de dos fuentes. El fabricante entrega con cada lote un valor asignado (la media de una población de muchos laboratorios); el laboratorio calcula además su propia media y su propia DE después de 20 mediciones hechas en casa. Los valores propios suelen ser más estrechos que los del fabricante, que abarcan una población más amplia; el laboratorio usa los propios en cuanto los tiene.

---

## Las seis reglas básicas {/* #the-six-base-rules */}

El nombre de cada regla indica qué la activa: “cuántas mediciones consecutivas, a cuántas DE de la media, de qué lado”.

### 1-2s: el aviso, no el rechazo {/* #1-2s--the-warning-not-the-rejection */}

**Se activa cuando:** 1 medición está a más de 2 DE de la media (de cualquier lado).

**Veredicto:** aviso. Por sí sola no es una regla de rechazo.

**Por qué es un aviso:** alrededor del 5 % de las mediciones bajo control caen fuera de ±2 DE por puro azar (el área de una distribución normal más allá de ±2 DE es aproximadamente del 4.55 %). Tratar cada 1-2s como un rechazo produce un 5 % de falsos rechazos, demasiado para un trabajo de rutina. El artículo original de Westgard, de 1981, advertía expresamente contra el uso de 1-2s por sí sola.

**Cómo usarla:** use 1-2s como el **disparador** que hace evaluar las reglas más estrictas. Si `1-2s` se activa con una medición, el sistema evalúa `1-3s`, `2-2s`, `R-4s`, `4-1s` y `10-x` en orden. Si no se activa ninguna, la corrida está bajo control, con un aviso 1-2s registrado. Si se activa alguna, la corrida está fuera de control.

### 1-3s: la que atrapa el error aleatorio {/* #1-3s--the-random-error-catcher */}

**Se activa cuando:** 1 medición está a más de 3 DE de la media (de cualquier lado).

**Veredicto:** rechazo.

**Interpretación clínica:** una medición a más de 3 DE tiene una probabilidad natural de alrededor del 0.27 % (el área más allá de ±3 DE en una distribución normal, sumando los dos lados). Es raro que 1-3s se active en una corrida que de verdad está bajo control; suele indicar un solo error aleatorio: una muestra mal manipulada, un error de pipeteo, una falla puntual del analizador. Mire el mantenimiento o el cambio de operador más reciente y repita el control.

### 2-2s: la que atrapa el desplazamiento sistemático {/* #2-2s--the-systematic-shift-catcher */}

**Se activa cuando:** 2 mediciones consecutivas (del mismo nivel, o entre los niveles de la corrida; vea más abajo) están a más de 2 DE de la media **del mismo lado**.

**Veredicto:** rechazo.

**Interpretación clínica:** que dos mediciones seguidas estén a más de 2 DE del mismo lado rara vez ocurre por azar (una probabilidad de alrededor del 0.1 %). Suele indicar un desplazamiento sistemático: un lote nuevo de reactivo que necesita recalibración, una calibración del analizador que se ha ido, una temperatura fuera de lugar. Se arregla recalibrando o cambiando el lote de reactivo y repitiendo el control.

La condición “del mismo lado” es la clave. Dos mediciones a +2.1 DE y -2.1 DE no activan 2-2s; activarían R-4s (más imprecisión por error aleatorio). Que las dos vayan en la misma dirección es lo que convierte a 2-2s en una señal sistemática.

### R-4s: la que atrapa la imprecisión aleatoria {/* #r-4s--the-random-imprecision-catcher */}

**Se activa cuando:** en la misma corrida de control (o en corridas consecutivas del mismo analizador y analito), 2 mediciones difieren en más de 4 DE: una por encima de +2 DE y otra por debajo de −2 DE.

**Veredicto:** rechazo.

**Interpretación clínica:** ha aumentado el error aleatorio; el analizador se ha vuelto impreciso. Causas comunes: una pipeta que se atasca, un reactivo parcialmente vencido, la sonda de muestreo del analizador contaminada. Se arregla interviniendo el equipo (limpiar, reemplazar, recalibrar) y repitiendo el control.

### 4-1s: la que atrapa un desplazamiento sistemático menor {/* #4-1s--the-smaller-systematic-shift-catcher */}

**Se activa cuando:** 4 mediciones consecutivas están a más de 1 DE de la media **del mismo lado**.

**Veredicto:** rechazo.

**Interpretación clínica:** como 2-2s, pero con desviaciones individuales más pequeñas y un patrón más largo. Es un desplazamiento sistemático persistente pero leve, a menudo una recalibración o un cambio de lote de reactivo que se detecta antes de convertirse en un 2-2s. Se arregla igual que 2-2s.

### 10-x: la que atrapa la deriva larga {/* #10-x--the-long-drift-catcher */}

**Se activa cuando:** 10 mediciones consecutivas están del mismo lado de la media (por cerca que estén de ella).

**Veredicto:** rechazo.

**Interpretación clínica:** una deriva sistemática de larga duración; el analizador se ha ido apartando poco a poco del valor esperado. Causas comunes: la degradación lenta de un reactivo (un vial abierto que lleva demasiado tiempo), una calibración que se va, una temperatura con tendencia. Se arregla con una calibración nueva y repitiendo el control. 10-x es sensible a derivas leves que las otras reglas no ven.

Algunos laboratorios usan 8-x o 12-x en lugar de 10-x; en la mayoría de los LIMS, el número exacto se puede configurar. El principio es el mismo.

---

## El conjunto habitual de varias reglas {/* #the-canonical-multi-rule-set */}

La recomendación clásica de Westgard, que en 2026 sigue siendo la más usada:

> **`1-2s` como aviso → si se activa, evalúe `1-3s` / `2-2s` / `R-4s` / `4-1s` / `10-x` en orden. Rechace con la primera que se active. Si no se activa ninguna, la corrida está bajo control, con un aviso 1-2s registrado.**

El orden de evaluación importa. La regla más estricta (`1-3s`) va primero; la que atrapa lo más leve (`10-x`), al final. Si 1-3s se activa con la medición actual, es un rechazo aunque también se fuera a activar 4-1s: el sistema se detiene en la primera regla que salta.

En un diagrama de flujo:

```text
new measurement
  ↓
| is 1-2s tripped? |
  ↓ no             ↓ yes
 in-control       check 1-3s
                  ↓ no
                  check 2-2s
                  ↓ no
                  check R-4s
                  ↓ no
                  check 4-1s
                  ↓ no
                  check 10-x
                  ↓ no
                  in-control with 1-2s warning logged
```

Las reglas que necesitan más de una medición (`2-2s`, `R-4s`, `4-1s`, `10-x`) tienen en cuenta la corrida actual y las N−1 corridas bajo control más recientes del **mismo analito, el mismo analizador y el mismo nivel**. Lo de “el mismo analizador” importa en un laboratorio con varios instrumentos: una tendencia 10-x en el Cobas-A no debe bloquear los informes del Cobas-B, porque los instrumentos son independientes.

---

## Cómo leer un gráfico de Levey-Jennings {/* #how-to-read-a-levey-jennings-chart */}

Un gráfico de Levey-Jennings (LJ) muestra en el tiempo las mediciones de control de un solo analito y nivel. El eje X es el número de corrida o la hora; el eje Y es el valor medido. Tres bandas horizontales marcan las líneas de DE:

```
       value
         |
  +3 SD ─┼───────────────────────  reject band (1-3s)
         |
  +2 SD ─┼───────────────────────  warning band (1-2s)
         |
  +1 SD ─┼───────────────────────
         |
   mean  ┼━━━━━━━━━━━━━━━━━━━━━━━  target
         |
  -1 SD ─┼───────────────────────
         |
  -2 SD ─┼───────────────────────  warning band (1-2s)
         |
  -3 SD ─┼───────────────────────  reject band (1-3s)
         |
         └───────────────────────────────────── time / run
```

Cada medición de control es un punto del gráfico. Patrones que se ven a simple vista:

- **Un solo punto por encima de +3 DE o por debajo de -3 DE**: rechazo por 1-3s.
- **Dos puntos consecutivos por encima de +2 DE (o los dos por debajo de -2 DE)**: rechazo por 2-2s.
- **Un punto por encima de +2 DE y el siguiente por debajo de -2 DE**: rechazo por R-4s.
- **Cuatro puntos consecutivos por encima de +1 DE (o por debajo de -1 DE)**: rechazo por 4-1s.
- **Diez puntos consecutivos por encima de la media (o todos por debajo)**: rechazo por 10-x.
- **Una subida o una bajada lenta y constante**: una deriva; 10-x la atrapará con el tiempo, pero el ojo humano la ve antes.

Un buen gráfico LJ marca también los cambios de lote (con líneas verticales discontinuas), porque cada lote nuevo reinicia el cálculo de la media y la DE propias, y muestra en cada punto el código de la regla incumplida en lugar de limitarse a colorearlo.

---

## Qué pasa cuando se activa una regla {/* #what-happens-when-a-rule-trips */}

Cuando una regla rechaza, la corrida de control se marca como fuera de control y el sistema bloquea los informes de pacientes de ese par (analito + analizador) hasta que el laboratorio lo confirma y actúa. Las opciones:

| Acción | Cuándo usarla |
|---|---|
| **Recalibrar y repetir el control** | La calibración del analizador se ha ido; recalibre y vuelva a pasar el control |
| **Lote nuevo de reactivo** | Se sospecha del reactivo (p. ej., 2-2s después de un cambio de lote): cambie de lote y repita el control |
| **Error del operador: repetir** | Un error puntual evidente (de pipeteo): repita con atención |
| **Falla del instrumento: llamar al servicio técnico** | Un problema del equipo; el analizador necesita un técnico |
| **Excepción (con un motivo clínico documentado)** | Un gerente del laboratorio levanta el bloqueo por un motivo documentado; la excepción queda en el registro de auditoría y aparece como nota al pie en los informes de pacientes afectados |

Los informes de pacientes se desbloquean automáticamente cuando el siguiente control sale bien. Una excepción es de una persona con nombre y con autoridad para hacerla, y la fila de auditoría lleva ese nombre y el motivo.

---

## Más allá de las seis reglas básicas {/* #beyond-the-six-base-rules */}

Las seis reglas básicas son el conjunto clásico. Hay extensiones para situaciones concretas:

| Extensión | Se activa cuando | Para qué sirve |
|---|---|---|
| `2-3s` | 2 consecutivas a más de 3 DE del mismo lado | Versión más estricta de 2-2s para métodos muy controlados |
| `3-1s` | 3 consecutivas a más de 1 DE del mismo lado | Versión más ajustada de 4-1s para series de corridas más cortas |
| `7-T` | 7 consecutivas con tendencia en la misma dirección | Detecta una deriva gradual antes que 10-x |
| `6-1s` | 6 consecutivas a más de 1 DE del mismo lado | Intermedia entre 4-1s y 10-x |

La mayoría de los LIMS modernos las ofrecen como combinaciones de reglas que se configuran analito por analito. Lo que viene de fábrica suele ser el conjunto clásico de Westgard; las reglas personalizadas se activan aparte.

---

## Métricas sigma: el complemento moderno {/* #sigma-metrics--the-modern-complement */}

Las métricas sigma expresan el desempeño analítico de un método como un “valor sigma”: a grandes rasgos, cuántas DE de tolerancia caben entre el sesgo del método y su error permitido. La fórmula:

```
sigma = (TEa - |bias|) / CV
```

Donde TEa es el error total permitido (a menudo, de los límites de CLIA), `|bias|` es el sesgo sistemático absoluto que muestra el método frente a una referencia, y CV es el coeficiente de variación (DE / media × 100).

Un método con **sigma ≥ 6** es “de clase mundial”: casi cualquier conjunto de reglas atrapará los errores antes de que lleguen a los pacientes. Un método con **sigma ≤ 3** es frágil y necesita el conjunto más estricto posible solo para mantenerse a salvo. El equipo de Westgard publicó unos esquemas (“Westgard Sigma Rules”) que indican qué combinación de reglas usar según el valor sigma del método:

| Sigma | Conjunto recomendado |
|---|---|
| ≥ 6 | Solo 1-3s (muy sencillo) |
| 5 | 1-3s + 2-2s + R-4s |
| 4 | 1-3s + 2-2s + R-4s + 4-1s |
| ≤ 3 | El conjunto clásico completo 1-2s/1-3s/2-2s/R-4s/4-1s/10-x |

Las métricas sigma no intervienen en la evaluación de las reglas; son una prueba para las revisiones de desempeño y un dato para elegir el conjunto de reglas. Un laboratorio sigue sus métricas sigma por analito y las revisa cada trimestre.

---

## Preguntas frecuentes {/* #frequently-asked-questions */}

### ¿Por qué 1-2s no es una regla de rechazo? {/* #why-isnt-1-2s-a-rejection-rule */}

Porque alrededor del 5 % de las corridas bajo control activan 1-2s por puro azar (el área más allá de ±2 DE en una distribución normal). Tratar cada 1-2s como un rechazo produce un 5 % de falsos rechazos, demasiado para un trabajo clínico de rutina. El artículo de Westgard de 1981 advertía expresamente contra esto. Use 1-2s como el disparador que hace evaluar las reglas más estrictas.

### ¿Cuántas mediciones propias necesito para pasar de la media y la DE del fabricante a las mías? {/* #how-many-in-house-measurements-do-i-need-before-i-can-switch-from-manufacturers-mean--sd-to-in-house */}

La respuesta clásica es veinte: con veinte mediciones propias del mismo (nivel + lote + analizador), la media y la DE se estabilizan lo suficiente para usarlas. Algunos laboratorios usan de 25 a 30 con analitos muy variables; a veces se baja el mínimo a 15, pero las estadísticas propias salen con más ruido. La mayoría de los LIMS modernos vienen con 20 y dejan que el laboratorio lo cambie por analito.

### ¿Cómo funciona esto en un laboratorio con varios instrumentos? {/* #how-does-this-work-in-a-multi-instrument-lab */}

El control de calidad se lleva por (analito + analizador + nivel + lote). Un laboratorio con dos analizadores Cobas que hacen la misma prueba pasa el control en cada uno por separado; la evaluación de las reglas respeta el límite entre instrumentos, así que una tendencia 10-x en el Cobas-A no bloquea los informes del Cobas-B. Es el patrón correcto; un LIMS que mezcla el control de varios instrumentos tiene un defecto.

### ¿Qué diferencia hay entre las reglas de Westgard y las de CLSI? {/* #whats-the-difference-between-westgard-and-clsi-rules */}

Responden preguntas distintas. Las reglas de Westgard dicen cuándo hay que rechazar una corrida. Las guías de CLSI dicen cómo planificar el control de calidad en torno a reglas como estas: C24 trata del control estadístico de calidad en procedimientos de medición cuantitativos, y EP23, del control de calidad del laboratorio basado en la gestión del riesgo. Un laboratorio que se prepara para una acreditación (CAP, CLIA, ISO 15189) suele necesitar las dos cosas: un plan que diga con qué frecuencia pasa controles y qué documenta, y las reglas que aplica a cada corrida.

### ¿Puedo aplicar las reglas de Westgard a pruebas cualitativas (resultados positivos o negativos)? {/* #can-i-run-westgard-rules-on-qualitative-tests-positive--negative-results */}

No directamente. Las reglas de Westgard están pensadas para mediciones cuantitativas que siguen una distribución más o menos normal. Las pruebas cualitativas usan otro esquema: por lo general se pasan un control positivo y uno negativo con cada tanda, y el resultado del control es binario (¿salió positivo el control positivo y negativo el negativo?).

### ¿Cuál es la tasa de falsos rechazos del conjunto clásico? {/* #whats-the-false-rejection-rate-of-the-canonical-multi-rule-set */}

Más alta que la de cualquiera de sus reglas por separado. 1-3s, por sí sola, rechaza por error alrededor del 0.27 % de las mediciones bajo control, así que el conjunto completo no puede estar por debajo de eso, y cada regla y cada nivel de control que se agregan la suben un poco. Aun así queda muy por debajo del 5 % aproximado que se obtiene al rechazar solo con 1-2s, y esa es la razón de ser del conjunto. La tasa de su laboratorio depende de cuántos niveles pase y de qué reglas active.

### ¿Tengo que aprender las reglas yo, o se encarga el LIMS? {/* #do-i-need-to-learn-the-rules-myself-or-does-the-lims-handle-them */}

Un LIMS con control de calidad evalúa las reglas y muestra en la corrida el código de la que se incumplió; el gerente del laboratorio tiene que entender qué significa cada rechazo para elegir la acción correctiva adecuada. Lo que aporta el gerente es el conocimiento clínico: “1-3s suele significar error aleatorio → mirar al operador o el mantenimiento más reciente”. (LabFlow evalúa las seis reglas básicas en cada corrida de control y retiene los resultados de pacientes de una corrida que incumple alguna: vea [control de calidad](/docs/user-guide/quality-control).)

### ¿Se usan las reglas de Westgard fuera de la química clínica? {/* #are-westgard-rules-used-outside-clinical-chemistry */}

Sí. Las mismas reglas valen para cualquier control de calidad cuantitativo, incluidos la hematología, el inmunoensayo, el diagnóstico molecular, los ensayos ambientales y la inocuidad de los alimentos. Ni la decisión “bajo control / fuera de control” ni las reglas dependen del método. Los valores de referencia (media, DE) son propios de cada método; la lógica de las reglas es universal.

---

## Dónde leer más {/* #where-to-read-more */}

- [El control de calidad de LabFlow](/docs/user-guide/quality-control), y [lo que no está hecho en LabFlow](/docs/roadmap).
- El artículo original de Westgard: J.O. Westgard, P.L. Barry, M.R. Hunt, T. Groth, "A Multi-Rule Shewhart Chart for Quality Control in Clinical Chemistry", *Clinical Chemistry* 1981.
- CLSI C24 (control estadístico de calidad en procedimientos de medición cuantitativos) y CLSI EP23 (control de calidad del laboratorio basado en la gestión del riesgo).
- Westgard.com: el sitio de referencia de la familia, con ejemplos resueltos en detalle y más combinaciones de reglas.

---

**Acerca de LabFlow**: escrito por el equipo de LabFlow. Puede contactar al equipo en `aoneahsan@gmail.com`: vea [Acerca de LabFlow](/docs/author).

Las reglas son una parte del trabajo de un laboratorio. [Qué es un LIMS](/blog/what-is-a-lims) muestra dónde encajan.
