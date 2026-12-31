---
slug: /user-guide/patient-portal
title: El portal del paciente
description: "Qué ve un paciente en LabFlow: resultados con palabras sencillas, su historial, informes y versiones, facturas, compartir y detener el acceso, y enlaces a un informe."
keywords:
  - portal del paciente
  - portal de resultados de laboratorio
  - compartir resultados de laboratorio
  - factura del paciente
  - descarga HL7 v2
  - descarga FHIR R4
image: /img/labflow-social-card.png
---

# El portal del paciente

El portal es un espacio aparte para los pacientes, en **`/portal`**. Muestra los resultados que un laboratorio le ha emitido, de todos los laboratorios que ha usado, y nada que un laboratorio no haya emitido. No es una membresía de laboratorio: una cuenta de paciente no puede ver una lista de trabajo, una muestra ni la ficha de nadie más.

El laboratorio conecta su cuenta con su ficha de paciente. Hasta que un laboratorio emite algo, el portal lo dice claramente: *“Ningún laboratorio ha compartido un resultado con usted.”*

## Las páginas {/* #the-pages */}

| Dirección | Qué muestra |
|---|---|
| `/portal` | Los resultados que llegaron hace poco, cada uno con una lectura de una línea y lo que sucede después |
| `/portal/history` | *“Todo, con lo más antiguo al final.”* Cada resultado y cada mensaje, de todos los laboratorios, en una lista de la que no se quita nada. Filtros: Todo, Resultados, Mensajes |
| `/portal/notifications` | Mensajes sobre sus resultados y visitas |
| `/portal/reports/:reportId` | Un informe, con sus versiones y sus notas |
| `/portal/results/:resultId` | Una prueba a lo largo del tiempo, de todos los laboratorios que la midieron |
| `/portal/invoices/:invoiceId` | Una factura y cómo se salda |
| `/portal/orders/:orderId` · `/portal/home-collections/:collectionId` | Una solicitud, o una visita a domicilio reservada |
| `/portal/shares` | Quién puede leer sus resultados, y el enlace a un solo informe |
| `/portal/people` · `/portal/people/:accessId` | Las personas que le dejan leer sus resultados, y el registro de una de ellas |
| `/portal/id` · `/portal/requests/:requestId` · `/portal/shares/:shareId` | Su ID de LabFlow, un laboratorio que pide acceso y lo que puede leer un laboratorio |
| `/portal/profile` | *“Qué tenemos sobre usted y quién lo puso ahí.”* |

## Resultados con palabras sencillas {/* #results-in-plain-words */}

La tarjeta de un resultado dice si cada número está dentro o fuera del intervalo habitual, y nada más. **No es un diagnóstico.** El portal dice que *“un resultado fuera del intervalo habitual no es automáticamente un problema”*, y a propósito no le dice qué significa un número para usted: el médico que pidió la prueba conoce su historia y puede hacerlo.

“Qué sucede después” se construye con lo que el registro contiene de verdad. Cuando la solicitud nombra a un profesional clínico con una relación aceptada con el laboratorio, la página dice que su médico tiene el resultado. Cuando no, dice quién solicitó la prueba y que *“el laboratorio no envía resultados a nadie más en su nombre.”*

## Los informes y sus versiones {/* #reports-and-their-versions */}

Un informe es una copia fija de resultados emitidos que reúne el laboratorio. Nunca se edita:

