---
slug: /compare/openelis-global
title: "OpenELIS GlobalからLabFlowへの移行"
description: "OpenELIS GlobalからLabFlowへの移行：引き継げるものと引き継げないもの、OpenELIS Global自身のページに2026年12月20日の時点で書かれていた料金と機能をまとめています。"
keywords:
  - OpenELIS Global 代替
  - OpenELIS Globalからの移行
  - LabFlowとOpenELIS Globalの比較
image: /img/labflow-social-card.png
last_update:
  date: 2026-12-20
---

# OpenELIS GlobalからLabFlowへの移行

Mozilla Public Licenseで公開されている、FHIRを標準とするオープンソースの検査室情報システム。省庁や導入事業者が、一つの施設から全国の網まで導入しています。 **最終確認：2026年12月20日。** <a href="https://openelis-global.org" target="_blank" rel="noopener noreferrer nofollow">OpenELIS Globalをご自身で確かめてください</a>。ここより新しいことが書かれていれば、正しいのはそちらです。

LabFlow自身の制限も含めた項目ごとの比較は、[LabFlowのサイト](https://labflow.aoneahsan.com/compare/openelis-global/)にあります。このページで扱うのは、移行の進め方です。

## 移る前に {/* #before-you-move */}

- 省庁、公衆衛生の網、または技術者のいる導入事業者で、多くの施設に、ライセンス費用のかからないFHIR標準のシステムを入れることが目標なら、OpenELIS Globalを選んでください。
- 導入チームのない一つの検査室で、ホスティング、患者ポータル、マーケットプレイスへの掲載が含まれているほうがよく、HL7とFHIRが常時接続ではなくファイルでも差し支えないなら、LabFlowを選んでください。

OpenELIS Global自身のページによると、手放すことになるもの：

- オープンソースです。

## 移行の手順 {/* #the-move-step-by-step */}

1. **先にOpenELIS Globalからデータを取り出します。** OpenELIS Globalはオープンソースで、自分たちで動かしているので、データベースの写しはすでに自由に取り出せます。残しておいてください。LabFlowがそれを直接読むことはありません。
2. **[アカウントを作ります](../getting-started/quick-start.md)。** ログインはGoogleで行い、設定するパスワードはありません。
3. **[検査室を設定します](../getting-started/create-or-join-a-laboratory.md)。** 名前、部門、タイムゾーンなど、5つのステップです。
4. **[検査項目一覧を作り](../user-guide/test-catalogue.md)**、続いて[検査パネルと基準範囲](../user-guide/panels-and-reference-ranges.md)を作ります。どれも手で入力します。一括の取り込みはありません。
5. **[スタッフを招待し](../user-guide/users-and-access.md)**、それぞれに役割を与えます。
6. **[患者を追加します](../user-guide/patients.md)。** 来院した順に登録します。患者も過去の検査結果も一括では取り込めないので、それ以前の記録は、以前のシステムが保管庫になります。
7. **[検査依頼を受けます](../user-guide/orders.md)。** HL7 v2の検査依頼メッセージを送れるシステムなら、ファイルとして1件ずつ渡せ、それぞれが検査依頼の下書きになります。詳しくは[システム連携](../user-guide/interoperability.md)で説明しています。常時連携はありません。
8. 作業台を切り替える前に、本物の検体で検査結果を **[入力](../user-guide/result-entry.md)し、[発行](../user-guide/result-review-and-release.md)します**。信頼できるまで、両方のシステムを並べて動かしてください。

## 自分たちのデータを使っているほかの人を確かめます {/* #ask-who-else-depends-on-your-data */}

OpenELIS Globalを使う施設は、多くの場合、大勢の中の一つです。省庁、事業、基準となる検査室が、FHIRを通してそこから読んでいるかもしれません。LabFlowに移ると、それは途切れます。誰かが求めたときに[FHIRをファイルとして書き出す](../user-guide/interoperability.md)だけだからです。日付を決める前に、誰がデータを受け取っているかを調べてください。国の報告書がそこから作られているなら、移行は自分たちだけで決められることではありません。

単独で動かしている民間の検査室なら、もっと簡単です。バックアップを取り、以前の環境を読める状態で残し、決めた月曜日から新しい患者でLabFlowを始めてください。LabFlowが公衆衛生当局に何かを届け出ることはありません。[集団の健康のページ](../user-guide/research-population-telemedicine.md)は数えるだけなので、法律で定められた届出は、手作業のままです。

## OpenELIS Globalの料金 {/* #openelis-globals-prices */}

2026年12月20日に自身のページに書かれていたもので、通貨の換算はしていません。LabFlowの料金は[料金のページ](https://labflow.aoneahsan.com/pricing/)にあります。

| プラン | 価格 | ページの記載 | 出典ページ |
|---|---|---|---|
| OpenELIS Global | Free | ライセンス費用なし、オープンソース（MPL）、ホスティングと導入は自己負担 | <a href="https://openelis-global.org/" target="_blank" rel="noopener noreferrer nofollow">出典</a> |


## それぞれが、できると書いていること {/* #what-each-one-says-it-does */}

「確かめたページに記載なし」は「できない」という意味ではありません。OpenELIS Globalに尋ねてください。LabFlowの列には、公開済みのものだけを挙げています。

| 確認した項目 | OpenELIS Global | LabFlow |
|---|---|---|
| 料金が公開ページに載っている | 対応（<a href="https://openelis-global.org/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり |
| 無料プラン、または本人は無料で利用できる | 対応（<a href="https://openelis-global.org/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり |
| 患者が自分の結果をオンラインで確認できる | 確認したページには記載なし | あり。LabFlowを使う検査室の結果が対象です。 |
| 誰に記録を見せるか本人が決められる | 確認したページには記載なし | はい。確定した報告書1通をリンクで、記録全体を家族や介護者に、選んだ分野を検査室に。どれも本人が止められます。 |
| 一部分だけを共有できる（検査1件、報告書1通） | 確認したページには記載なし | はい。本人が、ほかの検査室に見せる検査の分野を選びます。たとえば血液学だけにでき、あとで変えられます。検査室は発行済みの報告書を読むだけで、何も変更しません。 |
| 検査室が本人の識別番号でアクセスを申請し、本人が承認する | 確認したページには記載なし | はい。本人がLabFlow IDを見せ、検査室がそのIDで申請します。本人が承諾するまで何も開きません。 |
| 後からアクセス権を取り下げられる | 確認したページには記載なし | あり |
| 何年も保存することをページに明記している | 確認したページには記載なし | 一部対応。無料プランは12か月保存し、その後は読み取り専用になります。有料プランに上限はありません。何年という約束はしていません。 |
| 精度管理（QC）機能が組み込まれている | 確認したページには記載なし | あり |
| HL7またはFHIRのインターフェース | 対応（<a href="https://openelis-global.org/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | 一部対応。ファイルとして入出力します。リアルタイムの連携はありません。 |
| 一つのアカウントで複数拠点を管理できる | 対応（<a href="https://openelis-global.org/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり |
| Androidアプリ | 確認したページには記載なし | あり |
| ブラウザーで使える | 確認したページには記載なし | あり |
| デスクトップアプリ | 確認したページには記載なし | いいえ。現在の製品にはありません。ブラウザーとAndroidのみです。 |
| バックアップへの取り組みをページに明記している | 確認したページには記載なし | いいえ。現在、バックアップや復旧について約束していません。 |
| 検査室向けの分析機能 | 確認したページには記載なし | あり |
| オフラインでも採取業務を続けられる | 確認したページには記載なし | あり |
| システムからSMSまたはWhatsAppで報告書を送る | 確認したページには記載なし | いいえ。端末でSMS用のリンクが開きます。システムからは送信されません。 |
| 提供元がクラウドでホスティングする | 確認したページには記載なし | あり。ホスティングのみです。施設内への設置は提供していません。 |
| ソースコードが公開されている | 対応（<a href="https://openelis-global.org/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | いいえ |


## LabFlowにないもの {/* #what-labflow-does-not-have */}

LabFlowにデスクトップアプリはなく、保存期間もバックアップも約束していません。本番で使っている検査室はまだありません。全体の一覧は[現状と制限](../roadmap.md)にあります。
