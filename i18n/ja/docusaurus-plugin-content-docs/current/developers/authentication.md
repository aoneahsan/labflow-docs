---
sidebar_position: 2
slug: /developers/authentication/
sidebar_label: "アクセスキー"
title: "LabFlow APIのアクセスキー"
description: "読み取り専用のアクセスキーの作り方、ログインから10分以内の再表示、回数の制限を説明します。スタッフのキーが届くのは、役割で開ける範囲だけです。"
keywords:
  - LabFlow API
  - 検査室のAPI
image: /img/labflow-social-card.png
---

# アクセスキー

**アクセスキーがあると、自分のスクリプトが、自分としてLabFlowを読めます。** `lf_pat_`で始まり、`Authorization`ヘッダーに入れて使います。できるのは読み取りだけです。

## 作り方 {/* #how-do-you-make-one */}

1. 患者は、ポータルの **「ログインとアプリ」** を開きます。スタッフは **「設定」→「アプリとアシスタント」** を開きます。
2. **「キーを作成」** を選び、使う場所にちなんだ名前を付けます。
3. 読めるものを選びます。スタッフに表示されるのは、LabFlowで自分の役割が開ける範囲だけです。
4. 30日、90日、365日、または期限なしを選びます。キーの期限が切れる7日前に、LabFlowがメールでお知らせします。
5. コピーします。LabFlowが全体を表示するのは、この1回だけです。

## キーをもう一度見るには {/* #can-you-see-a-key-again */}

**ログインから10分以内**なら見られます。それを過ぎると、LabFlowはもう一度ログインを求め、二要素認証がオンならコードも求めます。ここでは、記憶されたブラウザーは決して認められません。

## 範囲 {/* #scopes */}

| 範囲 | 対象 | 読めるもの |
|---|---|---|
| `reports:read` | 患者 | 発行された自分の報告書と、その検査結果 |
| `orders:read` | 患者 | 自分の検査依頼と、予約した訪問 |
| `invoices:read` | 患者 | 自分の請求書と、その明細 |
| `workload:read` | スタッフ | 受領した検体、発行した検査結果、所要時間の中央値（件数として） |
| `qc:read` | スタッフ | 管理試料と測定、それぞれで働いたウェストガードのルール |
| `equipment:read` | スタッフ | 機器と、その状態、校正と整備の日付 |
| `inventory:read` | スタッフ | 在庫の品目、ロット、発注点 |
| `catalogue:read` | スタッフ | 検査、基準範囲、検査パネル |

## 交換と削除 {/* #replace-and-remove */}

**「交換」** では新しいキーができ、古いキーも24時間は使えます。**「削除」** では、キーがすぐに使えなくなります。

## 回数の制限とエラー {/* #rate-limits-and-errors */}

キーごとに**1分間に120回**まで送れ、アカウントにはプランで決まる1日の合計があります。今の残りは`RateLimit-*`ヘッダーで分かります。制限を超えると、APIは`Retry-After`を付けて`429`を返します。エラーの形は一つです。

```json
{ "error": { "code": "scope_required", "message": "This credential needs the qc:read permission.", "details": { "scope": "qc:read" }, "correlation_id": "req_…" } }
```

プログラムでは`code`を見て判断してください。要求について問い合わせるときは、`correlation_id`をお知らせください。
