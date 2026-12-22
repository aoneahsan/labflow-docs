---
sidebar_position: 1
slug: /user-guide/overview
title: उपयोगकर्ता गाइड का सारांश
description: "LabFlow का हर हिस्सा, पेज-दर-पेज: मरीज़ से जारी परिणाम तक, प्रयोगशाला चलाना, मरीज़ और चिकित्सक पोर्टल, विश्लेषण, डेटा का लेन-देन और प्रबंधन।"
keywords:
  - LabFlow उपयोगकर्ता गाइड
  - LIMS का कार्यप्रवाह
  - LabFlow की स्क्रीन
  - प्रयोगशाला के कार्यप्रवाह का सॉफ़्टवेयर
image: /img/labflow-social-card.png
---

# उपयोगकर्ता गाइड का सारांश

LabFlow के हर जारी हिस्से का एक पेज है। हर पेज बताता है कि उसमें कौन-कौन से पते आते हैं, इसलिए यहाँ ऐसी किसी स्क्रीन का ज़िक्र नहीं जो मौजूद न हो। जो नहीं बना वह [स्थिति और सीमाएँ](../roadmap.md) पेज पर है।

## क्लिनिकल काम की रीढ़ {/* #the-clinical-spine */}

नमूने का अनुरोध दिया जा सकता है, उसे लिया, दर्ज किया, लेबल लगाया और बेंच पर भेजा जा सकता है, उसका परिणाम दर्ज, समीक्षा और जारी किया जा सकता है, और बाद में उसमें संशोधन हो सकता है। ये पेज इसी रास्ते पर चलते हैं।

| पेज | इसमें क्या है |
|---|---|
| [मरीज़](./patients.md) | `/patients`, रिकॉर्ड, उसमें बदलाव, MRN जारी करना, दोहरे रिकॉर्ड मिलाना |
| [जाँचों की सूची](./test-catalogue.md) | `/tests`, और जाँच जोड़ना, देखना और बदलना |
| [जाँच पैनल और संदर्भ सीमाएँ](./panels-and-reference-ranges.md) | `/tests/panels`, `/reference-ranges`, `/results/personalized-ranges` |
| [जाँच के अनुरोध](./orders.md) | `/orders` और `/tests/orders`, प्राथमिकता, अनुरोध की स्थिति, HL7 अनुरोध आयात करना |
| [नमूने और हस्तांतरण शृंखला](./specimens.md) | `/samples`, नमूने का रिकॉर्ड, `/samples/register`, `/samples/collections` |
| [नमूने दर्ज करना और बेंच](./accessioning.md) | `/samples/scan` और खेप लेना |
| [लेबल और बारकोड](./labels.md) | `/labels` और `/tools/barcode-generator` |
| [परिणाम दर्ज करना](./result-entry.md) | `/results/entry`, `/results`, परिणाम का रिकॉर्ड |
| [परिणाम की समीक्षा और उसे जारी करना](./result-review-and-release.md) | `/results/review`, `/results/validation-rules`, आगे सूचित करना, संशोधन |
| [डैशबोर्ड](./dashboard.md) | `/dashboard` |

## प्रयोगशाला चलाना {/* #running-the-laboratory */}

