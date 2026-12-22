---
sidebar_position: 1
slug: /deployment/overview
title: Alojamiento y publicación
description: "Dónde funciona LabFlow: Cloudflare Pages para los archivos, Supabase alojado para los datos y GitHub Pages para esta documentación, con búsqueda local de Pagefind."
keywords:
  - alojamiento de LabFlow
  - Cloudflare Pages
  - documentación en GitHub Pages
  - búsqueda con Pagefind
  - publicación de la documentación
image: /img/labflow-social-card.png
---

# Alojamiento y publicación

## Dónde funciona LabFlow {/* #where-labflow-runs */}

LabFlow es un **producto alojado**. No hay una distribución para alojarlo por cuenta propia, ni un instalador, ni una opción para sus propios servidores.

| | |
|---|---|
| **La aplicación** | Se compila en archivos estáticos que sirve **Cloudflare Pages** en [labflow.aoneahsan.com](https://labflow.aoneahsan.com) |
| **Los datos** | Un único proyecto alojado de **Supabase Postgres** |
| **Trabajo en el servidor** | Supabase Edge Functions |
| **La aplicación para Android** | La misma compilación web en un contenedor nativo, en [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow): vea [la aplicación para Android](../getting-started/android-app.md) |

El papel de Cloudflare empieza y termina en servir archivos; los datos y el inicio de sesión son de Supabase: vea [arquitectura](../architecture/overview.md).

## Cómo se publica esta documentación {/* #how-this-documentation-is-published */}

Este sitio es un **repositorio público aparte**, hecho con Docusaurus y publicado a mano en **GitHub Pages** después de comprobar su compilación local. Enviar cambios a la rama de origen no publica por sí solo una compilación nueva. El código fuente de la aplicación es privado; tener la documentación aparte es lo que le permite ser pública, estar indexada y poder corregirse.

Como el repositorio es público, **no debe haber en él ninguna credencial de ningún tipo**. Todos los valores de configuración que aparecen aquí son de ejemplo, y la compilación nunca necesita un secreto para terminar bien.

### Búsqueda {/* #search */}

La búsqueda es **Pagefind**, que indexa el HTML estático generado en un paso posterior a la compilación. Funciona por completo en el navegador: sin rastreador, sin servicios de terceros, sin cuenta, y ninguna petición sale de la página cuando busca. Basta `yarn build` para producir un índice que funciona.

### La compilación es quien comprueba los enlaces {/* #the-build-is-the-link-checker */}

El sitio está configurado para que **la compilación falle si hay un enlace interno roto**, y por eso un enlace de aquí funciona o el sitio no se publica. Una página cuyo destino se eliminó es un error de compilación, no un 404 que descubre quien lee.
