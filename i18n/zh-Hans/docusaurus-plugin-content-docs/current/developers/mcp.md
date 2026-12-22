---
sidebar_position: 4
slug: /developers/mcp/
title: "连接 AI 助手（MCP）"
description: "通过 MCP 把 Claude、ChatGPT、Claude Code 或 Cursor 连接到 LabFlow：只读，在 LabFlow 自己的页面上批准，患者的助手只能看到患者本人的内容。"
keywords:
  - labflow api
  - 实验室 API
image: /img/labflow-social-card.png
---

# 连接 AI 助手（MCP）

**助手只能读取您允许的内容，除此之外什么都不能。** 患者可以问“我最近两份报告之间有什么变化？”；实验室经理可以问“本月哪些分析仪需要校准？”。它永远不能更改 LabFlow 中的任何内容，员工的助手也永远看不到患者是谁。

```text
https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/mcp
```

这个地址也在**登录与应用**（患者）和**设置 → 应用与助手**（员工）中，附有复制按钮。您从不需要把密钥粘贴给助手。

## Claude {/* #claude */}

1. **Settings → Connectors → Add custom connector**，命名为 LabFlow，粘贴地址。
2. 按 **Connect**，登录 LabFlow，勾选它可以读取的内容并批准。

## ChatGPT {/* #chatgpt */}

1. **Settings → Apps and connectors**，在 **Advanced** 下开启开发者模式，然后选择 **Create**。
2. 命名为 LabFlow，粘贴地址，然后在 LabFlow 的页面上批准。

## Claude Code {/* #claude-code */}

```bash
claude mcp add --transport http labflow https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/mcp
```

然后运行 `/mcp`，选择 **labflow** 登录。

## Cursor {/* #cursor */}

```json
{ "mcpServers": { "labflow": { "url": "https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/mcp" } } }
```

## 批准页面显示什么 {/* #what-the-approval-page-shows */}

应用的名称、它返回的地址（以大字显示）、您的账户，以及它可以读取的内容，分组与[访问密钥](./authentication.md#scopes)相同。如果开启了双重身份验证，要先输入验证码。

## 断开连接 {/* #disconnect */}

“已连接的应用”下的**移除**会立即切断助手，即使对话正在进行。