| पेज | इसमें क्या है |
|---|---|
| [उपयोगकर्ता और एक्सेस](./users-and-access.md) | `/users`, भूमिकाएँ, जारी करने का दायरा, पहुँच वापस लेना और बहाल करना |
| [आपकी प्रोफ़ाइल और पहचान का सत्यापन](./profile-and-identity.md) | `/profile`, `/profile/verification` |
| [सेटिंग](./settings.md) | `/settings` और उसके हिस्से |
| [फ़ॉर्म](./forms.md) | `/forms`, `/forms/builder`, भरे गए फ़ॉर्म |
| [काम के टूल](./tools.md) | `/tools/calculators`, `/tools/document-scanner` |
| [बिलिंग, भुगतान और बीमा दावे](./billing.md) | `/billing`, `/billing/payments`, `/billing/claims`, `/billing/reports` |
| [स्टॉक और उपकरण](./inventory-and-equipment.md) | `/inventory`, `/equipment` |
| [गुणवत्ता नियंत्रण](./quality-control.md) | `/quality-control`, `/quality-control/materials`, `/quality/*` के चार साधन |
| [नियमों का पालन, ऑडिट रिकॉर्ड और हस्ताक्षर](./compliance-and-audit.md) | `/compliance/*`, `/audit-trail`, `/signatures` |
| [दस्तावेज़, SOP संग्रह और कार्यप्रवाह](./documents-and-workflow.md) | `/files`, `/knowledgebase`, `/workflow` |
| [कर्मचारियों के लिए AI मदद](./ai-help.md) | मदद वाला मेन्यू, `/knowledgebase` |
| [अपॉइंटमेंट और कैलेंडर](./appointments-and-calendar.md) | `/appointments`, `/calendar` |
| [घर से नमूना संग्रह](./home-collection.md) | `/home-collection`, उसके रूट और मोबाइल पर दर्ज करना |
| [बाहर से दर्ज करना](./field-captures.md) | `/samples/field-captures` |
| [प्रयोगशाला को सूची में लाना और मेरी प्रयोगशाला](./listing-and-my-lab.md) | `/apply-lab-owner`, `/my-lab/*`, चिकित्सकों और प्रयोगशालाओं के बीच के निवेदन |

## विश्लेषण और लेन-देन {/* #analysis-and-exchange */}

| पेज | इसमें क्या है |
|---|---|
| [रिपोर्टें और विश्लेषण](./analytics.md) | `/reports`, `/analytics/*` |
| [शोध, जनसंख्या स्वास्थ्य और टेलीमेडिसिन](./research-population-telemedicine.md) | `/research/*`, `/population/*`, `/telemedicine/*` |
| [दूसरी प्रणालियों से जुड़ाव](./interoperability.md) | HL7 v2 और FHIR R4 फ़ाइलें, `/emr/connections`, `/integration/*` |
| [ईमेल सूचनाएँ](./email-notifications.md) | क्या ईमेल होता है, किसे, और ईमेल में क्या कभी नहीं होता |

## पोर्टल और प्लैटफ़ॉर्म {/* #portals-and-the-platform */}

| पेज | इसमें क्या है |
|---|---|
| [मरीज़ पोर्टल](./patient-portal.md) | `/portal/*`, एक रिपोर्ट वाला लिंक, प्रतिक्रिया |
| [चिकित्सक पोर्टल](./clinician-portal.md) | `/clinician/*` |
| [रेफ़रल कार्यक्रम](./referral-programme.md) | `/profile/referrals` |
| [प्लैटफ़ॉर्म का प्रबंधन](./platform-administration.md) | `/admin/*`, `/maintenance` |

## दो नियम जो हर जगह लागू हैं {/* #two-rules-that-apply-everywhere */}

**हर मान को लिखने वाला एक ही रास्ता।** इस प्रणाली में पहले से निकालकर रखा गया हर मान ठीक एक ही रास्ते से लिखा जाता है, और किसी उपयोगकर्ता की भूमिका उसे सीधे नहीं लिख सकती। नमूने की स्थिति उसकी हस्तांतरण घटनाओं से निकलती है; परिणाम की स्थिति सिर्फ़ एक फ़ंक्शन के ज़रिए बदलती है। एक ही फ़ील्ड को दो रास्ते लिखने लगें, तो प्रयोगशाला की प्रणाली ख़ुद से ही असहमत होने लगती है।

**कुछ भी मिटाया नहीं जाता।** वापस ली गई सदस्यता, अस्वीकार किया गया नमूना, बंद की गई जाँच, वह परिणाम जिसकी जगह नया आ गया और मिलाया गया मरीज़ रिकॉर्ड, सब मौजूद रहते हैं। जिस प्रयोगशाला का रिकॉर्ड ग़ायब हो जाए वह बता नहीं सकती कि हुआ क्या था।

विषय नया है? [LIMS क्या है](/blog/what-is-a-lims) से शुरू करें। सारे पेज [साइटमैप](/sitemap) पर भी हैं, जहाँ उन्हें खोजा जा सकता है।
