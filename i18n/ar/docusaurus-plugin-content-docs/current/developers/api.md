---
sidebar_position: 3
slug: /developers/api/
title: "واجهة LabFlow البرمجية (API)"
description: "واجهة REST للقراءة فقط في LabFlow: العنوان الأساسي، وملف OpenAPI 3.1، والموارد التي يقرؤها المرضى والعاملون، وكيف ينقلك المؤشر بين الصفحات."
keywords:
  - API لـ LabFlow
  - API للمختبر
image: /img/labflow-social-card.png
---

# واجهة LabFlow البرمجية (API)

**واجهة REST للقراءة فقط، يصفها بالكامل ملف OpenAPI مبني من الشيفرة التي يشغّلها.**

```text
https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/api/v1
```

```bash
curl -H "Authorization: Bearer $LABFLOW_KEY" "https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/api/v1/equipment?limit=5"
```

## المرجع {/* #reference */}

| الملف | العنوان |
|---|---|
| OpenAPI 3.1 بصيغة JSON | [`/v1/openapi.json`](https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/api/v1/openapi.json) |
| المحتوى نفسه بصيغة Markdown | [`/v1/openapi.md`](https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/api/v1/openapi.md) |

## الموارد {/* #resources */}

لا يجيب أي مورد إلا عن `GET`: قائمة، وسجل واحد بمعرّفه.

| لمن | الموارد |
|---|---|
| المرضى | `reports`, `report_results`, `orders`, `my_visits`, `invoices`, `invoice_lines` |
| العاملون | `workload`, `qc_materials`, `qc_runs`, `equipment`, `equipment_due`, `stock_items`, `stock_lots`, `tests`, `reference_ranges`, `panels` |

وموارد العاملين مبنية من أعمدة لا يمكنها أن تحدد هوية مريض: يخرج عبء العمل أعدادًا ووسيط دقائق لكل مختبر ويوم وقسم، ولا يخرج أبدًا صفوفًا عن عينة.

## التنقل بين الصفحات {/* #pagination */}

تعيد القوائم **20 صفًا في الصفحة**، و**50 على الأكثر**. وحين يوجد المزيد تكون `meta.next_cursor` محددة؛ وتُعاد قيمتها في `cursor`. والحدود والأخطاء في [مفاتيح الوصول](./authentication.md#rate-limits-and-errors).
