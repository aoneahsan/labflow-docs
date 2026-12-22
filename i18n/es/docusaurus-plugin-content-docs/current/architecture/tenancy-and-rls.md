---
sidebar_position: 2
slug: /architecture/tenancy-and-rls
title: Laboratorios y seguridad por filas
description: "Cómo comparten dos laboratorios la base de datos de LabFlow sin verse nunca: la membresía como registro, el rol en ella y el acceso por filas denegado de entrada."
keywords:
  - base de datos para varios laboratorios
  - seguridad por filas
  - política RLS
  - separación entre laboratorios
  - seguridad en Postgres
  - denegado de forma predeterminada
image: /img/labflow-social-card.png
---

# Laboratorios y seguridad por filas

Dos laboratorios comparten una base de datos y nunca ven los pacientes, las solicitudes ni los resultados del otro. **Quien lo impone es la base de datos, no la aplicación.**

## El registro es la membresía {/* #membership-is-the-record */}

Cada laboratorio es un espacio separado. La relación de una persona con él es una **fila de membresía**, que lleva el rol, las áreas en las que puede emitir, quién se lo concedió y cuándo estuvo activa por última vez.

**El rol está en la membresía, nunca en el perfil.** Una persona puede trabajar en dos laboratorios con roles distintos: ser patólogo en uno y responsable de calidad en otro es un arreglo corriente, no un caso raro. Una única columna `role` en la persona no permite representarlo, y el remedio habitual es copiarla también en la membresía; a partir de ahí las dos se contradicen, y la autorización la decide la que la consulta haya leído por casualidad.

## Denegado de forma predeterminada, en todas las tablas {/* #deny-by-default-on-every-table */}

Todas las tablas tienen activada la seguridad por filas y una **política explícita**. No hay una regla que lo cubra todo, ni una tabla que se pueda leer porque nadie le escribió una política.

De ahí salen dos reglas, y las dos se comprueban:

**Una política tiene que poder demostrarse con los propios filtros de la consulta.** Una política que lee el `tenant_id` de una fila obliga a toda lista, recuento y agregación a llevar ese filtro. Una consulta que no lo lleva se rechaza, en lugar de no devolver nada sin decirlo, que es la falla que parece una base de datos vacía.

**Cada tabla viene con un bloque de privilegios que cierra cuatro roles.** La seguridad por filas decide qué *filas* ve quien consulta; los privilegios de la tabla deciden si puede tocarla siquiera, y los valores predeterminados de Postgres son más generosos de lo que parecen. Las dos cosas se declaran junto con la tabla, y las dos se comprueban en la base de datos real y no en los archivos que debían escribirlas.

El rol anónimo no tiene **nada** en ninguna relación de la aplicación.

## Lecturas que necesitan más de lo que expresa una política {/* #reads-that-need-more-than-a-policy-can-express */}

La seguridad por filas filtra **filas, no columnas**. Algunas lecturas necesitan, con razón, mostrar una columna de la ficha de un colega y no otra: un nombre y un correo de trabajo, pero no un teléfono personal.

Esas lecturas son **funciones**, no consultas directas a la tabla: devuelven exactamente lo que imprime la página aprobada, exactamente a los roles que nombra la política, y limitan su propio tamaño de página. Es más estrecho que conceder a todo el laboratorio la lectura de la tabla entera, que expondría todas sus columnas.

## El límite de lectura {/* #the-fetch-budget */}

Ninguna lista trae una tabla entera para filtrarla en el navegador. **Veinte filas de forma predeterminada, cincuenta como máximo absoluto**, y la base de datos se encarga de filtrar, ordenar y contar.

## Qué se comprueba, y cómo {/* #what-is-checked-and-how */}

Las políticas, los permisos y el estado de la seguridad por filas se verifican **en los propios catálogos de la base de datos**, no en los archivos de migración. Una migración cuyo bloque de privilegios nunca se aplicó deja una tabla con los valores predeterminados de Postgres mientras todos los archivos del repositorio dicen otra cosa. Aquí pasó una vez, y por eso la comprobación lee la base de datos.

Para ver las mismas reglas desde el lado de las personas, lea [roles, permiso de emisión y cómo retirar el acceso](../user-guide/users-and-access.md). El conjunto está en la [visión general de la arquitectura](./overview.md).
