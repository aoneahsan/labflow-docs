---
slug: /user-guide/listing-and-my-lab
title: La ficha de un laboratorio y Mi laboratorio
description: "Cómo pide un laboratorio entrar en el directorio de LabFlow y cómo se revisa, y el área del propietario: ficha, personas, puntos de toma, catálogo y peticiones."
keywords:
  - publicar un laboratorio
  - directorio de laboratorios
  - propietario de laboratorio
  - revisión de la solicitud de un laboratorio
  - ficha pública de un laboratorio
  - peticiones de profesionales clínicos
image: /img/labflow-social-card.png
---

# La ficha de un laboratorio y Mi laboratorio

Un laboratorio aparece en el directorio público, en `/laboratories`, solo después de que una persona del equipo de LabFlow haya revisado su solicitud de inclusión. **Nadie puede publicarse a sí mismo**, porque una ficha es una afirmación en la que confía un profesional clínico.

Esta página es para propietarios de laboratorios. Cómo crear el espacio de trabajo de un laboratorio se explica en [Crear un laboratorio o unirse a uno](../getting-started/create-or-join-a-laboratory.md).

## Pedir la inclusión {/* #applying */}

**`/apply-lab-owner`**: cuatro pasos: *“Cuatro cosas, y la cuarta la lee una persona.”*

| Paso | Qué entrega |
|---|---|
| **01 La organización** | Nombre legal registrado, número de registro, localidad principal |
| **02 Qué hace** | Las áreas que funcionan en su propio laboratorio. El trabajo que deriva se declara después, prueba por prueba, en su catálogo |
| **03 Pruebas documentales** | El certificado de acreditación: PDF, JPG o PNG, de hasta 8 MB |
| **04 Nuestra revisión** | Una persona del equipo de LabFlow revisa la solicitud |

Se puede dejar a medias; el borrador se conserva hasta que lo envíe. **No se publica nada hasta que la revisión sea favorable, y una solicitud rechazada no publica absolutamente nada.**

## Seguir la solicitud de inclusión {/* #following-the-application */}

**`/lab-application/status`** muestra en qué punto está. Puede terminar así:

- **Aprobada**: *“Su laboratorio está en el directorio.”* La ficha empieza como borrador; nada es público hasta que usted la publica.
- **No aprobada**: se muestra el motivo del revisor, y **Responder y reenviar** vuelve a abrir la misma solicitud con sus respuestas, así que a un rechazo se le responde sin empezar de nuevo.
- **Retirada**: usted la cerró, y puede enviar una nueva cuando esté listo.

El lado del revisor se describe en [Administración de la plataforma](./platform-administration.md#the-review-queue).

## Mi laboratorio {/* #my-lab */}

El área del propietario, en su menú, en **Mi laboratorio** y **Solicitudes**.

| Dirección | Qué es |
|---|---|
| `/my-lab` | Las peticiones que esperan más de un día hábil, las pruebas de este mes, quién puede emitir y las visitas a la ficha |
| `/my-lab/profile` | La ficha pública: *“Todo lo que hay en esta página es una promesa a un desconocido.”* Incluye una vista previa construida con los mismos campos que la tarjeta real del directorio |
| `/my-lab/staff` | Las personas, sus roles, el estado de su verificación de identidad y su sede |
| `/my-lab/locations` | Los puntos de toma |
| `/my-lab/tests` | El catálogo tal como lo lee el directorio, con un precio publicado opcional |
| `/my-lab/analytics` | El tiempo de entrega de la recepción al resultado, el volumen y una comparación con laboratorios similares |
| `/my-lab/requests` · `/my-lab/requests/:requestId` | Las peticiones enviadas a su laboratorio |

El directorio público lee las tres listas, así que lo que esté mal en ellas está mal donde lo ve un profesional clínico.

**Visitas a la ficha** cuenta las visitas a su ficha pública en los últimos 30 días: una vez por visitante y día, nunca las de un miembro de su propio laboratorio ni las de un visitante automático. No se guarda nada del visitante, solo el día y el recuento.

`/my-lab/analytics` no muestra nada hasta que hay suficiente trabajo que medir: *“Menos de 30 resultados es ruido.”* La comparación con similares no muestra encabezado cuando hay menos de cinco laboratorios comparables.

## Peticiones {/* #requests */}

Una petición le pregunta a un laboratorio *“si puede aceptar este trabajo”*: no es una reserva ni un presupuesto. Va a un solo laboratorio; enviar el mismo trabajo a tres son tres peticiones.

- **Entrantes** (`/my-lab/requests`): profesionales clínicos que esperan su respuesta. Al aceptar la petición de un profesional, le permite [hacerle solicitudes](./clinician-portal.md#getting-a-laboratory-to-accept-your-orders).
- **Enviadas** (`/requests/new` y después `/my-requests`): las peticiones que usted envió a otros laboratorios. De su lado no hay nada que aceptar; la página muestra si respondieron y cuánto ha esperado.

**Relacionado:** [Usuarios y acceso](./users-and-access.md) · [Programa de referidos](./referral-programme.md)
