---
slug: /user-guide/email-notifications
title: Avisos por correo
description: Por qué eventos envía LabFlow un correo, quién recibe cada uno y por qué ninguno lleva un resultado, el nombre de una prueba ni el de un paciente.
keywords:
  - avisos por correo de un LIMS
  - correo de resultado de laboratorio listo
  - aviso de resultado crítico
  - privacidad en los avisos a pacientes
image: /img/labflow-social-card.png
---

# Avisos por correo

LabFlow envía **solo correos de servicio**: un mensaje porque pasó algo que le concierne. No hay secuencias comerciales.

:::note[Un correo es un aviso; el registro es la aplicación]
Todos los correos usan un mismo diseño de marca con una parte en texto sencillo. Todo lo que menciona un correo está también en la aplicación, así que tome el correo como un aviso y la aplicación como el registro.
:::

## Sin contenido clínico en un correo {/* #no-clinical-content-in-an-email */}

**Un correo nunca lleva un resultado, un valor, el nombre de una prueba ni el de un paciente.** Dice que algo lo espera y le pide que inicie sesión:

- El *“Hay un informe nuevo”* de un paciente le dice que **inicie sesión para leerlo**.
- El *“Se verifica un resultado crítico”* del personal sigue la misma regla: sin paciente, prueba ni valor.
- *“Se hace una solicitud para su paciente”* no nombra al paciente.

Dos correos que enviaba una versión anterior del producto ya no existen por la misma razón: **ningún código de dos factores se envía por correo** (los dos factores usan una aplicación de autenticación), y **LabFlow nunca envía el enlace de un informe** a una dirección que alguien escribió; para eso, un paciente comparte un informe con el [enlace a un solo informe](./patient-portal.md#sharing-and-stopping-it).

## Qué se envía por correo {/* #what-is-emailed */}

| Grupo | Correos |
|---|---|
| **Cuenta y acceso** | Invitación al personal · Invitación al portal del paciente · Invitación a un profesional clínico · Alerta de seguridad por un dispositivo nuevo · Alerta de seguridad cuando cambian los dos factores |
| **Decisiones de revisión** | Verificación de identidad aprobada, pendiente de más datos o rechazada · Solicitud de inclusión de un laboratorio aprobada o rechazada |
| **Contacto y peticiones sobre datos** | Un mensaje de contacto o una petición sobre datos que llega al buzón de LabFlow · Confirmación a quien hizo la petición · La respuesta: recibida, realizada o retirada |
| **Pacientes** | Hay un informe nuevo · Hay una factura en su portal · Un laboratorio pide su opinión · Una visita queda confirmada, cambia de hora o se cancela |
| **Avisos al personal** | Se verifica un resultado crítico · Se rechaza una corrida de control · Se rechaza una muestra en la recepción · Una factura supera los 30 días · Se corrige un informe que usted firmó |
| **Profesionales clínicos** | Se hace una solicitud para su paciente. Apagado hasta que lo active en **Sus datos → Correos electrónicos** |
| **Avisos de la plataforma** | Cambian los términos o la política de privacidad · Empiezan a aplicarse los límites de un plan |

**No hay correo de bienvenida**: toda cuenta empieza con una invitación o con una solicitud de inclusión aprobada, y las dos ya se envían por correo.

## Peticiones de opinión {/* #feedback-requests */}

El correo que pide una opinión va a la dirección de la cuenta del paciente en el portal. El enlace abre `/feedback/:token`, que no inicia la sesión de nadie ni muestra ningún resultado. Vea [Su opinión después de una visita](./patient-portal.md#feedback-after-a-visit).

**Relacionado:** [Portal del paciente](./patient-portal.md) · [Configuración](./settings.md)
