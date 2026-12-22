---
sidebar_position: 99
slug: /author
sidebar_label: "LabFlow के बारे में"
title: "LabFlow के बारे में, और टीम से संपर्क कैसे करें"
description: "LabFlow कौन बनाता है और टीम से संपर्क कैसे करें: ईमेल, इन दस्तावेज़ों में सुधार, प्रोजेक्ट को सहयोग, LabFlow का हवाला देना, और वे ओपन सोर्स चीज़ें जिन पर यह टिका है।"
keywords:
  - LabFlow
  - LabFlow टीम
  - LabFlow से संपर्क
  - LabFlow का हवाला
  - LIMS
image: /img/labflow-social-card.png
---

# LabFlow के बारे में

LabFlow क्लिनिकल प्रयोगशालाओं के लिए एक प्रयोगशाला सूचना प्रबंधन प्रणाली है, जिसमें कई प्रयोगशालाएँ अपना डेटा अलग रखकर काम करती हैं। इसे **LabFlow टीम** ने डिज़ाइन किया और बनाया है, और वही इसे सँभालती है।

## LabFlow टीम से संपर्क {/* #contact-the-labflow-team */}

| माध्यम | |
|---|---|
| **ईमेल** | [aoneahsan@gmail.com](mailto:aoneahsan@gmail.com) |
| **दस्तावेज़ों में सुधार** | [github.com/aoneahsan/labflow-docs](https://github.com/aoneahsan/labflow-docs) — गड़बड़ियाँ और सुझाए गए बदलाव |
| **प्रोजेक्ट को सहयोग** | [LabFlow को सहयोग दें](https://aoneahsan.com/payment?project-id=labflow&project-identifier=com.aoneahsan.labflow) |

अपनी प्रयोगशाला में LabFlow चाहिए, तो सबसे तेज़ रास्ता ईमेल है।

## LabFlow किससे बना है {/* #what-labflow-is-built-with */}

सामने React 19 और TypeScript, पीछे एक होस्टेड Supabase Postgres प्रोजेक्ट, और हर पंक्ति की सुरक्षा, जो पहुँच की असली सीमा है। ऐसा नहीं है कि डेटाबेस खुला हो और उसके ऊपर एप्लिकेशन की जाँचें लगी हों। स्कीमा TypeScript में लिखा जाता है और माइग्रेशन उसी से निकलते हैं।

इसे आकार देने वाले सिद्धांत [ढाँचे वाले पेजों](./architecture/overview.md) पर हैं: हर मान को लिखने वाला एक, सिर्फ़ जुड़ने वाले रिकॉर्ड, संस्करणों वाले परिणाम, और स्क्रीन पर ऐसी कोई संख्या नहीं जिसे डेटाबेस ने न निकाला हो।

## लाइसेंस {/* #licensing */}

**LabFlow एप्लिकेशन की रिपॉज़िटरी निजी है।** यह **दस्तावेज़ों की रिपॉज़िटरी सार्वजनिक है**, ताकि एप्लिकेशन का सोर्स खोले बिना दस्तावेज़ खोजे, पढ़े और सुधारे जा सकें।

## प्रोजेक्ट को सहयोग देना {/* #supporting-the-project */}

1. **पैसे से सहयोग** — [LabFlow को सहयोग दें](https://aoneahsan.com/payment?project-id=labflow&project-identifier=com.aoneahsan.labflow)।
2. **सुधार भेजें।** यहाँ का कोई पेज ऐसी बात कहे जो उत्पाद से मेल न खाए, तो यह दस्तावेज़ों की ग़लती है और उसके लिए एक ईमेल या GitHub पर सूचना बनती है। सही होना ही इस साइट का काम है।

## LabFlow का हवाला देना {/* #citing-labflow */}

```text
LabFlow team. LabFlow — Multi-tenant Laboratory Information Management System.
Documentation: https://labflow-docs.aoneahsan.com
Application: https://labflow.aoneahsan.com
```

## आभार {/* #acknowledgements */}

- **React**, **TanStack** (Query, Router) और **React Aria Components** — एप्लिकेशन चलाने वाली परत, रूटिंग और डेटा की परत, और सबके इस्तेमाल लायक़ बुनियादी घटक।
- **Supabase** और **PostgreSQL** — डेटाबेस, और हर पंक्ति की वह सुरक्षा जिससे प्रयोगशालाओं का अलग रहना सिर्फ़ वादा नहीं रहता, साबित किया जा सकता है।
- **D3** — उत्पाद का हर चार्ट।
- **LOINC** — कोड वाली सूची के बिना जाँच का नाम बस एक शब्द है।
- **Docusaurus** — जो आप अभी पढ़ रहे हैं।

यहाँ का हर पेज [साइटमैप](/sitemap) में है, हर लेख [ब्लॉग](/blog) पर, और सबसे नए [फ़ीड](/feed) में। जिस प्रयोगशाला को अपनी ब्रांडिंग वाली प्रति चाहिए, वह पढ़े कि [व्हाइट-लेबल लाइसेंस में क्या मिलता है](./white-label/what-is-delivered.md) और [उसे कैसे सेट किया जाता है](./white-label/setup.md)।
