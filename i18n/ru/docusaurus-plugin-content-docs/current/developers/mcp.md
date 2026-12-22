---
sidebar_position: 4
slug: /developers/mcp/
title: "Подключить помощника с ИИ (MCP)"
description: "Подключите Claude, ChatGPT, Claude Code или Cursor к LabFlow по MCP: только чтение, одобрение на странице самого LabFlow, а помощник пациента видит только его данные."
keywords:
  - api labflow
  - api лаборатории
image: /img/labflow-social-card.png
---

# Подключить помощника с ИИ (MCP)

**Помощник читает то, что вы ему разрешили, и ничего больше.** Пациент может спросить: *«что изменилось между двумя
последними отчётами?»*, руководитель лаборатории — *«каким анализаторам в этом месяце нужна калибровка?»*. Изменить
что-либо в LabFlow он не может никогда, а помощник сотрудника никогда не видит, кто пациент.

```text
https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/mcp
```

Этот адрес с кнопкой копирования есть и в разделах **«Вход и приложения»** (для пациентов) и **«Настройки →
Приложения и помощники»** (для сотрудников). Вставлять ключ в помощника не нужно никогда.

## Claude {/* #claude */}

1. Откройте **Settings → Connectors → Add custom connector**, назовите подключение LabFlow и вставьте адрес.
2. Нажмите **Connect**, войдите в LabFlow, отметьте, что можно читать, и одобрите.

## ChatGPT {/* #chatgpt */}

1. Откройте **Settings → Apps and connectors**, включите режим разработчика в разделе **Advanced**, затем нажмите **Create**.
2. Назовите подключение LabFlow, вставьте адрес и одобрите на странице LabFlow.

## Claude Code {/* #claude-code */}

```bash
claude mcp add --transport http labflow https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/mcp
```

Затем выполните `/mcp` и выберите **labflow**, чтобы войти.

## Cursor {/* #cursor */}

```json
{ "mcpServers": { "labflow": { "url": "https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/mcp" } } }
```

## Что показывает страница одобрения {/* #what-the-approval-page-shows */}

Название приложения, адрес, на который оно вернётся (крупно), ваш аккаунт и то, что ему можно будет читать, в тех же
группах, что и у [ключа доступа](./authentication.md#scopes). Если включена двухфакторная аутентификация, сначала
нужно ввести код.

## Как отключить {/* #disconnect */}

**«Удалить»** в разделе «Подключённые приложения» отключает помощника сразу, даже посреди разговора.
