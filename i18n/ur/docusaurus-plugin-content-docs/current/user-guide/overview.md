---
sidebar_position: 1
slug: /user-guide/overview
title: صارف گائیڈ کا جائزہ
description: "LabFlow کا ہر حصہ، صفحہ بہ صفحہ: مریض سے جاری شدہ نتیجے تک، لیبارٹری چلانا، مریض اور معالج کے پورٹل، اینالیٹکس، ڈیٹا کا تبادلہ اور انتظام۔"
keywords:
  - LabFlow صارف گائیڈ
  - LIMS میں کام کی ترتیب
  - LabFlow کی اسکرینیں
  - لیبارٹری کے کام کا سافٹ ویئر
image: /img/labflow-social-card.png
---

# صارف گائیڈ کا جائزہ

LabFlow کے ہر جاری شدہ حصے کا ایک صفحہ۔ ہر صفحہ وہ پتے بتاتا ہے جن کے بارے میں ہے، اس لیے یہاں ایسی کسی اسکرین کا ذکر نہیں جو موجود نہ ہو۔ جو نہیں بنا وہ [حالت اور حدیں](../roadmap.md) پر ہے۔

## کام کا مرکزی راستہ {/* #the-clinical-spine */}

نمونے کی درخواست دی جا سکتی ہے، اسے لیا جا سکتا ہے، درج کیا جا سکتا ہے، اس پر لیبل لگ سکتا ہے، وہ بینچ پر جا سکتا ہے، اور اس کا نتیجہ درج، جائزے سے گزر کر جاری اور بعد میں درست ہو سکتا ہے۔ یہ صفحے اسی راستے پر چلتے ہیں۔

| صفحہ | کس بارے میں |
|---|---|
| [مریض](./patients.md) | `/patients`، ریکارڈ، ترمیم، MRN جاری کرنا، دوہرے ریکارڈ ملانا |
| [ٹیسٹ کیٹلاگ](./test-catalogue.md) | `/tests` اور ٹیسٹ شامل کرنا، دیکھنا اور بدلنا |
| [ٹیسٹ پینل اور حوالہ جاتی حدیں](./panels-and-reference-ranges.md) | `/tests/panels`، `/reference-ranges`، `/results/personalized-ranges` |
| [ٹیسٹ کی درخواستیں](./orders.md) | `/orders` اور `/tests/orders`، ترجیح، درخواست کی حالت، HL7 درخواست لانا |
| [نمونے اور تحویل کا سلسلہ](./specimens.md) | `/samples`، نمونے کا ریکارڈ، `/samples/register`، `/samples/collections` |
| [نمونے کا اندراج اور بینچ](./accessioning.md) | `/samples/scan` اور آنے والی کھیپ وصول کرنا |
| [لیبل اور بارکوڈ](./labels.md) | `/labels` اور `/tools/barcode-generator` |
| [نتیجے کا اندراج](./result-entry.md) | `/results/entry`، `/results`، نتیجے کا ریکارڈ |
| [نتیجے کا جائزہ اور اجرا](./result-review-and-release.md) | `/results/review`، `/results/validation-rules`، آگے پہنچانا، تصحیحات |
| [ڈیش بورڈ](./dashboard.md) | `/dashboard` |

## لیبارٹری چلانا {/* #running-the-laboratory */}

