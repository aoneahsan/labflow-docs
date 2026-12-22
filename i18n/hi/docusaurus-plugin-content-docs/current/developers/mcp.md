---
sidebar_position: 4
slug: /developers/mcp/
title: "AI असिस्टेंट जोड़ें (MCP)"
description: "Claude, ChatGPT, Claude Code या Cursor को MCP से LabFlow से जोड़ें: सिर्फ़ पढ़ने के लिए, LabFlow के अपने पेज पर मंज़ूरी के साथ, और मरीज़ के असिस्टेंट को सिर्फ़ उसी का डेटा दिखता है।"
keywords:
  - labflow api
  - प्रयोगशाला api
image: /img/labflow-social-card.png
---

# AI असिस्टेंट जोड़ें (MCP)

**असिस्टेंट वही पढ़ सकता है जिसकी इजाज़त आप दें, उससे ज़्यादा कुछ नहीं।** मरीज़ पूछ सकता है, *“मेरी पिछली दो रिपोर्टों के बीच क्या
बदला?”*; प्रयोगशाला प्रबंधक पूछ सकता है, *“इस महीने किन विश्लेषकों का कैलिब्रेशन होना है?”*। वह LabFlow में कभी कुछ
नहीं बदल सकता, और कर्मचारी के असिस्टेंट को कभी पता नहीं चलता कि मरीज़ कौन है।

```text
https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/mcp
```

यही पता **साइन इन और ऐप** (मरीज़) और **सेटिंग → ऐप और असिस्टेंट** (कर्मचारी) में भी है, कॉपी करने के
बटन के साथ। असिस्टेंट में कुंजी कभी नहीं चिपकानी पड़ती।

## Claude {/* #claude */}

1. **Settings → Connectors → Add custom connector** खोलें, नाम LabFlow रखें और पता चिपकाएँ।
2. **Connect** दबाएँ, LabFlow में साइन इन करें, वह क्या पढ़ सकता है उस पर निशान लगाएँ और मंज़ूरी दें।

## ChatGPT {/* #chatgpt */}

1. **Settings → Apps and connectors** खोलें, **Advanced** में developer mode चालू करें, फिर **Create** दबाएँ।
2. नाम LabFlow रखें, पता चिपकाएँ, फिर LabFlow के पेज पर मंज़ूरी दें।

## Claude Code {/* #claude-code */}

```bash
claude mcp add --transport http labflow https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/mcp
```

फिर `/mcp` चलाएँ और साइन इन के लिए **labflow** चुनें।

## Cursor {/* #cursor */}

```json
{ "mcpServers": { "labflow": { "url": "https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/mcp" } } }
```

## मंज़ूरी वाला पेज क्या दिखाता है {/* #what-the-approval-page-shows */}

ऐप का नाम, वह पता जिस पर वह लौटता है (बड़े अक्षरों में), आपका खाता, और वह क्या पढ़ सकता है, उन्हीं समूहों में
जो [एक्सेस कुंजी](./authentication.md#scopes) में हैं। दो-कारक प्रमाणीकरण चालू हो तो पहले कोड डालना होता है।

## कनेक्शन हटाना {/* #disconnect */}

जुड़े हुए ऐप में **हटाएँ** असिस्टेंट की पहुँच तुरंत काट देता है, बातचीत के बीच में भी।
