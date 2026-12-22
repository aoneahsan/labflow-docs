---
sidebar_position: 1
slug: /user-guide/overview
title: Resumen de la guía de uso
description: "Todas las áreas de LabFlow, página por página: del paciente al resultado emitido, la gestión del laboratorio, los portales, los análisis y la administración."
keywords:
  - guía de uso de LabFlow
  - flujo de trabajo de un LIMS
  - pantallas de LabFlow
  - software para el trabajo del laboratorio
image: /img/labflow-social-card.png
---

# Resumen de la guía de uso

Una página por cada área publicada de LabFlow. Cada una nombra las direcciones que abarca, así que aquí no se describe ninguna pantalla que no exista. Lo que no está hecho se encuentra en [Estado y límites](../roadmap.md).

## La columna clínica {/* #the-clinical-spine */}

Una muestra se puede solicitar, tomar, registrar, etiquetar, llevar al puesto, recibir su resultado, revisar, emitir y corregir. Estas páginas siguen ese camino.

| Página | Qué abarca |
|---|---|
| [Pacientes](./patients.md) | `/patients`, la ficha, su edición, la asignación del número de historia clínica y la fusión de duplicados |
| [Catálogo de pruebas](./test-catalogue.md) | `/tests` y cómo agregar, ver y editar una prueba |
| [Perfiles e intervalos de referencia](./panels-and-reference-ranges.md) | `/tests/panels`, `/reference-ranges`, `/results/personalized-ranges` |
| [Solicitudes](./orders.md) | `/orders` y `/tests/orders`, la prioridad, el estado y la importación de una solicitud HL7 |
| [Muestras y cadena de custodia](./specimens.md) | `/samples`, la ficha de la muestra, `/samples/register`, `/samples/collections` |
| [Registro de muestras y puesto de trabajo](./accessioning.md) | `/samples/scan` y la recepción de una entrega |
| [Etiquetas y códigos de barras](./labels.md) | `/labels` y `/tools/barcode-generator` |
| [Registro de resultados](./result-entry.md) | `/results/entry`, `/results`, la ficha del resultado |
| [Revisión y emisión de resultados](./result-review-and-release.md) | `/results/review`, `/results/validation-rules`, escalamientos y correcciones |
| [Panel](./dashboard.md) | `/dashboard` |

## La gestión del laboratorio {/* #running-the-laboratory */}

| Página | Qué abarca |
|---|---|
| [Usuarios y acceso](./users-and-access.md) | `/users`, los roles, las áreas en las que se puede emitir, retirar y restablecer el acceso |
| [Su perfil y la verificación de identidad](./profile-and-identity.md) | `/profile`, `/profile/verification` |
| [Configuración](./settings.md) | `/settings` y sus secciones |
| [Formularios](./forms.md) | `/forms`, `/forms/builder`, las respuestas |
| [Herramientas](./tools.md) | `/tools/calculators`, `/tools/document-scanner` |
| [Facturación, pagos y reembolsos](./billing.md) | `/billing`, `/billing/payments`, `/billing/claims`, `/billing/reports` |
| [Existencias y equipos](./inventory-and-equipment.md) | `/inventory`, `/equipment` |
| [Control de calidad](./quality-control.md) | `/quality-control`, `/quality-control/materials`, las cuatro herramientas de `/quality/*` |
| [Cumplimiento, registro de auditoría y firmas](./compliance-and-audit.md) | `/compliance/*`, `/audit-trail`, `/signatures` |
| [Documentos, procedimientos (SOP) y flujo de trabajo](./documents-and-workflow.md) | `/files`, `/knowledgebase`, `/workflow` |
| [Ayuda con IA para el personal](./ai-help.md) | el menú Ayuda, `/knowledgebase` |
| [Citas y calendario](./appointments-and-calendar.md) | `/appointments`, `/calendar` |
| [Toma de muestras a domicilio](./home-collection.md) | `/home-collection`, sus rutas y la captura desde el teléfono |
| [Capturas en campo](./field-captures.md) | `/samples/field-captures` |
| [La ficha de un laboratorio y Mi laboratorio](./listing-and-my-lab.md) | `/apply-lab-owner`, `/my-lab/*`, las peticiones entre profesionales clínicos y laboratorios |

## Análisis e intercambio {/* #analysis-and-exchange */}

| Página | Qué abarca |
|---|---|
| [Informes y análisis](./analytics.md) | `/reports`, `/analytics/*` |
| [Investigación, salud poblacional y telemedicina](./research-population-telemedicine.md) | `/research/*`, `/population/*`, `/telemedicine/*` |
| [Interoperabilidad](./interoperability.md) | Archivos HL7 v2 y FHIR R4, `/emr/connections`, `/integration/*` |
| [Avisos por correo](./email-notifications.md) | Qué se envía por correo, a quién y qué nunca contiene un correo |

## Los portales y la plataforma {/* #portals-and-the-platform */}

| Página | Qué abarca |
|---|---|
| [Portal del paciente](./patient-portal.md) | `/portal/*`, el enlace a un solo informe, las opiniones |
| [Portal clínico](./clinician-portal.md) | `/clinician/*` |
| [Programa de referidos](./referral-programme.md) | `/profile/referrals` |
| [Administración de la plataforma](./platform-administration.md) | `/admin/*`, `/maintenance` |

## Dos reglas que valen en todas partes {/* #two-rules-that-apply-everywhere */}

**Un solo autor por valor.** Todo lo que este sistema guarda ya calculado lo escribe exactamente una vía, y ningún rol puede escribirlo directamente desde el navegador. El estado de una muestra se obtiene de su cadena de custodia; el estado de un resultado solo cambia mediante una única función de transición. Cuando dos vías escriben un mismo campo, un sistema de laboratorio empieza a contradecirse.

**No se elimina nada.** Una membresía retirada, una muestra rechazada, una prueba dada de baja, un resultado sustituido y una ficha de paciente fusionada siguen existiendo. Si un registro desaparece, el laboratorio no puede explicar qué pasó.

¿Es nuevo en el tema? Empiece por [qué es un LIMS](/blog/what-is-a-lims). Todas las páginas están también en el [mapa del sitio](/sitemap), donde puede buscarlas.
