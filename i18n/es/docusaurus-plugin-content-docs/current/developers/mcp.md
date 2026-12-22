---
sidebar_position: 4
slug: /developers/mcp/
title: "Conectar un asistente de IA (MCP)"
description: "Conecte Claude, ChatGPT, Claude Code o Cursor a LabFlow por MCP: solo lectura, con su aprobación en una página de LabFlow, y cada paciente ve solo lo suyo."
keywords:
  - API de LabFlow
  - API de laboratorio
image: /img/labflow-social-card.png
---

# Conectar un asistente de IA (MCP)

**Un asistente puede leer lo que usted le permita, y nada más.** Un paciente puede preguntar *“¿qué cambió entre mis dos
últimos informes?”*; un gerente de laboratorio, *“¿a qué analizadores les toca calibración este mes?”*. Nunca puede
cambiar nada en LabFlow, y el asistente de un miembro del personal nunca ve quién es un paciente.

```text
https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/mcp
```

La dirección está también en **Inicio de sesión y aplicaciones** (pacientes) y en **Configuración → Aplicaciones y
asistentes** (personal), con un botón para copiarla. Nunca se pega una clave en un asistente.

## Claude {/* #claude */}

1. **Settings → Connectors → Add custom connector**: póngale el nombre LabFlow y pegue la dirección.
2. Pulse **Connect**, inicie sesión en LabFlow, marque lo que puede leer y apruébelo.

## ChatGPT {/* #chatgpt */}

1. **Settings → Apps and connectors**: active el modo de desarrollador en **Advanced** y después elija **Create**.
2. Póngale el nombre LabFlow, pegue la dirección y apruébelo en la página de LabFlow.

## Claude Code {/* #claude-code */}

```bash
claude mcp add --transport http labflow https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/mcp
```

Después ejecute `/mcp` y elija **labflow** para iniciar sesión.

## Cursor {/* #cursor */}

```json
{ "mcpServers": { "labflow": { "url": "https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/mcp" } } }
```

## Qué muestra la página de aprobación {/* #what-the-approval-page-shows */}

El nombre de la aplicación, la dirección a la que vuelve (en grande), su cuenta y lo que podrá leer, en los mismos
grupos que una [clave de acceso](./authentication.md#scopes). Con los dos factores activados, primero escribe un código.

## Desconectar {/* #disconnect */}

**Quitar**, en Aplicaciones conectadas, le corta el acceso al asistente de inmediato, incluso en mitad de una conversación.
