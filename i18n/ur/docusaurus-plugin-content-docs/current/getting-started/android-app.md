---
slug: /getting-started/android-app
title: Android ایپ
description: "Google Play پر LabFlow کی Android ایپ: ویب سائٹ والی ہی ایپ، سسٹم براؤزر سے Google سائن اِن، دستخط شدہ اوور دی ایئر اپ ڈیٹس اور Play کی اپ ڈیٹس۔"
keywords:
  - LabFlow Android
  - LIMS کی Android ایپ
  - Capacitor Android
  - اوور دی ایئر اپ ڈیٹس
image: /img/labflow-social-card.png
---

# Android ایپ

:::info[Google Play پر]
Android ایپ [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow) پر ہے۔ براؤزر میں [labflow.aoneahsan.com](https://labflow.aoneahsan.com) والا LabFlow یہی ایپلیکیشن ہے۔
:::

Android ایپ **وہی ایپلیکیشن ہے جو ویب سائٹ پر ہے**، ایک نیٹو خول (Capacitor) میں۔ اسکرینیں، کردار اور ڈیٹا بالکل وہی ہیں، موبائل کے لیے کوئی گھٹایا ہوا ایڈیشن نہیں ہے۔ پیکیج کا نام `com.aoneahsan.labflow` ہے۔

**iOS ایپ نہیں ہے**، کسی بھی شکل میں۔

## نیٹو خول کیا بڑھاتا ہے {/* #what-the-native-shell-adds */}

| صلاحیت | کیا کرتی ہے |
|---|---|
| **سسٹم براؤزر سے Google سائن اِن** | Google ایپ کے اندر بنے ویب ویو میں سائن اِن کی اجازت نہیں دیتا، اس لیے ایپ فون کا براؤزر کھولتی ہے اور `labflow://auth/callback` پر ایپ میں واپس آتی ہے |
| **اوور دی ایئر اپ ڈیٹس** | ویب کا نیا ورژن اسٹور کی نئی ریلیز کے بغیر ایپ تک پہنچ جاتا ہے۔ ہر اپ ڈیٹ پر دستخط ہوتے ہیں اور انسٹال سے پہلے دستخط جانچے جاتے ہیں۔ ایپ انسٹال کرنے سے پہلے پوچھتی ہے، چپکے سے کبھی اپ ڈیٹ نہیں ہوتی |
| **Play کی اپ ڈیٹس ایپ کے اندر** | اسٹور پر نیا ورژن ہو تو ایپ اس کی پیشکش کرتی ہے۔ یہ صرف Google Play سے انسٹال کی گئی ایپ میں چلتا ہے |
| **ایپ کے اندر رائے کی درخواست** | بہت کم پوچھا جاتا ہے: کم از کم پانچ بار کھلنے کے بعد، پہلی بار سے کم از کم تین دن بعد، اور 120 دن کے اندر دو بار کبھی نہیں |

ان میں سے کچھ بھی ویب سائٹ پر نہیں چلتا۔

## اجازتیں {/* #permissions */}

[ایپ کی اجازتوں کا صفحہ](https://labflow.aoneahsan.com/app-permissions) Android کی ہر اجازت سمجھاتا ہے اور یہ بھی کہ انکار پر کیا ہوتا ہے۔ [Google Play کا اندراج](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow) LabFlow پر **اشتہارات شامل ہیں** کا نشان لگاتا ہے اور اس کی موجودہ Data safety معلومات دیتا ہے۔ اجازتیں اس پر منحصر ہیں کہ آپ کون سی سہولت استعمال کرتے ہیں اور کون سا ورژن انسٹال ہے۔ ایپ کھلتے ہی ساری اجازتیں نہیں مانگتی۔

## لنکس {/* #links */}

`labflow.aoneahsan.com` کے لنک Google Play والی ایپ میں تب کھلتے ہیں جب Play کا سائننگ فنگر پرنٹ شائع ہو جائے، تب تک وہ براؤزر میں کھلتے ہیں۔ `labflow://` اسکیم دونوں صورتوں میں چلتی ہے۔

**متعلقہ:** [فوری آغاز](./quick-start.md) · [راستہ پہچاننا](./finding-your-way-around.md)
