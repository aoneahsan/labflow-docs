---
sidebar_position: 90
slug: /roadmap
sidebar_label: Estado y límites
title: Estado y límites: lo que no está construido
description: Situación de LabFlow: las áreas previstas están construidas, la aplicación web está en línea, Android está en Google Play y los pagos con tarjeta están activos. Esta página indica lo que falta y las garantías que LabFlow no afirma tener.
keywords:
  - estado de LabFlow
  - hoja de ruta de LabFlow
  - límites del sistema de laboratorio
  - funciones no construidas
image: /img/labflow-social-card.png
---

# Estado y límites: lo que no está construido

**Todas las áreas previstas de LabFlow están construidas y la aplicación web está en [labflow.aoneahsan.com](https://labflow.aoneahsan.com).** La [guía del usuario](./user-guide/overview.md) describe cada una. Esta página indica lo que aún se está terminando, lo que no se ha construido y lo que LabFlow no afirma ofrecer.

## Construido, pero aún por terminar

| Área | Situación |
|---|---|
| **Aplicación Android** | En [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow). La siguiente versión, 2.8.0, está compilada y espera su publicación. Consulte [La aplicación Android](./getting-started/android-app.md) |
| **Pagos con tarjeta** | Activos. El propietario de un laboratorio paga con tarjeta el plan Laboratorio único o Varias sedes en el sitio web, en Configuración → Plan y facturación; consulte [Configuración](./user-guide/settings.md) |
| **API, MCP y webhooks** | Disponibles con claves de acceso, un documento OpenAPI y lecturas limitadas por permisos. La [guía para desarrolladores](./developers/index.md) explica qué puede consultar cada conexión |

## Funciones que a menudo se dan por existentes

Algunas figuran aquí porque una versión anterior del sitio afirmó que existían. Ninguna de las afirmaciones siguientes es válida hoy.

| Afirmación | Estado |
|---|---|
| Una interfaz HL7, ASTM o FHIR en directo con analizadores, una historia clínica electrónica o un sistema hospitalario | **No está construida.** HL7 v2 y FHIR R4 se [importan y exportan como archivos](./user-guide/interoperability.md); no se envía ni recibe nada automáticamente |
| Correspondencias validadas con proveedores de historias clínicas como Epic o Cerner | **No están construidas ni han sido validadas** por ningún proveedor |
| Una aplicación iOS | **No está construida ni prevista** |
| Una extensión del navegador o complemento para historias clínicas | **No están construidos** |
| Pagar una factura en el portal de pacientes | **No se ofrece.** El paciente puede comunicar al laboratorio su intención de pagar, pero el pago de la factura se acuerda fuera de LabFlow. El propietario del laboratorio puede comprar un plan en Configuración → Plan y facturación en la web |
| Notificar enfermedades de declaración obligatoria a una autoridad sanitaria | **No está construido.** Las páginas de población cuentan casos, pero no envían nada |
| Un comprobador de síntomas o consejo diagnóstico | **Se excluyen por diseño.** Consulte [Telemedicina](./user-guide/research-population-telemedicine.md#telemedicine) |
| Imágenes de portaobjetos completos | **No están construidas.** El visor contiene una imagen cargada por muestra |
| Aprendizaje automático o análisis predictivo | **No están construidos ni previstos.** Cuando LabFlow evalúa reglas, son cálculos aritméticos sobre datos registrados y el producto lo dice |
| Extractos de cuenta de pacientes | **No se afirma que estén disponibles aquí** |
| Documentación de validación conforme a 21 CFR Part 11 | **No está construida.** Existen registros de auditoría y versiones, pero no el paquete documental |
| Cumplimiento de HIPAA, autorización de la FDA, acreditación CAP o CLIA, SOC 2 | **No se afirma tenerlos.** LabFlow tiene en cuenta la protección de datos de salud; consulte [Sobre el cumplimiento, con franqueza](./intro.md#on-compliance-said-honestly) |
| Instalación local, VPC dedicada, BAA o asistencia telefónica las 24 horas | **No se ofrecen** |

## Dos estados de resultados que existen, pero nunca se asignan

El vocabulario `result_status` contiene ocho valores. La aplicación puede producir seis. **`preliminary` y `validated` existen, pero ninguna pantalla los asigna**: permanecen en el vocabulario y el filtro porque el flujo de trabajo correspondiente es real. Lo explicamos aquí en vez de eliminarlos sin aviso.

Consulte [Revisión y publicación de resultados](./user-guide/result-review-and-release.md) para conocer los estados utilizados.
