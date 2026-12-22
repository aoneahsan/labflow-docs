---
slug: /getting-started/android-app
title: تطبيق Android
description: "تطبيق LabFlow لنظام Android على Google Play: التطبيق نفسه الموجود على الموقع، بتسجيل دخول Google عبر متصفح النظام، وتحديثات موقّعة عبر الهواء، وتحديثات Play."
keywords:
  - LabFlow على Android
  - تطبيق LIMS لنظام Android
  - Capacitor على Android
  - التحديثات عبر الهواء
image: /img/labflow-social-card.png
---

# تطبيق Android

:::info[على Google Play]
تطبيق Android موجود على [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow). وLabFlow في المتصفح على [labflow.aoneahsan.com](https://labflow.aoneahsan.com) هو التطبيق نفسه.
:::

تطبيق Android هو **التطبيق نفسه الموجود على الموقع**، مغلَّفًا بغلاف أصلي (Capacitor). الشاشات والأدوار والبيانات متطابقة، ولا توجد نسخة مختصرة للهاتف. واسم الحزمة `com.aoneahsan.labflow`.

و**لا يوجد تطبيق iOS** بأي شكل.

## ما يضيفه الغلاف الأصلي {/* #what-the-native-shell-adds */}

| الإمكانية | ما تفعله |
|---|---|
| **تسجيل الدخول عبر Google من خلال متصفح النظام** | يرفض Google تسجيل الدخول داخل عرض ويب مضمَّن، لذلك يفتح التطبيق متصفح الهاتف ثم يعود إلى التطبيق على `labflow://auth/callback` |
| **التحديثات عبر الهواء** | تصل نسخة الويب الجديدة إلى التطبيق دون إصدار في المتجر. كل تحديث موقّع، ويُتحقق من توقيعه قبل تثبيته. ويسأل التطبيق قبل التثبيت؛ فلا يحدّث نفسه أبدًا في صمت |
| **تحديثات Play داخل التطبيق** | عند وجود إصدار أحدث في المتجر يعرضه التطبيق. ولا يعمل ذلك إلا في نسخة مثبتة من Google Play |
| **طلب التقييم داخل التطبيق** | يظهر نادرًا على الأكثر: بعد خمس مرات تشغيل على الأقل، وبعد ثلاثة أيام على الأقل من أولها، ولا يظهر أبدًا مرتين خلال 120 يومًا |

لا يُحمَّل أي من ذلك على الموقع.

## الأذونات {/* #permissions */}

تشرح [صفحة أذونات التطبيق](https://labflow.aoneahsan.com/app-permissions) كل إذن في Android وما يحدث عند رفضه. وتشير [صفحة التطبيق على Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow) إلى أن LabFlow **يتضمن إعلانات**، وتعرض إفصاحه الحالي عن أمان البيانات. وتتوقف الأذونات على الميزة التي تستخدمها وعلى الإصدار المثبت؛ ولا يطلب التطبيق كل الأذونات عند فتحه.

## الروابط {/* #links */}

تُفتح الروابط إلى `labflow.aoneahsan.com` داخل التطبيق في النسخة المثبتة من Google Play متى نُشرت بصمة توقيع Play؛ وحتى ذلك الحين تُفتح في المتصفح. أما مخطط `labflow://` فيعمل في الحالتين.

**ذات صلة:** [البدء السريع](./quick-start.md) · [التعرف على الواجهة](./finding-your-way-around.md)
