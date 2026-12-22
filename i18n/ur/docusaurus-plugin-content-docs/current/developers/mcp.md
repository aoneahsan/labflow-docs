---
sidebar_position: 4
slug: /developers/mcp/
title: "AI اسسٹنٹ جوڑیں (MCP)"
description: "Claude، ChatGPT، Claude Code یا Cursor کو MCP سے LabFlow کے ساتھ جوڑیں: صرف پڑھنے کے لیے، منظوری LabFlow کے اپنے صفحے پر، اور مریض کا اسسٹنٹ صرف اسی کا ریکارڈ دیکھتا ہے۔"
keywords:
  - LabFlow API
  - لیبارٹری کا API
image: /img/labflow-social-card.png
---

# AI اسسٹنٹ جوڑیں (MCP)

**اسسٹنٹ وہی پڑھ سکتا ہے جس کی آپ اجازت دیں، اس سے زیادہ کچھ نہیں۔** مریض پوچھ سکتا ہے: *“میری پچھلی دو رپورٹوں میں کیا بدلا؟”* لیبارٹری مینیجر پوچھ سکتا ہے: *“اس مہینے کن اینالائزرز کی کیلیبریشن ہونی ہے؟”* اسسٹنٹ LabFlow میں کبھی کچھ نہیں بدل سکتا، اور عملے کا اسسٹنٹ کبھی نہیں دیکھتا کہ مریض کون ہے۔

```text
https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/mcp
```

یہی پتا **سائن اِن اور ایپس** (مریض) اور **سیٹنگز ← ایپس اور اسسٹنٹس** (عملہ) پر بھی ہے، کاپی کے بٹن کے ساتھ۔ اسسٹنٹ میں کلید کبھی نہیں ڈالنی پڑتی۔

## Claude {/* #claude */}

1. **Settings → Connectors → Add custom connector** پر جائیں، نام LabFlow رکھیں اور پتا چسپاں کریں۔
2. **Connect** دبائیں، LabFlow میں سائن اِن کریں، جو کچھ وہ پڑھ سکے اس پر نشان لگائیں اور منظوری دیں۔

## ChatGPT {/* #chatgpt */}

1. **Settings → Apps and connectors** پر جائیں، **Advanced** میں developer mode چالو کریں، پھر **Create** دبائیں۔
2. نام LabFlow رکھیں، پتا چسپاں کریں، پھر LabFlow کے صفحے پر منظوری دیں۔

## Claude Code {/* #claude-code */}

```bash
claude mcp add --transport http labflow https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/mcp
```

پھر `/mcp` چلائیں اور سائن اِن کے لیے **labflow** چنیں۔

## Cursor {/* #cursor */}

```json
{ "mcpServers": { "labflow": { "url": "https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/mcp" } } }
```

## منظوری کا صفحہ کیا دکھاتا ہے {/* #what-the-approval-page-shows */}

ایپ کا نام، وہ پتا جس پر وہ واپس جاتی ہے (بڑے حروف میں)، آپ کا اکاؤنٹ، اور یہ کہ وہ کیا پڑھ سکتی ہے، انہی گروپوں میں جو [رسائی کی کلید](./authentication.md#scopes) کے ہیں۔ دو مرحلہ تصدیق چالو ہو تو پہلے کوڈ درج کرنا ہوتا ہے۔

## رابطہ ختم کرنا {/* #disconnect */}

“جڑی ہوئی ایپس” میں **ہٹائیں** دبانے سے اسسٹنٹ کی رسائی فوراً ختم ہو جاتی ہے، چاہے بات چیت بیچ میں ہو۔
