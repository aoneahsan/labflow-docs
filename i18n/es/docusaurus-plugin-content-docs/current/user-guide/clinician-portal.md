---
slug: /user-guide/clinician-portal
title: El portal clínico
description: "El portal clínico de LabFlow: hacer solicitudes a los laboratorios que aceptaron su consultorio, leer resultados emitidos y confirmar la recepción de los críticos."
keywords:
  - portal clínico
  - solicitudes al laboratorio
  - confirmación de un resultado crítico
  - solicitud electrónica de laboratorio
  - portal para médicos que derivan
image: /img/labflow-social-card.png
---

# El portal clínico

El portal clínico está en **`/clinician`**. *“Esta es una página de lectura, no un laboratorio más pequeño.”* Un profesional clínico solicita y lee; nada de lo que hay aquí toca una muestra, una corrida ni una emisión.

**Una cuenta de profesional clínico no es una membresía de laboratorio.** Un mismo profesional puede tener relación con varios laboratorios, y cada uno concede o retira la suya.

## Las páginas {/* #the-pages */}

| Dirección | Para qué sirve |
|---|---|
| `/clinician` | Los resultados críticos que lo esperan, las solicitudes todavía en curso y los resultados que se le han emitido |
| `/clinician/orders/new` | Hacer una solicitud: *de aquí salen de verdad las solicitudes* |
| `/clinician/orders` · `/clinician/orders/:orderId` | Todo lo que ha solicitado y en qué punto está cada solicitud |
| `/clinician/patients` · `/clinician/patients/:patientId` | Las personas para las que ha hecho solicitudes: *“no es un registro de pacientes”* |
| `/clinician/results` · `/clinician/results/:resultId` | Los resultados emitidos, con el intervalo de referencia que se aplicaba cuando se produjo cada uno |
| `/clinician/critical-results` | Los resultados críticos que esperan su confirmación |
| `/clinician/test-catalog` | El catálogo de un laboratorio, solo de lectura, con el tiempo de entrega y si una prueba se deriva |
| `/clinician/profile` | Sus datos, y qué laboratorios aceptan sus solicitudes |

## Cómo lograr que un laboratorio acepte sus solicitudes {/* #getting-a-laboratory-to-accept-your-orders */}

Una solicitud necesita un laboratorio que haya aceptado su consultorio. Se pide con una petición en **`/requests/new`**, un laboratorio por petición, y se sigue en **`/my-requests`**. El laboratorio responde desde su lado (vea [La ficha de un laboratorio y Mi laboratorio](./listing-and-my-lab.md#requests)).

En `/clinician/profile`, *“sin preguntar” no es “rechazado”*: un laboratorio al que nunca preguntó no ha tomado ninguna decisión sobre usted. El laboratorio comprueba su número de registro profesional antes de aceptar la primera solicitud, y es obligatorio indicar un teléfono de contacto, porque es el número al que llama cuando vuelve un valor crítico.

## Hacer una solicitud {/* #placing-an-order */}

El formulario pregunta para quién es la solicitud, a qué laboratorio va, qué pruebas pide y por qué. El paciente se identifica con **un identificador opaco, nunca con un nombre, una fecha de nacimiento ni un número de historia clínica**, para que ningún dato que lo identifique llegue a una URL ni a un evento de análisis. Solo aparecen los laboratorios que aceptaron su consultorio. La pregunta clínica es texto libre que llega a una persona; no se procesa ni se usa para sugerir pruebas.

## La recepción de un crítico se confirma, no basta con mostrarlo {/* #critical-results-are-acknowledged-not-just-shown */}

*“Un resultado crítico que solo se ha mostrado no se ha comunicado.”* Confirmar la recepción en `/clinician/critical-results` registra quién lo vio y cuándo, y ese registro es lo que le dice al laboratorio que el resultado llegó a una persona. Leer un resultado y confirmar que se recibió son actos distintos. Los resultados confirmados siguen visibles durante siete días.

Si la página no se puede cargar, lo dice, y no muestra una cola vacía: el laboratorio también escala los resultados críticos por teléfono.

## Qué puede ver un profesional clínico {/* #what-a-clinician-can-see */}

Solo los registros en los que participa clínicamente: las solicitudes hechas por él o por su consultorio. Cualquier otro responde *“Este registro no le corresponde a usted.”* Los resultados corregidos muestran los dos valores: el que tenía y el que lo sustituyó.

**Relacionado:** [Revisión y emisión de resultados](./result-review-and-release.md) · [Portal del paciente](./patient-portal.md)
