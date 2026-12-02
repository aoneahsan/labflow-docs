---
slug: /getting-started/android-app
title: La aplicación para Android
description: La aplicación LabFlow en Google Play ofrece el mismo producto que el sitio web, con acceso mediante Google desde el navegador del teléfono y actualizaciones firmadas.
keywords:
  - aplicación Android de LabFlow
  - gestión de laboratorios en Android
image: /img/labflow-social-card.png
---

# La aplicación para Android

:::info[Disponible en Google Play]
La aplicación para Android está en [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow). LabFlow en [labflow.aoneahsan.com](https://labflow.aoneahsan.com) es la misma aplicación en el navegador.
:::

La aplicación para Android es **el mismo producto que el sitio web** dentro de una capa nativa creada con Capacitor. Tiene las mismas pantallas, funciones y datos; no existe una edición móvil reducida. El identificador del paquete es com.aoneahsan.labflow.

**No existe una aplicación para iOS.**

## Qué añade la capa nativa

| Función | Qué hace |
|---|---|
| **Acceso con Google desde el navegador del sistema** | Google no permite iniciar sesión dentro de una vista web integrada. La aplicación abre el navegador del teléfono y vuelve mediante labflow://auth/callback. |
| **Actualizaciones inalámbricas** | Una nueva versión web puede llegar a la aplicación sin publicar otra versión en la tienda. Cada actualización va firmada y se comprueba su firma antes de instalarla. La aplicación pide permiso; no se actualiza a escondidas. |
| **Actualizaciones desde Google Play** | Cuando hay una versión nueva en la tienda, la aplicación puede ofrecerla. Esto solo funciona si se instaló desde Google Play. |
| **Solicitud de valoración** | Aparece con poca frecuencia: después de cinco aperturas como mínimo y tres días desde la primera, y nunca dos veces en 120 días. |

Estas funciones no se cargan en el sitio web.

## Permisos

La [página de permisos](https://labflow.aoneahsan.com/app-permissions) explica cada permiso de Android y qué ocurre si se rechaza. La [ficha de Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow) indica que LabFlow **contiene anuncios** y muestra su declaración actual de seguridad de los datos. Los permisos dependen de la función utilizada y de la versión instalada; la aplicación no los solicita todos al abrirse.

## Enlaces

Los enlaces a labflow.aoneahsan.com se abrirán en la aplicación instalada desde Google Play cuando se publique la huella de firma de Play. Hasta entonces se abren en el navegador. El esquema labflow:// funciona en ambos casos.

**También puedes leer:** [Primeros pasos](./quick-start.md) · [Orientarse en LabFlow](./finding-your-way-around.md)
