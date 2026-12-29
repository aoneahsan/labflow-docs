---
sidebar_position: 14
slug: /user-guide/settings
sidebar_label: "Configuración"
title: "Configuración: espacio de trabajo, seguridad y números de historia clínica"
description: "La configuración de LabFlow para el espacio de trabajo, usted, la seguridad y la organización: números de ficha, avisos por correo, cierre automático y dos factores."
keywords:
  - configuración de LabFlow
  - configuración del laboratorio
  - autenticación de dos factores
  - asignación del N.º HC
  - cierre de sesión automático
image: /img/labflow-social-card.png
---

# Configuración

**`/settings`** es la sección general; cada una de las demás es `/settings/<section>`, y seguridad tiene sus propias subsecciones en `/settings/security/<subsection>`.

La configuración es **un solo modelo y un solo formulario**, adaptado a cada sección, en lugar de una página hecha a mano por tema. El menú lateral, el menú del teléfono y la tabla de rutas salen del mismo registro, así que un enlace nunca puede existir en uno y faltar en los otros.

## Las secciones {/* #the-sections */}

| Grupo | Secciones |
|---|---|
| **Espacio de trabajo** | General · Laboratorio · Reglas de validación |
| **Usted** | Notificaciones · Pantalla · Teclado · Aplicaciones y asistentes |
| **Seguridad** | Seguridad, con subsecciones: Dos factores · Inicio de sesión · Sesiones · Llaves de seguridad · Alertas |
| **Organización** | Administración · Plan y facturación · Integraciones · Actualizaciones |

## Ajustes que conviene conocer {/* #settings-worth-knowing-about */}

**General** lleva el nombre que se muestra del espacio de trabajo, la zona horaria, las unidades de medida, el primer día de la semana y la página a la que se llega al iniciar sesión.

**Laboratorio** guarda el nombre legal registrado y el número de licencia, para que cualquiera del equipo pueda citarlos con exactitud. Los informes no imprimen ninguno de los dos. La página también muestra cómo se forma un número de muestra: una letra, el año, una secuencia y un dígito de control.

**Notificaciones** decide qué eventos le llegan por correo. Cada persona ajusta los suyos, y todos están apagados hasta que los activa. El correo sobre un resultado crítico se envía siempre.

**Administración** decide quién puede invitar a un colega, el rol predeterminado de un usuario invitado y si la sesión se cierra automáticamente. Está desactivado hasta que el laboratorio lo activa: tras 15 minutos, 30 minutos o 2 horas sin actividad, cada día, o cada cierto número de días, de 1 a 365. Vale para todos los que trabajan en el laboratorio y se aplica en el navegador; en la aplicación móvil, la sesión sigue abierta hasta que la persona la cierra. Un minuto antes aparece un aviso. Un dispositivo sin conexión, o con trabajo que todavía espera a enviarse, mantiene la sesión abierta.

Solo el propietario y los gerentes del laboratorio pueden cambiar Laboratorio y Administración.

**La autenticación de dos factores es real.** Al dar de alta una aplicación de autenticación se crea un factor TOTP en su cuenta, que se verifica antes de quedar activo. Después, LabFlow muestra una sola vez diez códigos de recuperación de un solo uso. La pantalla de inicio de sesión puede recordar un navegador durante 30 días si usted lo elige; un navegador recordado nunca sirve para firmar un informe ni para abrir una página de administración. [La guía de dos factores](../developers/two-factor.md) explica los códigos y los pasos de recuperación.

**El cambio obligatorio de contraseña está apagado, a propósito.** Obligar a cambiarla hace que la gente elija una más débil con un número al final y la anote; la longitud y un segundo factor hacen más que un calendario.

:::note[Dónde la página de seguridad es franca sobre sí misma]
En LabFlow solo se entra con Google, así que una contraseña mal escrita la rechaza Google antes de que este producto vea nada: aquí no hay ningún intento fallido del que informar. **Las llaves de seguridad se agregan a su cuenta de Google**, que es donde inicia sesión, y no a LabFlow. **No hay una lista por dispositivo.** Una sesión no es un dispositivo, y la página lo dice en lugar de insinuar otra cosa.
:::

## Plan y facturación, e Integraciones {/* #plan--billing-and-integrations */}

**Plan y facturación** muestra en qué plan está este espacio de trabajo, cuáles son sus límites y cuándo cambia. Mientras los pagos con tarjeta están encendidos, el propietario del laboratorio paga aquí, en la web, los planes Un laboratorio o Varias sedes: la tarjeta se escribe en la página del proveedor de pagos, y LabFlow nunca guarda un número de tarjeta. Un plan de pago se renueva hasta que se cancela; cancelarlo detiene la renovación y conserva el plan hasta el final del período. Mientras están apagados, el cambio de plan se acuerda con el equipo de LabFlow y lo aplica un administrador. La aplicación móvil muestra el plan y no tiene formulario de tarjeta. **Pasarse de un límite nunca elimina nada**: los registros que lo superan pasan a ser solo de lectura, y la página dice cuáles. La aplicación de los límites está apagada de forma predeterminada ([Administración de la plataforma](./platform-administration.md#plans-and-limits)).

**Integraciones** enumera los sistemas asociados con los que este espacio de trabajo intercambia archivos y los analizadores de los que se registran resultados. *No hay una conexión en tiempo real*, y nada de lo que hay ahí dice “Conectado” ([Interoperabilidad](./interoperability.md)).

Lo que se cambia aquí afecta lo que se ve en otros lugares: la [ficha pública](./listing-and-my-lab.md), los [avisos por correo](./email-notifications.md) que salen y las áreas que se le pueden asignar a una persona en [usuarios y acceso](./users-and-access.md).
