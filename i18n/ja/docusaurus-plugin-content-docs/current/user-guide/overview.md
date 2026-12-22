---
sidebar_position: 1
slug: /user-guide/overview
title: ユーザーガイドの概要
description: "LabFlowのすべての機能をページ別に紹介します。患者の登録から検査結果の発行まで、検査室の運営、患者と臨床医のポータル、分析、データの受け渡し、管理を扱います。"
keywords:
  - LabFlow ユーザーガイド
  - LIMSのワークフロー
  - LabFlowの画面
  - 検査室ワークフローソフトウェア
image: /img/labflow-social-card.png
---

# ユーザーガイドの概要

LabFlowの公開済みの機能ごとに1ページあります。どのページにも対象のアドレスを書いているので、存在しない画面の説明はありません。まだないものは[現状と制限](../roadmap.md)にあります。

## 臨床の中心となる流れ {/* #the-clinical-spine */}

検体は、依頼、採取、受付、ラベル付け、作業台への割り当て、入力、確認、発行、訂正と進みます。次のページは、この流れに沿っています。

| ページ | 扱う内容 |
|---|---|
| [患者](./patients.md) | `/patients`、患者の記録、編集、カルテ番号の発行、重複の統合 |
| [検査項目一覧](./test-catalogue.md) | `/tests`と、検査の追加、表示、編集 |
| [検査パネルと基準範囲](./panels-and-reference-ranges.md) | `/tests/panels`、`/reference-ranges`、`/results/personalized-ranges` |
| [検査依頼](./orders.md) | `/orders`と`/tests/orders`、優先度、検査依頼の状態、HL7の検査依頼の取り込み |
| [検体と受け渡し記録](./specimens.md) | `/samples`、検体の記録、`/samples/register`、`/samples/collections` |
| [検体受付と作業台](./accessioning.md) | `/samples/scan`と、届いた検体の受領 |
| [ラベルとバーコード](./labels.md) | `/labels`と`/tools/barcode-generator` |
| [検査結果の入力](./result-entry.md) | `/results/entry`、`/results`、検査結果の記録 |
| [検査結果の確認と発行](./result-review-and-release.md) | `/results/review`、`/results/validation-rules`、エスカレーション、訂正 |
| [ダッシュボード](./dashboard.md) | `/dashboard` |

## 検査室の運営 {/* #running-the-laboratory */}

| ページ | 扱う内容 |
|---|---|
| [利用者とアクセス権](./users-and-access.md) | `/users`、役割、発行の範囲、アクセス権の取り下げと復元 |
| [プロフィールと本人確認](./profile-and-identity.md) | `/profile`、`/profile/verification` |
| [設定](./settings.md) | `/settings`とその各項目 |
| [フォーム](./forms.md) | `/forms`、`/forms/builder`、回答 |
| [作業ツール](./tools.md) | `/tools/calculators`、`/tools/document-scanner` |
| [請求、支払い、保険請求](./billing.md) | `/billing`、`/billing/payments`、`/billing/claims`、`/billing/reports` |
| [在庫と機器](./inventory-and-equipment.md) | `/inventory`、`/equipment` |
| [精度管理](./quality-control.md) | `/quality-control`、`/quality-control/materials`、4つの`/quality/*`ツール |
| [コンプライアンス、監査証跡、署名](./compliance-and-audit.md) | `/compliance/*`、`/audit-trail`、`/signatures` |
| [文書、標準作業手順書、ワークフロー](./documents-and-workflow.md) | `/files`、`/knowledgebase`、`/workflow` |
| [スタッフ向けのAIヘルプ](./ai-help.md) | ヘルプメニュー、`/knowledgebase` |
| [予約とカレンダー](./appointments-and-calendar.md) | `/appointments`、`/calendar` |
| [出張採取](./home-collection.md) | `/home-collection`と、その訪問順路、現場での記録 |
| [現場での記録](./field-captures.md) | `/samples/field-captures` |
| [検査室の掲載と「自分の検査室」](./listing-and-my-lab.md) | `/apply-lab-owner`、`/my-lab/*`、臨床医と検査室の間の依頼 |

## 分析と受け渡し {/* #analysis-and-exchange */}

| ページ | 扱う内容 |
|---|---|
| [レポートと分析](./analytics.md) | `/reports`、`/analytics/*` |
| [研究、集団の健康、遠隔医療](./research-population-telemedicine.md) | `/research/*`、`/population/*`、`/telemedicine/*` |
| [システム連携](./interoperability.md) | HL7 v2とFHIR R4のファイル、`/emr/connections`、`/integration/*` |
| [メール通知](./email-notifications.md) | 何を誰に送るか、メールに決して書かないものは何か |

## ポータルとプラットフォーム {/* #portals-and-the-platform */}

| ページ | 扱う内容 |
|---|---|
| [患者ポータル](./patient-portal.md) | `/portal/*`、報告書1件だけのリンク、評価 |
| [臨床医ポータル](./clinician-portal.md) | `/clinician/*` |
| [紹介プログラム](./referral-programme.md) | `/profile/referrals` |
| [プラットフォーム管理](./platform-administration.md) | `/admin/*`、`/maintenance` |

## どこでも変わらない2つの規則 {/* #two-rules-that-apply-everywhere */}

**一つの値を書くのは一つの経路だけです。** このシステムで保持している計算済みの値は、必ず一つの経路だけが書き、利用者の役割が直接書くことはできません。検体の状態は受け渡し記録をまとめたもので、検査結果の状態は一つの遷移関数を通してだけ変わります。二つの経路が同じ欄を書くようになると、検査室システムは自分自身と食い違い始めます。

**何も削除しません。** 取り下げた所属、不合格の検体、廃止した検査、差し替えられた検査結果、統合した患者記録は、すべて残っています。記録が消えれば、検査室は何が起きたかを説明できなくなります。

この分野が初めてなら、[LIMSとは何か](/blog/what-is-a-lims)から始めてください。全ページは[サイトマップ](/sitemap)にもあり、そこで検索できます。
