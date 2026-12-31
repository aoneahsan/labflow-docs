---
sidebar_position: 90
slug: /roadmap
sidebar_label: Estado y límites
title: "Estado y límites: lo que no está hecho"
description: "En qué punto está LabFlow: todas las áreas previstas están hechas, la web funciona y Android está en Google Play. Qué falta y qué no afirma LabFlow."
keywords:
  - estado de LabFlow
  - plan de LabFlow
  - limitaciones de un LIMS
  - lo que no está hecho
image: /img/labflow-social-card.png
---

# Estado y límites: lo que no está hecho

**Todas las áreas previstas para LabFlow están hechas, y la aplicación web está en funcionamiento en [labflow.aoneahsan.com](https://labflow.aoneahsan.com).** La [guía de uso](./user-guide/overview.md) documenta cada una. Esta página enumera lo que se está terminando, lo que no está hecho y lo que LabFlow no afirma.

## Las partes más recientes y en qué punto está cada una {/* #built-not-yet-finished */}

| Área | En qué punto está |
|---|---|
| **La aplicación para Android** | En [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow). Cada versión nueva se publica ahí después de que la tenga el sitio web. Vea [La aplicación para Android](./getting-started/android-app.md) |
| **Pagos con tarjeta** | Encendidos. El propietario de un laboratorio paga con tarjeta los planes Un laboratorio o Varias sedes en el sitio web, en Configuración → Plan y facturación; vea [configuración](./user-guide/settings.md) |
| **API, MCP y webhooks** | Disponibles, con claves de acceso, un documento OpenAPI y lecturas limitadas por permiso. En la [guía para desarrolladores](./developers/index.md) se explica a qué llega cada conexión |

## Lo que a menudo se da por hecho {/* #things-frequently-assumed-to-exist */}

Algunas de estas cosas se nombran porque una versión anterior de este sitio las afirmaba. Hoy ninguna es cierta.

| Afirmación | Estado |
|---|---|
| IA que lee fichas de pacientes | **No está hecho.** La [ayuda de IA](./user-guide/ai-help.md) trabaja con procedimientos y con preguntas sobre LabFlow, y nunca recibe un paciente, una solicitud, una muestra ni un resultado |
| Una interfaz HL7, ASTM o FHIR en tiempo real con analizadores, historias clínicas o un sistema hospitalario | **No está hecho.** HL7 v2 y FHIR R4 se [exportan e importan como archivos](./user-guide/interoperability.md); nada se envía ni se recibe automáticamente; los resultados también pueden entrar [desde un archivo que exporta un analizador](./user-guide/result-entry.md#results-from-an-analysers-file) |
| Correspondencias validadas con proveedores de historias clínicas (Epic, Cerner y otros) | **No está hecho, y nunca se ha validado** con ningún proveedor de historias clínicas |
| Una aplicación para iOS | **No está hecha ni está prevista** |
| Una extensión de navegador o un complemento para historias clínicas | **No está hecho** |
| Pagar una factura dentro del portal del paciente | **No se ofrece.** Un paciente puede decirle al laboratorio que tiene la intención de pagar; el pago de la factura se acuerda fuera de LabFlow. Los propietarios de laboratorios pueden comprar un plan en Configuración → Plan y facturación, en la web |
| Informes de enfermedades de declaración obligatoria a una autoridad de salud pública | **No está hecho.** Las páginas de salud poblacional cuentan; no presentan nada |
| Un comprobador de síntomas o cualquier consejo diagnóstico | **Rechazado por diseño.** Vea [telemedicina](./user-guide/research-population-telemedicine.md#telemedicine) |
| Imagen de lámina completa | **No está hecho.** El visor de láminas guarda una imagen subida por muestra |
| Aprendizaje automático o análisis predictivo | **No está hecho ni se pretende.** Donde LabFlow evalúa reglas, son aritmética sobre datos registrados, y el producto lo dice |
| Estados de cuenta para pacientes | **Aquí no se afirma** |
| Documentación de validación de la Parte 11 | **No está hecha.** Existen los registros de auditoría y las versiones; el paquete de documentación, no |
| Cumplimiento de HIPAA, autorización de la FDA, acreditación CAP o CLIA, SOC 2 | **No se afirma.** LabFlow es consciente de HIPAA: vea [Sobre el cumplimiento normativo](./intro.md#on-compliance-said-honestly) |
| Instalación en sus propios servidores, una VPC dedicada, un BAA, asistencia telefónica las 24 horas | **No se ofrece** |

## Dos estados de resultado que existen pero nunca se escriben {/* #two-result-statuses-that-exist-but-are-never-written */}

El vocabulario `result_status` tiene ocho valores. A seis se puede llegar desde la aplicación. **`preliminary` y `validated` están presentes y ninguna pantalla los escribe**: están en el vocabulario y en el filtro porque el flujo de trabajo al que pertenecen es real. Un estado que ninguna pantalla puede producir se documenta aquí en lugar de quitarse sin decirlo.

En [revisión y emisión de resultados](./user-guide/result-review-and-release.md) están los estados que sí se usan.

Lo que ya se ha terminado aparece con su fecha en el [registro de cambios](./changelog.md). Si está comparando LabFlow con un sistema que ya tiene, [las guías de cambio](./compare/index.md) nombran lo que dejaría atrás.
