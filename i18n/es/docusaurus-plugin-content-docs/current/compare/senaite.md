---
slug: /compare/senaite
title: "Cambiar de SENAITE LIMS a LabFlow"
description: "Cambiar de SENAITE LIMS a LabFlow: qué se lleva, qué no, y los precios y las funciones de SENAITE LIMS según sus propias páginas al 20 de diciembre de 2026."
keywords:
  - alternativa a SENAITE LIMS
  - cambiar de SENAITE LIMS
  - LabFlow comparado con SENAITE LIMS
image: /img/labflow-social-card.png
last_update:
  date: 2026-12-20
---

# Cambiar de SENAITE LIMS a LabFlow

Un LIMS de código abierto con licencia GPLv2 que usted mismo instala con Docker o desde PyPI, o usa con un proveedor de servicios, sin costo de licencia. **Última comprobación: 20 de diciembre de 2026.** <a href="https://www.senaite.com" target="_blank" rel="noopener noreferrer nofollow">Compruebe SENAITE LIMS por su cuenta</a>: si una página dice algo más reciente que esta, la correcta es aquella.

La comparación una al lado de la otra, con los límites del propio LabFlow, está [en el sitio de LabFlow](https://labflow.aoneahsan.com/compare/senaite/). Esta página trata de cómo hacer el cambio.

## Antes de cambiar {/* #before-you-move */}

- Elija SENAITE si tiene a alguien que administre un servidor Linux, quiere el código fuente en sus manos y sin costo de licencia, y su laboratorio es de ensayos y no uno que atiende pacientes.
- Elija LabFlow si no quiere alojar nada, quiere que los pacientes lean sus resultados y los profesionales clínicos hagan solicitudes en el mismo registro, y quiere que el plan gratuito esté alojado por nosotros.

Lo que dejaría de tener, según las propias páginas de SENAITE LIMS:

- Código abierto.

## El cambio, paso a paso {/* #the-move-step-by-step */}

1. **Primero saque sus datos de SENAITE LIMS.** SENAITE LIMS es de código abierto y lo administra usted, así que la copia de su base de datos ya es suya. Guárdela: LabFlow no lee nada de ella directamente.
2. **[Cree una cuenta](../getting-started/quick-start.md).** Se entra con Google, y no hay ninguna contraseña que definir.
3. **[Configure el laboratorio](../getting-started/create-or-join-a-laboratory.md).** Cinco pasos, que incluyen su nombre, sus áreas y su zona horaria.
4. **[Arme el catálogo de pruebas](../user-guide/test-catalogue.md)** y después los [perfiles e intervalos de referencia](../user-guide/panels-and-reference-ranges.md). Se escriben a mano. No hay importación masiva.
5. **[Invite a su personal](../user-guide/users-and-access.md)** y dé un rol a cada persona.
6. **[Agregue pacientes](../user-guide/patients.md)** a medida que lleguen. No hay importación masiva de pacientes ni de resultados anteriores, así que su sistema anterior sigue siendo el archivo de lo que hubo antes.
7. **[Reciba solicitudes](../user-guide/orders.md).** Un sistema que envía mensajes de solicitud HL7 v2 puede entregarlos uno por uno como archivos, y cada uno se convierte en un borrador de solicitud, como explica [interoperabilidad](../user-guide/interoperability.md). No hay una conexión en tiempo real.
8. **[Registre](../user-guide/result-entry.md) y [emita](../user-guide/result-review-and-release.md) un resultado** con una muestra real antes de pasar el puesto de trabajo al sistema nuevo, y use los dos en paralelo hasta que confíe en él.

## Está entregando el servidor {/* #you-are-handing-over-the-server */}

Con SENAITE, la base de datos es suya, así que sacar los datos está en sus manos: haga una copia de seguridad completa y mantenga en marcha una copia de la instalación anterior en un equipo de reserva para consultar resultados pasados. LabFlow no lee nada de ella. Después del cambio no hay un servidor que tenga que actualizar, y tampoco uno que pueda abrir. No hay acceso a la base de datos, y lo que se puede exportar son los [archivos que ofrecen las pantallas](../user-guide/interoperability.md) y una [API de solo lectura](../developers/index.md).

También cambian las palabras de SENAITE. Sus clientes son organizaciones que envían muestras; en LabFlow, el centro es un paciente, y el médico que solicita recibe una [cuenta de profesional clínico](../user-guide/clinician-portal.md). Si sus clientes son empresas que envían muestras de agua o de alimentos, no siga: LabFlow no tiene ese tipo de cliente.

## Precios de SENAITE LIMS {/* #senaite-limss-prices */}

Tal como los indicaban sus propias páginas el 20 de diciembre de 2026, sin conversión de moneda. Los de LabFlow están en la [página de precios](https://labflow.aoneahsan.com/pricing/).

| Plan | Precio | Lo que dice la página | Fuente |
|---|---|---|---|
| SENAITE LIMS | Gratis | Sin costo de licencia; código abierto (GPLv2); el alojamiento y el soporte corren por su cuenta | <a href="https://www.senaite.com/" target="_blank" rel="noopener noreferrer nofollow">Fuente</a> |


## Qué dice hacer cada uno {/* #what-each-one-says-it-does */}

“No se indica en las páginas que consultamos” no es un no. Pregunte a SENAITE LIMS. La columna de LabFlow enumera solo lo que ya está disponible.

| Lo que buscamos | SENAITE LIMS | LabFlow |
|---|---|---|
| Un precio en la página pública | Sí (<a href="https://www.senaite.com/" target="_blank" rel="noopener noreferrer nofollow">fuente</a>) | Sí |
| Un plan gratuito, o gratis para la persona | Sí (<a href="https://www.senaite.com/" target="_blank" rel="noopener noreferrer nofollow">fuente</a>) | Sí |
| Los pacientes consultan sus propios resultados en línea | No se indica en las páginas que consultamos | Sí. Para resultados de laboratorios que usan LabFlow. |
| La persona decide quién puede ver un registro | No se indica en las páginas que consultamos | Sí. Un informe cerrado por un enlace, el registro entero a un familiar o cuidador, o las secciones elegidas a un laboratorio. La persona puede detener cada acceso. |
| Compartir solo una sección (una prueba, un informe) | No se indica en las páginas que consultamos | Sí. La persona elige para otro laboratorio las secciones de pruebas, por ejemplo solo hematología, y puede cambiarlas después. El laboratorio lee informes emitidos y no cambia nada. |
| Un laboratorio solicita acceso mediante el identificador de la persona y esta lo acepta | No se indica en las páginas que consultamos | Sí. La persona muestra su ID de LabFlow, el laboratorio pide acceso con él y nada se abre antes de que la persona acepte. |
| El acceso puede retirarse después | No se indica en las páginas que consultamos | Sí |
| Registros conservados durante años, según se indica en la página | No se indica en las páginas que consultamos | En parte. Gratis conserva 12 meses y después quedan solo de lectura. Los planes de pago no ponen un tope. No se promete una cantidad de años. |
| Control de calidad (QC) integrado | En parte (<a href="https://www.senaite.com/" target="_blank" rel="noopener noreferrer nofollow">fuente</a>) | Sí |
| Interfaces HL7 o FHIR | No se indica en las páginas que consultamos | En parte. Como archivos de entrada y salida. No hay una conexión de datos en tiempo real. |
| Varias sedes o sucursales bajo una cuenta | No se indica en las páginas que consultamos | Sí |
| Una aplicación para Android | No se indica en las páginas que consultamos | Sí |
| Funciona en un navegador | Sí (<a href="https://www.senaite.com/" target="_blank" rel="noopener noreferrer nofollow">fuente</a>) | Sí |
| Una aplicación de escritorio | No se indica en las páginas que consultamos | No. Hoy no forma parte del producto. Solo navegador y Android. |
| Un compromiso de copia de seguridad indicado en la página | No se indica en las páginas que consultamos | No. Hoy no asumimos un compromiso de copia de seguridad ni de recuperación. |
| Análisis para el laboratorio | No se indica en las páginas que consultamos | Sí |
| La toma de muestras continúa sin conexión | No se indica en las páginas que consultamos | Sí |
| Informes enviados por SMS o WhatsApp desde el sistema | No se indica en las páginas que consultamos | No. En el celular se abre un enlace para SMS. El sistema no envía ningún mensaje. |
| Alojado por el proveedor (en la nube) | No se indica en las páginas que consultamos | Sí. Solo alojamiento gestionado. No se ofrece instalación local. |
| Código abierto | Sí (<a href="https://www.senaite.com/" target="_blank" rel="noopener noreferrer nofollow">fuente</a>) | No |


## Lo que LabFlow no tiene {/* #what-labflow-does-not-have */}

LabFlow no tiene aplicación de escritorio, no promete un período de conservación y no asume un compromiso de copia de seguridad. Ningún laboratorio lo usa en producción. En [estado y límites](../roadmap.md) está la lista completa.
