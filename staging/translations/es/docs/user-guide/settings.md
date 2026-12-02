---
sidebar_position: 14
slug: /user-guide/settings
title: Configuración
description: La configuración de LabFlow reúne los ajustes del espacio de trabajo, la cuenta, la seguridad y la organización, incluidos los números de historia clínica, los campos personalizados, las reglas de validación y la autenticación de dos factores.
keywords:
  - configuración de LabFlow
  - configuración del laboratorio
  - autenticación de dos factores
  - historia clínica
  - campos personalizados
image: /img/labflow-social-card.png
---

# Configuración

**`/settings`** abre la sección general. Las demás secciones están en `/settings/<section>` y Seguridad tiene subsecciones en `/settings/security/<subsection>`.

La configuración usa **un modelo y un formulario** adaptados a cada sección. El menú lateral, el menú móvil y la tabla de rutas proceden del mismo registro; así, un enlace no puede aparecer en uno y faltar en los demás.

## Secciones

| Grupo | Secciones |
|---|---|
| **Espacio de trabajo** | General · Laboratorio · Campos personalizados · Reglas de validación |
| **Tu cuenta** | Notificaciones · Pantalla · Teclado · Acceso biométrico |
| **Seguridad** | Seguridad, con subsecciones: Dos factores · Contraseña · Sesiones · Llaves de seguridad · Alertas |
| **Organización** | Administración · Plan y facturación · Integraciones · Actualizaciones |

## Ajustes importantes

**General** contiene el nombre visible del espacio de trabajo, la zona horaria, las unidades de medida, el primer día de la semana y la página que se abre al iniciar sesión.

**Laboratorio** contiene el nombre legal registrado, el número de licencia, el prefijo del número de muestra y su dígito de control, y la opción de aceptar muestras de otras sedes.

**Administración** determina quién puede invitar a un colega, el rol predeterminado de un usuario invitado, el cierre de sesión por inactividad y si se permite exportar datos de pacientes en bloque.

**La autenticación de dos factores funciona.** Al activar una aplicación de autenticación se añade un factor TOTP a tu cuenta, que se verifica antes de activarse. LabFlow muestra entonces diez códigos de recuperación de un solo uso, una única vez. Al iniciar sesión puedes elegir recordar un navegador durante siete días; ese navegador nunca sustituye un código nuevo para firmar un informe o abrir una página de administración. [La guía de dos factores](../developers/two-factor.md) explica los códigos y la recuperación.

**La rotación obligatoria de contraseñas está desactivada a propósito.** Suele llevar a elegir una contraseña más débil, añadirle un número o anotarla. Una contraseña larga y un segundo factor ayudan más que un plazo fijo.

:::note[Lo que la sección de seguridad aclara]
El acceso habitual a LabFlow se hace solo con Google. Google rechaza una contraseña incorrecta antes de que llegue al producto, así que LabFlow no tiene un intento fallido de contraseña que comunicar. **Aún no se pueden registrar llaves de seguridad** y **no hay una lista por dispositivo**. Una sesión no equivale a un dispositivo, y la página no lo insinúa.
:::

## Plan y facturación e Integraciones

**Plan y facturación** muestra el plan del espacio de trabajo, sus límites y cuándo cambian. Cuando los pagos con tarjeta están activados, el propietario del laboratorio compra aquí, en la web, el plan Laboratorio único o Varias sedes: los datos de la tarjeta se introducen en la página del proveedor de pagos, y LabFlow nunca guarda el número. Un plan de pago se renueva hasta su cancelación; al cancelarlo se detiene la renovación y se conserva el plan hasta el fin del período. Cuando los pagos están desactivados, el cambio de plan se acuerda con el equipo de LabFlow y lo aplica un administrador. La aplicación móvil muestra el plan y no incluye un formulario de tarjeta. **Superar un límite no elimina nada**: los registros que sobrepasan el máximo pasan a ser de solo lectura y la página indica cuáles. La aplicación de límites está desactivada por defecto ([Administración de la plataforma](./platform-administration.md#plans-and-limits)).

**Integraciones** enumera los sistemas asociados con los que este espacio de trabajo intercambia archivos y los analizadores cuyos resultados se introducen. *No hay un flujo en directo*; la página no afirma que estén «conectados» ([Interoperabilidad](./interoperability.md)).
