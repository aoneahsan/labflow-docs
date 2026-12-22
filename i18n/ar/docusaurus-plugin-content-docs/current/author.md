---
sidebar_position: 99
slug: /author
sidebar_label: "عن LabFlow"
title: "عن LabFlow وكيفية التواصل مع الفريق"
description: "من يصنع LabFlow وكيفية التواصل مع الفريق: وسائل الاتصال، وتصحيح هذا التوثيق، ودعم المشروع، والاستشهاد به، والأعمال مفتوحة المصدر التي يقوم عليها."
keywords:
  - LabFlow
  - فريق LabFlow
  - التواصل مع LabFlow
  - الاستشهاد بـ LabFlow
  - LIMS
image: /img/labflow-social-card.png
---

# عن LabFlow

LabFlow نظام إدارة معلومات مختبرات متعدد المختبرات للمختبرات السريرية، صمّمه وبناه ويتولى صيانته **فريق LabFlow**.

## التواصل مع فريق LabFlow {/* #contact-the-labflow-team */}

| الوسيلة | |
|---|---|
| **البريد الإلكتروني** | [aoneahsan@gmail.com](mailto:aoneahsan@gmail.com) |
| **تصحيح التوثيق** | [github.com/aoneahsan/labflow-docs](https://github.com/aoneahsan/labflow-docs) — البلاغات والتعديلات المقترحة |
| **دعم المشروع** | [دعم LabFlow](https://aoneahsan.com/payment?project-id=labflow&project-identifier=com.aoneahsan.labflow) |

ولمن يريد LabFlow في مختبره، البريد الإلكتروني هو أسرع وسيلة.

## ما بُني به LabFlow {/* #what-labflow-is-built-with */}

React 19 وTypeScript في الواجهة، ووراءها مشروع Supabase Postgres مستضاف واحد، والأمان على مستوى الصف هو حد الوصول الفعلي، لا طبقة تحقق في التطبيق فوق قاعدة بيانات مفتوحة. والمخطط معرَّف بلغة TypeScript، ومنه تُولَّد ملفات الترحيل.

ومبادئ التصميم التي تشكّله في [صفحات البنية](./architecture/overview.md): كاتب واحد لكل قيمة، وسجلات لا تقبل إلا الإضافة، ونتائج بإصدارات، ولا رقم على شاشة لم تحسبه قاعدة البيانات.

## الترخيص {/* #licensing */}

**مستودع تطبيق LabFlow خاص.** و**مستودع هذا التوثيق عام**، ليمكن فهرسة التوثيق وقراءته وتصحيحه دون كشف الشيفرة المصدرية للتطبيق.

## دعم المشروع {/* #supporting-the-project */}

1. **المساهمة المالية** — [دعم LabFlow](https://aoneahsan.com/payment?project-id=labflow&project-identifier=com.aoneahsan.labflow).
2. **إرسال التصحيحات.** إذا وصفت صفحة هنا شيئًا لا يطابق المنتج، فذلك خلل في التوثيق يستحق رسالة أو بلاغًا. الدقة هي الغاية من هذا الموقع.

## الاستشهاد بـ LabFlow {/* #citing-labflow */}

```text
LabFlow team. LabFlow — Multi-tenant Laboratory Information Management System.
Documentation: https://labflow-docs.aoneahsan.com
Application: https://labflow.aoneahsan.com
```

## شكر وتقدير {/* #acknowledgements */}

- **React** و**TanStack** (Query وRouter) و**React Aria Components** — بيئة التشغيل، وطبقة التوجيه والبيانات، ومكوّنات إمكانية الوصول.
- **Supabase** و**PostgreSQL** — قاعدة البيانات، والأمان على مستوى الصف الذي يجعل الفصل بين المختبرات قابلًا للإثبات لا مجرد وعد.
- **D3** — كل مخطط في المنتج.
- **LOINC** — بلا دليل مرمَّز، يكون اسم الفحص مجرد كلمة.
- **Docusaurus** — ما تقرؤه الآن.

كل صفحة هنا مدرجة في [خريطة الموقع](/sitemap)، وكل مقال مدرج في [المدونة](/blog)، وفي [الخلاصة](/feed) أحدثها. وللمختبر الذي يريد نسخة تحمل علامته، يفيد أن يقرأ [ما الذي يسلّمه ترخيص العلامة البيضاء](./white-label/what-is-delivered.md) و[كيف يُجرى إعداده](./white-label/setup.md).
