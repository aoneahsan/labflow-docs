---
sidebar_position: 4
slug: /developers/mcp/
title: "ربط مساعد ذكاء اصطناعي (MCP)"
description: "ربط Claude أو ChatGPT أو Claude Code أو Cursor بـ LabFlow عبر MCP: للقراءة فقط، بموافقة في صفحة LabFlow نفسها، ومساعد المريض لا يرى إلا سجلاته."
keywords:
  - API لـ LabFlow
  - API للمختبر
image: /img/labflow-social-card.png
---

# ربط مساعد ذكاء اصطناعي (MCP)

**يستطيع المساعد قراءة ما تسمح به، ولا شيء أكثر.** يستطيع المريض أن يسأل *«ما الذي تغيّر بين آخر تقريرين لي؟»*؛ ويستطيع مدير المختبر أن يسأل *«أي أجهزة التحليل تستحق المعايرة هذا الشهر؟»*. ولا يستطيع أبدًا تغيير أي شيء في LabFlow، ولا يرى مساعد العاملين أبدًا من هو المريض.

```text
https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/mcp
```

والعنوان موجود أيضًا في **تسجيل الدخول والتطبيقات** (المرضى) وفي **الإعدادات ← التطبيقات والمساعدون** (العاملون)، مع زر نسخ. ولا يُلصق مفتاح في مساعد أبدًا.

## Claude {/* #claude */}

1. فتح **Settings ← Connectors ← Add custom connector**، وتسميته LabFlow، ولصق العنوان.
2. الضغط على **Connect**، وتسجيل الدخول إلى LabFlow، وتحديد ما يجوز له قراءته، ثم الموافقة.

## ChatGPT {/* #chatgpt */}

1. فتح **Settings ← Apps and connectors**، وتفعيل developer mode تحت **Advanced**، ثم **Create**.
2. تسميته LabFlow، ولصق العنوان، ثم الموافقة في صفحة LabFlow.

## Claude Code {/* #claude-code */}

```bash
claude mcp add --transport http labflow https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/mcp
```

ثم تشغيل `/mcp` واختيار **labflow** لتسجيل الدخول.

## Cursor {/* #cursor */}

```json
{ "mcpServers": { "labflow": { "url": "https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/mcp" } } }
```

## ما تعرضه صفحة الموافقة {/* #what-the-approval-page-shows */}

اسم التطبيق، والعنوان الذي يعود إليه (بخط كبير)، وحسابك، وما يجوز له قراءته، بالمجموعات نفسها الموجودة في [مفتاح الوصول](./authentication.md#scopes). وإذا كانت المصادقة الثنائية مفعّلة، يُدخل الرمز أولًا.

## قطع الاتصال {/* #disconnect */}

يقطع زر **إزالة** تحت التطبيقات المتصلة وصول المساعد فورًا، حتى في منتصف محادثة.
