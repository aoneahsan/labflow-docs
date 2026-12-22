---
sidebar_position: 1
slug: /intro
title: Introducción a LabFlow
description: "LabFlow es un software para laboratorios clínicos, con un directorio público y portales para pacientes y profesionales clínicos. Aquí se dice qué es y qué no es."
keywords:
  - LabFlow
  - LIMS
  - sistema de gestión de información de laboratorio
  - LIMS para varios laboratorios
  - software para laboratorios clínicos
  - LIMS con Supabase y Postgres
  - seguridad por filas
  - cadena de custodia de muestras
image: /img/labflow-social-card.png
---

# Introducción a LabFlow

**LabFlow es un sistema de gestión de información de laboratorio (LIMS) para laboratorios clínicos, en el que cada laboratorio trabaja separado de los demás, con un directorio público donde los pacientes encuentran laboratorios y los laboratorios solicitan unirse.** El producto son las dos mitades. Donde se encuentran, el sistema del laboratorio es el registro oficial y el directorio lee de él.

Está en línea en **[labflow.aoneahsan.com](https://labflow.aoneahsan.com)** y lo desarrolla el equipo de LabFlow.

:::info[Esta documentación describe lo que está hecho]
Cada página describe lo que la aplicación hace hoy. Lo que **no** está hecho, y lo que está hecho pero todavía no se ha publicado, está en [Estado y límites](./roadmap.md).
:::

## Las dos mitades {/* #the-two-halves */}

**El directorio público** está abierto a cualquiera: las páginas de presentación y las legales, un blog, páginas de comparación, un `/sitemap` y un `/feed` que salen del registro de rutas, y un directorio de laboratorios donde cada ficha muestra lo que ese laboratorio declaró sobre sí mismo y que una persona del equipo de LabFlow revisó.

**El sistema del laboratorio** es donde trabaja un laboratorio con la sesión iniciada: pacientes, un catálogo de pruebas codificado, perfiles e intervalos de referencia, solicitudes, muestras y su cadena de custodia, registro de muestras, etiquetas, registro de resultados, revisión y emisión de resultados, y un panel operativo. Alrededor de esa columna están la facturación, las existencias y los equipos, el control de calidad, el cumplimiento y la auditoría, los documentos y el flujo de trabajo, las citas y la toma de muestras a domicilio, los informes y los análisis, y los registros de investigación, población y telemedicina.

## Quién lo usa {/* #who-uses-it */}

| Quién | Dónde |
|---|---|
| **Personal del laboratorio**: propietario, gerente, patólogo, técnico principal, técnico, responsable de calidad, flebotomista, recepcionista y encargado de facturación | El sistema del laboratorio, con un menú lateral hecho para cada rol |
| **Pacientes** | El [portal del paciente](./user-guide/patient-portal.md) |
| **Profesionales clínicos** | El [portal clínico](./user-guide/clinician-portal.md) |
| **El equipo de LabFlow** | [Administración de la plataforma](./user-guide/platform-administration.md) |

## Dónde usarlo {/* #where-to-use-it */}

LabFlow es una aplicación web en [labflow.aoneahsan.com](https://labflow.aoneahsan.com), que se adapta del teléfono al escritorio. En [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow) hay una [aplicación para Android](./getting-started/android-app.md) que es la misma aplicación. **No hay aplicación para iOS**, ni extensión de navegador, ni complemento para historias clínicas.

**Otros sistemas pueden leer LabFlow, y solo leerlo.** Hay una API con claves de acceso y un documento OpenAPI, una conexión MCP para asistentes, webhooks y calendarios por suscripción. Ninguna conexión del personal puede ver quién es un paciente. La [guía para desarrolladores](./developers/index.md) enumera a qué llega cada una.

**No hay conexión en tiempo real con analizadores, historias clínicas ni sistemas hospitalarios.** HL7 v2 y FHIR R4 se [exportan e importan como archivos](./user-guide/interoperability.md).

## La tecnología, en un párrafo {/* #the-stack-in-one-paragraph */}

LabFlow es una aplicación de una sola página en React 19 y TypeScript, compilada con Vite y con rutas de TanStack Router; el estado del servidor está en TanStack Query, los formularios en `react-hook-form` y Zod, los componentes accesibles vienen de React Aria Components, los estilos de Tailwind CSS v4, los gráficos de D3, y todo texto visible pasa por i18next. El servidor es **Supabase: un único proyecto Postgres alojado, que sirve tanto al desarrollo como a la producción**, donde la seguridad es **por filas, con acceso denegado de forma predeterminada en todas las tablas**. El trabajo del servidor que necesita más que una consulta se ejecuta en Supabase Edge Functions. Los archivos subidos van a FilesHub como objetos privados, nunca a la base de datos. Los errores van a Sentry, sin la cadena de consulta. **Cloudflare Pages sirve los archivos estáticos compilados.** Ahí no se guarda ningún dato de pacientes.

En [Arquitectura](./architecture/overview.md) se explica cómo encajan esas piezas.

## Inicio de sesión {/* #signing-in */}

**La identificación es el inicio de sesión con Google a través de Supabase, y LabFlow no guarda ninguna contraseña propia.** Su laboratorio anota una cuenta de Google en su registro de usuario, y esa cuenta es su llave; eso también significa que el laboratorio puede retirarla sin esperar a nadie de aquí. La verificación en dos pasos que su organización ya exija para una cuenta de Google se aplica antes de llegar a LabFlow.

Después de la cuenta viene el laboratorio: una cuenta puede tener membresías en varios, y el que elija determina su rol y todo lo que puede ver. [Primeros pasos](./getting-started/quick-start.md) lo recorre.

## Sobre el cumplimiento normativo, con franqueza {/* #on-compliance-said-honestly */}

**LabFlow es consciente de HIPAA. No es conforme con HIPAA, y ningún software puede serlo**: el cumplimiento es propio de una organización y de sus procesos, no de un producto. LabFlow aporta la parte técnica: separación entre laboratorios impuesta en la base de datos, acceso con los mínimos privilegios, registros de auditoría a los que se agrega y que no se editan, y datos de errores y análisis que nunca llevan información de pacientes. El trabajo normativo (su evaluación de riesgos, sus acuerdos, la capacitación de su personal) sigue siendo suyo.

LabFlow no tiene autorización de la FDA, ni acreditación CAP o CLIA, ni informe SOC 2.

## Para quién es {/* #who-it-is-for */}

Laboratorios clínicos independientes y laboratorios de referencia que quieren pacientes, solicitudes, muestras y resultados en un solo sistema, con una cadena de custodia real y un control real antes de emitir. Si necesita una conexión en tiempo real con analizadores o historias clínicas, lea antes [Estado y límites](./roadmap.md): LabFlow no la tiene.

## Cómo está organizada esta documentación {/* #how-this-documentation-is-organised */}

- **[Primeros pasos](./getting-started/quick-start.md)**: crear una cuenta, crear un laboratorio o unirse a uno y orientarse.
- **[Guía de uso](./user-guide/overview.md)**: una página por cada área publicada del producto, incluidos los portales de pacientes y profesionales clínicos y la administración de la plataforma.
- **[Arquitectura](./architecture/overview.md)**: la base de datos, la separación entre laboratorios y la seguridad por filas, y las reglas de integridad de los registros.
- **[Estado y límites](./roadmap.md)**: lo que no está hecho, y lo que está hecho pero todavía no se ha publicado.
- **[Acerca de LabFlow](./author.md)**: cómo escribir al equipo de LabFlow.

**Siguiente:** [Crear una cuenta →](./getting-started/quick-start.md)
