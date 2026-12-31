---
slug: /compare/cloudpos-laboratory
title: "CloudPOSからLabFlowへの移行"
description: "CloudPOS Medical Laboratory SoftwareからLabFlowへの移行：引き継げるもの、引き継げないもの、2026年12月20日の時点での料金と機能をまとめています。"
keywords:
  - CloudPOS Medical Laboratory Software 代替
  - CloudPOS Medical Laboratory Softwareからの移行
  - LabFlowとCloudPOS Medical Laboratory Softwareの比較
image: /img/labflow-social-card.png
last_update:
  date: 2026-12-20
---

# CloudPOS Medical Laboratory SoftwareからLabFlowへの移行

パキスタンの、診断・病理検査室向けのPOS兼管理システム。請求、複数支店の管理、WhatsAppとSMSでの報告書の送付、FBR税務連携を備えています。 **最終確認：2026年12月20日。** <a href="https://cloudpos.pk" target="_blank" rel="noopener noreferrer nofollow">CloudPOS Medical Laboratory Softwareをご自身で確かめてください</a>。ここより新しいことが書かれていれば、正しいのはそちらです。

LabFlow自身の制限も含めた項目ごとの比較は、[LabFlowのサイト](https://labflow.aoneahsan.com/compare/cloudpos-laboratory/)にあります。このページで扱うのは、移行の進め方です。

## 移る前に {/* #before-you-move */}

- パキスタンの検査室で、請求、FBRと州の税務連携、WhatsAppでの報告書の送付が何より先に必要で、デモの電話をくれる地元の会社がよいなら、CloudPOSを選んでください。
- 発行前の確認、精度管理、すべての検体の受け渡し記録、患者の手元に残るポータルという臨床の記録そのものを求め、ページに価格があり、無料プランから始めたいなら、LabFlowを選んでください。

CloudPOS Medical Laboratory Software自身のページによると、手放すことになるもの：

- バックアップへの取り組みをページに明記している。LabFlowでは、現在、バックアップや復旧について約束していません。
- システムからSMSまたはWhatsAppで報告書を送る。LabFlowでは、端末でSMS用のリンクが開きます。システムからは送信されません。

## 移行の手順 {/* #the-move-step-by-step */}

1. **先にCloudPOS Medical Laboratory Softwareからデータを取り出します。** 何かを解約する前に、データをどう取り出せるかをCloudPOS Medical Laboratory Softwareに尋ねてください。その点は、私たちは確かめていません。写しは残しておいてください。LabFlowがそれを直接読むことはありません。
2. **[アカウントを作ります](../getting-started/quick-start.md)。** ログインはGoogleで行い、設定するパスワードはありません。
3. **[検査室を設定します](../getting-started/create-or-join-a-laboratory.md)。** 名前、部門、タイムゾーンなど、5つのステップです。
4. **[検査項目一覧を作り](../user-guide/test-catalogue.md)**、続いて[検査パネルと基準範囲](../user-guide/panels-and-reference-ranges.md)を作ります。どれも手で入力します。一括の取り込みはありません。
5. **[スタッフを招待し](../user-guide/users-and-access.md)**、それぞれに役割を与えます。
6. **[患者を追加します](../user-guide/patients.md)。** 来院した順に登録します。患者も過去の検査結果も一括では取り込めないので、それ以前の記録は、以前のシステムが保管庫になります。
7. **[検査依頼を受けます](../user-guide/orders.md)。** HL7 v2の検査依頼メッセージを送れるシステムなら、ファイルとして1件ずつ渡せ、それぞれが検査依頼の下書きになります。詳しくは[システム連携](../user-guide/interoperability.md)で説明しています。常時連携はありません。
8. 作業台を切り替える前に、本物の検体で検査結果を **[入力](../user-guide/result-entry.md)し、[発行](../user-guide/result-review-and-release.md)します**。信頼できるまで、両方のシステムを並べて動かしてください。

## レジはそのまま、作業台を替えます {/* #keep-the-till-change-the-bench */}

CloudPOSは窓口の仕事をします。請求書、支店、FBRと州の当局への税の報告です。LabFlowには、どの国の税の連携もありません。今、同じ画面で税務上の請求書を印刷しているなら、そのためにCloudPOSかほかのPOSを残し、来院のうち検査室の部分は別に入力する必要があります。

代わりに作業台が得るのは、発行の管理です。検査ごとに、受領確認が必要な[緊急異常値](../user-guide/test-catalogue.md)を設定でき、[精度管理の測定](../user-guide/quality-control.md)は、その管理試料自身の統計に照らして判定されます。WhatsAppの報告書は自動では届かなくなるので、[自分の報告書の開き方](../user-guide/patient-portal.md)を前もって患者に伝えてください。支店が複数あるなら、「複数拠点」プランをご覧ください。料金は支店ごとではなく、組織全体で一つです。

## CloudPOS Medical Laboratory Softwareの料金 {/* #cloudpos-medical-laboratory-softwares-prices */}

2026年12月20日に自身のページに書かれていたもので、通貨の換算はしていません。LabFlowの料金は[料金のページ](https://labflow.aoneahsan.com/pricing/)にあります。

| プラン | 価格 | ページの記載 | 出典ページ |
|---|---|---|---|
| CloudPOS Medical Laboratory Software | 見積もりのみ | 見積もりのみ（Book a Free Demo）。ページに価格はありません | <a href="https://cloudpos.pk/medical-laboratory-software" target="_blank" rel="noopener noreferrer nofollow">出典</a> |


## それぞれが、できると書いていること {/* #what-each-one-says-it-does */}

「確かめたページに記載なし」は「できない」という意味ではありません。CloudPOS Medical Laboratory Softwareに尋ねてください。LabFlowの列には、公開済みのものだけを挙げています。

| 確認した項目 | CloudPOS Medical Laboratory Software | LabFlow |
|---|---|---|
| 料金が公開ページに載っている | 非対応（<a href="https://cloudpos.pk/medical-laboratory-software" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり |
| 無料プラン、または本人は無料で利用できる | 確認したページには記載なし | あり |
| 患者が自分の結果をオンラインで確認できる | 確認したページには記載なし | あり。LabFlowを使う検査室の結果が対象です。 |
| 誰に記録を見せるか本人が決められる | 確認したページには記載なし | はい。確定した報告書1通をリンクで、記録全体を家族や介護者に、選んだ分野を検査室に。どれも本人が止められます。 |
| 一部分だけを共有できる（検査1件、報告書1通） | 確認したページには記載なし | はい。本人が、ほかの検査室に見せる検査の分野を選びます。たとえば血液学だけにでき、あとで変えられます。検査室は発行済みの報告書を読むだけで、何も変更しません。 |
| 検査室が本人の識別番号でアクセスを申請し、本人が承認する | 確認したページには記載なし | はい。本人がLabFlow IDを見せ、検査室がそのIDで申請します。本人が承諾するまで何も開きません。 |
| 後からアクセス権を取り下げられる | 確認したページには記載なし | あり |
| 何年も保存することをページに明記している | 確認したページには記載なし | 一部対応。無料プランは12か月保存し、その後は読み取り専用になります。有料プランに上限はありません。何年という約束はしていません。 |
| 精度管理（QC）機能が組み込まれている | 確認したページには記載なし | あり |
| HL7またはFHIRのインターフェース | 確認したページには記載なし | 一部対応。ファイルとして入出力します。リアルタイムの連携はありません。 |
| 一つのアカウントで複数拠点を管理できる | 対応（<a href="https://cloudpos.pk/medical-laboratory-software" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり |
| Androidアプリ | 確認したページには記載なし | あり |
| ブラウザーで使える | 一部対応（<a href="https://cloudpos.pk/medical-laboratory-software" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり |
| デスクトップアプリ | 確認したページには記載なし | いいえ。現在の製品にはありません。ブラウザーとAndroidのみです。 |
| バックアップへの取り組みをページに明記している | 対応（<a href="https://cloudpos.pk/medical-laboratory-software" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | いいえ。現在、バックアップや復旧について約束していません。 |
| 検査室向けの分析機能 | 一部対応（<a href="https://cloudpos.pk/medical-laboratory-software" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり |
| オフラインでも採取業務を続けられる | 一部対応（<a href="https://cloudpos.pk/medical-laboratory-software" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり |
| システムからSMSまたはWhatsAppで報告書を送る | 対応（<a href="https://cloudpos.pk/medical-laboratory-software" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | いいえ。端末でSMS用のリンクが開きます。システムからは送信されません。 |
| 提供元がクラウドでホスティングする | 対応（<a href="https://cloudpos.pk/medical-laboratory-software" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり。ホスティングのみです。施設内への設置は提供していません。 |
| ソースコードが公開されている | 確認したページには記載なし | いいえ |


## LabFlowにないもの {/* #what-labflow-does-not-have */}

LabFlowにデスクトップアプリはなく、保存期間もバックアップも約束していません。本番で使っている検査室はまだありません。全体の一覧は[現状と制限](../roadmap.md)にあります。
