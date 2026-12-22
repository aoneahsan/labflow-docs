---
sidebar_position: 22
slug: /user-guide/home-collection
title: Visitas a domicilio, rutas y el teléfono
description: "La toma a domicilio en LabFlow: una visita sin éxito no es una cancelada, la dirección está en un solo dispositivo y la pantalla del flebotomista funciona sin señal."
keywords:
  - toma de muestras a domicilio
  - toma de muestras desde el teléfono
  - optimización de rutas
  - captura de datos sin conexión
  - privacidad de la dirección del paciente
image: /img/labflow-social-card.png
---

# Visitas a domicilio, rutas y el teléfono

## Sin éxito no es cancelada {/* #unsuccessful-is-not-cancelled */}

**`/home-collection`**: todas las visitas y la etapa en que está cada una.

Una visita **cancelada** se suspendió antes de que nadie saliera. Una **sin éxito** significa que un
flebotomista fue y volvió sin muestra: no había nadie en casa, la persona se negó o la extracción falló.
La solución es otra visita, y alguien tiene que acordarla. Reducir las dos a “no hecha” pierde el único
dato que genera trabajo.

Hay nueve estados en un solo vocabulario, y el portal del paciente muestra palabras más amables sobre los
mismos valores, en lugar de llevar un segundo modelo que se vaya desajustando.

## La dirección está en un solo dispositivo y en ningún otro lugar {/* #the-address-is-on-one-device-and-nowhere-else */}

Es el único dato que identifica directamente dónde vive alguien que guarda LabFlow, y se trata como tal.

Se guarda en la **visita**, nunca en la ficha del paciente. No aparece nunca en una lista, ni en una
dirección web, ni en la propia página de la visita: a un gerente que revisa una lista de trabajo no le hace
falta, y cada pantalla que la muestra es otro lugar por donde puede filtrarse.

La única manera de leerla es desde el teléfono del flebotomista **asignado a esa visita**, y solo mientras
la visita está de verdad en curso. No puede su colega del otro turno. No puede el gerente, que ve todo lo
demás de la reserva. **Cada lectura que se completa queda registrada**, así que un gerente ve *que* se leyó
la dirección, y cuántas veces, sin ver nunca la dirección misma.

## La página de rutas muestra cuánto, nunca dónde {/* #the-routes-page-shows-how-far-never-where */}

**`/home-collection/routes`**: los recorridos del día como una lista ordenada de paradas, con un esquema al
lado.

La lista es la especificación; el esquema es la ilustración. Muestra la forma del recorrido (cuántas
paradas, cuáles están hechas, en qué orden) y, si alguna vez no coinciden, la que vale es la lista.

**A propósito, no es un mapa de dónde vive la gente.** Un marcador en una calle es una dirección con otra
forma, y esta es la página de un gerente. Las distancias y los tiempos que ve los mide el dispositivo del
propio flebotomista, que ya tiene las direcciones de manera legítima; el gerente recibe los números sin los
lugares.

## El optimizador propone; una persona acepta {/* #the-optimiser-proposes-a-person-accepts */}

No puede ver que el paciente de las 10:00 tiene diálisis a las 11. Por eso un orden que ahorra nueve minutos
es una sugerencia que muestra su razonamiento, nunca un cambio que le ocurre a la mañana de alguien mientras
conduce.

Cuando no hay nada que valga la pena proponer, los botones **desaparecen**, en lugar de quedar en gris. Un
“Aceptar el nuevo orden” desactivado da a entender que hay una propuesta. Rechazar una sugerencia también se
registra: la sugerencia sigue visible, porque el motivo para rechazarla quizá no valga mañana.

## El teléfono funciona sin señal {/* #the-phone-works-with-no-signal */}

**`/home-collection/mobile-capture`**: una parada a la vez, con una mano, pensada para 320 a 390 píxeles y no
para un escritorio. Es la única pantalla de LabFlow hecha así, y por eso las acciones son botones de todo el
ancho en la parte de abajo, al alcance del pulgar.

**Estar sin conexión es lo normal, no el error.** Un flebotomista en una escalera no tiene señal y sigue
trabajando. Cada pulsación se escribe primero en el dispositivo y se sincroniza después, así que el aviso
habla de una *cola* y no de una falla, y nada de la pantalla se desactiva porque no haya red.

Cada evento en cola lleva **la hora en que ocurrió de verdad**, no la hora en que se sube: una parada
registrada a las 08:41 y sincronizada a las 09:20 consta como 08:41. Pulsar dos veces el mismo botón registra
un solo evento, y una sincronización que se interrumpe y se repite no escribe nada de más.

La cola está a la vista, a propósito. Es la diferencia entre confiar en el dispositivo y rehacer trabajo al
final del turno porque nadie sabía si las tres últimas paradas se habían guardado.

Lo que el flebotomista registra en el teléfono se describe en [capturas en campo](./field-captures.md), y la propia aplicación en [la página de Android](../getting-started/android-app.md). Después, el tubo se une a los demás en el [registro de muestras](./accessioning.md).
