---
sidebar_position: 1
slug: /getting-started/quick-start
title: Crear una cuenta
description: "Cómo entrar en LabFlow: inicio de sesión con Google y sin contraseña, elegir el laboratorio en el que trabaja y qué se ve cuando su cuenta aún no tiene ninguno."
keywords:
  - iniciar sesión en LabFlow
  - cuenta de LabFlow
  - inicio de sesión con Google
  - membresía de laboratorio
  - primeros pasos con LabFlow
image: /img/labflow-social-card.png
---

# Crear una cuenta

LabFlow funciona en un navegador, en **[labflow.aoneahsan.com](https://labflow.aoneahsan.com)**; por esa vía no hay nada que instalar. La misma aplicación está también [disponible en Google Play para Android](./android-app.md).

## No hay contraseña {/* #there-is-no-password */}

**LabFlow no guarda ninguna contraseña propia.** Se entra con una cuenta de Google, a través de Supabase, y con nada más. Su laboratorio anotó una dirección concreta de Google en su registro de usuario, y esa dirección es su llave.

Tiene cuatro consecuencias, todas deliberadas:

1. **Una contraseña que LabFlow nunca recibe es una que no puede filtrar.** No hay tabla de credenciales, ni código para restablecerla, ni migración de contraseñas cifradas.
2. **Retirar el acceso es una sola acción en un solo lugar, y es inmediata.** Un laboratorio quita a alguien en `/users` y la puerta se cierra: sin cambiar contraseñas, sin una cuenta compartida en el puesto y sin una cuenta que siga viva porque nadie se acordó de ella.
3. **La verificación en dos pasos es la de Google, y ya se aplica.** Lo que su organización exija para la cuenta, sea una llave de seguridad o un aviso en un teléfono administrado, se cumple antes de llegar a LabFlow, sin que LabFlow tenga que implementarlo.
4. **Se depende de un solo punto, y eso tiene un costo real.** Un laboratorio cuyo personal no tenga cuentas de Google no puede usar LabFlow, y una caída de Google es una caída en la puerta de entrada.

## Dos pasos: la cuenta y después el laboratorio {/* #two-steps-the-account-then-the-laboratory */}

Iniciar sesión en `/login` tiene dos pasos.

**Paso 1: su cuenta.** Continúe con Google. LabFlow pide su nombre, su dirección de correo y su foto de perfil. Nada más.

**Paso 2: el laboratorio.** Una cuenta de Google puede tener membresías en varios laboratorios, así que usted elige aquel en el que está trabajando. **No hay uno predeterminado**, porque equivocarse al adivinarlo mostraría los datos de un laboratorio a alguien que trabaja en otro. Su rol, y todo lo que puede ver, depende del laboratorio que elija.

Ese inicio de sesión queda registrado como un evento, con su rol **escrito en la propia fila** en lugar de consultarse después: un rol leído en el momento de la consulta responde “qué puede hacer esta persona ahora”, que es la pregunta equivocada sobre algo que pasó en marzo.

## Registrarse {/* #registering */}

`/register` es el mismo paso de Google para quien no ha usado LabFlow antes. Primero recoge un poco de contexto (su nombre, su localidad, su cargo) y lo pasa adelante, para que el asistente llegue ya con esos datos en lugar de en blanco.

Después de registrarse llega a `/onboarding`. Vea [crear un laboratorio o unirse a uno](./create-or-join-a-laboratory.md).

## Cuando la cuenta funciona pero LabFlow dice que no tiene acceso {/* #when-the-account-works-but-labflow-says-you-have-no-access */}

No es un fallo de identificación. Significa que la cuenta con la que entró no está en la lista de usuarios de ningún laboratorio; casi siempre se usó una dirección personal en lugar de la del trabajo, o el registro todavía no se ha creado.

**Solo el laboratorio puede resolverlo**, y allí solo un `lab_manager` o un `lab_owner`. Nadie de LabFlow puede dar acceso a los datos de un laboratorio en su nombre; es la separación haciendo su trabajo, no una limitación del soporte. La página `/forgot-password` cubre las tres formas que esto toma: no puede entrar en la cuenta de Google, no recuerda qué cuenta usó, o la cuenta está bien y no tiene ninguna membresía.

## Aceptar una invitación {/* #accepting-an-invitation */}

Con un enlace de invitación para pacientes o profesionales clínicos, inicie sesión con la dirección de Google a la que se envió. LabFlow acepta la invitación después de entrar y abre el portal que corresponde; por esa vía no hay laboratorio que elegir. El personal que elige un laboratorio sigue los dos pasos de arriba.

## Cuando un laboratorio le ha retirado el acceso {/* #when-a-laboratory-has-withdrawn-your-access */}

A su cuenta no le pasa nada. Entró correctamente y sus otras membresías siguen igual; alguien de ese laboratorio lo quitó de su lista de usuarios, lo que cierra esa única puerta y no toca nada más. Solo ese laboratorio puede devolvérselo.

El acceso se **retira, nunca se elimina**: cada resultado que registró sigue nombrando un registro que existe. Al restablecerlo vuelven su rol y las áreas en las que podía emitir.

## Cuando un laboratorio está suspendido o LabFlow está en mantenimiento {/* #when-a-laboratory-is-suspended-or-labflow-is-under-maintenance */}

Un laboratorio que el equipo de LabFlow haya suspendido sigue apareciendo al iniciar sesión, pero no se puede entrar en él: *“LabFlow ha suspendido este laboratorio; no se ha eliminado nada de él, y la persona con quien hay que hablar es su propietario.”*

Mientras está activo el modo de mantenimiento, todos menos los administradores de la plataforma ven la pantalla de mantenimiento en `/maintenance`, con el motivo y, si se indicó, cuándo se espera que LabFlow vuelva.

**Siguiente:** [Crear un laboratorio o unirse a uno →](./create-or-join-a-laboratory.md)
