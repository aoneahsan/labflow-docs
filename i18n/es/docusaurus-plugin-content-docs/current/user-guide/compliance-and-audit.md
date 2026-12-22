---
sidebar_position: 19
slug: /user-guide/compliance-and-audit
title: Cumplimiento, registro de auditoría y firmas
description: "El registro de cumplimiento de LabFlow y su registro de auditoría al que solo se agrega: abrir la ficha de un paciente también se registra, y una firma vale para una versión."
keywords:
  - registro de auditoría
  - registro al que solo se agrega
  - HIPAA
  - CAPA
  - firma electrónica
  - 21 CFR Part 11
image: /img/labflow-social-card.png
---

# Cumplimiento, registro de auditoría y firmas

## El registro de auditoría no se edita ni se borra {/* #the-audit-trail-has-no-edit-and-no-delete */}

**`/audit-trail`**: una sola lectura de todos los registros a los que el producto solo agrega.

No hay control para editar, ni para borrar, ni acción alguna en las filas. **Ni desactivado, ni detrás de
un permiso: no existe.** Esa ausencia es la función, y es lo primero que busca un evaluador.

No se consigue ocultando botones. **Ningún rol del lado del navegador tiene INSERT, UPDATE ni DELETE en
ninguna tabla de eventos**, y eso se comprueba en los propios catálogos de privilegios de la base de
datos, no se da por supuesto.

**Leer la ficha de un paciente es un evento.** La mayoría de las filas son lecturas, porque lo que casi
siempre pregunta una investigación es quién *miró*.

**Una exportación también se audita**: aparece en el registro con el filtro que la produjo, escrita antes
de ofrecer la exportación y no después.

## La tabla de cobertura enumera lo que no está cubierto {/* #the-coverage-table-lists-what-is-not-covered */}

**`/compliance/hipaa`** publica lo que el producto registra de verdad, contado, en cada laboratorio; una
acción sin fuente no muestra nada, en lugar de un cero.

> Una tabla de cobertura que solo enumera lo cubierto describe un sistema en el que nadie puede encontrar
> los huecos.

Una fila lo reconoce abiertamente: una búsqueda vacía no se registra, y la página lo dice.

## Los incidentes siguen las etapas de un CAPA {/* #incidents-carry-a-capa-state-machine */}

**`/compliance/incidents`**: un incidente pasa de la investigación a la acción correctiva y preventiva, y
cada cambio es un evento, no un campo que alguien sobrescribe.

**`/compliance/documents`**, **`/compliance/training`** y **`/compliance/reports`** comparten una misma
estructura, a la que se llega por sus pestañas.

## Una firma vale para una versión, no para un documento {/* #a-signature-binds-a-version-not-a-document */}

**`/signatures`**: declaraciones firmadas según 21 CFR Part 11.

Al firmar **se vuelve a pedir la identificación**, y la firma queda unida a la **versión exacta del
documento** que se firmó. Si el documento cambia después, la firma anterior no pasa a la nueva: la
declaración sustituida se tacha y se conserva, y la versión nueva hay que firmarla otra vez.

> Una marca verde sobre un contenido que nadie aprobó es peor que ninguna marca.

El registro de auditoría de aquí es una lectura de las reglas expuestas en [registros y rastros](../architecture/records-and-trails.md). Quién tiene hoy cada rol está en [usuarios y acceso](./users-and-access.md).
