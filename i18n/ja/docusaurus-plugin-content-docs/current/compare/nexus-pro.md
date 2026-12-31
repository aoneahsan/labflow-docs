---
slug: /compare/nexus-pro
title: "Nexus Pro LIMSからLabFlowへの移行"
description: "Nexus Pro LIMSからLabFlowへの移行：引き継げるものと引き継げないもの、Nexus Pro LIMS自身のページに2026年12月20日の時点で書かれていた料金と機能をまとめています。"
keywords:
  - Nexus Pro LIMS 代替
  - Nexus Pro LIMSからの移行
  - LabFlowとNexus Pro LIMSの比較
image: /img/labflow-social-card.png
last_update:
  date: 2026-12-20
---

# Nexus Pro LIMSからLabFlowへの移行

BITLOGIXの、診断検査室向けのルピー建てLIMS。Nexus Pro Cloudには無料プランと月額プランがあり、オンプレミス版は見積もりです。患者、臨床医、配送担当者向けのモバイルアプリがあります。 **最終確認：2026年12月20日。** <a href="https://www.nexusprolims.com" target="_blank" rel="noopener noreferrer nofollow">Nexus Pro LIMSをご自身で確かめてください</a>。ここより新しいことが書かれていれば、正しいのはそちらです。

LabFlow自身の制限も含めた項目ごとの比較は、[LabFlowのサイト](https://labflow.aoneahsan.com/compare/nexus-pro/)にあります。このページで扱うのは、移行の進め方です。

## 移る前に {/* #before-you-move */}

- クラウドに加えてオンプレミスの選択肢、検査室と並ぶ放射線モジュール、システムからのSMS、WhatsApp、メールでの報告書の送付がよいなら、Nexus Proを選んでください。
- 不合格の管理ランがそこで測った検査結果を止め、Freemiumの90日に対して12か月分の記録を残す無料プランがあり、報告の経路ではなく患者が管理する記録を求めるなら、LabFlowを選んでください。

Nexus Pro LIMS自身のページによると、手放すことになるもの：

- システムからSMSまたはWhatsAppで報告書を送る。LabFlowでは、端末でSMS用のリンクが開きます。システムからは送信されません。

## 移行の手順 {/* #the-move-step-by-step */}

1. **先にNexus Pro LIMSからデータを取り出します。** 何かを解約する前に、データをどう取り出せるかをNexus Pro LIMSに尋ねてください。その点は、私たちは確かめていません。写しは残しておいてください。LabFlowがそれを直接読むことはありません。
2. **[アカウントを作ります](../getting-started/quick-start.md)。** ログインはGoogleで行い、設定するパスワードはありません。
3. **[検査室を設定します](../getting-started/create-or-join-a-laboratory.md)。** 名前、部門、タイムゾーンなど、5つのステップです。
4. **[検査項目一覧を作り](../user-guide/test-catalogue.md)**、続いて[検査パネルと基準範囲](../user-guide/panels-and-reference-ranges.md)を作ります。どれも手で入力します。一括の取り込みはありません。
5. **[スタッフを招待し](../user-guide/users-and-access.md)**、それぞれに役割を与えます。
6. **[患者を追加します](../user-guide/patients.md)。** 来院した順に登録します。患者も過去の検査結果も一括では取り込めないので、それ以前の記録は、以前のシステムが保管庫になります。
7. **[検査依頼を受けます](../user-guide/orders.md)。** HL7 v2の検査依頼メッセージを送れるシステムなら、ファイルとして1件ずつ渡せ、それぞれが検査依頼の下書きになります。詳しくは[システム連携](../user-guide/interoperability.md)で説明しています。常時連携はありません。
8. 作業台を切り替える前に、本物の検体で検査結果を **[入力](../user-guide/result-entry.md)し、[発行](../user-guide/result-review-and-release.md)します**。信頼できるまで、両方のシステムを並べて動かしてください。

## 数え方の違う、2つの無料プラン {/* #two-free-plans-counted-differently */}

Nexus Proは今、料金をページに載せていて、どの製品にも無料プランがあります。まず、2つの無料プランに含まれるものを比べてください。Nexus ProのFreemiumは3つのセンターと1日10症例までで、データを90日間保存します。LabFlowの無料プランは1拠点と月2,000件の検査までで、記録は12か月保存した後、読み取り専用になります。症例と検査は単位が違うので、選ぶ前に、自分たちの普段の1週間を両方の数え方で数えてください。無料プランの上では、Nexus ProのStandardが月7,999パキスタンルピーと1症例ごとに2パキスタンルピー、LabFlowの[有料プラン](https://labflow.aoneahsan.com/pricing/)はドル建ての月額固定で、検査ごとの追加はありません。

一緒に移らないものもあります。Nexus Proは分析装置を接続しますが、LabFlowではスタッフが検査結果を入力します。Nexus Proは自分たちのサーバーでも動きますが、LabFlowはホスティングだけです。[検査項目一覧](../user-guide/test-catalogue.md)に責任を持つ人も必要で、その人には落ち着いて作業できる数日が要ります。日付より先に、その人を決めてください。

出張採取は、もっとうまく引き継げます。採血担当者は[Androidアプリ](../getting-started/android-app.md)で仕事をし、電波がなくても訪問を記録でき、住所を読めるのは訪問に割り当てられた人だけです。訪問がとりうる9つの状態は[訪問の流れ](../user-guide/home-collection.md)で説明しています。Nexus Proのアカウントを閉じる前に、その後いつまで記録を読めるかを尋ねてください。Freemiumについては、データを90日間保存するとページに書かれています。

## Nexus Pro LIMSの料金 {/* #nexus-pro-limss-prices */}

2026年12月20日に自身のページに書かれていたもので、通貨の換算はしていません。LabFlowの料金は[料金のページ](https://labflow.aoneahsan.com/pricing/)にあります。

| プラン | 価格 | ページの記載 | 出典ページ |
|---|---|---|---|
| Freemium（Nexus Pro Cloud） | Free | 無料、期間の制限なし。3センター、1日10件、データ保存90日、メールサポート | <a href="https://www.nexusprolims.com/" target="_blank" rel="noopener noreferrer nofollow">出典</a> |
| Standard（Nexus Pro Cloud） | 月7,999パキスタンルピー | 別途1件あたりPKR 2。15日間の無料体験、カード不要。センター数と件数は無制限 | <a href="https://www.nexusprolims.com/" target="_blank" rel="noopener noreferrer nofollow">出典</a> |
| Premium | 見積もりのみ | 見積もりのみ（Custom、組織ごとに見積もり）。クラウドまたはオンプレミス。価格は件数に応じて決まります | <a href="https://www.nexusprolims.com/" target="_blank" rel="noopener noreferrer nofollow">出典</a> |
| Nexus Pro On-Prem | 見積もりのみ | 見積もりのみ（Custom Pricing）。自社サーバーで運用 | <a href="https://www.nexusprolims.com/" target="_blank" rel="noopener noreferrer nofollow">出典</a> |


## それぞれが、できると書いていること {/* #what-each-one-says-it-does */}

「確かめたページに記載なし」は「できない」という意味ではありません。Nexus Pro LIMSに尋ねてください。LabFlowの列には、公開済みのものだけを挙げています。

| 確認した項目 | Nexus Pro LIMS | LabFlow |
|---|---|---|
| 料金が公開ページに載っている | 対応（<a href="https://www.nexusprolims.com/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり |
| 無料プラン、または本人は無料で利用できる | 対応（<a href="https://www.nexusprolims.com/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり |
| 患者が自分の結果をオンラインで確認できる | 対応（<a href="https://www.nexusprolims.com/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり。LabFlowを使う検査室の結果が対象です。 |
| 誰に記録を見せるか本人が決められる | 確認したページには記載なし | はい。確定した報告書1通をリンクで、記録全体を家族や介護者に、選んだ分野を検査室に。どれも本人が止められます。 |
| 一部分だけを共有できる（検査1件、報告書1通） | 確認したページには記載なし | はい。本人が、ほかの検査室に見せる検査の分野を選びます。たとえば血液学だけにでき、あとで変えられます。検査室は発行済みの報告書を読むだけで、何も変更しません。 |
| 検査室が本人の識別番号でアクセスを申請し、本人が承認する | 確認したページには記載なし | はい。本人がLabFlow IDを見せ、検査室がそのIDで申請します。本人が承諾するまで何も開きません。 |
| 後からアクセス権を取り下げられる | 確認したページには記載なし | あり |
| 何年も保存することをページに明記している | 確認したページには記載なし | 一部対応。無料プランは12か月保存し、その後は読み取り専用になります。有料プランに上限はありません。何年という約束はしていません。 |
| 精度管理（QC）機能が組み込まれている | 確認したページには記載なし | あり |
| HL7またはFHIRのインターフェース | 確認したページには記載なし | 一部対応。ファイルとして入出力します。リアルタイムの連携はありません。 |
| 一つのアカウントで複数拠点を管理できる | 一部対応（<a href="https://www.nexusprolims.com/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり |
| Androidアプリ | 一部対応（<a href="https://www.nexusprolims.com/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり |
| ブラウザーで使える | 一部対応（<a href="https://www.nexusprolims.com/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり |
| デスクトップアプリ | 確認したページには記載なし | いいえ。現在の製品にはありません。ブラウザーとAndroidのみです。 |
| バックアップへの取り組みをページに明記している | 確認したページには記載なし | いいえ。現在、バックアップや復旧について約束していません。 |
| 検査室向けの分析機能 | 一部対応（<a href="https://www.nexusprolims.com/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり |
| オフラインでも採取業務を続けられる | 確認したページには記載なし | あり |
| システムからSMSまたはWhatsAppで報告書を送る | 対応（<a href="https://www.nexusprolims.com/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | いいえ。端末でSMS用のリンクが開きます。システムからは送信されません。 |
| 提供元がクラウドでホスティングする | 対応（<a href="https://www.nexusprolims.com/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり。ホスティングのみです。施設内への設置は提供していません。 |
| ソースコードが公開されている | 確認したページには記載なし | いいえ |


## LabFlowにないもの {/* #what-labflow-does-not-have */}

LabFlowにデスクトップアプリはなく、保存期間もバックアップも約束していません。本番で使っている検査室はまだありません。全体の一覧は[現状と制限](../roadmap.md)にあります。
