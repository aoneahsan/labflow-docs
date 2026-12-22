---
slug: /user-guide/analytics
title: Informes y análisis
description: "Los informes de LabFlow: informes guardados y compartidos sobre resultados emitidos, cifras clave con su definición, previsión de volumen, comparación con similares y hallazgos de reglas."
keywords:
  - informes de laboratorio
  - análisis en un LIMS
  - tiempo de entrega
  - indicadores del laboratorio
  - comparación con laboratorios similares
  - hallazgos de Westgard
image: /img/labflow-social-card.png
---

# Informes y análisis

Todas las cifras de estas páginas se calculan a partir de resultados **emitidos** y eventos registrados. Ninguna escribe nada, así que si una página no carga, no puede afectar la ficha de un paciente. Ninguna usa aprendizaje automático: cuando se evalúa una regla, es aritmética sobre los datos que registró el laboratorio.

Para el informe destinado al paciente, el documento cerrado y con versiones que él lee, vea [el portal del paciente](./patient-portal.md#reports-and-their-versions).

## Informes guardados {/* #saved-reports */}

**`/reports`**: *“Cree uno, o ejecute uno que alguien ya creó.”* Un informe se construye sobre resultados emitidos, agrupados y contados, y se puede guardar. **Un informe guardado es compartido, no personal**, para que dos personas que ejecutan el mismo informe obtengan la misma definición. Aquí no se puede contar el trabajo en curso, porque sobre una cifra que cambia según el momento en que se ejecuta dos personas no se pondrán de acuerdo.

## Cifras clave {/* #key-figures */}

**`/analytics`** y **`/analytics/kpi`**: *“Cada cifra dice qué cuenta y cuándo deja de contar.”* Resultados emitidos, tiempo de entrega, muestras rechazadas y resultados críticos escalados, cada una con una tabla que dice exactamente qué cuenta y qué excluye, además de un desglose por área.

El tiempo de entrega siempre se precisa: **de la recepción al resultado** es lo que controla el laboratorio; **de la toma al resultado** es lo que vive un profesional clínico. El producto no muestra un “TAT” sin precisar. Con menos de cinco resultados emitidos en el mes, aparece el estado vacío en lugar de una mediana.

## Previsión de volumen y comparación con similares {/* #volume-outlook-and-peer-benchmark */}

**`/analytics/forecast`** y **`/analytics/peer-benchmark`** son dos pestañas de una misma página de gráficos.

- **Previsión de volumen**: resultados emitidos al mes, en un eje vertical que empieza en cero y es fijo para cada laboratorio. La proyección es el mismo mes del año anterior multiplicado por el crecimiento de los últimos tres meses: aritmética, marcada como proyección, que solo se dibuja tras **doce meses medidos** y no alimenta nada más.
- **Comparación con similares**: el tiempo de entrega frente a laboratorios comparables, en una escala fija de 0 a 72 horas. Las palabras se calculan a partir de las cifras; la página nunca nombra una causa, porque el sistema no puede deducirla. Con menos de cinco laboratorios similares no aparece el encabezado de comparación.

## Hallazgos de las reglas {/* #rule-findings */}

**`/analytics/smart-validation`** y sus pestañas (*Validación, Anomalías, Equipos, Patrones repetidos, Resumen de informes, Interpretación, Rechazos, Personal, Pruebas adicionales*) enumeran cada una sus hallazgos, con un título y una línea de fundamento que se llena con datos registrados.

Cuando los datos del producto no permiten aplicar una regla, se dice, en lugar de aparentar un resultado:

- Las reglas de equipos leen las **fechas previstas de servicio y calibración**, no contadores de corridas.
- **Personal** muestra *“Este laboratorio no registra un cuadro de turnos, así que estas reglas no tienen nada que leer.”* Nunca dice “no se encontró nada”, porque eso afirmaría que las reglas se aplicaron.
- No se muestra un recuento de personas inferior a cinco.

## Herramientas de calidad {/* #quality-tools */}

El tiempo de entrega, seis sigma, la cobertura de existencias y la satisfacción son una sola pantalla con cuatro pestañas en `/quality/*`, documentada en [control de calidad](./quality-control.md#the-four-quality-tools).

## Otras áreas de análisis {/* #other-analytical-areas */}

Los registros de investigación, los recuentos de población y las reservas de telemedicina tienen su propia página: [Investigación, salud poblacional y telemedicina](./research-population-telemedicine.md).

**Relacionado:** [Panel](./dashboard.md) · [Los análisis de Mi laboratorio](./listing-and-my-lab.md#my-lab)
