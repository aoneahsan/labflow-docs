---
sidebar_position: 5
slug: /developers/webhooks/
sidebar_label: "Webhook"
title: "Webhook：署名付きのLabFlowからの通知"
description: "報告書の発行、検査依頼、請求書、精度管理、機器、在庫を知らせるLabFlowのWebhookです。Standard Webhooksで署名し、再送し、検査結果は決して運びません。"
keywords:
  - LabFlow API
  - 検査室のAPI
image: /img/labflow-social-card.png
---

# Webhook

**何かが起きると、LabFlowが自分のサーバーに知らせます。署名があるので、LabFlowから届いたことを確かめられます。** Webhookが運ぶのはID、状態、時刻だけで、検査結果の値や、患者を特定できるものは決して運びません。詳しく知りたいときは、自分のキーを使って[API](./api.md)で記録を読んでください。

## イベント {/* #events */}

| イベント | 受け取る人 | 送られるとき |
|---|---|---|
| `report.released` | 患者 | 検査室が自分あての報告書を発行した（IDと発行時刻） |
| `order.status_changed` | 患者 | 自分の検査依頼が次の段階に進んだ |
| `invoice.issued` | 患者 | 自分あての請求書が出た（ID、発行日、期日） |
| `qc.out_of_control` | 役割で精度管理を開けるスタッフ | 精度管理の測定が管理外になった |
| `equipment.status_changed` | 役割で機器を開けるスタッフ | 分析装置が使用停止になった、または使用に戻った |
| `inventory.low_stock` | 役割で在庫を開けるスタッフ | 在庫数が発注点に達した |
| `webhook.test` | 自分 | **「テストイベントを送信」** を押した |

## アドレス {/* #addresses */}

`https://`だけを使え、ポートは443か8443です。プライベート、ローカル、リンクローカル、クラウドのメタデータのアドレスは断ります。ホスト名がそれらに解決されるときも同じです。

## 要求を確かめる {/* #checking-a-request */}

LabFlowは<a href="https://www.standardwebhooks.com/" target="_blank" rel="noopener noreferrer nofollow">Standard Webhooks</a>に従っています。`webhook-id`（再送のたびに同じ値）、`webhook-timestamp`、`webhook-signature`（`v1,`とbase64のHMAC-SHA256）を付けます。秘密の値は`whsec_`で始まります。

```js
import { Webhook } from 'standardwebhooks';
const wh = new Webhook(process.env.LABFLOW_WEBHOOK_SECRET);
const event = wh.verify(rawBody, headers); // throws on a bad signature or an old timestamp
```

解析する前に、受け取ったバイト列そのものを確かめてください。今の時刻から300秒を超えて離れたタイムスタンプは断ってください。

## 再送 {/* #retries */}

`2xx`が返れば、配信済みになります。それ以外のとき、LabFlowはすぐに再送し、その後、5秒、5分、30分、2時間、5時間、10時間、10時間の間隔で再送します。アドレスがオフになるのは、`410 Gone`が返ったときか、失敗が5日続いたときだけで、そのときはメールでお知らせします。**「再送信」**、配信の記録、**「一時停止」** は、アドレスの行にあります。
