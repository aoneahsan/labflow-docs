---
sidebar_position: 3
slug: /developers/api/
title: "LabFlow کا API"
description: "LabFlow کا صرف پڑھنے والا REST API: بنیادی پتا، OpenAPI 3.1 فائل، مریض اور عملہ کون سے ریسورس پڑھ سکتے ہیں، اور کرسر سے ایک ایک صفحہ کیسے آگے بڑھتا ہے۔"
keywords:
  - LabFlow API
  - لیبارٹری کا API
image: /img/labflow-social-card.png
---

# LabFlow کا API

**صرف پڑھنے والا REST API، جس کی پوری تفصیل ایک OpenAPI فائل میں ہے، اور وہ فائل اسی کوڈ سے بنتی ہے جو یہ چلاتا ہے۔**

```text
https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/api/v1
```

```bash
curl -H "Authorization: Bearer $LABFLOW_KEY" "https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/api/v1/equipment?limit=5"
```

## حوالہ {/* #reference */}

| فائل | پتا |
|---|---|
| OpenAPI 3.1، JSON | [`/v1/openapi.json`](https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/api/v1/openapi.json) |
| وہی، Markdown میں | [`/v1/openapi.md`](https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/api/v1/openapi.md) |

## ریسورس {/* #resources */}

ہر ریسورس صرف `GET` کا جواب دیتا ہے: پوری فہرست، یا id سے ایک ریکارڈ۔

| کس کے لیے | ریسورس |
|---|---|
| مریض | `reports`، `report_results`، `orders`، `my_visits`، `invoices`، `invoice_lines` |
| عملہ | `workload`، `qc_materials`، `qc_runs`، `equipment`، `equipment_due`، `stock_items`، `stock_lots`، `tests`، `reference_ranges`، `panels` |

عملے کے ریسورس ایسے کالموں سے بنتے ہیں جن سے مریض کی شناخت نہیں ہو سکتی۔ کام کا بوجھ ہر لیبارٹری، دن اور شعبے کی گنتی اور منٹوں کے میڈین کی شکل میں آتا ہے، کسی نمونے کے بارے میں قطاروں کی شکل میں کبھی نہیں۔

## صفحہ بہ صفحہ پڑھنا {/* #pagination */}

فہرستیں **ایک صفحے پر 20 قطاریں** دیتی ہیں، **زیادہ سے زیادہ 50**۔ آگے اور قطاریں ہوں تو `meta.next_cursor` میں قدر ہوتی ہے۔ اسے `cursor` بنا کر واپس بھیجیں۔ حدیں اور خرابیاں [رسائی کی کلیدیں](./authentication.md#rate-limits-and-errors) پر ہیں۔
