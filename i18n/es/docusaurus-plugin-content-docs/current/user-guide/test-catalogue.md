---
sidebar_position: 3
slug: /user-guide/test-catalogue
sidebar_label: "Catálogo de pruebas"
title: "Catálogo de pruebas: códigos LOINC y muestras"
description: "El catálogo de pruebas de LabFlow: códigos LOINC, muestra y tubo que hacen falta, unidades y precisión, área e instrumento, valores críticos y cómo retirar una prueba."
keywords:
  - catálogo de pruebas
  - código LOINC
  - directorio de pruebas de laboratorio
  - requisitos de la muestra
  - valor crítico
image: /img/labflow-social-card.png
---

# Catálogo de pruebas

**`/tests`** es el catálogo: *qué ofrece este laboratorio, y cuánto tiempo cuesta cada prueba*. **`/tests/new`** agrega una, **`/tests/:testId`** la muestra y **`/tests/:testId/edit`** la cambia.

Las solicitudes apuntan al catálogo y no a texto libre. Eso permite que una hemoglobina solicitada aquí se reconozca en otro lugar, y hace que un perfil sea más que una lista de palabras.

:::info[El catálogo es suyo]
LabFlow **no trae un menú nacional de pruebas ya cargado**. Traerlo sería imponerle como punto de partida las decisiones clínicas de otra persona.
:::

## Qué lleva una entrada del catálogo {/* #what-a-catalogue-entry-carries */}

| Campo | Notas |
|---|---|
| **Nombre** | Lo que aparece en una lista de trabajo y en un informe |
| **Código** | Corto, en mayúsculas, único en este catálogo |
| **Código LOINC** | Con el formato `NNNNN-N`. El dígito de control forma parte de él |
| **Área** | De qué puesto de trabajo es |
| **Instrumento** | Dónde se hace físicamente. Dos analizadores pueden usar un mismo método: el intervalo sigue al método, y el control de calidad sigue al instrumento |
| **Método** | Se registra en cada resultado, porque un intervalo pertenece a un método tanto como a un paciente |
| **Tubo** | Tipo de tubo y color de la tapa, tal como lo ve el flebotomista |
| **Conservación** | Cómo hay que mantener la muestra |
| **Unidad** | Vea la advertencia de abajo |
| **Precisión informada** | La del informe, no la del analizador. Informar más cifras de las que admite el método inventa certeza |
| **Valor crítico** | Un valor en el que la demora causa daño. Se escala a un profesional clínico con nombre y **retiene la emisión hasta que se confirme la recepción** |
| **Tiempo de entrega** | Se deduce de la mediana del tiempo de transporte medido en esta sede |
| **Notas** | Texto con formato, que se muestra en la fila del catálogo y en la pantalla de solicitud |

:::danger[Cambiar una unidad no es una conversión]
**Cambiar una unidad más adelante no convierte los resultados emitidos: cambia lo que significa el próximo.** Lo normal es que un cambio de unidad sea una definición de prueba nueva y no una edición.
:::

## Dejar en blanco el valor crítico {/* #leaving-the-critical-value-blank */}

En blanco significa que **esta prueba nunca se escala**. Es una decisión, no un valor predeterminado, y vale la pena tomarla a propósito.

## Tres estados, y por qué no se elimina nada {/* #three-states-and-why-nothing-is-deleted */}

| Estado | Se puede solicitar | Notas |
|---|---|---|
| **Prevista** | No | Definida y todavía sin ofrecer |
| **Activa** | Sí | En uso |
| **Retirada** | No | **No se elimina**: hay resultados anteriores que apuntan a ella |

Una prueba retirada no se puede editar. Su definición tiene que seguir significando lo que significaba cuando se produjo un resultado con ella.

Las pruebas que se ofrecen juntas se agrupan en [perfiles e intervalos de referencia](./panels-and-reference-ranges.md). El precio con que se factura una prueba es asunto de [facturación](./billing.md), y el analizador en que se hace está en el [registro de equipos](./inventory-and-equipment.md).
