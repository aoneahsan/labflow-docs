---
sidebar_position: 99
slug: /author
sidebar_label: "Acerca de LabFlow"
title: "Acerca de LabFlow y cómo contactar al equipo"
description: "Quién hace LabFlow y cómo contactar al equipo: contacto, correcciones a esta documentación, cómo apoyar y citar el proyecto, y el código abierto en que se apoya."
keywords:
  - LabFlow
  - equipo de LabFlow
  - contacto de LabFlow
  - citar LabFlow
  - LIMS
image: /img/labflow-social-card.png
---

# Acerca de LabFlow

LabFlow es un sistema de gestión de información de laboratorio (LIMS) para laboratorios clínicos, preparado para que varios laboratorios lo usen a la vez. Lo diseña, lo construye y lo mantiene **el equipo de LabFlow**.

## Contactar al equipo de LabFlow {/* #contact-the-labflow-team */}

| Canal | |
|---|---|
| **Correo** | [aoneahsan@gmail.com](mailto:aoneahsan@gmail.com) |
| **Correcciones a la documentación** | [github.com/aoneahsan/labflow-docs](https://github.com/aoneahsan/labflow-docs): incidencias y propuestas de edición |
| **Apoyar el proyecto** | [Apoyar LabFlow](https://aoneahsan.com/payment?project-id=labflow&project-identifier=com.aoneahsan.labflow) |

Si quiere LabFlow en su laboratorio, el correo es el canal más rápido.

## Con qué está hecho LabFlow {/* #what-labflow-is-built-with */}

React 19 y TypeScript en la parte visible, un único proyecto alojado de Supabase Postgres detrás, y la seguridad por filas como límite de acceso real, en lugar de una capa de comprobaciones de la aplicación sobre una base de datos abierta. El esquema se declara en TypeScript y las migraciones se generan a partir de él.

Los principios de diseño que le dan forma están en las [páginas de arquitectura](./architecture/overview.md): un solo autor por valor, historiales a los que solo se agrega, resultados con versiones y ningún número en pantalla que la base de datos no haya calculado.

## Licencia {/* #licensing */}

El **repositorio de la aplicación LabFlow es privado**. Este **repositorio de documentación es público**, para que la documentación se pueda indexar, leer y corregir sin exponer el código fuente de la aplicación.

## Apoyar el proyecto {/* #supporting-the-project */}

1. **Con una contribución económica**: [Apoyar LabFlow](https://aoneahsan.com/payment?project-id=labflow&project-identifier=com.aoneahsan.labflow).
2. **Con correcciones.** Si una página describe algo que no coincide con el producto, es un defecto de la documentación y merece un correo o una incidencia. La exactitud es la razón de ser de este sitio.

## Citar LabFlow {/* #citing-labflow */}

```text
LabFlow team. LabFlow — Multi-tenant Laboratory Information Management System.
Documentation: https://labflow-docs.aoneahsan.com
Application: https://labflow.aoneahsan.com
```

## Agradecimientos {/* #acknowledgements */}

- **React**, **TanStack** (Query, Router) y **React Aria Components**: el entorno de ejecución, la capa de rutas y datos, y las piezas básicas de accesibilidad.
- **Supabase** y **PostgreSQL**: la base de datos, y la seguridad por filas que permite demostrar la separación entre laboratorios en lugar de prometerla.
- **D3**: todos los gráficos del producto.
- **LOINC**: sin un catálogo codificado, el nombre de una prueba es solo una palabra.
- **Docusaurus**: lo que está leyendo.

Todas las páginas están en el [mapa del sitio](/sitemap), todas las entradas están en [el blog](/blog), y [el canal](/feed) tiene las más nuevas. Si un laboratorio quiere una copia con su propia marca, puede leer [qué entrega una licencia de marca blanca](./white-label/what-is-delivered.md) y [cómo se prepara](./white-label/setup.md).
