---
title: Preparar una instalación con licencia
description: "Qué pasa entre el pago de una licencia de marca blanca de LabFlow y el momento en que su instalación responde en su propio dominio, paso a paso."
keywords:
  - preparación de LabFlow de marca blanca
  - instalación de marca blanca
  - LIMS con dominio propio
image: /img/labflow-social-card.png
last_update:
  date: 2026-12-20
---

# Preparar una instalación con licencia

1. **Usted elige las plataformas y paga.** La [página de precios](https://labflow.aoneahsan.com/white-label/pricing/) pide a nuestro servicio de licencias el total de lo que eligió y abre su página de pago con esa cifra. Paga por transferencia bancaria a nuestra cuenta de Wise y escribe ahí la referencia de la transferencia.
2. **Llega el correo de la licencia.** Se envía cuando confirmamos la transferencia, con la clave de la licencia y su certificado. La página a la que vuelve después de pagar lee el pedido una sola vez y por sí misma no concede nada.
3. **Usted responde con su dominio y su marca.** El dominio sigue registrado a su nombre. Envíe los archivos de su logotipo y sus colores en la misma respuesta.
4. **Hacemos la instalación.** Conectamos el dominio, configuramos su certificado, aplicamos la marca y le enviamos la dirección cuando responde.

No se promete ningún plazo para el paso 4: depende del DNS de su dominio y de que lleguen los archivos de la marca.

## La mitad del trabajo que hace el laboratorio {/* #the-laboratorys-half-of-the-work */}

Cuando la dirección responde, es un LabFlow vacío. Hay cuatro cosas que solo puede poner su laboratorio, en el orden en que dependen unas de otras:

| Primera semana | Por qué va aquí |
|---|---|
| [Crear el laboratorio](../getting-started/create-or-join-a-laboratory.md): nombre, localidad, áreas, zona horaria | Todos los demás registros pertenecen a un laboratorio, y las áreas que marque son aquellas en las que después concede permiso para emitir |
| [Registrar el catálogo de pruebas](../user-guide/test-catalogue.md) y sus [intervalos de referencia](../user-guide/panels-and-reference-ranges.md) | Los dos llegan vacíos a propósito. Los intervalos tienen que ser los que usted verificó para sus propios métodos |
| [Agregar materiales de control](../user-guide/quality-control.md), con una media y una desviación estándar de al menos veinte corridas | Hasta que un material tenga esas cifras, no hay nada con qué juzgar una corrida de control |
| [Invitar al personal](../user-guide/users-and-access.md) y decir quién puede emitir qué | Una invitación va a una dirección de Google, así que reúnalas primero |

Después registre un paciente de prueba, solicite una prueba y llévela hasta un [resultado emitido](../user-guide/result-review-and-release.md) con su propia marca, antes de que llegue una muestra real.

## Lo que conviene resolver antes de pagar {/* #things-worth-settling-before-you-pay */}

- **Quién tiene el acceso al dominio.** Conectar su dirección implica agregar un registro DNS, y es el paso que más a menudo se queda esperando a alguien.
- **Si su personal tiene cuentas de Google.** LabFlow no guarda contraseñas, ni en una instalación con licencia ni en la nuestra.
- **Qué pasa con los resultados anteriores.** No se importa nada, así que su sistema anterior tiene que seguir siendo legible.

## Qué sirve la instalación {/* #what-the-deployment-serves */}

Cada instalación con licencia sirve su archivo de licencia en `/.well-known/labflow-white-label-license.json` y, junto a él, su certificado en PDF. Los dos los agregamos nosotros al instalar; usted no tiene que hacerlo. Cualquiera puede comprobarlos en la [página de verificación](https://labflow.aoneahsan.com/verify-license/).
