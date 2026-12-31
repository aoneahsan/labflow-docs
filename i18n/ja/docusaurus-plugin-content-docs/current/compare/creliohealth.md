---
slug: /compare/creliohealth
title: "CrelioHealthからLabFlowへの移行"
description: "CrelioHealthからLabFlowへの移行：引き継げるもの、引き継げないもの、CrelioHealth自身のページに2026年12月20日の時点で書かれていた料金と機能をまとめています。"
keywords:
  - CrelioHealth 代替
  - CrelioHealthからの移行
  - LabFlowとCrelioHealthの比較
image: /img/labflow-social-card.png
last_update:
  date: 2026-12-20
---

# CrelioHealthからLabFlowへの移行

診断検査室向けのクラウドLIS。料金は米国・カナダ向けの段階制とインド向けに分かれ、支援付きの段階では導入費用がかかります。 **最終確認：2026年12月20日。** <a href="https://creliohealth.com" target="_blank" rel="noopener noreferrer nofollow">CrelioHealthをご自身で確かめてください</a>。ここより新しいことが書かれていれば、正しいのはそちらです。

LabFlow自身の制限も含めた項目ごとの比較は、[LabFlowのサイト](https://labflow.aoneahsan.com/compare/creliohealth/)にあります。このページで扱うのは、移行の進め方です。

## 移る前に {/* #before-you-move */}

- 導入の支援、専任の担当者、システムからのSMSやWhatsAppでの報告書の送付が必要で、段階制の料金が検査量に合うなら、CrelioHealthを選んでください。
- 小さな検査室や新しい検査室で、無料を含むすべてのプランに精度管理と患者ポータルを求め、導入費用がなく、利用者数による段階ではなく検査室ごとの一つの価格がよいなら、LabFlowを選んでください。

CrelioHealth自身のページによると、手放すことになるもの：

- システムからSMSまたはWhatsAppで報告書を送る。LabFlowでは、端末でSMS用のリンクが開きます。システムからは送信されません。

## 移行の手順 {/* #the-move-step-by-step */}

1. **先にCrelioHealthからデータを取り出します。** 何かを解約する前に、データをどう取り出せるかをCrelioHealthに尋ねてください。その点は、私たちは確かめていません。写しは残しておいてください。LabFlowがそれを直接読むことはありません。
2. **[アカウントを作ります](../getting-started/quick-start.md)。** ログインはGoogleで行い、設定するパスワードはありません。
3. **[検査室を設定します](../getting-started/create-or-join-a-laboratory.md)。** 名前、部門、タイムゾーンなど、5つのステップです。
4. **[検査項目一覧を作り](../user-guide/test-catalogue.md)**、続いて[検査パネルと基準範囲](../user-guide/panels-and-reference-ranges.md)を作ります。どれも手で入力します。一括の取り込みはありません。
5. **[スタッフを招待し](../user-guide/users-and-access.md)**、それぞれに役割を与えます。
6. **[患者を追加します](../user-guide/patients.md)。** 来院した順に登録します。患者も過去の検査結果も一括では取り込めないので、それ以前の記録は、以前のシステムが保管庫になります。
7. **[検査依頼を受けます](../user-guide/orders.md)。** HL7 v2の検査依頼メッセージを送れるシステムなら、ファイルとして1件ずつ渡せ、それぞれが検査依頼の下書きになります。詳しくは[システム連携](../user-guide/interoperability.md)で説明しています。常時連携はありません。
8. 作業台を切り替える前に、本物の検体で検査結果を **[入力](../user-guide/result-entry.md)し、[発行](../user-guide/result-review-and-release.md)します**。信頼できるまで、両方のシステムを並べて動かしてください。

## 年間契約に合わせて時期を決めます {/* #timing-it-around-a-yearly-contract */}

CrelioHealthのプランは年額で示され、月払いは15%高く、米国ではSmartより上のプランに導入費用が加わります。ですから、最初に調べる日付は契約の更新日です。2、3か月前に[無料プラン](https://labflow.aoneahsan.com/pricing/)でLabFlowを始めれば、以前の契約が作業台を支えている間に、検査項目一覧を入力し、本物の検体をいくつか通せます。

変える必要がある習慣は、報告書の届け方です。CrelioHealthのページには、報告書をSMSやWhatsAppで送ると書かれています。LabFlowでは、発行した報告書は[患者ポータル](../user-guide/patient-portal.md)で待っています。今、メールアドレスのない患者を書き出し、受付でどう対応するかを決めてください。LabFlowも[メールのお知らせ](../user-guide/email-notifications.md)を送りますが、検査結果が入ることは決してありません。

## CrelioHealthの料金 {/* #creliohealths-prices */}

2026年12月20日に自身のページに書かれていたもので、通貨の換算はしていません。LabFlowの料金は[料金のページ](https://labflow.aoneahsan.com/pricing/)にあります。

| プラン | 価格 | ページの記載 | 出典ページ |
|---|---|---|---|
| Smart | 月600ドル | 年払い（年$7,200）、導入は自分で行う、米国とカナダのみ | <a href="https://creliohealth.com/lab-software/lis-pricing/" target="_blank" rel="noopener noreferrer nofollow">出典</a> |
| Optimized | 月1,400ドル | 年払い（年$16,800）、導入費用$7,500、米国とカナダのみ | <a href="https://creliohealth.com/lab-software/lis-pricing/" target="_blank" rel="noopener noreferrer nofollow">出典</a> |
| Pro | 月2,750ドル | 年払い（年$33,000）、導入費用$12,000、米国とカナダのみ | <a href="https://creliohealth.com/lab-software/lis-pricing/" target="_blank" rel="noopener noreferrer nofollow">出典</a> |
| Power | 月4,900ドル | 年払い（年$58,800）、導入費用$18,000、米国とカナダのみ | <a href="https://creliohealth.com/lab-software/lis-pricing/" target="_blank" rel="noopener noreferrer nofollow">出典</a> |
| Enterprise | 見積もりのみ | 見積もりのみ（Custom Pricing） | <a href="https://creliohealth.com/lab-software/lis-pricing/" target="_blank" rel="noopener noreferrer nofollow">出典</a> |
| 月払い | 価格の記載なし | 月払いは15%増しで利用可 | <a href="https://creliohealth.com/lab-software/lis-pricing/" target="_blank" rel="noopener noreferrer nofollow">出典</a> |
| Standard（インド） | 月8,000ルピー | 別途GST 18%、年間契約、導入費用₹10,000、インドのみ | <a href="https://creliohealth.com/in/lab-software/lis-pricing/" target="_blank" rel="noopener noreferrer nofollow">出典</a> |
| Advanced（インド） | 月15,000ルピー | 別途GST 18%、年間契約、導入費用₹20,000、インドのみ | <a href="https://creliohealth.com/in/lab-software/lis-pricing/" target="_blank" rel="noopener noreferrer nofollow">出典</a> |
| Premium（インド） | 月25,000ルピー | 別途GST 18%、年間契約、導入費用₹50,000、インドのみ | <a href="https://creliohealth.com/in/lab-software/lis-pricing/" target="_blank" rel="noopener noreferrer nofollow">出典</a> |
| Pure POL（専門ライセンス） | 月300ドル | 導入費用$2,500、検査室1か所、提供者1人、検査数の少ない診療所内検査室向け | <a href="https://creliohealth.com/lab-software/lis-pricing/" target="_blank" rel="noopener noreferrer nofollow">出典</a> |
| Lab Collector's Friend（専門ライセンス） | 月100ドル | 導入費用$500、利用者1人、追加の利用者は1人あたり月$15 | <a href="https://creliohealth.com/lab-software/lis-pricing/" target="_blank" rel="noopener noreferrer nofollow">出典</a> |


## それぞれが、できると書いていること {/* #what-each-one-says-it-does */}

「確かめたページに記載なし」は「できない」という意味ではありません。CrelioHealthに尋ねてください。LabFlowの列には、公開済みのものだけを挙げています。

| 確認した項目 | CrelioHealth | LabFlow |
|---|---|---|
| 料金が公開ページに載っている | 対応（<a href="https://creliohealth.com/lab-software/lis-pricing/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり |
| 無料プラン、または本人は無料で利用できる | 確認したページには記載なし | あり |
| 患者が自分の結果をオンラインで確認できる | 一部対応（<a href="https://creliohealth.com/lab-software/lis-pricing/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり。LabFlowを使う検査室の結果が対象です。 |
| 誰に記録を見せるか本人が決められる | 確認したページには記載なし | はい。確定した報告書1通をリンクで、記録全体を家族や介護者に、選んだ分野を検査室に。どれも本人が止められます。 |
| 一部分だけを共有できる（検査1件、報告書1通） | 確認したページには記載なし | はい。本人が、ほかの検査室に見せる検査の分野を選びます。たとえば血液学だけにでき、あとで変えられます。検査室は発行済みの報告書を読むだけで、何も変更しません。 |
| 検査室が本人の識別番号でアクセスを申請し、本人が承認する | 確認したページには記載なし | はい。本人がLabFlow IDを見せ、検査室がそのIDで申請します。本人が承諾するまで何も開きません。 |
| 後からアクセス権を取り下げられる | 確認したページには記載なし | あり |
| 何年も保存することをページに明記している | 確認したページには記載なし | 一部対応。無料プランは12か月保存し、その後は読み取り専用になります。有料プランに上限はありません。何年という約束はしていません。 |
| 精度管理（QC）機能が組み込まれている | 一部対応（<a href="https://creliohealth.com/lab-software/lis-pricing/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり |
| HL7またはFHIRのインターフェース | 対応（<a href="https://creliohealth.com/lab-software/lis-pricing/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | 一部対応。ファイルとして入出力します。リアルタイムの連携はありません。 |
| 一つのアカウントで複数拠点を管理できる | 一部対応（<a href="https://creliohealth.com/lab-software/lis-pricing/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり |
| Androidアプリ | 確認したページには記載なし | あり |
| ブラウザーで使える | 対応（<a href="https://creliohealth.com/lab-software/lis-pricing/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり |
| デスクトップアプリ | 確認したページには記載なし | いいえ。現在の製品にはありません。ブラウザーとAndroidのみです。 |
| バックアップへの取り組みをページに明記している | 確認したページには記載なし | いいえ。現在、バックアップや復旧について約束していません。 |
| 検査室向けの分析機能 | 一部対応（<a href="https://creliohealth.com/lab-software/lis-pricing/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり |
| オフラインでも採取業務を続けられる | 確認したページには記載なし | あり |
| システムからSMSまたはWhatsAppで報告書を送る | 対応（<a href="https://creliohealth.com/in/lab-software/lis-pricing/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | いいえ。端末でSMS用のリンクが開きます。システムからは送信されません。 |
| 提供元がクラウドでホスティングする | 対応（<a href="https://creliohealth.com/lab-software/lis-pricing/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり。ホスティングのみです。施設内への設置は提供していません。 |
| ソースコードが公開されている | 確認したページには記載なし | いいえ |


## LabFlowにないもの {/* #what-labflow-does-not-have */}

LabFlowにデスクトップアプリはなく、保存期間もバックアップも約束していません。本番で使っている検査室はまだありません。全体の一覧は[現状と制限](../roadmap.md)にあります。
