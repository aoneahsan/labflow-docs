---
slug: /compare/commonhealth
title: "CommonHealthからLabFlowへの移行"
description: "CommonHealthからLabFlowへの移行：引き継げるもの、引き継げないもの、CommonHealth自身のページに2026年12月20日の時点で書かれていた料金と機能をまとめています。"
keywords:
  - CommonHealth 代替
  - CommonHealthからの移行
  - LabFlowとCommonHealthの比較
image: /img/labflow-social-card.png
last_update:
  date: 2026-12-20
---

# CommonHealthからLabFlowへの移行

The Commons Projectの公共サービスのアプリ。複数の提供者から本人の健康データを集め、端末にだけ保存し、本人が信頼するサービスと共有します。 **最終確認：2026年12月20日。** <a href="https://www.commonhealth.org" target="_blank" rel="noopener noreferrer nofollow">CommonHealthをご自身で確かめてください</a>。ここより新しいことが書かれていれば、正しいのはそちらです。

LabFlow自身の制限も含めた項目ごとの比較は、[LabFlowのサイト](https://labflow.aoneahsan.com/compare/commonhealth/)にあります。このページで扱うのは、移行の進め方です。

## 移る前に {/* #before-you-move */}

- データを自分のスマートフォンにだけ置き、クラウドには決して置きたくなく、利用する医療機関がすでに取り込みの接続に対応しているなら、CommonHealthを選んでください。
- 検査結果を出すのが利用する検査室そのものなら、LabFlowを選んでください。記録はそこで一度書かれ、取り込みなしで届き、スマートフォンをなくしても残っているからです。

## 移行の手順 {/* #the-move-step-by-step */}

記録を持ち込む方法はありません。LabFlowは、CommonHealthからも、ほかのどのシステムからも、何も取り込みません。

1. **CommonHealthにあるものを残しておきます。** ダウンロードできるものはダウンロードし、自分の場所に保管してください。私たちが確かめたページには、利用をやめた後にいつまで見られるかは書かれていません。
2. **LabFlowを使っている検査室を探します。** [ディレクトリ](https://labflow.aoneahsan.com/laboratories/)には、掲載を公開した検査室が並んでいます。LabFlowのポータルに入るのは、LabFlowを使う検査室の検査結果だけです。
3. **[患者ポータルを開きます](../user-guide/patient-portal.md)。** 検査室がアカウントと記録を結び付け、何かを発行してからになります。
4. **[報告書を共有し、共有をやめます](../user-guide/patient-portal.md#sharing-and-stopping-it)。** いつでも自分で決められます。リンクを送ると、報告書1件の全体が開きます。ほかの検査室は[あなたのLabFlow ID](../user-guide/patient-portal.md#your-labflow-id)で申請し、あなたが分野ごとに答えます。

## データはそのスマートフォンに残ります {/* #your-data-stays-on-that-phone */}

CommonHealthが集めたものは端末に保管されます。アプリを削除すると、たった一つの写しがなくなるかもしれないので、LabFlowのために削除しないでください。置き換えるものはありません。LabFlowはスマートフォンの中にあるものを読めず、CommonHealthが集めに来られる接続も用意していません。

変わるのは、新しい検査結果の置き場所です。LabFlowを使う検査室は、ホスティングされたアカウントに保管し、患者はスマートフォンかコンピューターから[ログイン](../getting-started/quick-start.md)して開きます。健康のデータを会社のサーバーに置きたくなくてCommonHealthを選んだのなら、同意する前に[LabFlowが検査室と患者をどう分けているか](../architecture/tenancy-and-rls.md)を読み、納得できなければ断ってください。検査室は紙で渡せます。

## CommonHealthの料金 {/* #commonhealths-prices */}

2026年12月20日に自身のページに書かれていたもので、通貨の換算はしていません。LabFlowの料金は[料金のページ](https://labflow.aoneahsan.com/pricing/)にあります。

| プラン | 価格 | ページの記載 | 出典ページ |
|---|---|---|---|
| CommonHealth | 価格の記載なし | ページに価格の記載なし | <a href="https://www.commonhealth.org/" target="_blank" rel="noopener noreferrer nofollow">出典</a> |


## それぞれが、できると書いていること {/* #what-each-one-says-it-does */}

「確かめたページに記載なし」は「できない」という意味ではありません。CommonHealthに尋ねてください。LabFlowの列には、公開済みのものだけを挙げています。

| 確認した項目 | CommonHealth | LabFlow |
|---|---|---|
| 料金が公開ページに載っている | 非対応（<a href="https://www.commonhealth.org/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | あり |
| 無料プラン、または本人は無料で利用できる | 確認したページには記載なし | あり |
| 誰に記録を見せるか本人が決められる | 対応（<a href="https://www.commonhealth.org/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | はい。確定した報告書1通をリンクで、記録全体を家族や介護者に、選んだ分野を検査室に。どれも本人が止められます。 |
| 一部分だけを共有できる（検査1件、報告書1通） | 確認したページには記載なし | はい。本人が、ほかの検査室に見せる検査の分野を選びます。たとえば血液学だけにでき、あとで変えられます。検査室は発行済みの報告書を読むだけで、何も変更しません。 |
| 検査室が本人の識別番号でアクセスを申請し、本人が承認する | 確認したページには記載なし | はい。本人がLabFlow IDを見せ、検査室がそのIDで申請します。本人が承諾するまで何も開きません。 |
| 後からアクセス権を取り下げられる | 確認したページには記載なし | あり |
| 複数の検査室や診療所の記録を一か所にまとめられる | 対応（<a href="https://www.commonhealth.org/" target="_blank" rel="noopener noreferrer nofollow">出典</a>） | 一部対応。本人が利用したLabFlowの検査室すべてが対象です。LabFlow外からの取り込みはありません。 |
| 何年も保存することをページに明記している | 確認したページには記載なし | 一部対応。無料プランは12か月保存し、その後は読み取り専用になります。有料プランに上限はありません。何年という約束はしていません。 |
| Androidアプリ | 確認したページには記載なし | あり |
| ブラウザーで使える | 確認したページには記載なし | あり |


## LabFlowにないもの {/* #what-labflow-does-not-have */}

LabFlowにデスクトップアプリはなく、保存期間もバックアップも約束していません。本番で使っている検査室はまだありません。全体の一覧は[現状と制限](../roadmap.md)にあります。
