---
sidebar_position: 16
slug: /user-guide/tools
sidebar_label: "Herramientas"
title: "Calcio corregido, brecha aniónica y escáner"
description: "Las herramientas pequeñas de LabFlow: calculadoras de calcio corregido y brecha aniónica, por qué no guardan en una ficha, y el escáner que archiva una solicitud."
keywords:
  - calculadora de laboratorio
  - calcio corregido
  - brecha aniónica
  - escáner de documentos
  - escaneo de solicitudes
image: /img/labflow-social-card.png
---

# Herramientas

Una página, dos pestañas: **`/tools/calculators`** y **`/tools/document-scanner`**.

## Calculadoras {/* #calculators */}

Dos, las dos incluidas:

| Calculadora | Fórmula |
|---|---|
| **Calcio corregido** (ajustado por albúmina) | `corrected = total + 0.02 × (40 − albumin)` |
| **Brecha aniónica** (sin potasio) | `gap = Na − (Cl + HCO₃)` |

Las dos muestran su convención junto al número, porque las dos varían según la sede. La referencia de 40 g/L y el factor 0.02 son propios de cada laboratorio, y las dos convenciones de la brecha aniónica difieren en unos 4 mmol/L, casi todo el intervalo de referencia, así que la convención se dice en lugar de darse por supuesta.

Las unidades están indicadas en cada campo por la misma razón: una creatinina en µmol/L metida en una ecuación en mg/dL da una respuesta creíble y equivocada.

### No hay un botón “guardar en la ficha”, ni lo habrá {/* #there-is-no-save-to-record-button-and-there-will-not-be-one */}

Un valor calculado no tiene detrás una muestra, ni un método, ni un control de calidad. Archivado en la ficha de un paciente, quedaría junto a resultados medidos y se vería exactamente igual, y después un control delta compararía una medición real con una estimación aritmética.

Si un laboratorio informa una cantidad calculada, esta **se define como prueba calculada en el perfil, se solicita y se produce por el mismo camino que cualquier otro resultado.**

## Escáner de documentos {/* #document-scanner */}

Para formularios de solicitud, consentimientos y cartas de derivación. JPEG, PNG o PDF, de hasta 5 MB y al menos 1000 × 640, con la solicitud entera en el encuadre, incluida la firma del profesional clínico.

Los dos límites rechazan por una razón que la página explica:

- **Demasiado grande**: una fotografía a la resolución completa del teléfono. Un escaneo de cama plana o un PDF pesa menos y se lee mucho mejor.
- **Demasiado pequeño**: *un formulario de solicitud fotografiado desde el otro lado del escritorio pierde la letra manuscrita mucho antes de que una persona lo note, así que se rechaza aquí en lugar de archivarse ilegible.*

Un escaneo se adjunta a **un paciente** (por su número de historia clínica) o a **una solicitud** (por el número de muestra impreso en la etiqueta, no por el número de solicitud, porque una solicitud puede llevar varias muestras y el documento pertenece a una de ellas). Una referencia que este laboratorio no tiene se rechaza: *un escaneo archivado en el paciente equivocado lo encuentra una auditoría, no la persona que lo archivó.*

**La página en sí no guarda nada.** El escaneo se adjunta a través del registro al que pertenece, que es donde están la regla de conservación y la anotación de auditoría. Un escáner que archivara documentos por su cuenta crearía registros de los que después nadie podría dar razón.
