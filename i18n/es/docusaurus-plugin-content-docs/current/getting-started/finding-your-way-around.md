---
sidebar_position: 3
slug: /getting-started/finding-your-way-around
title: Orientarse en LabFlow
description: "Cómo orientarse en LabFlow: el menú lateral hecho para su rol, el menú del teléfono, los nueve ajustes de apariencia, los recorridos y las direcciones."
keywords:
  - navegación de LabFlow
  - estructura de la aplicación LabFlow
  - apariencia de LabFlow
  - interfaz de LabFlow
image: /img/labflow-social-card.png
---

# Orientarse en LabFlow

Con la sesión iniciada, LabFlow tiene una sola estructura: un menú lateral a la izquierda, una barra superior y la página.

## El menú lateral {/* #the-navigation-rail */}

El menú está **hecho para su rol**. Un técnico ve los grupos del puesto de trabajo, calidad y referencia; un recepcionista ve la recepción; un gerente del laboratorio ve el resumen, las operaciones, el laboratorio y la interoperabilidad; un responsable de calidad ve calidad, cumplimiento y procedimientos; un encargado de facturación ve facturación y existencias; un propietario del laboratorio ve Mi laboratorio, Solicitudes y Cuenta. Los pacientes y los profesionales clínicos tienen su propia estructura, el [portal del paciente](../user-guide/patient-portal.md) y el [portal clínico](../user-guide/clinician-portal.md), y los administradores de la plataforma tienen [la plataforma](../user-guide/platform-administration.md).

**Muestra solo lo que esta persona puede abrir de verdad.** Un grupo cuyas entradas están todas ocultas no aparece, en lugar de quedar como un título vacío. También se oculta la entrada de un módulo que un administrador de la plataforma haya apagado, y se rechaza su dirección.

Además, cada pantalla tiene una dirección, y la [guía de uso](../user-guide/overview.md) las nombra todas, así que se puede enlazar directamente a una página que no esté en su menú; el acceso se comprueba igualmente al abrirla.

Por debajo de 1024 px, el menú se reemplaza por un botón que abre un panel con las mismas entradas. Es la misma aplicación en todos los anchos, sin versión reducida.

## La barra superior {/* #the-top-bar */}

La barra superior contiene la búsqueda del laboratorio, el control de apariencia y el menú de su cuenta, donde se cierra la sesión.

**El cuadro de búsqueda** encuentra pacientes por nombre o número de historia clínica, muestras por número de muestra y solicitudes por número de solicitud, solo en su propio laboratorio. Escriba tres caracteres; la lista bajo el cuadro muestra hasta cinco de cada tipo. Las flechas la recorren y Enter abre el registro resaltado. Lo que escribe nunca se pone en la barra de direcciones. La página Pacientes busca en todo el registro.

## El control de apariencia {/* #the-theme-control */}

Un solo control, un solo panel, **nueve ajustes**: claro y oscuro, tratamiento del color, radio de las esquinas, densidad, tamaño del texto, tipografía, estilo de superficie, movimiento y sonido. El puntero es siempre el de su navegador. Todos se aplican antes de que se dibuje la página, así que no hay un destello con el tema equivocado, y la elección se recuerda en su dispositivo.

Está disponible con la sesión iniciada y sin ella.

## Recorridos de las páginas {/* #page-tours */}

Justo antes del control de apariencia está **Recorrer esta página**: el mismo botón, en el mismo lugar, en todas las páginas que tienen recorrido. Vea [Recorridos y Cómo funciona LabFlow](./tours-and-walkthrough.md).

## Ruta de navegación y enlaces entre registros {/* #breadcrumbs-and-record-links */}

Los registros se enlazan entre sí en lugar de obligarlo a navegar. Un resultado nombra a su paciente; una solicitud nombra al paciente para quien se hizo; una muestra nombra la solicitud de la que salió. Seguir esos enlaces suele ser más rápido que cualquier menú.

## Qué viaja en una dirección y qué no {/* #what-travels-in-a-url-and-what-does-not */}

**Ningún nombre, correo ni número de empleado aparece nunca en una dirección de LabFlow.** Una persona se identifica con una referencia imprimible (`u-1001`), nunca con algo que permita reconocerla.

La búsqueda de pacientes es la excepción deliberada: el cuadro de búsqueda escribe en `?q=` lo que usted teclea, para que una búsqueda se pueda compartir, guardar en marcadores y volver a abrir. Es una decisión tomada sabiendo lo que cuesta; en [arquitectura](../architecture/overview.md) se explica qué se deriva de ella.

Si prefiere que se lo muestren a que se lo cuenten, [haga un recorrido](./tours-and-walkthrough.md). Cuando ya se oriente, la [guía de uso](../user-guide/overview.md) tiene una página para cada área, y las decisiones que valen para todo el laboratorio están en [configuración](../user-guide/settings.md).
