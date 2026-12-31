---
sidebar_position: 90
slug: /roadmap
sidebar_label: 現状と制限
title: 現状と制限 — まだないもの
description: "LabFlowの現状です。予定した機能はすべてできていて、ウェブアプリは公開中、AndroidはGoogle Playにあります。まだないものと、LabFlowがうたわないことを挙げます。"
keywords:
  - LabFlow 現状
  - LabFlow 今後の予定
  - LIMSの制限
  - まだない機能
image: /img/labflow-social-card.png
---

# 現状と制限 — まだないもの

**LabFlowで予定した製品の機能はすべてできており、ウェブアプリケーションは[labflow.aoneahsan.com](https://labflow.aoneahsan.com)で公開中です。** それぞれの機能は[ユーザーガイド](./user-guide/overview.md)で説明しています。このページには、仕上げの途中のもの、まだないもの、LabFlowがうたわないことを挙げます。

## 新しい部分と、それぞれの現状 {/* #built-not-yet-finished */}

| 機能 | 現状 |
|---|---|
| **Androidアプリ** | [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow)にあります。新しいバージョンは、ウェブサイトに出た後でそこに公開します。[Androidアプリ](./getting-started/android-app.md)をご覧ください |
| **カード払い** | オンです。検査室のオーナーは、ウェブサイトの「設定」→「プランと請求」で、「単一の検査室」か「複数拠点」の料金をカードで支払えます。[設定](./user-guide/settings.md)をご覧ください |
| **API、MCP、Webhook** | 公開済みです。アクセスキー、OpenAPI文書、範囲を限った読み取りがあります。それぞれの接続が何に届くかは[開発者ガイド](./developers/index.md)をご覧ください |

## あるとよく思われているもの {/* #things-frequently-assumed-to-exist */}

中には、このサイトの以前の版が「ある」と書いていたために挙げているものもあります。今日、事実であるものは一つもありません。

| 内容 | 現状 |
|---|---|
| 患者の記録を読むAI | **ありません。** [AIヘルプ](./user-guide/ai-help.md)が扱うのは手順書とLabFlowについての質問で、患者、検査依頼、検体、検査結果が渡されることは決してありません |
| 分析装置、EMR、病院システムとのHL7、ASTM、FHIRの直接のインターフェース | **ありません。** HL7 v2とFHIR R4は[ファイルとして書き出し、取り込みます](./user-guide/interoperability.md)。自動で送受信するものはありません。検査結果は[分析装置が書き出したファイル](./user-guide/result-entry.md#results-from-an-analysers-file)からも取り込めます |
| 検証済みのEMRベンダー対応（Epic、Cernerなど） | **ありません。** どのEMRベンダーに対しても、**検証したことはありません** |
| iOSアプリケーション | **なく、予定もありません** |
| ブラウザー拡張機能、またはEMR用のアドオン | **ありません** |
| 患者ポータルの中での請求書の支払い | **提供していません。** 患者は支払うつもりだと検査室に伝えられます。請求書の支払いはLabFlowの外で行います。検査室のオーナーは、ウェブの「設定」→「プランと請求」でプランを購入できます |
| 公衆衛生当局への、届出の必要な感染症の報告 | **ありません。** 集団の健康のページは数えるだけで、何も提出しません |
| 症状チェッカー、または診断の助言 | **設計上、行いません。** [遠隔医療](./user-guide/research-population-telemedicine.md#telemedicine)をご覧ください |
| スライド全体の画像化 | **ありません。** スライド閲覧が持つのは、検体ごとに1枚アップロードした画像です |
| 機械学習、または予測分析 | **なく、行う考えもありません。** LabFlowがルールを評価するところは、記録したデータの計算で、製品の中でもそう書いています |
| 患者向けの利用明細 | **ここではうたっていません** |
| Part 11のバリデーション文書 | **ありません。** 監査証跡と版の管理はありますが、文書一式はありません |
| HIPAA準拠、FDAの認可、CAPやCLIAの認定、SOC 2 | **うたっていません。** LabFlowはHIPAAを意識して設計しています。[コンプライアンスについて](./intro.md#on-compliance-said-honestly)をご覧ください |
| 自社サーバーへの設置、専用VPC、BAA、24時間365日の電話サポート | **提供していません** |

## あるのに書かれることのない2つの状態 {/* #two-result-statuses-that-exist-but-are-never-written */}

`result_status`の用語には8つの値があります。アプリケーションから到達できるのは6つです。**`preliminary`と`validated`は存在しますが、どの画面からも書かれません。** 用語と絞り込みに残しているのは、その2つが属する仕事の流れが実際にあるからです。どの画面も生み出せない状態を、静かに取り除くのではなく、ここに書いておきます。

使われている状態は[検査結果の確認と発行](./user-guide/result-review-and-release.md)をご覧ください。

できあがったものは、[変更履歴](./changelog.md)に日付とともにあります。今お使いのシステムとLabFlowを比べているなら、[移行ガイド](./compare/index.md)で、何を手放すことになるかを挙げています。
