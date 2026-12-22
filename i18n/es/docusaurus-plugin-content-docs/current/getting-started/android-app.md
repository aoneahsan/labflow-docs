---
slug: /getting-started/android-app
title: La aplicación para Android
description: "La aplicación de LabFlow en Google Play: la misma que el sitio web, con inicio de sesión de Google en el navegador del sistema y actualizaciones firmadas."
keywords:
  - LabFlow Android
  - aplicación LIMS para Android
  - Capacitor Android
  - actualizaciones inalámbricas
image: /img/labflow-social-card.png
---

# La aplicación para Android

:::info[En Google Play]
La aplicación para Android está en [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow). LabFlow en un navegador, en [labflow.aoneahsan.com](https://labflow.aoneahsan.com), es la misma aplicación.
:::

La aplicación para Android es **la misma aplicación que el sitio web**, empaquetada en un contenedor nativo (Capacitor). Las pantallas, los roles y los datos son idénticos; no hay una edición móvil reducida. El nombre del paquete es `com.aoneahsan.labflow`.

**No hay aplicación para iOS**, en ninguna forma.

## Qué agrega el contenedor nativo {/* #what-the-native-shell-adds */}

| Capacidad | Qué hace |
|---|---|
| **Inicio de sesión con Google en el navegador del sistema** | Google rechaza el inicio de sesión dentro de una vista web incrustada, así que la aplicación abre el navegador del teléfono y vuelve a la aplicación en `labflow://auth/callback` |
| **Actualizaciones inalámbricas** | Una nueva versión web llega a la aplicación sin una publicación en la tienda. Cada actualización va firmada, y su firma se comprueba antes de instalarla. La aplicación pregunta antes de instalar; nunca se actualiza en silencio |
| **Actualizaciones de Play dentro de la aplicación** | Cuando hay una versión más nueva en la tienda, la aplicación la ofrece. Solo funciona si se instaló desde Google Play |
| **Solicitud de reseña dentro de la aplicación** | Aparece muy de vez en cuando: después de al menos cinco aperturas, al menos tres días después de la primera, y nunca dos veces en 120 días |

Nada de esto se carga en el sitio web.

## Permisos {/* #permissions */}

La [página de permisos de la aplicación](https://labflow.aoneahsan.com/app-permissions) explica cada permiso de Android y qué pasa si lo rechaza. La [ficha de Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow) indica que LabFlow **contiene anuncios** y muestra su declaración vigente de seguridad de los datos. Los permisos dependen de la función que use y de la versión instalada; la aplicación no los pide todos al abrirse.

## Enlaces {/* #links */}

Los enlaces a `labflow.aoneahsan.com` se abren en la aplicación instalada desde Google Play una vez publicada la huella de la firma de Play; hasta entonces se abren en el navegador. El esquema `labflow://` funciona en ambos casos.

**Relacionado:** [Crear una cuenta](./quick-start.md) · [Orientarse en LabFlow](./finding-your-way-around.md)
