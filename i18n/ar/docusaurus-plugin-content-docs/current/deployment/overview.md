---
sidebar_position: 1
slug: /deployment/overview
title: الاستضافة والنشر
description: "أين يعمل LabFlow: ملفات التطبيق على Cloudflare Pages، وبياناته على Supabase مستضاف، وهذا التوثيق على GitHub Pages بفهرس بحث محلي من Pagefind."
keywords:
  - استضافة LabFlow
  - Cloudflare Pages
  - توثيق على GitHub Pages
  - بحث Pagefind
  - نشر التوثيق
image: /img/labflow-social-card.png
---

# الاستضافة والنشر

## أين يعمل LabFlow {/* #where-labflow-runs */}

LabFlow **منتج مستضاف**. لا توجد نسخة للاستضافة الذاتية، ولا برنامج تثبيت، ولا خيار للتشغيل على خوادم المختبر.

| | |
|---|---|
| **التطبيق** | يُبنى إلى ملفات ثابتة ويقدّمه **Cloudflare Pages** على [labflow.aoneahsan.com](https://labflow.aoneahsan.com) |
| **البيانات** | مشروع **Supabase Postgres** مستضاف واحد |
| **العمل على الخادم** | Supabase Edge Functions |
| **تطبيق Android** | بناء الويب نفسه داخل غلاف أصلي، على [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow)، والتفاصيل في [تطبيق Android](../getting-started/android-app.md) |

يبدأ دور Cloudflare وينتهي عند تقديم الملفات؛ أما البيانات وتسجيل الدخول فلدى Supabase، كما في [البنية](../architecture/overview.md).

## كيف يُنشر هذا التوثيق {/* #how-this-documentation-is-published */}

هذا الموقع **مستودع عام منفصل**، مبني بـ Docusaurus ويُنشر يدويًا على **GitHub Pages** بعد فحص بنائه محليًا. والدفع إلى فرع المصدر وحده لا ينشر بناءً جديدًا. والشيفرة المصدرية للتطبيق نفسه خاصة؛ وفصل التوثيق عنها هو ما يسمح بأن يكون عامًا ومفهرسًا وقابلًا للتصحيح.

ولأن المستودع عام، **لا مكان فيه لأي بيانات اعتماد من أي نوع**. وكل قيمة إعداد هنا قيمة بديلة، ولا يشترط البناء سرًا لينجح أبدًا.

### البحث {/* #search */}

البحث عبر **Pagefind**، الذي يفهرس ملفات HTML الثابتة الناتجة في خطوة بعد البناء. ويعمل كله في المتصفح: بلا زاحف، ولا خدمة من طرف ثالث، ولا حساب، ولا يغادر أي طلب الصفحة عند البحث. وأمر `yarn build` وحده ينتج فهرسًا يعمل.

### البناء هو مدقق الروابط {/* #the-build-is-the-link-checker */}

الموقع مضبوط على أن **يفشل البناء عند وجود رابط داخلي معطّل**، ولهذا إما أن يصل الرابط هنا إلى هدفه وإما ألا يُنشر الموقع. والصفحة التي حُذف هدفها خطأ في البناء، لا 404 يكتشفه قارئ.
