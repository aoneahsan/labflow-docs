---
sidebar_position: 3
slug: /developers/api/
title: "LabFlow API"
description: "LabFlow का सिर्फ़ पढ़ने वाला REST API: मूल पता, OpenAPI 3.1 फ़ाइल, मरीज़ और कर्मचारी कौन-सा डेटा पढ़ सकते हैं, और cursor से एक के बाद एक पेज कैसे मिलते हैं।"
keywords:
  - labflow api
  - प्रयोगशाला api
image: /img/labflow-social-card.png
---

# LabFlow API

**सिर्फ़ पढ़ने वाला REST API, जिसका पूरा ब्योरा एक OpenAPI फ़ाइल में है। वह फ़ाइल उसी कोड से बनती है जो चलता है।**

```text
https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/api/v1
```

```bash
curl -H "Authorization: Bearer $LABFLOW_KEY" "https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/api/v1/equipment?limit=5"
```

## संदर्भ {/* #reference */}

| फ़ाइल | पता |
|---|---|
| OpenAPI 3.1, JSON | [`/v1/openapi.json`](https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/api/v1/openapi.json) |
| वही, Markdown में | [`/v1/openapi.md`](https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/api/v1/openapi.md) |

## कौन-सा डेटा मिलता है {/* #resources */}

हर एक सिर्फ़ `GET` का जवाब देता है: एक सूची, और id से एक रिकॉर्ड।

| किसके लिए | डेटा |
|---|---|
| मरीज़ | `reports`, `report_results`, `orders`, `my_visits`, `invoices`, `invoice_lines` |
| कर्मचारी | `workload`, `qc_materials`, `qc_runs`, `equipment`, `equipment_due`, `stock_items`, `stock_lots`, `tests`, `reference_ranges`, `panels` |

कर्मचारियों वाला डेटा ऐसे कॉलम से बनता है जिनसे मरीज़ की पहचान नहीं हो सकती। काम का बोझ हर प्रयोगशाला, दिन और विभाग की गिनतियों
और मध्यिका मिनटों के रूप में निकलता है, किसी नमूने की पंक्तियों के रूप में कभी नहीं।

## पेज बदलना {/* #pagination */}

सूचियाँ **एक पेज में 20 पंक्तियाँ** देती हैं, **ज़्यादा से ज़्यादा 50**। आगे और हों तो `meta.next_cursor` भरा होता है; उसे
`cursor` के रूप में वापस भेजें। सीमाएँ और त्रुटियाँ [एक्सेस कुंजियाँ](./authentication.md#rate-limits-and-errors) वाले पेज पर हैं।
