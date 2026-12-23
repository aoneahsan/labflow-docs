---
sidebar_position: 2
slug: /developers/authentication/
sidebar_label: "Claves de acceso"
title: "Claves de acceso para la API de LabFlow"
description: "Cree una clave de acceso de solo lectura, vuelva a verla durante los diez minutos siguientes a iniciar sesión y conozca los límites de uso y lo que alcanza su rol."
keywords:
  - API de LabFlow
  - API de laboratorio
image: /img/labflow-social-card.png
---

# Claves de acceso

**Una clave de acceso permite que su propio programa lea LabFlow en su nombre.** Empieza por `lf_pat_`, va en la
cabecera `Authorization` y solo puede leer.

## ¿Cómo se crea una? {/* #how-do-you-make-one */}

1. Pacientes: **Inicio de sesión y aplicaciones**, en el portal. Personal: **Configuración → Aplicaciones y asistentes**.
2. Elija **Crear una clave** y póngale el nombre del lugar donde va a estar.
3. Marque lo que puede leer. El personal solo ve las áreas que su rol abre en LabFlow.
4. Elija 30, 90 o 365 días, o que no venza. LabFlow le avisa por correo siete días antes de que venza una clave.
5. Cópiela. LabFlow la muestra completa solo esta vez.

## ¿Se puede volver a ver una clave? {/* #can-you-see-a-key-again */}

Sí, durante los **diez minutos siguientes a iniciar sesión**. Después, LabFlow le pide que inicie sesión de nuevo y,
con los dos factores activados, un código. Aquí un navegador recordado nunca cuenta.

## Permisos {/* #scopes */}

| Permiso | Quién | Qué lee |
|---|---|---|
| `reports:read` | Pacientes | Sus informes emitidos y los resultados que contienen |
| `orders:read` | Pacientes | Sus solicitudes y sus visitas reservadas |
| `invoices:read` | Pacientes | Sus facturas y lo que incluyen |
| `workload:read` | Personal | Muestras recibidas, resultados emitidos y mediana del tiempo de entrega, como recuentos |
| `qc:read` | Personal | Materiales y corridas de control, con las reglas de Westgard que activó cada una |
| `equipment:read` | Personal | Los equipos, su estado y sus fechas de calibración y mantenimiento |
| `inventory:read` | Personal | Artículos en existencias, lotes y puntos de pedido |
| `catalogue:read` | Personal | Pruebas, intervalos de referencia y perfiles |

## Sustituir y quitar {/* #replace-and-remove */}

**Sustituir** da una clave nueva y mantiene la anterior en funcionamiento durante 24 horas. **Quitar** detiene una clave de inmediato.

## Límites de uso y errores {/* #rate-limits-and-errors */}

Cada clave puede enviar **120 peticiones por minuto**, y su cuenta tiene un total diario que fija su plan. Las cabeceras
`RateLimit-*` dicen cuánto lleva; al pasarse de un límite, la API responde `429` con `Retry-After`. Todos los errores
tienen la misma forma:

```json
{ "error": { "code": "scope_required", "message": "This credential needs the qc:read permission.", "details": { "scope": "qc:read" }, "correlation_id": "req_…" } }
```

Programe en función de `code`. Si nos escribe sobre una petición, cite su `correlation_id`.
