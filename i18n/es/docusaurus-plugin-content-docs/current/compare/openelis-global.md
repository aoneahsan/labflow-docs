---
slug: /compare/openelis-global
title: "Cambiar de OpenELIS Global a LabFlow"
description: "Cambiar de OpenELIS Global a LabFlow: qué se lleva y qué no, con sus precios y sus funciones según sus propias páginas al 20 de diciembre de 2026."
keywords:
  - alternativa a OpenELIS Global
  - cambiar de OpenELIS Global
  - LabFlow comparado con OpenELIS Global
image: /img/labflow-social-card.png
last_update:
  date: 2026-12-20
---

# Cambiar de OpenELIS Global a LabFlow

Un sistema de información de laboratorio de código abierto, basado en FHIR y con licencia pública de Mozilla, que instalan ministerios e implementadores desde un solo centro hasta redes nacionales. **Última comprobación: 20 de diciembre de 2026.** <a href="https://openelis-global.org" target="_blank" rel="noopener noreferrer nofollow">Compruebe OpenELIS Global por su cuenta</a>: si una página dice algo más reciente que esta, la correcta es aquella.

La comparación una al lado de la otra, con los límites del propio LabFlow, está [en el sitio de LabFlow](https://labflow.aoneahsan.com/compare/openelis-global/). Esta página trata de cómo hacer el cambio.

## Antes de cambiar {/* #before-you-move */}

- Elija OpenELIS Global si es un ministerio, una red de salud pública o un implementador con personal técnico, y el objetivo es un sistema basado en FHIR sin costo de licencia en muchos centros.
- Elija LabFlow si es un solo laboratorio sin equipo de implementación, quiere incluidos el alojamiento, un portal del paciente y una ficha en el directorio, y puede aceptar HL7 y FHIR como archivos y no como una conexión en tiempo real.

Lo que dejaría de tener, según las propias páginas de OpenELIS Global:

- Código abierto.

## El cambio, paso a paso {/* #the-move-step-by-step */}

1. **Primero saque sus datos de OpenELIS Global.** OpenELIS Global es de código abierto y lo administra usted, así que la copia de su base de datos ya es suya. Guárdela: LabFlow no lee nada de ella directamente.
2. **[Cree una cuenta](../getting-started/quick-start.md).** Se entra con Google, y no hay ninguna contraseña que definir.
3. **[Configure el laboratorio](../getting-started/create-or-join-a-laboratory.md).** Cinco pasos, que incluyen su nombre, sus áreas y su zona horaria.
4. **[Arme el catálogo de pruebas](../user-guide/test-catalogue.md)** y después los [perfiles e intervalos de referencia](../user-guide/panels-and-reference-ranges.md). Se escriben a mano. No hay importación masiva.
5. **[Invite a su personal](../user-guide/users-and-access.md)** y dé un rol a cada persona.
6. **[Agregue pacientes](../user-guide/patients.md)** a medida que lleguen. No hay importación masiva de pacientes ni de resultados anteriores, así que su sistema anterior sigue siendo el archivo de lo que hubo antes.
7. **[Reciba solicitudes](../user-guide/orders.md).** Un sistema que envía mensajes de solicitud HL7 v2 puede entregarlos uno por uno como archivos, y cada uno se convierte en un borrador de solicitud, como explica [interoperabilidad](../user-guide/interoperability.md). No hay una conexión en tiempo real.
8. **[Registre](../user-guide/result-entry.md) y [emita](../user-guide/result-review-and-release.md) un resultado** con una muestra real antes de pasar el puesto de trabajo al sistema nuevo, y use los dos en paralelo hasta que confíe en él.

## Pregunte quién más depende de sus datos {/* #ask-who-else-depends-on-your-data */}

Una instalación de OpenELIS Global suele ser una entre muchas. Un ministerio, un programa o un laboratorio de referencia pueden estar leyendo de ella por FHIR, y LabFlow cortará eso, porque solo [escribe FHIR como archivo](../user-guide/interoperability.md) cuando alguien lo pide. Averigüe quién recibe esos datos antes de fijar una fecha. Si con su instalación se elabora un informe nacional, la decisión de cambiar no es solo suya.

Un laboratorio privado que lo usa por su cuenta lo tiene más fácil. Haga una copia de seguridad, mantenga legible la instalación anterior y empiece en LabFlow con pacientes nuevos un lunes que elija. LabFlow no presenta nada ante una autoridad de salud pública; sus [páginas de salud poblacional](../user-guide/research-population-telemedicine.md) cuentan y ahí terminan, así que la notificación obligatoria sigue siendo un trabajo manual.

## Precios de OpenELIS Global {/* #openelis-globals-prices */}

Tal como los indicaban sus propias páginas el 20 de diciembre de 2026, sin conversión de moneda. Los de LabFlow están en la [página de precios](https://labflow.aoneahsan.com/pricing/).

| Plan | Precio | Lo que dice la página | Fuente |
|---|---|---|---|
| OpenELIS Global | Gratis | Sin costo de licencia; código abierto (MPL); el alojamiento y la implementación corren por su cuenta | <a href="https://openelis-global.org/" target="_blank" rel="noopener noreferrer nofollow">Fuente</a> |


## Qué dice hacer cada uno {/* #what-each-one-says-it-does */}

“No se indica en las páginas que consultamos” no es un no. Pregunte a OpenELIS Global. La columna de LabFlow enumera solo lo que ya está disponible.

| Lo que buscamos | OpenELIS Global | LabFlow |
|---|---|---|
| Un precio en la página pública | Sí (<a href="https://openelis-global.org/" target="_blank" rel="noopener noreferrer nofollow">fuente</a>) | Sí |
| Un plan gratuito, o gratis para la persona | Sí (<a href="https://openelis-global.org/" target="_blank" rel="noopener noreferrer nofollow">fuente</a>) | Sí |
| Los pacientes consultan sus propios resultados en línea | No se indica en las páginas que consultamos | Sí. Para resultados de laboratorios que usan LabFlow. |
| La persona decide quién puede ver un registro | No se indica en las páginas que consultamos | Sí. Un informe cerrado por un enlace, el registro entero a un familiar o cuidador, o las secciones elegidas a un laboratorio. La persona puede detener cada acceso. |
| Compartir solo una sección (una prueba, un informe) | No se indica en las páginas que consultamos | Sí. La persona elige para otro laboratorio las secciones de pruebas, por ejemplo solo hematología, y puede cambiarlas después. El laboratorio lee informes emitidos y no cambia nada. |
| Un laboratorio solicita acceso mediante el identificador de la persona y esta lo acepta | No se indica en las páginas que consultamos | Sí. La persona muestra su ID de LabFlow, el laboratorio pide acceso con él y nada se abre antes de que la persona acepte. |
| El acceso puede retirarse después | No se indica en las páginas que consultamos | Sí |
| Registros conservados durante años, según se indica en la página | No se indica en las páginas que consultamos | En parte. Gratis conserva 12 meses y después quedan solo de lectura. Los planes de pago no ponen un tope. No se promete una cantidad de años. |
| Control de calidad (QC) integrado | No se indica en las páginas que consultamos | Sí |
| Interfaces HL7 o FHIR | Sí (<a href="https://openelis-global.org/" target="_blank" rel="noopener noreferrer nofollow">fuente</a>) | En parte. Como archivos de entrada y salida. No hay una conexión de datos en tiempo real. |
| Varias sedes o sucursales bajo una cuenta | Sí (<a href="https://openelis-global.org/" target="_blank" rel="noopener noreferrer nofollow">fuente</a>) | Sí |
| Una aplicación para Android | No se indica en las páginas que consultamos | Sí |
| Funciona en un navegador | No se indica en las páginas que consultamos | Sí |
| Una aplicación de escritorio | No se indica en las páginas que consultamos | No. Hoy no forma parte del producto. Solo navegador y Android. |
| Un compromiso de copia de seguridad indicado en la página | No se indica en las páginas que consultamos | No. Hoy no asumimos un compromiso de copia de seguridad ni de recuperación. |
| Análisis para el laboratorio | No se indica en las páginas que consultamos | Sí |
| La toma de muestras continúa sin conexión | No se indica en las páginas que consultamos | Sí |
| Informes enviados por SMS o WhatsApp desde el sistema | No se indica en las páginas que consultamos | No. En el celular se abre un enlace para SMS. El sistema no envía ningún mensaje. |
| Alojado por el proveedor (en la nube) | No se indica en las páginas que consultamos | Sí. Solo alojamiento gestionado. No se ofrece instalación local. |
| Código abierto | Sí (<a href="https://openelis-global.org/" target="_blank" rel="noopener noreferrer nofollow">fuente</a>) | No |


## Lo que LabFlow no tiene {/* #what-labflow-does-not-have */}

LabFlow no tiene aplicación de escritorio, no promete un período de conservación y no asume un compromiso de copia de seguridad. Ningún laboratorio lo usa en producción. En [estado y límites](../roadmap.md) está la lista completa.
