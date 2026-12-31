---
sidebar_position: 2
slug: /user-guide/patients
sidebar_label: "Pacientes"
title: "Fichas de pacientes, números de historia clínica y fusión de duplicados"
description: "La ficha de paciente en LabFlow: búsqueda, los campos que deciden un intervalo de referencia, números por laboratorio, alertas y cómo fusionar un duplicado."
keywords:
  - ficha de paciente
  - número de historia clínica
  - asignación del N.º HC
  - fusión de pacientes
  - gestión de pacientes en un LIMS
image: /img/labflow-social-card.png
---

# Pacientes

**`/patients`** enumera los pacientes del laboratorio. **`/patients/:patientId`** es una ficha, y **`/patients/:patientId/edit`** es el formulario que hay detrás.

Un paciente es una **persona, no una visita**. Una sola ficha lleva todas las solicitudes que ha tenido.

## Encontrar un paciente {/* #finding-a-patient */}

El cuadro de búsqueda escribe en la dirección lo que usted teclea (`?q=`), para que una búsqueda se pueda compartir, guardar en marcadores y volver a abrir donde la dejó.

El identificador que aparece en la dirección es interno. **Es el único que aparece en una URL de LabFlow, y es seguro ahí porque fuera de esta base de datos no significa nada**: no es un nombre, ni un número de historia clínica, ni un número nacional.

## El número de historia clínica {/* #the-medical-record-number */}

La asignación del número (N.º HC) es una **elección de cada laboratorio**, guardada en su propia configuración:

- **Automática**: deje el campo en blanco y LabFlow asigna uno. El formulario lo dice solo cuando la asignación automática está activa en este laboratorio, porque una promesa que no se cumple es peor que ninguna.
- **Escrita**: lo introduce usted. Un número que viene del sistema de información de un hospital se escribe aquí para que los dos sistemas coincidan.

Cambiar un N.º HC **cambia la etiqueta de todas las muestras futuras y no la de las ya impresas**. Las etiquetas que ya están en los tubos quedan como se imprimieron.

## El número nacional de salud {/* #the-national-health-number */}

El número que el sistema del propio hospital usa para el paciente se escribe en la página de edición de la ficha. Es opcional, de 32 caracteres como máximo, y **un número corresponde a un solo paciente dentro de un laboratorio**: si ya está en otra ficha se rechaza, sin decir de quién es. Cada cambio (agregado, modificado, borrado) se escribe en el historial de la ficha; el historial dice que cambió, no cuál era.

## Los campos que hacen trabajo clínico {/* #the-fields-that-do-clinical-work */}

La mayor parte de la ficha son datos demográficos. El resto del sistema lee cuatro campos:

| Campo | Quién lo lee |
|---|---|
| **Fecha de nacimiento** | Determina la banda de edad de la que se lee cada intervalo de referencia. La edad se deduce de ella, nunca se escribe |
| **Sexo** | Se usa solo para determinar los intervalos de referencia |
| **Embarazo** | Reemplaza la banda de edad mientras está indicado: la TSH, la creatinina y la hemoglobina tienen intervalos distintos según el trimestre |
| **Profesional clínico solicitante** | Nombre y consultorio. Es a quien llega un informe emitido y a quien se escala un resultado crítico, y por eso no basta una inicial y un apellido |

El servicio y la cama son texto libre, porque la lista cambia según la sede y una fija queda anticuada la primera vez que cambia el nombre de un servicio. En blanco para un paciente ambulatorio; **el valor honesto es el blanco, no un guion**.

Los datos de contacto del paciente son para el paciente. **Nunca se usan para enviar un resultado**: un resultado va a un profesional clínico.

**Enviar un SMS** y **Enviar por WhatsApp** abren su propia aplicación de mensajes con un mensaje breve ya escrito. Usted lo lee y usted lo envía; LabFlow no envía nada. El mensaje **no lleva ningún resultado, ni el nombre de una prueba, ni el del laboratorio**. WhatsApp funciona también desde un ordenador. El enlace no aparece cuando no se puede saber de qué país es el número.

## Madre, padre o tutor {/* #a-parent-or-guardian */}

Cuando un paciente es menor de 18 años, la recepción, el gerente del laboratorio o el propietario pueden pulsar **Añadir madre, padre o tutor** en el resumen del paciente. Compruebe antes el documento de esa persona: la página le pide que confirme que lo hizo y guarda su nombre. El tutor lee desde su propia cuenta los informes que su laboratorio ha emitido. El acceso **termina por sí solo el día en que el menor cumple 18 años**, y usted puede detenerlo antes.

## De otros laboratorios {/* #from-other-laboratories */}

Cuando un paciente tiene resultados en otro laboratorio que usa LabFlow, usted puede pedir leerlos. **Pedir con un ID de LabFlow**, en el registro del paciente, recibe el ID que le muestra el paciente, escrito o leído con un lector de mano, y un motivo. Pueden enviarlo la recepción, el gerente del laboratorio o el propietario, hasta cincuenta al día. No se le dice si un ID pertenece a alguien ni si el paciente se negó. Una solicitud sin respuesta termina a los siete días.

Si el paciente acepta, los técnicos, técnicos sénior, patólogos, gerentes del laboratorio y el propietario pueden abrir los informes emitidos de las secciones que eligió. Cada uno nombra el laboratorio que lo hizo y conserva sus intervalos de referencia. **Estos valores no entran en sus propios resultados, y no se calcula ninguna diferencia con ellos.** Cada apertura queda anotada y el paciente la ve. Si LabFlow avisa de que el nombre o la fecha de nacimiento no coinciden, compruebe que es la misma persona antes de basarse en un informe. **Quitar de esta ficha** termina el acceso desde su lado.

## Alertas del paciente {/* #patient-alerts */}

Una alerta es una línea que se lee de un vistazo, con un tono: advertencia o error. Registra **quién la agregó y qué cambia**, porque eso evita que el siguiente lector la borre cuando no puede saber si todavía vale.

## Fusionar un duplicado {/* #merging-a-duplicate */}

A veces hay dos fichas para una misma persona. La fusión pide cuál **permanece**; la otra pasa a ser su duplicado.

La nota de la fusión se **conserva para siempre en las dos fichas**, y el formulario aconseja escribir *qué comprobó*, no *que comprobó*. Ninguna de las dos se elimina: una ficha fusionada se puede seguir consultando, porque un resultado registrado en ella tiene que seguir apuntando a una fila que existe.

Con la ficha hecha, la página siguiente es [solicitar una prueba para ese paciente](./orders.md). Las preguntas de admisión se preparan en [los formularios que diseña su laboratorio](./forms.md), y lo que ve el propio paciente es [el portal del paciente](./patient-portal.md).
