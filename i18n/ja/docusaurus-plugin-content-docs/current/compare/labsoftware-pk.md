---
slug: /compare/labsoftware-pk
title: "Labsoftware.pkからLabFlowへの移行"
description: "Labsoftware.pkからLabFlowへの移行：引き継げるものと引き継げないもの、Labsoftware.pk自身のページに2026年12月20日の時点で書かれていた料金と機能をまとめています。"
keywords:
  - Labsoftware.pk 代替
  - Labsoftware.pkからの移行
  - LabFlowとLabsoftware.pkの比較
image: /img/labflow-social-card.png
last_update:
  date: 2026-12-20
---

# Labsoftware.pkからLabFlowへの移行

ラホールの、クラウド型の検査室管理システム。ルピー建ての価格を公開し、SMS、メール、WhatsAppで報告書を送り、患者IDで開くオンラインの報告書ページがあります。 **最終確認：2026年12月20日。** <a href="https://www.labsoftware.pk" target="_blank" rel="noopener noreferrer nofollow">Labsoftware.pkをご自身で確かめてください</a>。ここより新しいことが書かれていれば、正しいのはそちらです。

LabFlow自身の制限も含めた項目ごとの比較は、[LabFlowのサイト](https://labflow.aoneahsan.com/compare/labsoftware-pk/)にあります。このページで扱うのは、移行の進め方です。

## 移る前に {/* #before-you-move */}

- ページにルピー建ての価格があり、SMSとWhatsAppで報告書を送れ、GrowthとEnterpriseのプランでデータベースのバックアップがあるパキスタンの会社がよいなら、Labsoftware.pkを選んでください。
- 初期設定費のない無料プラン、合格するまで検査結果を止める精度管理、そしてIDで探す報告書ではなく、どの検査室よりも長く残る患者のアカウントを求めるなら、LabFlowを選んでください。

Labsoftware.pk自身のページによると、手放すことになるもの：

- バックアップへの取り組みをページに明記している。LabFlowでは、現在、バックアップや復旧について約束していません。
- システムからSMSまたはWhatsAppで報告書を送る。LabFlowでは、端末でSMS用のリンクが開きます。システムからは送信されません。

## 移行の手順 {/* #the-move-step-by-step */}

1. **先にLabsoftware.pkからデータを取り出します。** 何かを解約する前に、データをどう取り出せるかをLabsoftware.pkに尋ねてください。その点は、私たちは確かめていません。写しは残しておいてください。LabFlowがそれを直接読むことはありません。
2. **[アカウントを作ります](../getting-started/quick-start.md)。** ログインはGoogleで行い、設定するパスワードはありません。
3. **[検査室を設定します](../getting-started/create-or-join-a-laboratory.md)。** 名前、部門、タイムゾーンなど、5つのステップです。
4. **[検査項目一覧を作り](../user-guide/test-catalogue.md)**、続いて[検査パネルと基準範囲](../user-guide/panels-and-reference-ranges.md)を作ります。どれも手で入力します。一括の取り込みはありません。
5. **[スタッフを招待し](../user-guide/users-and-access.md)**、それぞれに役割を与えます。
6. **[患者を追加します](../user-guide/patients.md)。** 来院した順に登録します。患者も過去の検査結果も一括では取り込めないので、それ以前の記録は、以前のシステムが保管庫になります。
7. **[検査依頼を受けます](../user-guide/orders.md)。** HL7 v2の検査依頼メッセージを送れるシステムなら、ファイルとして1件ずつ渡せ、それぞれが検査依頼の下書きになります。詳しくは[システム連携](../user-guide/interoperability.md)で説明しています。常時連携はありません。
8. 作業台を切り替える前に、本物の検体で検査結果を **[入力](../user-guide/result-entry.md)し、[発行](../user-guide/result-review-and-release.md)します**。信頼できるまで、両方のシステムを並べて動かしてください。

## 報告書を番号で覚えている患者 {/* #patients-who-know-their-report-by-a-number */}

Labsoftware.pkでは、患者がIDを入力すると報告書が見られます。LabFlowにそうしたページはありません。検査室がアカウントと記録を結び付けた後、患者がGoogleでログインします。数週間は、番号がどこへ行ったのかという電話が続くと見込んでおいてください。領収書にポータルのアドレスを印刷しておくと役に立ちます。

以前のアカウントを閉じる前に、求められる可能性のある報告書をすべて保存してください。LabFlowには過去の検査結果の取り込みがなく、Labsoftware.pkのページがデータベースのバックアップを挙げているのは、上位の2つのプランだけです。料金の通貨も変わります。これまではルピーで、一度だけのサーバー費用もありましたが、LabFlowは米ドルで、月ごとか年ごとに請求し、初期費用はありません。無料プランでは月に2,000件の検査ができ、Starterは患者500件の登録までです。

## Labsoftware.pkの料金 {/* #labsoftwarepks-prices */}

2026年12月20日に自身のページに書かれていたもので、通貨の換算はしていません。LabFlowの料金は[料金のページ](https://labflow.aoneahsan.com/pricing/)にあります。

| プラン | 価格 | ページの記載 | 出典ページ |
|---|---|---|---|
| Starter | 月5,000パキスタンルピー | 公正利用の目安は患者登録500件。サーバー設定費Rs. 10,000（1回のみ、返金不可） | <a href="https://www.labsoftware.pk/pricing" target="_blank" rel="noopener noreferrer nofollow">出典</a> |
| Growth | 6か月45,000パキスタンルピー | 患者登録は無制限、複数の採取センター、データベースのバックアップ。サーバー設定費Rs. 10,000（1回のみ） | <a href="https://www.labsoftware.pk/pricing" target="_blank" rel="noopener noreferrer nofollow">出典</a> |
| Enterprise | 年100,000パキスタンルピー | 患者登録は無制限、複数の採取センター、データベースのバックアップ。サーバー設定費Rs. 10,000（1回のみ） | <a href="https://www.labsoftware.pk/pricing" target="_blank" rel="noopener noreferrer nofollow">出典</a> |


## それぞれが、できると書いていること {/* #what-each-one-says-it-does */}

「確かめたページに記載なし」は「できない」という意味ではありません。Labsoftware.pkに尋ねてください。LabFlowの列には、公開済みのものだけを挙げています。

| 確認した項目 | Labsoftware.pk | LabFlow |
|---|---|---|
| 料金が公開ページに載っている | 対応（<a href="https://www.labsoftware.pk/pricing" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり |
| 無料プラン、または本人は無料で利用できる | 確認したページには記載なし | あり |
| 患者が自分の結果をオンラインで確認できる | 対応（<a href="https://www.labsoftware.pk/Patient-Online-Report" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり。LabFlowを使う検査室の結果が対象です。 |
| 誰に記録を見せるか本人が決められる | 確認したページには記載なし | はい。確定した報告書1通をリンクで、記録全体を家族や介護者に、選んだ分野を検査室に。どれも本人が止められます。 |
| 一部分だけを共有できる（検査1件、報告書1通） | 確認したページには記載なし | はい。本人が、ほかの検査室に見せる検査の分野を選びます。たとえば血液学だけにでき、あとで変えられます。検査室は発行済みの報告書を読むだけで、何も変更しません。 |
| 検査室が本人の識別番号でアクセスを申請し、本人が承認する | 確認したページには記載なし | はい。本人がLabFlow IDを見せ、検査室がそのIDで申請します。本人が承諾するまで何も開きません。 |
| 後からアクセス権を取り下げられる | 確認したページには記載なし | あり |
| 何年も保存することをページに明記している | 確認したページには記載なし | 一部対応。無料プランは12か月保存し、その後は読み取り専用になります。有料プランに上限はありません。何年という約束はしていません。 |
| 精度管理（QC）機能が組み込まれている | 確認したページには記載なし | あり |
| HL7またはFHIRのインターフェース | 確認したページには記載なし | 一部対応。ファイルとして入出力します。リアルタイムの連携はありません。 |
| 一つのアカウントで複数拠点を管理できる | 一部対応（<a href="https://www.labsoftware.pk/pricing" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり |
| Androidアプリ | 確認したページには記載なし | あり |
| ブラウザーで使える | 対応（<a href="https://www.labsoftware.pk/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり |
| デスクトップアプリ | 確認したページには記載なし | いいえ。現在の製品にはありません。ブラウザーとAndroidのみです。 |
| バックアップへの取り組みをページに明記している | 一部対応（<a href="https://www.labsoftware.pk/pricing" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | いいえ。現在、バックアップや復旧について約束していません。 |
| 検査室向けの分析機能 | 一部対応（<a href="https://www.labsoftware.pk/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり |
| オフラインでも採取業務を続けられる | 確認したページには記載なし | あり |
| システムからSMSまたはWhatsAppで報告書を送る | 対応（<a href="https://www.labsoftware.pk/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | いいえ。端末でSMS用のリンクが開きます。システムからは送信されません。 |
| 提供元がクラウドでホスティングする | 対応（<a href="https://www.labsoftware.pk/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり。ホスティングのみです。施設内への設置は提供していません。 |
| ソースコードが公開されている | 確認したページには記載なし | いいえ |


## LabFlowにないもの {/* #what-labflow-does-not-have */}

LabFlowにデスクトップアプリはなく、保存期間もバックアップも約束していません。本番で使っている検査室はまだありません。全体の一覧は[現状と制限](../roadmap.md)にあります。
