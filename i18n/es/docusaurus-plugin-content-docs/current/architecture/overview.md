---
sidebar_position: 1
slug: /architecture/overview
title: Visión general de la arquitectura
description: "Cómo está hecho LabFlow: una aplicación React sobre un único proyecto Supabase Postgres con seguridad por filas, Edge Functions, archivos privados y Cloudflare Pages."
keywords:
  - arquitectura de LabFlow
  - Supabase Postgres
  - seguridad por filas
  - Edge Functions
  - datos de salud en los registros
  - LIMS con React y TypeScript
image: /img/labflow-social-card.png
---

# Visión general de la arquitectura

LabFlow es una aplicación web de una sola página sobre una base de datos Postgres alojada. Esa es toda la forma.

## Las piezas {/* #the-pieces */}

| Capa | Qué es |
|---|---|
| **Aplicación** | React 19 + TypeScript, compilada con Vite. Rutas con TanStack Router, estado del servidor con TanStack Query, formularios con `react-hook-form` + Zod, piezas básicas de React Aria Components, estilos con Tailwind CSS v4, gráficos con D3 |
| **Base de datos** | **Supabase: un único proyecto Postgres alojado**, que sirve a la vez para desarrollo y producción |
| **Autorización** | **Seguridad por filas, denegada de forma predeterminada en todas las tablas** |
| **Trabajo en el servidor** | Supabase Edge Functions, y funciones SQL cuando el trabajo es una consulta |
| **Archivos subidos** | FilesHub, siempre como objetos **privados**. Los archivos nunca entran en la base de datos |
| **Alojamiento estático** | **Cloudflare Pages sirve los archivos compilados**, y ahí no se ejecuta nada más |
| **Errores** | Sentry |
| **Analítica** | Google Analytics 4, Amplitude y Microsoft Clarity |
| **Almacenamiento local** | `strata-storage`, el único acceso al almacenamiento del navegador |
| **Textos** | Todo texto visible para el usuario pasa por i18next |

## Una sola base de datos, y desarrollo es producción {/* #one-database-and-dev-is-prod */}

Hay **un único proyecto de Supabase**. Sirve para desarrollo y para producción, y es una restricción deliberada, no un descuido: aquí nada se puede probar con una copia que se comporte distinto de la real, y nadie tiene a mano un comando que destruya la base de datos.

### El esquema es TypeScript {/* #the-schema-is-typescript */}

Las tablas, las columnas, los índices, los tipos enumerados y las políticas de seguridad por filas se **declaran en TypeScript**; las migraciones se generan a partir de esas declaraciones y las aplica la CLI de Supabase. Una sola fuente de verdad, un solo aplicador, un solo historial.

Las migraciones solo van hacia adelante, agregan y se pueden repetir sin efecto. Todo lo que destruye es una decisión aparte y explícita.

## Dónde ocurre el trabajo del servidor {/* #where-server-side-work-happens */}

En dos lugares, y la división es deliberada:

- **Funciones SQL** cuando el trabajo *es* una consulta: las cifras del panel, la lista de miembros, el estado deducido de una solicitud. Todas se ejecutan como quien las llama, filtradas por laboratorio y con un límite.
- **Edge Functions** cuando el trabajo es una secuencia que no puede quedar a medias: crear un laboratorio, invitar a un miembro o retirarlo, subir un documento de identidad o un certificado de acreditación, adjuntar un documento escaneado, registrar una alerta de seguridad.

Las funciones del servidor nunca le dan al navegador un privilegio que no tenga ya. Cuando una se ejecuta con permisos elevados, quien actúa se fija a partir de la sesión verificada y no de lo que diga la petición.

## Los datos de los pacientes no salen del límite {/* #patient-data-does-not-leave-the-boundary */}

**Ni a una URL, ni a una propiedad de analítica, ni a una línea de registro, ni al contenido de un error.**

| Canal | Qué lo impide |
|---|---|
| **Registros** | Hay un único módulo de registro, y usar `console` directamente es un error de compilación en cualquier otro lugar. **Elimina los valores que parecen identificadores, sea cual sea el nombre de la clave**, porque fijarse solo en los nombres deja pasar `notes`, `comment`, `details`, `raw`; y en producción rechaza los objetos por los que no puede responder |
| **Sentry** | Los parámetros de la dirección se quitan tanto del evento como del rastro de navegación. Quitarlos solo del evento no basta: ese rastro se guarda en cada navegación y en cada petición |
| **Google Analytics** | Funciona solo en las páginas públicas, desde la primera vez que el visitante se desplaza, toca o pulsa una tecla, y recibe la dirección de la página **sin los términos de búsqueda** |
| **Amplitude** | Recibe **el patrón de la ruta**, nunca la dirección visitada |
| **URL** | Nunca aparece un nombre, un correo ni un número de empleado. Una persona se identifica con una referencia imprimible; una muestra, con su número |

La única excepción deliberada es la búsqueda de pacientes, que escribe en `?q=` lo que se teclea para poder compartir la búsqueda y volver a abrirla. El historial del navegador no se limpia, y ese es el costo que queda de esa decisión, aceptado y dicho en lugar de ocultado. La cabecera de procedencia lleva el sitio y nada más.

## Todos los proveedores son opcionales {/* #every-provider-is-optional */}

Sentry, Amplitude, Clarity, Google Analytics y las notificaciones push **dependen cada uno de su propia clave**. Si falta una clave, ese proveedor se omite por completo: la aplicación funciona sin ninguno, y ninguna compilación necesita un secreto para terminar bien.

## Qué leer después {/* #read-next */}

- [Laboratorios y seguridad por filas](./tenancy-and-rls.md): cómo comparten dos laboratorios una base de datos.
- [Registros e historiales](./records-and-trails.md): un solo autor por valor, historiales a los que solo se agrega y resultados con versiones.

Cómo se impide que un laboratorio lea las filas de otro es el tema de [laboratorios y seguridad por filas](./tenancy-and-rls.md). Desde dónde se sirve cada parte está en [alojamiento y publicación](../deployment/overview.md), y lo que ha cambiado, en el [registro de cambios](../changelog.md).
