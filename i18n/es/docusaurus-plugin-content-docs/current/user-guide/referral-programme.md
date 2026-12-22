---
slug: /user-guide/referral-programme
title: Programa de referidos
description: "Cómo funcionan los referidos en LabFlow: su enlace, cuándo cuenta uno como confirmado, puntos e insignias, y meses de plan guardados para un laboratorio suyo."
keywords:
  - programa de referidos
  - enlace de referido
  - recompensas por referidos
  - meses de plan de LabFlow
image: /img/labflow-social-card.png
---

# Programa de referidos

**`/profile/referrals`**, al que se llega con el botón **Referidos** de su perfil. *“Comparta su enlace. Cuando alguien crea una cuenta de LabFlow con él, el referido se cuenta aquí. Usted ve cuántas personas se unieron, nunca quiénes son.”*

LabFlow no envía nada en su nombre. Lo único que crea la página es el enlace.

## Su enlace {/* #your-link */}

El enlace tiene la forma `/register?ref=CODE`. Cuenta solo para una cuenta **nueva**, y se asocia cuando esa cuenta se crea, nunca más de una hora después. Una cuenta que ya existía no se puede referir.

Un referido se **confirma cuando se crea la cuenta**: se entra con Google, así que la dirección ya está verificada. Si después se descubre que venía de una cuenta eliminada o abusiva, se marca como **anulado**; sigue contado en lugar de desaparecer, y una fila de corrección quita lo que había sumado.

## Qué suma un referido confirmado {/* #what-a-confirmed-referral-adds */}

La página enuncia la regla vigente en una frase, construida con los números del administrador. Las piezas son:

- **Puntos** en su cuenta, tenga o no un laboratorio propio.
- **Una insignia de referido**, con fecha. Las insignias se acumulan: una por referido confirmado.
- **Meses de plan**, después de cierta cantidad de referidos confirmados. Se **guardan en su cuenta**; no se aplican solos.

**Aplicar un mes de plan** es un paso aparte: elija **un laboratorio que sea suyo**. Se aplica solo a ese laboratorio, nunca a todos aquellos a los que pertenece. Si no tiene ninguno, el mes queda guardado hasta que lo tenga. Un mes concedido prolonga el plan de pago que ya tiene en lugar de reemplazarlo: empieza cuando termina el actual.

Todo lo ganado se enumera en una tabla a la que **solo se agrega**. Nada se edita después de escribirse; una corrección es su propia fila.

## Cuando el programa está en pausa {/* #when-the-programme-is-paused */}

Su enlace sigue funcionando y una cuenta nueva sigue asociándose a él, pero **no se concede nada**. La página lo dice en una frase.

## Qué controla un administrador {/* #what-an-administrator-controls */}

En **Programa de referidos**, dentro de la configuración de la plataforma (vea [Administración de la plataforma](./platform-administration.md#platform-settings-and-maintenance)), cada número es un campo del administrador que el servidor lee cuando se confirma un referido:

| Campo | Notas |
|---|---|
| Encendido / apagado | Apagado, no se concede nada |
| Puntos por referido confirmado | |
| Insignia | *Referido (con fecha, se acumula)* |
| Referidos confirmados por concesión de plan | 1 como mínimo |
| Meses concedidos · Plan concedido | Solo planes de pago activos |
| Máximo de meses de plan en 12 meses consecutivos | En blanco significa sin máximo, que es lo predeterminado. Por encima del máximo, los puntos y la insignia se siguen dando; solo se detiene el mes de plan |

Un cambio vale desde el siguiente referido confirmado. **Nada de lo ya concedido se reescribe.**
