---
slug: /compare/clinisys-orchard
title: "Clinisys OrchardからLabFlowへの移行"
description: "Clinisys Orchard PathologyからLabFlowへの移行：引き継げるもの、引き継げないもの、2026年12月20日に自身のページに書かれていた料金と機能をまとめています。"
keywords:
  - Clinisys Orchard Pathology 代替
  - Clinisys Orchard Pathologyからの移行
  - LabFlowとClinisys Orchard Pathologyの比較
image: /img/labflow-social-card.png
last_update:
  date: 2026-12-20
---

# Clinisys Orchard PathologyからLabFlowへの移行

Clinisysの製品群にある、ウェブベースの病理モジュール。大規模な業務の流れと機器との連携を一つのシステムで使いたい検査室向けです。 **最終確認：2026年12月20日。** <a href="https://www.clinisys.com" target="_blank" rel="noopener noreferrer nofollow">Clinisys Orchard Pathologyをご自身で確かめてください</a>。ここより新しいことが書かれていれば、正しいのはそちらです。

LabFlow自身の制限も含めた項目ごとの比較は、[LabFlowのサイト](https://labflow.aoneahsan.com/compare/clinisys-orchard/)にあります。このページで扱うのは、移行の進め方です。

## 移る前に {/* #before-you-move */}

- 調達部門を通じて購入する病院や大規模な病理検査室で、連携するモジュールの多い会社を選びたいなら、Clinisys Orchardを選んでください。
- 独立した検査室で、登録し、価格を確かめ、同じ週のうちに検査結果を発行して、患者がオンラインで読めるようにしたいなら、LabFlowを選んでください。

## 移行の手順 {/* #the-move-step-by-step */}

1. **先にClinisys Orchard Pathologyからデータを取り出します。** 何かを解約する前に、データをどう取り出せるかをClinisys Orchard Pathologyに尋ねてください。その点は、私たちは確かめていません。写しは残しておいてください。LabFlowがそれを直接読むことはありません。
2. **[アカウントを作ります](../getting-started/quick-start.md)。** ログインはGoogleで行い、設定するパスワードはありません。
3. **[検査室を設定します](../getting-started/create-or-join-a-laboratory.md)。** 名前、部門、タイムゾーンなど、5つのステップです。
4. **[検査項目一覧を作り](../user-guide/test-catalogue.md)**、続いて[検査パネルと基準範囲](../user-guide/panels-and-reference-ranges.md)を作ります。どれも手で入力します。一括の取り込みはありません。
5. **[スタッフを招待し](../user-guide/users-and-access.md)**、それぞれに役割を与えます。
6. **[患者を追加します](../user-guide/patients.md)。** 来院した順に登録します。患者も過去の検査結果も一括では取り込めないので、それ以前の記録は、以前のシステムが保管庫になります。
7. **[検査依頼を受けます](../user-guide/orders.md)。** HL7 v2の検査依頼メッセージを送れるシステムなら、ファイルとして1件ずつ渡せ、それぞれが検査依頼の下書きになります。詳しくは[システム連携](../user-guide/interoperability.md)で説明しています。常時連携はありません。
8. 作業台を切り替える前に、本物の検体で検査結果を **[入力](../user-guide/result-entry.md)し、[発行](../user-guide/result-review-and-release.md)します**。信頼できるまで、両方のシステムを並べて動かしてください。

## 組織の検査は、今の場所に残します {/* #keep-tissue-where-it-is */}

Orchard Pathologyが扱うのは症例です。LabFlowが扱うのは検体とその検査で、切り出しも、染色の工程も、項目別の病理報告書もありません。ですから、病理部門は移らないほうがよいでしょう。このページは、その隣にある検査室のためのものです。血球計算と生化学を行い、病院にあったからという理由で病院のシステムに載せられた検査室です。

その検査室は、機器の接続を失います。LabFlowには[直接のインターフェースがない](../roadmap.md)ので、分析装置ごとの検査結果を誰かが入力します。決める前に、いちばん忙しい朝に、かかる時間を測ってください。代わりに、採血管ごとの[受け渡し記録](../user-guide/specimens.md)と、自分たちの患者がログインできるポータルが手に入ります。検査結果をどう返してほしいかは、病院のIT部門に尋ねてください。届くのはファイルだからです。

## Clinisys Orchard Pathologyの料金 {/* #clinisys-orchard-pathologys-prices */}

2026年12月20日に自身のページに書かれていたもので、通貨の換算はしていません。LabFlowの料金は[料金のページ](https://labflow.aoneahsan.com/pricing/)にあります。

| プラン | 価格 | ページの記載 | 出典ページ |
|---|---|---|---|
| Orchard Pathology Module | 見積もりのみ | 見積もりのみ（contact our team）。ページに価格はありません | <a href="https://www.clinisys.com/us/en/products/clinisys-orchard-enterprise-pathology/" target="_blank" rel="noopener noreferrer nofollow">出典</a> |


## それぞれが、できると書いていること {/* #what-each-one-says-it-does */}

「確かめたページに記載なし」は「できない」という意味ではありません。Clinisys Orchard Pathologyに尋ねてください。LabFlowの列には、公開済みのものだけを挙げています。

| 確認した項目 | Clinisys Orchard Pathology | LabFlow |
|---|---|---|
| 料金が公開ページに載っている | 非対応（<a href="https://www.clinisys.com/us/en/products/clinisys-orchard-enterprise-pathology/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり |
| 無料プラン、または本人は無料で利用できる | 確認したページには記載なし | あり |
| 患者が自分の結果をオンラインで確認できる | 確認したページには記載なし | あり。LabFlowを使う検査室の結果が対象です。 |
| 誰に記録を見せるか本人が決められる | 確認したページには記載なし | はい。確定した報告書1通をリンクで、記録全体を家族や介護者に、選んだ分野を検査室に。どれも本人が止められます。 |
| 一部分だけを共有できる（検査1件、報告書1通） | 確認したページには記載なし | はい。本人が、ほかの検査室に見せる検査の分野を選びます。たとえば血液学だけにでき、あとで変えられます。検査室は発行済みの報告書を読むだけで、何も変更しません。 |
| 検査室が本人の識別番号でアクセスを申請し、本人が承認する | 確認したページには記載なし | はい。本人がLabFlow IDを見せ、検査室がそのIDで申請します。本人が承諾するまで何も開きません。 |
| 後からアクセス権を取り下げられる | 確認したページには記載なし | あり |
| 何年も保存することをページに明記している | 確認したページには記載なし | 一部対応。無料プランは12か月保存し、その後は読み取り専用になります。有料プランに上限はありません。何年という約束はしていません。 |
| 精度管理（QC）機能が組み込まれている | 確認したページには記載なし | あり |
| HL7またはFHIRのインターフェース | 確認したページには記載なし | 一部対応。ファイルとして入出力します。リアルタイムの連携はありません。 |
| 一つのアカウントで複数拠点を管理できる | 確認したページには記載なし | あり |
| Androidアプリ | 確認したページには記載なし | あり |
| ブラウザーで使える | 対応（<a href="https://www.clinisys.com/us/en/products/clinisys-orchard-enterprise-pathology/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり |
| デスクトップアプリ | 確認したページには記載なし | いいえ。現在の製品にはありません。ブラウザーとAndroidのみです。 |
| バックアップへの取り組みをページに明記している | 確認したページには記載なし | いいえ。現在、バックアップや復旧について約束していません。 |
| 検査室向けの分析機能 | 対応（<a href="https://www.clinisys.com/us/en/products/clinisys-orchard-enterprise-pathology/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり |
| オフラインでも採取業務を続けられる | 確認したページには記載なし | あり |
| システムからSMSまたはWhatsAppで報告書を送る | 確認したページには記載なし | いいえ。端末でSMS用のリンクが開きます。システムからは送信されません。 |
| 提供元がクラウドでホスティングする | 確認したページには記載なし | あり。ホスティングのみです。施設内への設置は提供していません。 |
| ソースコードが公開されている | 確認したページには記載なし | いいえ |


## LabFlowにないもの {/* #what-labflow-does-not-have */}

LabFlowにデスクトップアプリはなく、保存期間もバックアップも約束していません。本番で使っている検査室はまだありません。全体の一覧は[現状と制限](../roadmap.md)にあります。
