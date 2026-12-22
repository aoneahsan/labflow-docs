---
sidebar_position: 12
slug: /user-guide/users-and-access
title: Usuarios y acceso
description: "Cómo se gestionan las personas de un laboratorio en LabFlow: diez roles, permiso de emisión por área, quién concede qué, y retirar o restablecer el acceso."
keywords:
  - gestión de usuarios
  - roles del laboratorio
  - áreas en las que se puede emitir
  - retirar el acceso
  - historial de la membresía
  - invitar a un usuario
image: /img/labflow-social-card.png
---

# Usuarios y acceso

**`/users`** enumera las personas del laboratorio. **`/users/new`** invita a una, **`/users/:userId`** muestra una membresía y **`/users/:userId/edit`** la cambia.

La página está disponible para un **propietario o un gerente del laboratorio**. No aparece en el menú de nadie más, porque ofrecer una puerta que responde “prohibido” es peor que no ofrecerla.

## El registro es la membresía {/* #the-membership-is-the-record */}

El acceso de una persona a un laboratorio **es** la fila de su membresía, que lleva el rol, las áreas en las que puede emitir, quién se lo concedió y cuándo estuvo activa por última vez.

**Nunca se elimina.** El acceso se *retira*: la fila queda, así que cada resultado que esa persona registró sigue nombrando un registro que existe. Al restablecerlo vuelven el rol y las áreas.

La dirección usa una referencia imprimible (`u-1001`). **Ningún nombre, correo ni número de empleado viaja nunca en una URL de LabFlow.**

## Los diez roles {/* #the-ten-roles */}

| Rol | |
|---|---|
| **Técnico** | En el puesto de trabajo. Registra y revisa resultados todo el turno |
| **Técnico principal** | Revisa el trabajo de otras personas y es responsable del conjunto de reglas |
| **Patólogo** | Firma los casos. Lee al paciente, no la lista de trabajo |
| **Flebotomista** | Lejos del puesto la mayor parte del día. Solo toma de muestras y custodia |
| **Recepcionista** | El mostrador. Registra a las personas y cobra |
| **Gerente del laboratorio** | El único rol cuya página de inicio es de verdad un panel |
| **Responsable de calidad** | Audita el laboratorio. Lee todo, no registra nada |
| **Encargado de facturación** | Nunca toca una muestra. Solo dinero y existencias |
| **Propietario del laboratorio** | Es titular del laboratorio y de su ficha pública. Un rol del directorio |
| **Administrador de la plataforma** | En todos los laboratorios. El único rol que no es personal de un laboratorio |

**Cuatro de ellos pueden emitir un resultado**: técnico principal, patólogo, gerente del laboratorio y responsable de calidad.

## Áreas en las que puede emitir {/* #release-scope */}

Junto al rol están las **áreas en las que esta persona puede emitir** dentro del laboratorio. Usan el mismo vocabulario de nueve áreas que el asistente de configuración y la ficha pública.

Si no hay ninguna, significa **solo registra**.

## Quién puede conceder qué {/* #who-may-grant-what */}

Tiene límites, y se imponen en el servidor además de en lo que ofrece la pantalla:

- **`platform_admin` nunca se concede aquí.**
- **`lab_owner` solo lo concede un propietario del laboratorio.**
- Con la política de invitación “cualquier usuario verificado”, quien no es propietario ni gerente solo puede conceder el **rol de invitación predeterminado** del laboratorio.

Las mismas reglas se ejecutan en el navegador (para ofrecer) y en la función del servidor (para rechazar).

## Invitaciones {/* #invitations */}

Una invitación encuentra la cuenta o la crea, y envía el correo. **Una invitación cuyo correo no se puede enviar se elimina**, para no dejar ninguna a medias.

Se acepta iniciando sesión con esa dirección y eligiendo el laboratorio. No hay una segunda pantalla de confirmación: al iniciar sesión ya se demostró que la dirección es suya.

## El historial de la membresía {/* #the-membership-trail */}

Cada cambio se agrega a un historial que nada puede editar: `invited` · `accepted` · `signed_in` · `role_changed` · `scope_changed` · `scope_cleared` · `access_withdrawn` · `access_restored`.

Lo escribe un disparador de la base de datos, así que queda registrado **todo** el que escribe, no solo quien pasó por esta página. Ningún rol del lado del navegador puede insertar, modificar ni eliminar una de sus filas.

Los eventos de identidad no se copian aquí; se leen del registro de [verificación de identidad](./profile-and-identity.md), al que pertenece ese dato.

La pestaña **Actividad** enumera también los resultados que la persona registró, revisó, emitió o corrigió, con el número de la muestra y nunca con el valor; para leerlo hay que abrir el resultado.

Cada persona lleva su propio nombre, su foto y su documento de identidad en [su perfil](./profile-and-identity.md), y los ajustes que valen para todo el laboratorio están en [configuración](./settings.md).
