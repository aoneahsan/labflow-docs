---
sidebar_position: 4
slug: /developers/mcp/
title: "Conectar um assistente de IA (MCP)"
description: "Conecte Claude, ChatGPT, Claude Code ou Cursor ao LabFlow por MCP: só leitura, aprovado na página do próprio LabFlow, e o de um paciente vê só os dados dele."
keywords:
  - api do labflow
  - api de laboratório
image: /img/labflow-social-card.png
---

# Conectar um assistente de IA (MCP)

**Um assistente pode ler o que você permitir, e nada mais.** Um paciente pode perguntar *"o que mudou entre os meus dois últimos laudos?"*; um gerente de laboratório pode perguntar *"quais analisadores têm calibração prevista para este mês?"*. Ele nunca pode mudar nada no LabFlow, e o assistente de alguém da equipe nunca vê quem é um paciente.

```text
https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/mcp
```

O endereço também está em **Acesso e aplicativos** (pacientes) e em **Configurações → Aplicativos e assistentes** (equipe), com um botão para copiar. Você nunca cola uma chave em um assistente.

## Claude {/* #claude */}

1. **Settings → Connectors → Add custom connector**, dê o nome LabFlow, cole o endereço.
2. Aperte **Connect**, entre no LabFlow, marque o que ele pode ler e aprove.

## ChatGPT {/* #chatgpt */}

1. **Settings → Apps and connectors**, com o modo de desenvolvedor ligado em **Advanced**, e depois **Create**.
2. Dê o nome LabFlow, cole o endereço e aprove na página do LabFlow.

## Claude Code {/* #claude-code */}

```bash
claude mcp add --transport http labflow https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/mcp
```

Depois execute `/mcp` e escolha **labflow** para entrar.

## Cursor {/* #cursor */}

```json
{ "mcpServers": { "labflow": { "url": "https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/mcp" } } }
```

## O que a página de aprovação mostra {/* #what-the-approval-page-shows */}

O nome do aplicativo, o endereço para onde ele volta (em letras grandes), a sua conta e o que ele pode ler, nos mesmos grupos de uma [chave de acesso](./authentication.md#scopes). Com os dois fatores ligados, você digita um código antes.

## Desconectar {/* #disconnect */}

**Remover**, em Aplicativos conectados, corta o acesso do assistente na hora, até no meio de uma conversa.
