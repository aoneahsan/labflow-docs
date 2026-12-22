---
sidebar_position: 99
slug: /author
sidebar_label: "LabFlow کے بارے میں"
title: "LabFlow کے بارے میں، اور ٹیم سے رابطہ"
description: "LabFlow کون بناتا ہے اور ٹیم سے رابطہ کیسے ہو: ای میل، ان دستاویزات کی درستی، پروجیکٹ کی مدد، LabFlow کا حوالہ دینا، اور وہ اوپن سورس کام جس پر یہ کھڑا ہے۔"
keywords:
  - LabFlow
  - LabFlow کی ٹیم
  - LabFlow سے رابطہ
  - LabFlow کا حوالہ
  - LIMS
image: /img/labflow-social-card.png
---

# LabFlow کے بارے میں

LabFlow طبی لیبارٹریوں کے لیے لیبارٹری انفارمیشن مینجمنٹ سسٹم ہے جس میں بہت سے ادارے الگ الگ کام کرتے ہیں۔ اسے **LabFlow کی ٹیم** نے ڈیزائن کیا اور بنایا ہے، اور وہی اس کی دیکھ بھال کرتی ہے۔

## LabFlow کی ٹیم سے رابطہ {/* #contact-the-labflow-team */}

| ذریعہ | |
|---|---|
| **ای میل** | [aoneahsan@gmail.com](mailto:aoneahsan@gmail.com) |
| **دستاویزات کی درستی** | [github.com/aoneahsan/labflow-docs](https://github.com/aoneahsan/labflow-docs)، غلطیوں کی اطلاع اور تجویز کی ہوئی ترمیم کے لیے |
| **پروجیکٹ کی مدد** | [LabFlow کی مدد کریں](https://aoneahsan.com/payment?project-id=labflow&project-identifier=com.aoneahsan.labflow) |

اگر آپ اپنی لیبارٹری میں LabFlow چاہتے ہیں تو سب سے تیز راستہ ای میل ہے۔

## LabFlow کس چیز سے بنا ہے {/* #what-labflow-is-built-with */}

سامنے React 19 اور TypeScript ہے، پیچھے ایک ہوسٹڈ Supabase Postgres پروجیکٹ۔ رسائی کی اصل حد قطار کی سطح کی سیکیورٹی ہے، ایسا نہیں کہ ڈیٹابیس کھلا ہو اور اوپر ایپلیکیشن کی جانچوں کی ایک تہہ لگی ہو۔ اسکیما TypeScript میں لکھا جاتا ہے اور مائیگریشن اسی سے بنتی ہیں۔

جن اصولوں سے اس کی شکل بنی وہ [ساخت کے صفحوں](./architecture/overview.md) پر ہیں: ہر قدر کا ایک ہی لکھنے والا، ایسے ریکارڈ جن میں صرف اضافہ ہوتا ہے، ورژن والے نتائج، اور اسکرین پر کوئی ایسا عدد نہیں جو ڈیٹابیس نے خود نہ نکالا ہو۔

## لائسنس {/* #licensing */}

**LabFlow ایپلیکیشن کی ریپازٹری نجی ہے۔** یہ **دستاویزات کی ریپازٹری عوامی ہے**، تاکہ دستاویزات تلاش میں آ سکیں، پڑھی جا سکیں اور درست کی جا سکیں، اور ایپلیکیشن کا سورس ظاہر نہ ہو۔

## پروجیکٹ کی مدد کرنا {/* #supporting-the-project */}

1. **مالی مدد کریں:** [LabFlow کی مدد کریں](https://aoneahsan.com/payment?project-id=labflow&project-identifier=com.aoneahsan.labflow)۔
2. **غلطیاں بتائیں۔** اگر یہاں کا کوئی صفحہ ایسی بات کہے جو پروڈکٹ سے نہیں ملتی تو یہ دستاویزات کی خرابی ہے، اور اس پر ای میل یا GitHub پر اطلاع بنتی ہے۔ یہ سائٹ درست معلومات ہی کے لیے ہے۔

## LabFlow کا حوالہ دینا {/* #citing-labflow */}

```text
LabFlow team. LabFlow — Multi-tenant Laboratory Information Management System.
Documentation: https://labflow-docs.aoneahsan.com
Application: https://labflow.aoneahsan.com
```

## اعتراف {/* #acknowledgements */}

- **React**، **TanStack** (Query، Router) اور **React Aria Components**: ایپ چلانے کی بنیاد، روٹنگ اور ڈیٹا کی تہہ، اور رسائی کے قابل بنیادی اجزا۔
- **Supabase** اور **PostgreSQL**: ڈیٹابیس، اور قطار کی سطح کی وہ سیکیورٹی جس کی وجہ سے اداروں کی علیحدگی صرف وعدہ نہیں، ثابت کی جا سکتی ہے۔
- **D3**: پروڈکٹ کا ہر چارٹ۔
- **LOINC**: کوڈ والے کیٹلاگ کے بغیر ٹیسٹ کا نام صرف ایک لفظ ہے۔
- **Docusaurus**: جو آپ اس وقت پڑھ رہے ہیں۔

یہاں کا ہر صفحہ [سائٹ کے نقشے](/sitemap) میں ہے، ہر تحریر [بلاگ](/blog) پر، اور سب سے نئی [فیڈ](/feed) میں۔ جو لیبارٹری اپنے برانڈ کی الگ کاپی چاہتی ہو وہ پڑھے کہ [وائٹ لیبل لائسنس میں کیا ملتا ہے](./white-label/what-is-delivered.md) اور [اسے سیٹ اپ کیسے کیا جاتا ہے](./white-label/setup.md)۔
