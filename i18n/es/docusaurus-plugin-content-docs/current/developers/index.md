---
sidebar_position: 1
slug: /developers/
title: "LabFlow para desarrolladores"
description: "Lea datos de LabFlow desde un programa, un asistente de IA, otro sistema o un calendario. Los pacientes leen sus informes; el personal, datos que no identifican a nadie."
keywords:
  - API de LabFlow
  - API de laboratorio
image: /img/labflow-social-card.png
---

# LabFlow para desarrolladores

**LabFlow se puede leer desde fuera, y solo leer.** Un paciente puede dejar que un asistente resuma sus informes; un
gerente de laboratorio puede llevar los tiempos de entrega y el control de calidad a una hoja de cálculo, o enterarse
en el momento en que un analizador sale de servicio. Nada de fuera de LabFlow escribe nunca, y ninguna conexión del
personal ve nunca quién es un paciente.

## ¿Quién llega a qué? {/* #who-reaches-what */}

| Usted es | Las aplicaciones externas pueden leer | Nunca |
|---|---|---|
| **Paciente** (cuenta del portal) | Sus informes emitidos y sus resultados, sus solicitudes y visitas, sus facturas | Los registros de nadie más |
| **Personal** (miembro de un laboratorio) | Recuentos de carga de trabajo y tiempos de entrega, materiales y corridas de control, equipos y sus fechas, existencias y lotes, el catálogo de pruebas; cada cosa solo si su rol abre esa área en LabFlow | El nombre, la fecha de nacimiento, los datos de contacto o el N.º HC de ningún paciente, a quién pertenece una muestra ni ningún resultado |

Los pacientes se conectan desde **Inicio de sesión y aplicaciones**, en el portal; el personal, desde **Configuración → Aplicaciones y asistentes**.

## ¿Qué puerta necesita? {/* #which-door-do-you-need */}

| Quiere | Use |
|---|---|
| Que lea un programa u otro sistema | Una [clave de acceso](./authentication.md) y la [API](./api.md) |
| Que lean Claude, ChatGPT, Claude Code o Cursor | La [conexión MCP](./mcp.md) |
| Que su servidor se entere cuando pasa algo | [Webhooks](./webhooks.md) |
| Las visitas o las fechas de los equipos en su calendario | Una [suscripción de calendario](./calendar-feed.md) |
| Su cuenta protegida mientras algo de esto está activado | [Dos factores](./two-factor.md) |

## Límites {/* #limits */}

| Límite | Gratis | Un laboratorio | Varias sedes | Plataforma |
|---|---|---|---|---|
| Claves de acceso | 5 | 25 | 50 | 50 |
| Peticiones a la API por día | 5,000 | 50,000 | 100,000 | 100,000 |
| Direcciones de webhook | 3 | 20 | 40 | 40 |
| Aplicaciones conectadas | 3 | 10 | 25 | 25 |
| Suscripciones de calendario | 2 | 10 | 20 | 20 |

Una cuenta de paciente usa siempre la columna Gratis. Un miembro del personal usa el plan más alto entre sus laboratorios.
