---
slug: /compare/xifin-empower-lis
title: "XiFin Empower LISからLabFlowへの移行"
description: "XiFin Empower LISからLabFlowへの移行：引き継げるものと引き継げないもの、XiFin Empower LIS自身のページに2026年12月20日の時点で書かれていた料金と機能をまとめています。"
keywords:
  - XiFin Empower LIS 代替
  - XiFin Empower LISからの移行
  - LabFlowとXiFin Empower LISの比較
image: /img/labflow-social-card.png
last_update:
  date: 2026-12-20
---

# XiFin Empower LISからLabFlowへの移行

検査量が多く、複雑で、複数の専門にまたがる検査室向けのSaaS型LIS。XiFinの収益サイクル製品と並んで販売されています。 **最終確認：2026年12月20日。** <a href="https://www.xifin.com" target="_blank" rel="noopener noreferrer nofollow">XiFin Empower LISをご自身で確かめてください</a>。ここより新しいことが書かれていれば、正しいのはそちらです。

LabFlow自身の制限も含めた項目ごとの比較は、[LabFlowのサイト](https://labflow.aoneahsan.com/compare/xifin-empower-lis/)にあります。このページで扱うのは、移行の進め方です。

## 移る前に {/* #before-you-move */}

- 米国で検査量が多く複数の専門にまたがる検査室を運営し、LISと収益サイクルを同じ会社から導入したく、デジタル病理や音声入力も視野に入れるなら、XiFin Empower LISを選んでください。
- 検査室が小さく、患者専用のポータルが必要で、解決したい問題が収益サイクル管理でないなら、LabFlowを選んでください。

## 移行の手順 {/* #the-move-step-by-step */}

1. **先にXiFin Empower LISからデータを取り出します。** 何かを解約する前に、データをどう取り出せるかをXiFin Empower LISに尋ねてください。その点は、私たちは確かめていません。写しは残しておいてください。LabFlowがそれを直接読むことはありません。
2. **[アカウントを作ります](../getting-started/quick-start.md)。** ログインはGoogleで行い、設定するパスワードはありません。
3. **[検査室を設定します](../getting-started/create-or-join-a-laboratory.md)。** 名前、部門、タイムゾーンなど、5つのステップです。
4. **[検査項目一覧を作り](../user-guide/test-catalogue.md)**、続いて[検査パネルと基準範囲](../user-guide/panels-and-reference-ranges.md)を作ります。どれも手で入力します。一括の取り込みはありません。
5. **[スタッフを招待し](../user-guide/users-and-access.md)**、それぞれに役割を与えます。
6. **[患者を追加します](../user-guide/patients.md)。** 来院した順に登録します。患者も過去の検査結果も一括では取り込めないので、それ以前の記録は、以前のシステムが保管庫になります。
7. **[検査依頼を受けます](../user-guide/orders.md)。** HL7 v2の検査依頼メッセージを送れるシステムなら、ファイルとして1件ずつ渡せ、それぞれが検査依頼の下書きになります。詳しくは[システム連携](../user-guide/interoperability.md)で説明しています。常時連携はありません。
8. 作業台を切り替える前に、本物の検体で検査結果を **[入力](../user-guide/result-entry.md)し、[発行](../user-guide/result-review-and-release.md)します**。信頼できるまで、両方のシステムを並べて動かしてください。

## 機能より先に、件数を確かめます {/* #check-the-volume-before-the-features */}

Empower LISは、多くの専門分野を持ち、毎日の件数が多い検査室のために作られています。LabFlowを本番で使っている検査室はまだないので、その規模でどう動くかは誰にも分からず、推測で答えることもしません。1日に数千件の検体を処理しているなら、全面的な移行は計画しないでください。

小さな外部拠点や新しい支店なら、話は別です。本体はそのままにして、独自の[検体番号](../user-guide/accessioning.md)を持つ一つの検査室として設定できます。2つのシステムの間で検査結果が自動で流れることはありません。発行済みの報告書を[HL7かFHIRのファイルとして取り出し](../user-guide/interoperability.md)、必要な場所に読み込ませられます。音声での口述とスライドの閲覧は引き継げず、XiFinの請求も同じです。

## XiFin Empower LISの料金 {/* #xifin-empower-liss-prices */}

2026年12月20日に自身のページに書かれていたもので、通貨の換算はしていません。LabFlowの料金は[料金のページ](https://labflow.aoneahsan.com/pricing/)にあります。

| プラン | 価格 | ページの記載 | 出典ページ |
|---|---|---|---|
| XiFin Empower LIS | 見積もりのみ | 見積もりのみ。ページに価格はありません | <a href="https://www.xifin.com/what-we-do/laboratory-information-systems/" target="_blank" rel="noopener noreferrer nofollow">出典</a> |


## それぞれが、できると書いていること {/* #what-each-one-says-it-does */}

「確かめたページに記載なし」は「できない」という意味ではありません。XiFin Empower LISに尋ねてください。LabFlowの列には、公開済みのものだけを挙げています。

| 確認した項目 | XiFin Empower LIS | LabFlow |
|---|---|---|
| 料金が公開ページに載っている | 非対応（<a href="https://www.xifin.com/what-we-do/laboratory-information-systems/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり |
| 無料プラン、または本人は無料で利用できる | 確認したページには記載なし | あり |
| 患者が自分の結果をオンラインで確認できる | 確認したページには記載なし | あり。LabFlowを使う検査室の結果が対象です。 |
| 誰に記録を見せるか本人が決められる | 確認したページには記載なし | はい。確定した報告書1通をリンクで、記録全体を家族や介護者に、選んだ分野を検査室に。どれも本人が止められます。 |
| 一部分だけを共有できる（検査1件、報告書1通） | 確認したページには記載なし | はい。本人が、ほかの検査室に見せる検査の分野を選びます。たとえば血液学だけにでき、あとで変えられます。検査室は発行済みの報告書を読むだけで、何も変更しません。 |
| 検査室が本人の識別番号でアクセスを申請し、本人が承認する | 確認したページには記載なし | はい。本人がLabFlow IDを見せ、検査室がそのIDで申請します。本人が承諾するまで何も開きません。 |
| 後からアクセス権を取り下げられる | 確認したページには記載なし | あり |
| 何年も保存することをページに明記している | 確認したページには記載なし | 一部対応。無料プランは12か月保存し、その後は読み取り専用になります。有料プランに上限はありません。何年という約束はしていません。 |
| 精度管理（QC）機能が組み込まれている | 対応（<a href="https://www.xifin.com/what-we-do/laboratory-information-systems/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり |
| HL7またはFHIRのインターフェース | 確認したページには記載なし | 一部対応。ファイルとして入出力します。リアルタイムの連携はありません。 |
| 一つのアカウントで複数拠点を管理できる | 対応（<a href="https://www.xifin.com/what-we-do/laboratory-information-systems/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり |
| Androidアプリ | 確認したページには記載なし | あり |
| ブラウザーで使える | 確認したページには記載なし | あり |
| デスクトップアプリ | 確認したページには記載なし | いいえ。現在の製品にはありません。ブラウザーとAndroidのみです。 |
| バックアップへの取り組みをページに明記している | 確認したページには記載なし | いいえ。現在、バックアップや復旧について約束していません。 |
| 検査室向けの分析機能 | 対応（<a href="https://www.xifin.com/what-we-do/laboratory-information-systems/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり |
| オフラインでも採取業務を続けられる | 確認したページには記載なし | あり |
| システムからSMSまたはWhatsAppで報告書を送る | 確認したページには記載なし | いいえ。端末でSMS用のリンクが開きます。システムからは送信されません。 |
| 提供元がクラウドでホスティングする | 対応（<a href="https://www.xifin.com/what-we-do/laboratory-information-systems/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり。ホスティングのみです。施設内への設置は提供していません。 |
| ソースコードが公開されている | 確認したページには記載なし | いいえ |


## LabFlowにないもの {/* #what-labflow-does-not-have */}

LabFlowにデスクトップアプリはなく、保存期間もバックアップも約束していません。本番で使っている検査室はまだありません。全体の一覧は[現状と制限](../roadmap.md)にあります。
