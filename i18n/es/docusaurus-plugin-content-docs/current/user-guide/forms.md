---
sidebar_position: 15
slug: /user-guide/forms
sidebar_label: "Formularios"
title: "Formularios de solicitud y versiones publicadas"
description: "El creador de formularios de LabFlow: el formulario de solicitud que se crea al abrirlo, versiones publicadas que nunca cambian y cambios sin guardar en el dispositivo."
keywords:
  - creador de formularios
  - formulario de solicitud
  - versiones de un formulario
  - versiones inmutables
image: /img/labflow-social-card.png
---

# Formularios

**`/forms/builder`** crea un formulario; **`/forms/builder/:formId`** abre uno en particular.

*Coloque una pregunta y después muévala con las teclas de flecha.* Las preguntas se agregan desde una paleta de tipos, se redactan en el panel de detalles y se reordenan con el teclado, sin un control para arrastrar.

## El formulario de solicitud {/* #the-requisition-form */}

Al abrir el creador por primera vez se crea un formulario, el de **solicitud**, a partir de las cinco preguntas sobre la muestra que trae el diseño aprobado. Al abrirlo de nuevo, encuentra ese formulario y no crea nada.

Un laboratorio tiene **un formulario de solicitud para empezar**.

## Las versiones son inmutables {/* #versions-are-immutable */}

La primera versión de un formulario es la **1.0**, y cada vez que se guarda se publica **entera la siguiente versión menor**. Nada actualiza nunca una versión publicada.

El motivo es fácil de explicar y caro de equivocar: *las respuestas a la 5.2 seguirán respondiendo siempre a las preguntas de la 5.2*. Si una versión publicada se pudiera editar, una respuesta antigua empezaría a contestar, sin avisar, preguntas que nadie hizo.

Los números de versión se generan con el propio bloqueo del formulario, así que dos guardados simultáneos no pueden producir el mismo.

## Los cambios sin guardar están en su dispositivo {/* #unsaved-edits-live-on-your-device */}

Un borrador se conserva localmente hasta que lo guarda, identificado por el formulario **y por la versión de la que partió**. Así, un borrador empezado sobre la 1.1 nunca se ofrece encima de una 1.2 que se publicó en otro sitio.

## Qué se niega a guardar {/* #what-saving-refuses */}

Se dice antes de enviarlo, no después:

- un formulario vacío: *publicarlo pondría delante de las personas un formulario que no les pregunta nada y aun así registra una respuesta*
- una pregunta en blanco
- una elección sin opciones
- una opción en blanco

Un formulario vacío es un **borrador** legítimo. Solo que no se puede publicar.

## Lectura y escritura {/* #reading-and-writing */}

El navegador **lee** los formularios y nunca los escribe. Las dos vías de escritura son funciones del servidor limitadas a los propietarios y gerentes del laboratorio.

## La lista y las respuestas {/* #the-list-and-the-submissions */}

**`/forms`** enumera cada formulario con su versión, cuántas preguntas hace, si alguna respuesta identifica a una persona, cuántas respuestas ha recibido y si está publicado o es un borrador. Un borrador no muestra versión. **Crear un formulario** abre el creador.

**`/forms/:formId/submissions`** muestra las respuestas a una versión. *Una respuesta pertenece a la versión que estaba en pantalla cuando se respondió*, así que editar un formulario publicado nunca reescribe una respuesta ya dada.

Un formulario se suele llenar junto a la [ficha de un paciente](./patients.md), en la recepción. Lo que registra en la puerta el dispositivo de quien toma la muestra es otra cosa: se compara con el registro del laboratorio en [capturas en campo](./field-captures.md).
