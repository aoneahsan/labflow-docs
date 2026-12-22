---
sidebar_position: 4
slug: /developers/mcp/
title: "AIアシスタントを接続する（MCP）"
description: "Claude、ChatGPT、Claude Code、CursorをMCPでLabFlowに接続できます。読み取り専用で、LabFlow自身のページで承認し、患者のアシスタントには本人の分だけが見えます。"
keywords:
  - LabFlow API
  - 検査室のAPI
image: /img/labflow-social-card.png
---

# AIアシスタントを接続する（MCP）

**アシスタントが読めるのは許可したものだけで、それ以上はありません。** 患者は *「前回と今回の報告書で、何が変わりましたか？」* と、検査室管理者は *「今月、校正の期日が来る分析装置はどれですか？」* と尋ねられます。LabFlowの何かを変えることは決してできず、スタッフのアシスタントに患者が誰かが見えることも決してありません。

```text
https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/mcp
```

アドレスは **「ログインとアプリ」**（患者）と **「設定」→「アプリとアシスタント」**（スタッフ）にもあり、コピーのボタンが付いています。アシスタントにキーを貼り付けることは決してありません。

## Claude {/* #claude */}

1. **Settings → Connectors → Add custom connector** を開き、LabFlowという名前を付けて、アドレスを貼り付けます。
2. **Connect** を押し、LabFlowにログインし、読めるものを選んで承認します。

## ChatGPT {/* #chatgpt */}

1. **Settings → Apps and connectors** を開き、**Advanced** で開発者モードをオンにして、**Create** を押します。
2. LabFlowという名前を付け、アドレスを貼り付けて、LabFlowのページで承認します。

## Claude Code {/* #claude-code */}

```bash
claude mcp add --transport http labflow https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/mcp
```

次に`/mcp`を実行し、**labflow** を選んでログインします。

## Cursor {/* #cursor */}

```json
{ "mcpServers": { "labflow": { "url": "https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/mcp" } } }
```

## 承認ページに表示されるもの {/* #what-the-approval-page-shows */}

アプリの名前、戻り先のアドレス（大きく表示します）、自分のアカウント、そして読めるものが、[アクセスキー](./authentication.md#scopes)と同じ分け方で表示されます。二要素認証がオンのときは、先にコードを入力します。

## 接続を切る {/* #disconnect */}

「接続済みのアプリ」の **「削除」** で、会話の途中でも、アシスタントをすぐに切り離せます。
