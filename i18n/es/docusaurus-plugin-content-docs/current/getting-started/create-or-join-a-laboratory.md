---
sidebar_position: 2
slug: /getting-started/create-or-join-a-laboratory
title: Crear un laboratorio o unirse a uno
description: "El asistente de LabFlow: cinco pasos que crean un laboratorio con sus áreas y su acreditación, invitan a colegas y evitan un nombre que ya esté en uso."
keywords:
  - configuración inicial de LabFlow
  - crear un laboratorio
  - asistente de configuración del laboratorio
  - áreas del laboratorio
  - certificado de acreditación
  - invitar colegas
image: /img/labflow-social-card.png
---

# Crear un laboratorio o unirse a uno

En LabFlow todo pertenece a un laboratorio. Una cuenta con la sesión iniciada que no tiene ninguna membresía activa se envía a **`/onboarding`** desde cualquier ruta interna, porque no hay otro lugar donde pueda hacer algo útil.

Cualquiera que haya iniciado sesión puede abrir el asistente.

## Los cinco pasos {/* #the-five-steps */}

`/onboarding` lleva el paso en la dirección (`?step=`), así que una configuración a medias sobrevive a una recarga. `/onboarding/setup-laboratory` es el mismo asistente, abierto en el paso del laboratorio.

| Paso | Qué pregunta |
|---|---|
| **Sus datos** | Nombre, apellido, la dirección con la que inicia sesión y un teléfono directo |
| **El laboratorio** | Su nombre, su ciudad o localidad y su acreditación: CAP, un programa nacional o regional, o ninguna declarada. Un programa lleva número de certificado, fecha de vencimiento y, si se quiere, el propio certificado |
| **Áreas** | Qué áreas funcionan de verdad aquí |
| **Colegas** | Sus direcciones de Google, para que las invitaciones salgan junto con el laboratorio |
| **Revisión** | Todo, antes de crear nada |

El paso de revisión existe porque el asistente entero es **una sola escritura**. No se crea nada hasta que lo termina, y entonces el laboratorio, su configuración, sus áreas, su membresía de propietario, su perfil y el borrador de su ficha pública se crean **en una sola transacción**: todo o nada.

## La regla del nombre ya usado {/* #the-taken-name-rule */}

Un nombre de laboratorio se rechaza cuando ya lo lleva una ficha **publicada**, o cuando ya existe el mismo nombre **en la misma localidad**. Dos laboratorios llamados “City Lab” en localidades distintas se admiten; dos en la misma, no.

La comprobación se hace **antes de subir ningún archivo**, así que un nombre rechazado nunca le cuesta una subida.

## Un mismo vocabulario para las áreas {/* #departments-are-one-vocabulary */}

Las áreas que marca son las mismas nueve palabras que se usan en el resto del producto: en su ficha pública y como las **áreas en las que puede emitir** cada colega en `/users`. Con un solo vocabulario, que un técnico tenga permiso para emitir hematología significa lo mismo que cuando el laboratorio declara que hace hematología.

## La zona horaria {/* #the-time-zone */}

El asistente deduce la zona horaria de la localidad que escribió y, si no puede, usa la del dispositivo. Se **muestra en el campo**, nunca un UTC callado, y pasa a ser la configuración del laboratorio.

## Invitar a colegas {/* #inviting-colleagues */}

Las invitaciones se envían como parte de la creación del laboratorio. **Una invitación cuyo correo no se puede enviar se elimina**, para no dejar invitaciones a medias; la página le dice a qué direcciones sí salió. Una invitación fallida no deshace el laboratorio.

Los colegas aceptan iniciando sesión con la dirección invitada y eligiendo el laboratorio. Más adelante puede agregar a otros: vea [usuarios y acceso](../user-guide/users-and-access.md).

## El certificado de acreditación {/* #the-accreditation-certificate */}

Si adjunta uno, se sube como **objeto privado**. El navegador no puede leer su identificador de almacenamiento en ningún caso, la misma regla que protege los [documentos de identidad](../user-guide/profile-and-identity.md).

## Qué no hace el asistente {/* #what-the-wizard-does-not-do */}

Crea el laboratorio, sus personas y el borrador de su ficha. **No** carga un catálogo de pruebas, ni intervalos de referencia, ni umbrales de valores críticos: eso lo configura usted, y el asistente lo dice al final en lugar de aparentar otra cosa. LabFlow no trae un menú nacional de pruebas ya cargado ni intervalos clínicos de referencia predeterminados; traer cualquiera de los dos sería imponerle como punto de partida las decisiones clínicas de otra persona.

Empiece por [el catálogo de pruebas](../user-guide/test-catalogue.md).

Los colegas nuevos pueden [recorrer cada página](./tours-and-walkthrough.md) la primera vez que inician sesión. Un laboratorio que viene de otro sistema debería leer antes [qué se puede y qué no se puede pasar a LabFlow](../compare/index.md).

**Siguiente:** [Orientarse en LabFlow →](./finding-your-way-around.md)