- Un informe corregido es una **versión nueva**. La anterior se conserva exactamente como estaba, y la página le dice qué versión está leyendo y si hay una más reciente.
- A las **preguntas y notas** que hay bajo un informe solo se agrega. Nada de lo que se escribe ahí se edita ni se elimina.
- **PDF para leer o imprimir** es el informe como documento de verdad: el laboratorio, su nombre, cada valor con su unidad, su rango y su marca, y la versión. El personal del laboratorio imprime el mismo archivo, así que no pueden diferir.
- **Descargar** entrega el informe como **mensaje HL7 v2** o como **paquete FHIR R4**: *“archivos para que los lea otro sistema. No hay conexión en tiempo real, así que no se envía nada a ningún lugar a menos que usted mismo envíe el archivo.”* Vea [HL7 v2 y FHIR como archivos](./interoperability.md#hl7-v2-and-fhir-r4-as-files).

## Una prueba a lo largo del tiempo {/* #one-test-over-time */}

En un informe, elija el nombre de una prueba. **`/portal/results/:resultId`** dibuja en una línea todos los resultados emitidos de esa prueba, con el rango habitual detrás, dice cuánto ha cambiado el más reciente desde la vez anterior y los enumera todos en una tabla.

Los resultados en otra unidad, o escritos con palabras, aparecen solo en la tabla. **La línea nunca une dos unidades.** Como el resto del portal, la página dice qué ha cambiado y no qué significa.

## El código de un informe impreso {/* #the-code-on-a-printed-report */}

El PDF lleva un código QR y un código corto de doce caracteres. Quien tenga el papel puede escanearlo, o escribir el código en [labflow.aoneahsan.com/check](https://labflow.aoneahsan.com/check/), sin iniciar sesión. La página responde con el laboratorio, el número, la versión y la fecha del informe, y si una versión más reciente lo ha sustituido.

**Nunca muestra de quién es el informe, qué se analizó ni qué se encontró.** Un código mal escrito se distingue de uno que nunca se emitió, para que sepa cuándo volver a leerlo.

## Facturas, sin proceso de pago {/* #invoices-without-a-checkout */}

La página de una factura muestra qué incluye y de quién es. **En el portal no se puede comprar nada.** La página de pago (`/portal/invoices/:invoiceId/pay`) le permite decirle al laboratorio que tiene la intención de pagar; en palabras del propio producto, *“no acepta tarjetas, no es un proceso de pago, y pulsar el botón no mueve dinero.”* La factura sigue sin pagar hasta que el laboratorio registra el pago.

## Compartir, y dejar de hacerlo {/* #sharing-and-stopping-it */}

**`/portal/shares`** enumera a todos los que pueden leer sus resultados. Detener el acceso de alguien es inmediato, no exige un motivo y no se le avisa. La página es franca sobre el límite: detener el acceso *“no puede hacer que olvide lo que ya leyó.”*

**Un laboratorio nunca puede ver esta lista**, así que no puede saber que usted también usa otro.

**Devolver el acceso.** Un profesional clínico al que detuvo sigue en la página, marcado con el día en que lo hizo y con **Devolver el acceso**. Vale de inmediato, y la confirmación ofrece **Deshacer**. Si ya no trabaja con el laboratorio que hizo sus pruebas, la página lo dice en lugar de ofrecer el botón. Un enlace a un informe no se puede devolver; cree uno nuevo.

**Enlace a un solo informe.** Para mostrarle un informe a alguien que no está en la lista, cree un enlace para ese informe. Se abre en `/portal/shared/:token`, no pide iniciar sesión, muestra ese informe con todas sus pruebas y nada más, y **deja de funcionar solo a los siete días**. Puede detenerlo antes. Un enlace no es un inicio de sesión: cualquiera que lo tenga puede abrir ese único informe, así que envíelo como enviaría algo privado.

## Alguien de su confianza {/* #somebody-you-trust */}

En `/portal/shares`, **Añadir a alguien** permite que un familiar o un cuidador lea su registro desde su propia cuenta. Usted elige **Sus resultados** o **Sus resultados y citas**. Recibe por correo un enlace que funciona 14 días, e inicia sesión con la cuenta de Google de esa dirección. El correo no lleva información de salud.

Lee sus informes emitidos, el PDF y cada prueba a lo largo del tiempo, y **no puede cambiar nada**. Usted ve cuándo abrió su registro por última vez. Al detenerlo, el efecto es inmediato y no se le dice el motivo; **Devolver el acceso** lo deshace. Cinco personas pueden leer un registro al mismo tiempo.

Quien lee por otra persona la encuentra en **Personas a su cargo** (`/portal/people`). Cada página dice de quién es el registro abierto.

## Su ID de LabFlow {/* #your-labflow-id */}

**Su ID de LabFlow** (`/portal/id`) tiene doce letras y números, y también aparece como un cuadrado para escanear. Muéstrelo en la recepción de un laboratorio al que no haya ido antes. Por sí solo no abre nada: el laboratorio solo puede pedir acceso. Usted recibe entonces un correo sin información de salud, y la solicitud espera en su resumen. Si alguien tiene su ID y no debería, **Pedir un ID nuevo** lo sustituye de inmediato.

La solicitud muestra qué laboratorio pide acceso y por qué. Elija las secciones que puede leer, por ejemplo solo hematología, y pulse **Compartir estas**, o pulse **Rechazar**. Al laboratorio no se le comunica el rechazo, y una solicitud sin respuesta termina a los siete días. Si acepta, las personas que trabajan allí con resultados ven su nombre, su fecha de nacimiento y los informes que otros laboratorios le han emitido en esas secciones. **No pueden cambiar nada.**

En **Quién puede ver esto** (`/portal/shares`) puede abrir ese laboratorio para cambiar las secciones o detener el acceso, con efecto inmediato. **Quién abrió qué** muestra las aperturas: la fecha, las pruebas y la función de la persona, no su nombre.

## Sus datos {/* #your-details */}

`/portal/profile` separa lo que usted mismo puede cambiar (el nombre con el que se le contacta, un teléfono, el idioma de los mensajes, si se le avisa cuando un resultado está listo) de lo que solo un laboratorio puede corregir, porque forma parte de una historia clínica. Las ofertas de laboratorios cercanos están **apagadas, a menos que usted las active**.

## Su opinión después de una visita {/* #feedback-after-a-visit */}

Un laboratorio puede pedirle su opinión con un enlace a `/feedback/:token`. Esa página no inicia la sesión de nadie ni muestra ningún resultado. Los comentarios los lee el equipo de calidad del laboratorio y ningún programa los puntúa. *“Nadie responde a este cuadro, y nada de aquí llega a un profesional clínico.”*

**Relacionado:** [Avisos por correo](./email-notifications.md) · [Portal clínico](./clinician-portal.md)
