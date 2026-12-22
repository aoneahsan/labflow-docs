---
slug: /user-guide/platform-administration
title: Administración de la plataforma
description: "El área de administración de LabFlow: laboratorios y suspensión, personas y roles, ver como otra cuenta sin poder cambiar nada, planes, mantenimiento y revisión."
keywords:
  - administración de un LIMS
  - administración de varios laboratorios
  - límites del plan
  - modo de mantenimiento
  - revisión de identidad
  - revisión de solicitudes de laboratorios
image: /img/labflow-social-card.png
---

# Administración de la plataforma

El área **`/admin`** es para los administradores de la plataforma, el equipo de LabFlow, y no para el personal de los laboratorios. A un propietario o gerente de laboratorio se le niega el acceso en todas las rutas de administración. La administración de la plataforma es un rol de la **cuenta**, aparte de cualquier rol en un laboratorio.

Todo cambio hecho aquí se escribe con un motivo y queda en el registro de auditoría, con el valor de antes y el de después cuando un valor cambió.

## Las páginas {/* #the-pages */}

| Dirección | Qué es |
|---|---|
| `/admin` | *“Todos los laboratorios, y lo que lo espera a usted.”* Los recuentos y los asuntos que llevan más tiempo esperando |
| `/admin/tenants` | Laboratorios: suspender y restablecer |
| `/admin/users` | Personas, roles de plataforma, capacidades y ver como. Las cuentas aparecen como `a-NNNN`, nunca por su nombre |
| `/admin/plans` | Planes, límites, concesiones y excepciones |
| `/admin/advanced` · `/admin/modules` | Configuración de la plataforma, modo de mantenimiento, aplicación de los límites del plan, módulos y programa de referidos |
| `/admin/id-verifications` · `/admin/lab-applications` | La cola de revisión, y un caso en `/:id` |
| `/admin/reports` · `/admin/revenue` · `/admin/performance` | Los análisis de la plataforma, en tres pestañas |

`/admin/panel` lleva a `/admin`, y `/admin/permissions` a `/admin/users`.

## Laboratorios y suspensión {/* #laboratories-and-suspension */}

**Suspender** un laboratorio detiene el trabajo nuevo y lo conserva todo: nadie puede entrar en él, no se acepta ninguna solicitud y no se emite ningún resultado. Cada muestra, resultado, informe y fila de auditoría queda como estaba, y **Restablecer** lo deshace. *“Esto no es una eliminación.”* Lo impone el servidor: un laboratorio suspendido deja de pasar todas las comprobaciones de membresía. Al iniciar sesión, un miembro ve el laboratorio en la lista pero no puede entrar.

## Personas, roles y ver como {/* #people-roles-and-view-as */}

`/admin/users` mantiene separadas dos clases de rol: el de laboratorio pertenece a una membresía; el de administrador de la plataforma pertenece a una cuenta. Un administrador puede conceder o quitar el rol de plataforma con un motivo, pero **no en su propia cuenta**.

**Ver como** abre una vista **solo de lectura** de los laboratorios de una cuenta, con su rol y su estado en cada uno. Una franja nombra la cuenta, dice que la vista es solo de lectura y cuándo termina, y la sesión acaba sola a los **30 minutos**. Usted sigue con su propia sesión, y desde esa vista no se puede cambiar nada.

## Planes y límites {/* #plans-and-limits */}

`/admin/plans` es *“donde los planes se administran de verdad”*: cinco capacidades, todas auditadas:

1. **Crear un plan.** Sus límites empiezan vacíos, lo que significa sin límite.
2. **Editar los límites de un plan.**
3. **Poner un laboratorio en un plan**: una concesión necesita una fecha de fin.
4. **Hacer una excepción en los límites de un laboratorio.**
5. **Desactivar un plan**, nunca eliminarlo.

La tabla del historial muestra de dónde salió cada concesión. Un plan pagado con tarjeta aparece como procedente de un pago, y la concesión vigente de un administrador tiene prioridad sobre él.

**Pagos con tarjeta** determina si un laboratorio puede pagar con tarjeta, con qué proveedor y qué producto del proveedor compra cada plan. Todo cambio aquí se audita y necesita un motivo. Las suscripciones de prueba no conceden nada cuando el entorno es Producción. Los ingresos los tiene el proveedor de pagos y no se copian aquí.

**La aplicación de los límites del plan tiene su propio interruptor, y está apagada de forma predeterminada.** Pasarse de un límite nunca elimina nada; la página Plan y facturación del propio laboratorio dice qué registros pasarían a ser solo de lectura.

## Configuración de la plataforma y mantenimiento {/* #platform-settings-and-maintenance */}

- **Módulos**: Interoperabilidad, Investigación y biobancos, Telemedicina, Salud poblacional. Un módulo apagado no está disponible para nadie, ni siquiera para los laboratorios cuyo plan lo incluye, y sus entradas desaparecen del menú. Es para un módulo averiado o retirado, no para limitar funciones por motivos comerciales.
- **Modo de mantenimiento**: se guarda con un motivo y, si se quiere, con la hora de *regreso previsto*. Quien no sea administrador de la plataforma ve la pantalla **`/maintenance`**, y el servidor rechaza sus peticiones hasta que se apaga. Los administradores siguen trabajando.
- **Programa de referidos**: vea [Programa de referidos](./referral-programme.md#what-an-administrator-controls).

## La cola de revisión {/* #the-review-queue */}

Las verificaciones de identidad, las solicitudes de inclusión de laboratorios, las peticiones de eliminación y los mensajes de contacto son una sola cola, porque son una misma situación: alguien espera, usted lee lo que envió y decide con un motivo. Un caso sin pruebas documentales solo se puede responder pidiendo lo que falta.

Un documento enviado (un documento de identidad o el certificado de acreditación de una solicitud) se abre desde el servidor y queda registrado. Un caso decidido nombra a quien lo decidió como `a-NNNN`.

## Análisis de la plataforma {/* #platform-analytics */}

Tres pestañas (Actividad, Facturación de los laboratorios y Telemetría), con filtros por período, de un año como máximo, y por laboratorio. **Facturación de los laboratorios** es lo que ellos facturaron a sus propios pacientes y aseguradoras; se indica que no son ingresos de LabFlow. **Los ingresos de la plataforma figuran “sin calcular”**, porque los tiene el proveedor de pagos y no se copian aquí.

**Relacionado:** [La ficha de un laboratorio](./listing-and-my-lab.md) · [Cumplimiento y auditoría](./compliance-and-audit.md)
