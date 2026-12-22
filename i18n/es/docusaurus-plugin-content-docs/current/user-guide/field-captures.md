---
sidebar_position: 23
slug: /user-guide/field-captures
title: Capturas en campo y conciliación
description: "La pantalla de conciliación de LabFlow: un dato que falta y uno que se contradice son hallazgos distintos, nada se resuelve solo y elegir un registro no edita ninguno."
keywords:
  - conciliación de muestras
  - cadena de custodia
  - hora de la toma
  - captura desde un dispositivo móvil
  - integridad de los datos clínicos
image: /img/labflow-social-card.png
---

# Capturas en campo y conciliación

## Donde dos registros no coinciden {/* #where-two-records-disagree */}

**`/samples/field-captures`**: lo que registró el dispositivo de quien tomó la muestra frente a lo que
tiene el laboratorio, campo por campo.

Las muestras tomadas fuera del laboratorio llegan con un registro hecho en un dispositivo móvil. La
mayor parte coincide. Esta página es para la que no.

## Que falte y que difiera no son el mismo hallazgo {/* #absent-and-different-are-not-the-same-finding */}

Un campo que el dispositivo nunca recogió es un **hueco** en el registro. Un campo que los dos lados
registraron distinto es una **contradicción**, y solo uno puede ser cierto. Juntarlos en un único recuento de
“diferencias” ocultaría cuál de los dos tiene delante, y piden acciones opuestas.

Por eso hay tres veredictos y nunca dos: coincide, difiere y está en un solo lado.

El ayuno es el caso más claro. El laboratorio no tiene manera de averiguar después si alguien había comido,
así que su lado de esa fila está vacío por naturaleza, y el teléfono lo pregunta una vez, en la puerta,
antes de llenar el tubo. Si nadie preguntó, el dispositivo lo dice: **“no se preguntó” no es “no”**, y
registrar un No que nunca se obtuvo sería poner un hecho clínico en un registro por la sola fuerza de un
valor predeterminado.

## Nada se resuelve solo {/* #nothing-resolves-itself */}

No hay un “aceptar todo”, no gana la última escritura y no se prefiere automáticamente la copia del
laboratorio.

En cada diferencia, una persona elige qué registro es el cierto y queda registrado que lo eligió, porque la
hora de la toma, quién la hizo y el ayuno son datos clínicos, y de una fusión que nadie firmó no responde
nadie.

## Por qué importan veintisiete minutos {/* #why-twenty-seven-minutes-matters */}

La hora de la toma determina todas las ventanas de estabilidad y todos los controles delta. Veintisiete minutos pueden ser la diferencia entre un potasio en suero dentro de su ventana y uno
fuera de ella, y el control delta del resultado siguiente usa un intervalo calculado a partir de ese campo.

No es un problema de formato, y nunca se resuelve tomando automáticamente el valor más tardío.

## Decidir no cambia nada salvo la respuesta {/* #deciding-changes-nothing-except-the-answer */}

Al pulsar un lado se registra una **decisión**. No se edita ninguno de los dos registros.

El relato del dispositivo queda exactamente como el dispositivo lo escribió. A la cadena de custodia del
laboratorio solo se sigue agregando, como debe ser: lo que se pregunta cuando se discute un resultado no es
“dónde está”, sino “dónde ha estado y quién lo tuvo”. Lo que cambia es que ahora el valor efectivo tiene una
respuesta y un nombre al lado, y eso es lo que leen las ventanas de estabilidad y los controles delta del
laboratorio.

Si cambia de opinión, la nueva decisión reemplaza a la anterior en lugar de sumarse a ella. Con dos filas
contradictorias, nadie podría decir qué se decidió.

La mayoría de estos registros empieza como una [visita a domicilio](./home-collection.md), y el lado con el que se comparan es la [ficha de la muestra](./specimens.md). Las preguntas que quiera ver respondidas siempre se hacen mejor con [un formulario](./forms.md).
