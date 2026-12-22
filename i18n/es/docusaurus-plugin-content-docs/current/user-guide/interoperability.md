---
slug: /user-guide/interoperability
title: "Interoperabilidad: HL7 y FHIR como archivos"
description: "Qué hace el área de interoperabilidad de LabFlow: HL7 v2 y FHIR R4 como archivos para descargar o importar, un registro de sistemas asociados y páginas de equipos."
keywords:
  - exportación HL7 v2
  - DiagnosticReport de FHIR R4
  - importación de ORM HL7
  - integración con historias clínicas
  - conexión con analizadores
  - visor de láminas de patología
image: /img/labflow-social-card.png
---

# Interoperabilidad: equipos, historias clínicas y archivos HL7 y FHIR

:::warning[No existe ninguna conexión en tiempo real]
LabFlow **no tiene conexión en tiempo real** con ningún analizador, sistema de historias clínicas ni sistema hospitalario. No envía mensajes ni los recibe. HL7 v2 y FHIR se mueven **como archivos**, que una persona descarga o importa. Todas las páginas de esta área lo dicen donde importa.
:::

## HL7 v2 y FHIR R4 como archivos {/* #hl7-v2-and-fhir-r4-as-files */}

Los dos sentidos funcionan en el navegador; no se envía nada a un servidor para convertirlo.

**Exportar.** Un informe emitido se descarga como **mensaje HL7 v2 `ORU^R01`** o como **paquete FHIR R4 `DiagnosticReport`**, desde el grupo **Descargar** del informe en el [portal del paciente](./patient-portal.md#reports-and-their-versions). Lo que pase después con el archivo depende de quien lo descargó.

**Importar.** En **`/orders`**, **Importar solicitud HL7** lee un mensaje de solicitud HL7 v2 (`ORM^O01`), pegado o elegido como archivo `.hl7` o `.txt` de hasta 64 KB. Crea un **borrador** de solicitud: *“No se crea nada hasta que usted lo confirme.”* Después, en el panel de la solicitud, una persona elige **Hacer esta solicitud** o **Descartar borrador**. Un archivo que no sea un mensaje `ORM^O01` se rechaza y no se lee nada de él.

No se ha hecho ninguna validación con la implementación de ningún proveedor de historias clínicas.

## Conexiones con historias clínicas: un registro {/* #emr-connections--a-register */}

**`/emr/connections`** y **`/emr/connections/:connectionId`**: *“Esto es un registro.”* Cada fila anota un sistema asociado: su nombre, su protocolo, su dirección de conexión, la persona de contacto de su lado y su estado. **La dirección de conexión es solo para el registro; LabFlow no le envía nada.** La página de detalle lleva la frase *“Todavía no se intercambian mensajes a través de LabFlow.”*

Los sistemas se agregan y se editan en el cuadro de diálogo **Registrar un sistema**. Un laboratorio no puede registrar dos sistemas con el mismo nombre.

## Conexiones de los equipos y el tablero en vivo {/* #instrument-links-and-the-live-board */}

**`/integration/instruments`**: *“Todos los analizadores, y cómo llegan sus resultados a LabFlow.”* Se construye con lo que está registrado: corridas por equipo, resultados con la hora en que se registraron y lo que está sin emitir. La página dice que no existe ninguna conexión con analizadores y que **las horas mostradas son las del registro del resultado, no las de su producción en el analizador.**

**`/integration/equipment-hub`**: el **Tablero en vivo**, para una pantalla en la pared del laboratorio: la última corrida de cada analizador, cuántos resultados están sin emitir y si el control de calidad retiene los suyos. **No muestra ninguna cifra de uso, rendimiento ni eficiencia**, porque nada las mide.

## Visor de láminas {/* #slide-viewer */}

**`/integration/pathology-viewer`**: una imagen subida por muestra (JPG o PNG, de hasta 15 MB) con los hallazgos marcados sobre ella. Ábralo escribiendo el número de una muestra (`?specimen=<accession>`) o con el enlace **Visor de láminas** de la ficha de la muestra. Cada marca registra su posición, el aumento, quién la hizo y cuándo. Una marca se retira con un motivo, nunca se elimina. No hay imagen de lámina completa ni división en mosaicos.

## Configuración → Integraciones {/* #settings--integrations */}

`/settings/integrations` enumera los sistemas asociados registrados y los analizadores desde los que se registran resultados. Nada de lo que hay ahí dice “Conectado”.

Si está eligiendo entre los dos formatos de archivo, [HL7 v2 y FHIR R4 lado a lado](/blog/hl7-v2-vs-fhir-r4) explica cuándo se pide cada uno.

**Relacionado:** [Solicitudes](./orders.md) · [Existencias y equipos](./inventory-and-equipment.md)
