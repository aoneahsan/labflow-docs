---
sidebar_position: 20
slug: /user-guide/documents-and-workflow
title: Documentos, procedimientos (SOP) y reglas de flujo de trabajo
description: "La biblioteca de documentos de LabFlow, los documentos controlados con versiones y firma, y el creador de flujos, donde nada puede emitir un resultado."
keywords:
  - biblioteca de documentos
  - biblioteca de SOP
  - documento controlado
  - conservación de documentos
  - automatización del flujo de trabajo
  - validación automática
image: /img/labflow-social-card.png
---

# Documentos, procedimientos (SOP) y reglas de flujo de trabajo

## La biblioteca es un solo registro que se lee de tres maneras {/* #the-library-is-one-register-read-three-ways */}

**`/files`**: todo lo que el laboratorio guarda y no es un resultado: documentos controlados,
solicitudes escaneadas e informes emitidos, en un árbol que se recorre con el teclado. **Informes
emitidos** enumera, por mes, cada informe que cerró alguien con permiso para emitir; un miembro ve los
informes que él mismo podría abrir.

Ese mismo registro de documentos controlados lo lee `/compliance/documents`, que pregunta si un
documento está dentro de su plazo de revisión, y `/knowledgebase`, que pregunta qué dice. **Las mismas
filas, preguntas distintas**, así que las tres páginas nunca se contradicen sobre qué documentos existen.

Un documento vigente cuyo texto el producto todavía no guarda **no muestra tamaño**, en lugar de
omitirse. Que falte el contenido y que falte el documento son hechos distintos.

**La conservación es propia del documento, no de la cuenta del paciente.** Un paciente puede pedir que
se elimine su cuenta; el laboratorio sigue teniendo la obligación legal de conservar el informe emitido
y el registro de quién lo leyó. Un producto que entiende la eliminación como “quitarlo todo” incumple la
segunda obligación en silencio.

**Abrir un documento es una divulgación** y se registra con su autor. Por eso la vista previa no carga
sola cada archivo por el que pasa el cursor: generaría un registro de auditoría que nadie podría leer.

## A los procedimientos solo se agrega, y un borrador no está vigente {/* #the-sop-library-is-append-only-and-a-draft-is-not-in-force */}

**`/knowledgebase`**: los procedimientos, con sus versiones y su firma.

Una versión es **inmutable una vez publicada**. `published_at is null` es la definición completa de un
borrador, y editar un documento no cambia el que la gente está siguiendo.

> Si un procedimiento cambiara en cuanto alguien escribe en él, el documento que la gente sigue dependería
> de quién tiene un editor abierto.

Hay **un solo borrador por documento**, y eso se impone, no se supone: con dos borradores de la misma
versión siguiente, hechos por personas distintas, a un procedimiento publicado acaba faltándole un
criterio que alguien escribió y nadie incorporó.

## En el flujo de trabajo nada emite un resultado {/* #nothing-in-the-workflow-palette-releases-a-result */}

**`/workflow`**: reglas que el laboratorio aplica a su propio trabajo: un desencadenante, unas condiciones
y unas acciones, que se colocan con un clic y se reordenan con las teclas de flecha.

La paleta ofrece seis tipos de paso (desencadenante, condición, notificar, marcar para revisión, esperar
y escalar) y **no hay un séptimo**. La validación automática solo puede sugerir; aprueba una persona con
la facultad para hacerlo.

> Un editor de automatización que ofreciera “emitir el resultado” indicaría exactamente lo que un
> laboratorio regulado no puede hacer, y sería la opción de aspecto más natural de la lista.

Esto no se consigue quitando un botón de la pantalla. El tipo de paso de la propia base de datos tiene
esos seis valores y rechaza cualquier otro, así que un paso de emisión **no se puede guardar**, lo pida
quien lo pida.

**Marcar para revisión** es el equivalente honesto: pone en cola una decisión humana.

## El bloque de control de calidad es una barrera, no una regla {/* #the-qc-block-is-a-gate-not-a-rule */}

Aparece en la lista de reglas vigentes porque un responsable de calidad tiene que verlo, y **no lleva
pasos**, porque no se ejecuta aquí. Actúa directamente sobre el camino de los resultados.

> Un aviso se puede pasar por alto; una barrera, no.

Tratarlo como una regla corriente pondría un control de seguridad del paciente detrás de un botón de
pausa en la pantalla de un editor.
