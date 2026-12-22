---
sidebar_position: 5
slug: /developers/webhooks/
sidebar_label: "Webhook"
title: "Webhook：来自 LabFlow 的签名提醒"
description: "LabFlow 的 webhook 涵盖报告签发、检验申请和账单，以及质控、设备和库存提醒：按 Standard Webhooks 签名，会重试，从不携带结果。"
keywords:
  - labflow api
  - 实验室 API
image: /img/labflow-social-card.png
---

# Webhook

**有事发生时，LabFlow 会通知您的服务器，并附上签名，让您能核实它来自我们。** webhook 只携带 id、状态和时间，从不携带结果数值或任何能识别患者身份的内容；需要更多信息时，请用您自己的密钥通过 [API](./api.md) 读取记录。

## 事件 {/* #events */}

| 事件 | 谁会收到 | 何时发送 |
|---|---|---|
| `report.released` | 患者 | 实验室向您签发报告时（id 和签发时间） |
| `order.status_changed` | 患者 | 您的某份检验申请有进展时 |
| `invoice.issued` | 患者 | 有账单开给您时（id、开具日期和到期日期） |
| `qc.out_of_control` | 角色能打开质控的员工 | 一个质控分析批失控时 |
| `equipment.status_changed` | 角色能打开设备的员工 | 一台仪器启用或停用时 |
| `inventory.low_stock` | 角色能打开库存的员工 | 现有库存达到再订购点时 |
| `webhook.test` | 您 | 您按下**发送测试事件**时 |

## 地址 {/* #addresses */}

只接受 `https://`，端口为 443 或 8443。私有、本地、链路本地和云元数据地址都会被拒绝，主机名解析到这类地址时也一样。

## 核实请求 {/* #checking-a-request */}

LabFlow 遵循 <a href="https://www.standardwebhooks.com/" target="_blank" rel="noopener noreferrer nofollow">Standard Webhooks</a>：`webhook-id`（每次重试都相同）、`webhook-timestamp` 和 `webhook-signature`（`v1,` 加一个 base64 编码的 HMAC-SHA256）。密钥以 `whsec_` 开头。

```js
import { Webhook } from 'standardwebhooks';
const wh = new Webhook(process.env.LABFLOW_WEBHOOK_SECRET);
const event = wh.verify(rawBody, headers); // throws on a bad signature or an old timestamp
```

请在解析之前，对收到的原始字节进行核实。时间戳与当前时间相差超过 300 秒时，请拒绝。

## 重试 {/* #retries */}

任何 `2xx` 都算送达。否则 LabFlow 会立即重试，然后分别在 5 秒、5 分钟、30 分钟、2 小时、5 小时、10 小时和 10 小时后重试。只有收到 `410 Gone`，或连续失败 5 天之后，地址才会被关闭，届时您会收到邮件。**再次发送**、投递日志和**暂停**都在该地址所在的一行。
