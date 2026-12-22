---
sidebar_position: 1
slug: /user-guide/overview
title: نظرة عامة على دليل المستخدم
description: "كل جزء من LabFlow في صفحته: من المريض إلى النتيجة الصادرة، وإدارة المختبر، وبوابتا المريض والطبيب المعالج، والتحليلات، وتبادل البيانات، والإدارة."
keywords:
  - دليل مستخدم LabFlow
  - سير العمل في LIMS
  - شاشات LabFlow
  - برنامج سير عمل المختبر
image: /img/labflow-social-card.png
---

# نظرة عامة على دليل المستخدم

صفحة لكل جزء منجز من LabFlow. وتذكر كل صفحة العناوين التي تغطيها، فلا شيء هنا يصف شاشة غير موجودة. وما لم يُبنَ في صفحة [الحالة والحدود](../roadmap.md).

## المسار السريري الأساسي {/* #the-clinical-spine */}

يمكن طلب العينة وسحبها وتسجيلها ووضع ملصقها ونقلها إلى طاولة العمل وإدخال نتيجتها ومراجعتها وإصدارها وتصحيحها. وتتبع هذه الصفحات ذلك المسار.

| الصفحة | ما تغطيه |
|---|---|
| [المرضى](./patients.md) | `/patients`، والسجل، والتعديل، وإصدار رقم السجل الطبي، ودمج السجلات المكررة |
| [دليل الفحوصات](./test-catalogue.md) | `/tests` وإضافة فحص وعرضه وتعديله |
| [باقات الفحوصات والنطاقات المرجعية](./panels-and-reference-ranges.md) | `/tests/panels` و`/reference-ranges` و`/results/personalized-ranges` |
| [الطلبات](./orders.md) | `/orders` و`/tests/orders`، والأولوية، وحالة الطلب، واستيراد طلب HL7 |
| [العينات وسلسلة العهدة](./specimens.md) | `/samples`، وسجل العينة، و`/samples/register` و`/samples/collections` |
| [تسجيل العينات وطاولة العمل](./accessioning.md) | `/samples/scan` واستلام دفعة |
| [الملصقات والباركود](./labels.md) | `/labels` و`/tools/barcode-generator` |
| [إدخال النتائج](./result-entry.md) | `/results/entry` و`/results`، وسجل النتيجة |
| [مراجعة النتائج وإصدارها](./result-review-and-release.md) | `/results/review` و`/results/validation-rules`، والتصعيد، والتصحيحات |
| [لوحة المتابعة](./dashboard.md) | `/dashboard` |

## إدارة المختبر {/* #running-the-laboratory */}

| الصفحة | ما تغطيه |
|---|---|
| [المستخدمون والوصول](./users-and-access.md) | `/users`، والأدوار، ونطاق الإصدار، وسحب الوصول وإعادته |
| [ملفك الشخصي والتحقق من الهوية](./profile-and-identity.md) | `/profile` و`/profile/verification` |
| [الإعدادات](./settings.md) | `/settings` وأقسامها |
| [النماذج](./forms.md) | `/forms` و`/forms/builder`، والردود |
| [الأدوات المساعدة](./tools.md) | `/tools/calculators` و`/tools/document-scanner` |
| [الفوترة والمدفوعات والمطالبات](./billing.md) | `/billing` و`/billing/payments` و`/billing/claims` و`/billing/reports` |
| [المخزون والأجهزة](./inventory-and-equipment.md) | `/inventory` و`/equipment` |
| [ضبط الجودة](./quality-control.md) | `/quality-control` و`/quality-control/materials`، والأدوات الأربع `/quality/*` |
| [الامتثال وسجل التدقيق والتوقيعات](./compliance-and-audit.md) | `/compliance/*` و`/audit-trail` و`/signatures` |
| [المستندات ومكتبة إجراءات التشغيل وسير العمل](./documents-and-workflow.md) | `/files` و`/knowledgebase` و`/workflow` |
| [مساعدة الذكاء الاصطناعي للعاملين](./ai-help.md) | قائمة المساعدة، و`/knowledgebase` |
| [المواعيد والتقويم](./appointments-and-calendar.md) | `/appointments` و`/calendar` |
| [سحب العينات من المنزل](./home-collection.md) | `/home-collection` ومساراته والتسجيل من الهاتف |
| [التسجيلات الميدانية](./field-captures.md) | `/samples/field-captures` |
| [إدراج مختبر و«مختبري»](./listing-and-my-lab.md) | `/apply-lab-owner` و`/my-lab/*`، والطلبات بين الأطباء المعالجين والمختبرات |

## التحليل والتبادل {/* #analysis-and-exchange */}

| الصفحة | ما تغطيه |
|---|---|
| [التقارير والتحليلات](./analytics.md) | `/reports` و`/analytics/*` |
| [الأبحاث وصحة السكان والتطبيب عن بُعد](./research-population-telemedicine.md) | `/research/*` و`/population/*` و`/telemedicine/*` |
| [التشغيل البيني](./interoperability.md) | ملفات HL7 v2 وFHIR R4، و`/emr/connections` و`/integration/*` |
| [إشعارات البريد الإلكتروني](./email-notifications.md) | ما يُرسل بالبريد، ولمن، وما لا تحتويه الرسالة أبدًا |

## البوابات والمنصة {/* #portals-and-the-platform */}

| الصفحة | ما تغطيه |
|---|---|
| [بوابة المريض](./patient-portal.md) | `/portal/*`، ورابط التقرير الواحد، والملاحظات |
| [بوابة الطبيب المعالج](./clinician-portal.md) | `/clinician/*` |
| [برنامج الإحالة](./referral-programme.md) | `/profile/referrals` |
| [إدارة المنصة](./platform-administration.md) | `/admin/*` و`/maintenance` |

## قاعدتان تسريان في كل مكان {/* #two-rules-that-apply-everywhere */}

**كاتب واحد لكل قيمة.** كل ما يُخزَّن مؤقتًا في هذا النظام يكتبه مسار واحد بالضبط، ولا يستطيع أي دور في المتصفح كتابته مباشرة. حالة العينة تُستخلص من سجل عهدتها؛ وحالة النتيجة لا تتغير إلا عبر دالة انتقال واحدة. وحين يكتب مساران حقلًا واحدًا يبدأ نظام المختبر في مناقضة نفسه.

**لا يُحذف شيء.** العضوية المسحوبة والعينة المرفوضة والفحص الموقوف والنتيجة التي حلت محلها أخرى وسجل المريض المدموج كلها ما زالت موجودة. فالسجل الذي يختفي يعني مختبرًا لا يستطيع أن يشرح ما حدث.

ولمن هو جديد على الموضوع، البداية من [ما هو نظام LIMS](/blog/what-is-a-lims). وكل الصفحات موجودة أيضًا في [خريطة الموقع](/sitemap)، حيث يمكن البحث فيها.
