---
slug: /compare/labvantage
title: "LabVantage LIMSからLabFlowへの移行"
description: "LabVantage LIMSからLabFlowへの移行：引き継げるものと引き継げないもの、LabVantage LIMS自身のページに2026年12月20日の時点で書かれていた料金と機能をまとめています。"
keywords:
  - LabVantage LIMS 代替
  - LabVantage LIMSからの移行
  - LabFlowとLabVantage LIMSの比較
image: /img/labflow-social-card.png
last_update:
  date: 2026-12-20
---

# LabVantage LIMSからLabFlowへの移行

ブラウザーで使う検査室情報プラットフォーム（LIMS、ELN、LES、SDMS）。研究、品質管理、製造の検査室向けに、SaaSまたはオンプレミスのライセンスで販売されます。 **最終確認：2026年12月20日。** <a href="https://www.labvantage.com" target="_blank" rel="noopener noreferrer nofollow">LabVantage LIMSをご自身で確かめてください</a>。ここより新しいことが書かれていれば、正しいのはそちらです。

LabFlow自身の制限も含めた項目ごとの比較は、[LabFlowのサイト](https://labflow.aoneahsan.com/compare/labvantage/)にあります。このページで扱うのは、移行の進め方です。

## 移る前に {/* #before-you-move */}

- 研究、品質管理、製造の検査室で、LIMS、ELN、SDMSを一つのプラットフォームと一つの契約で使いたいなら、LabVantageを選んでください。
- 仕事が臨床検査で、患者専用のポータルが必要で、調達の手続きなしに今日始められるプランがよいなら、LabFlowを選んでください。

## 移行の手順 {/* #the-move-step-by-step */}

1. **先にLabVantage LIMSからデータを取り出します。** 何かを解約する前に、データをどう取り出せるかをLabVantage LIMSに尋ねてください。その点は、私たちは確かめていません。写しは残しておいてください。LabFlowがそれを直接読むことはありません。
2. **[アカウントを作ります](../getting-started/quick-start.md)。** ログインはGoogleで行い、設定するパスワードはありません。
3. **[検査室を設定します](../getting-started/create-or-join-a-laboratory.md)。** 名前、部門、タイムゾーンなど、5つのステップです。
4. **[検査項目一覧を作り](../user-guide/test-catalogue.md)**、続いて[検査パネルと基準範囲](../user-guide/panels-and-reference-ranges.md)を作ります。どれも手で入力します。一括の取り込みはありません。
5. **[スタッフを招待し](../user-guide/users-and-access.md)**、それぞれに役割を与えます。
6. **[患者を追加します](../user-guide/patients.md)。** 来院した順に登録します。患者も過去の検査結果も一括では取り込めないので、それ以前の記録は、以前のシステムが保管庫になります。
7. **[検査依頼を受けます](../user-guide/orders.md)。** HL7 v2の検査依頼メッセージを送れるシステムなら、ファイルとして1件ずつ渡せ、それぞれが検査依頼の下書きになります。詳しくは[システム連携](../user-guide/interoperability.md)で説明しています。常時連携はありません。
8. 作業台を切り替える前に、本物の検体で検査結果を **[入力](../user-guide/result-entry.md)し、[発行](../user-guide/result-review-and-release.md)します**。信頼できるまで、両方のシステムを並べて動かしてください。

## 患者のいる検体と、いない検体を分けます {/* #sort-the-samples-that-have-a-patient-from-those-that-dont */}

LabVantageは、検体だけでなく、実験ノート、作業の実行、科学データも扱います。LabFlowが引き受けるのは臨床の部分だけなので、まず先月の仕事を2つに分けてください。人の検査の依頼とともに届いた検体は移せます。安定性試験、製品のバッチ、研究ノートは移せず、ここに入れる場所もありません。

移せるほうで新しくなるのは、人の扱いです。LabFlowでは、検査依頼の前に[患者の記録](../user-guide/patients.md)が必要で、基準範囲はその患者の年齢と性別から決まります。製品の規格として持っていた区分は、[基準範囲として入力](../user-guide/panels-and-reference-ranges.md)する必要があります。LabVantageをブラウザーで使っていたスタッフには、ここでも同じです。以前のシステムは、試験に必要な間、読める状態にしておいてください。

## LabVantage LIMSの料金 {/* #labvantage-limss-prices */}

2026年12月20日に自身のページに書かれていたもので、通貨の換算はしていません。LabFlowの料金は[料金のページ](https://labflow.aoneahsan.com/pricing/)にあります。

| プラン | 価格 | ページの記載 | 出典ページ |
|---|---|---|---|
| LabVantage LIMS | 見積もりのみ | 見積もりのみ（Book a demo）。ページに価格はありません | <a href="https://www.labvantage.com/" target="_blank" rel="noopener noreferrer nofollow">出典</a> |


## それぞれが、できると書いていること {/* #what-each-one-says-it-does */}

「確かめたページに記載なし」は「できない」という意味ではありません。LabVantage LIMSに尋ねてください。LabFlowの列には、公開済みのものだけを挙げています。

| 確認した項目 | LabVantage LIMS | LabFlow |
|---|---|---|
| 料金が公開ページに載っている | 非対応（<a href="https://www.labvantage.com/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり |
| 無料プラン、または本人は無料で利用できる | 確認したページには記載なし | あり |
| 患者が自分の結果をオンラインで確認できる | 確認したページには記載なし | あり。LabFlowを使う検査室の結果が対象です。 |
| 誰に記録を見せるか本人が決められる | 確認したページには記載なし | はい。確定した報告書1通をリンクで、記録全体を家族や介護者に、選んだ分野を検査室に。どれも本人が止められます。 |
| 一部分だけを共有できる（検査1件、報告書1通） | 確認したページには記載なし | はい。本人が、ほかの検査室に見せる検査の分野を選びます。たとえば血液学だけにでき、あとで変えられます。検査室は発行済みの報告書を読むだけで、何も変更しません。 |
| 検査室が本人の識別番号でアクセスを申請し、本人が承認する | 確認したページには記載なし | はい。本人がLabFlow IDを見せ、検査室がそのIDで申請します。本人が承諾するまで何も開きません。 |
| 後からアクセス権を取り下げられる | 確認したページには記載なし | あり |
| 何年も保存することをページに明記している | 確認したページには記載なし | 一部対応。無料プランは12か月保存し、その後は読み取り専用になります。有料プランに上限はありません。何年という約束はしていません。 |
| 精度管理（QC）機能が組み込まれている | 確認したページには記載なし | あり |
| HL7またはFHIRのインターフェース | 確認したページには記載なし | 一部対応。ファイルとして入出力します。リアルタイムの連携はありません。 |
| 一つのアカウントで複数拠点を管理できる | 対応（<a href="https://www.labvantage.com/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり |
| Androidアプリ | 一部対応（<a href="https://www.labvantage.com/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり |
| ブラウザーで使える | 対応（<a href="https://www.labvantage.com/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり |
| デスクトップアプリ | 確認したページには記載なし | いいえ。現在の製品にはありません。ブラウザーとAndroidのみです。 |
| バックアップへの取り組みをページに明記している | 確認したページには記載なし | いいえ。現在、バックアップや復旧について約束していません。 |
| 検査室向けの分析機能 | 対応（<a href="https://www.labvantage.com/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり |
| オフラインでも採取業務を続けられる | 確認したページには記載なし | あり |
| システムからSMSまたはWhatsAppで報告書を送る | 確認したページには記載なし | いいえ。端末でSMS用のリンクが開きます。システムからは送信されません。 |
| 提供元がクラウドでホスティングする | 対応（<a href="https://www.labvantage.com/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり。ホスティングのみです。施設内への設置は提供していません。 |
| ソースコードが公開されている | 確認したページには記載なし | いいえ |


## LabFlowにないもの {/* #what-labflow-does-not-have */}

LabFlowにデスクトップアプリはなく、保存期間もバックアップも約束していません。本番で使っている検査室はまだありません。全体の一覧は[現状と制限](../roadmap.md)にあります。