| صفحہ | کس بارے میں |
|---|---|
| [صارفین اور رسائی](./users-and-access.md) | `/users`، کردار، نتائج جاری کرنے کا دائرہ، رسائی واپس لینا اور بحال کرنا |
| [آپ کی پروفائل اور شناخت کی تصدیق](./profile-and-identity.md) | `/profile`، `/profile/verification` |
| [سیٹنگز](./settings.md) | `/settings` اور اس کے حصے |
| [فارم](./forms.md) | `/forms`، `/forms/builder`، موصول ہونے والے جواب |
| [مددگار ٹولز](./tools.md) | `/tools/calculators`، `/tools/document-scanner` |
| [بلنگ، ادائیگیاں اور کلیم](./billing.md) | `/billing`، `/billing/payments`، `/billing/claims`، `/billing/reports` |
| [اسٹاک اور ساز و سامان](./inventory-and-equipment.md) | `/inventory`، `/equipment` |
| [کوالٹی کنٹرول](./quality-control.md) | `/quality-control`، `/quality-control/materials`، `/quality/*` کے چار ٹول |
| [ضوابط کی تعمیل، آڈٹ ریکارڈ اور دستخط](./compliance-and-audit.md) | `/compliance/*`، `/audit-trail`، `/signatures` |
| [دستاویزات، SOP لائبریری اور کام کی ترتیب](./documents-and-workflow.md) | `/files`، `/knowledgebase`، `/workflow` |
| [عملے کے لیے AI کی مدد](./ai-help.md) | مدد کا مینو، `/knowledgebase` |
| [اپائنٹمنٹس اور کیلنڈر](./appointments-and-calendar.md) | `/appointments`، `/calendar` |
| [گھر سے نمونہ لینا](./home-collection.md) | `/home-collection`، اس کے راستے اور فون پر اندراج |
| [موقع پر اندراج](./field-captures.md) | `/samples/field-captures` |
| [لیبارٹری کا اندراج اور میری لیبارٹری](./listing-and-my-lab.md) | `/apply-lab-owner`، `/my-lab/*`، معالجوں اور لیبارٹریوں کے درمیان درخواستیں |

## تجزیہ اور تبادلہ {/* #analysis-and-exchange */}

| صفحہ | کس بارے میں |
|---|---|
| [رپورٹیں اور اینالیٹکس](./analytics.md) | `/reports`، `/analytics/*` |
| [تحقیق، آبادی کی صحت اور ٹیلی میڈیسن](./research-population-telemedicine.md) | `/research/*`، `/population/*`، `/telemedicine/*` |
| [سسٹموں کا باہمی رابطہ](./interoperability.md) | HL7 v2 اور FHIR R4 فائلیں، `/emr/connections`، `/integration/*` |
| [ای میل اطلاعات](./email-notifications.md) | کیا ای میل ہوتا ہے، کسے، اور ای میل میں کیا کبھی نہیں ہوتا |

## پورٹل اور پلیٹ فارم {/* #portals-and-the-platform */}

| صفحہ | کس بارے میں |
|---|---|
| [مریض پورٹل](./patient-portal.md) | `/portal/*`، ایک رپورٹ کا لنک، رائے |
| [معالج پورٹل](./clinician-portal.md) | `/clinician/*` |
| [ریفرل پروگرام](./referral-programme.md) | `/profile/referrals` |
| [پلیٹ فارم کا انتظام](./platform-administration.md) | `/admin/*`، `/maintenance` |

## دو اصول جو ہر جگہ لاگو ہیں {/* #two-rules-that-apply-everywhere */}

**ہر قدر کا لکھنے والا ایک۔** اس سسٹم میں جو چیز بھی حساب سے نکال کر رکھی جاتی ہے وہ ٹھیک ایک راستے سے لکھی جاتی ہے، اور کوئی صارف کردار اسے براہِ راست نہیں لکھ سکتا۔ نمونے کی حالت اس کے تحویل کے ریکارڈ سے نکلتی ہے، اور نتیجے کی حالت صرف ایک ہی فنکشن سے بدلتی ہے۔ ایک خانے کو دو راستے لکھنے لگیں تو لیبارٹری کا سسٹم خود اپنی بات سے ٹکرانے لگتا ہے۔

**کچھ حذف نہیں ہوتا۔** واپس لی گئی رکنیت، مسترد نمونہ، بند کیا ہوا ٹیسٹ، بدلا جا چکا نتیجہ اور ملایا ہوا مریض ریکارڈ، سب اب بھی موجود رہتے ہیں۔ ریکارڈ غائب ہو جائے تو لیبارٹری بتا نہیں سکتی کہ ہوا کیا تھا۔

اس موضوع سے نئے ہیں؟ [LIMS کیا ہے](/blog/what-is-a-lims) سے شروع کریں۔ تمام صفحے [سائٹ کے نقشے](/sitemap) پر بھی ہیں، جہاں انہیں تلاش کیا جا سکتا ہے۔
