---
sidebar_position: 21
slug: /user-guide/appointments-and-calendar
title: Citas y calendario
description: "La agenda y el calendario de LabFlow: por qué las citas atrasadas tienen su propio grupo, por qué los turnos se calculan al pedirlos y por qué llegar no es lo mismo que ser atendido."
keywords:
  - citas de laboratorio
  - reserva para extracción de sangre
  - calendario de citas
  - plantilla de disponibilidad
  - reserva de turnos
image: /img/labflow-social-card.png
---

# Citas y calendario

## Las atrasadas tienen su propio grupo {/* #overdue-is-its-own-bucket-not-a-sort-order */}

**`/appointments`**: todas las reservas, en cuatro grupos: atrasadas, hoy, próximas y pasadas.

Una cita cuya hora ya pasó sin que nadie la marcara como atendida, cancelada o perdida no es
“una próxima más antigua”. Es una decisión que alguien debe. Mezclada en una lista por fecha, se
pierde al final, y así una ausencia se convierte en un hueco sin explicación en la ficha del paciente.

El grupo se calcula en la base de datos, en la zona horaria de su laboratorio y con el reloj de la
base de datos. Un navegador que lo dedujera por su cuenta tendría una segunda definición de “hoy”, y
las dos se contradicen a medianoche para cualquiera que no esté donde está el servidor.

## Cada cambio es una fila, y uno de ellos no mueve nada {/* #every-transition-is-a-row-and-one-of-them-moves-nothing */}

Un estado nunca se sobrescribe. Confirmar una reserva, registrar la llegada de alguien, empezar,
completar, cancelar o marcar una ausencia agregan cada uno una fila, porque tarde o temprano alguien
pregunta *“¿cuándo pasó esto a ser una ausencia, y quién lo decidió?”*

**Registrar la llegada y empezar son dos hechos distintos.** Presentarse en el mostrador y pasar a
la toma ocurren con minutos de diferencia, y por lo general intervienen personas distintas. Por eso la
llegada se registra con su autor y no mueve nada: la reserva sigue programada hasta que alguien la
empieza. Un vocabulario que uniera las dos perdería justo la que registra la recepción.

Solo se ofrecen los cambios que tienen sentido. Una cita completada no muestra ningún control, ni
siquiera uno en gris, y la base de datos rechaza de todos modos un cambio imposible, porque el cuidado
de la página es una cortesía y no una barrera.

## Un turno se calcula, nunca se guarda {/* #a-slot-is-computed-never-stored */}

**`/calendar`**: el mes en una cuadrícula, con una vista de semana y otra de día.

LabFlow guarda una plantilla semanal de apertura y excepciones con fecha. Los turnos libres se calculan
cuando usted los pide: se despliega la plantilla, se restan las excepciones, se resta lo que ya está
reservado y se quita lo que ya empezó.

Una tabla de turnos hechos de antemano habría que generarla hacia adelante para siempre, rehacerla cada
vez que cambia su horario y conciliarla con reservas que ya apuntan a las filas viejas. Nadie debería
tener que pensar en ese trabajo, así que LabFlow no lo crea.

## Siete columnas en todos los anchos {/* #seven-columns-at-every-width */}

Reducir un mes a una columna produce una lista, no un calendario. Cuando una pantalla estrecha necesita
una lista, recibe la **vista de día**, que es otra vista y así lo dice. La cuadrícula del mes se desplaza
hacia los lados. Una cuadrícula que se convierte en otra cosa sin avisar es lo que hace que la gente deje
de confiar en un control.

## Dos personas, una silla {/* #two-people-one-chair */}

Dos recepcionistas pueden elegir el mismo turno en el mismo segundo. La reserva se resuelve dentro de una
transacción, así que exactamente una lo consigue y a la otra se le avisa de inmediato y se le ofrece el
siguiente. Validar en el navegador es una cortesía; nunca es lo que impide una reserva doble.
