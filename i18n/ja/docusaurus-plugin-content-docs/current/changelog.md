---
sidebar_position: 89
slug: /changelog
sidebar_label: 変更履歴
title: 変更履歴 — LabFlowの変更点と日付
description: "作り直したLabFlowの公開以降の、ウェブ版のすべてのリリースを新しい順に載せています。スタッフ、患者、臨床医のために、何が加わったかを分かりやすい言葉で書いています。"
keywords:
  - LabFlow 変更履歴
  - LabFlow リリースノート
image: /img/labflow-social-card.png
---

# 変更履歴

**作り直したLabFlowは、2026年8月24日から[labflow.aoneahsan.com](https://labflow.aoneahsan.com)で動いています。** 下の項目はウェブアプリケーションのリリース1回分で、新しい順に並んでいます。Androidアプリも同じリリースに続きます。アプリの現状は[Androidアプリ](./getting-started/android-app.md)にあります。

## 2027年1月1日 — LabFlow IDと、分野ごとの共有 {/* #1-january-2027--the-labflow-id-and-sharing-by-section */}

- 患者は、受付で見せるLabFlow IDを持ちます。検査室はそのIDで以前の検査結果を申請し、患者は分野ごとに答えます。[あなたのLabFlow ID](./user-guide/patient-portal.md#your-labflow-id)をご覧ください。
- 検査室は患者の記録から申請し、患者が選んだ発行済みの報告書を読みます。[患者](./user-guide/patients.md#from-other-laboratories)をご覧ください。

## 2026年12月31日 — 家族のアクセスと、ファイルからの検査結果 {/* #31-december-2026--family-access-and-results-from-a-file */}

- 患者は、家族や介護者に検査結果を読んでもらい、いつでも止められます。[信頼する人](./user-guide/patient-portal.md#somebody-you-trust)をご覧ください。
- 検査室は、お子さんの保護者が、そのお子さんの発行済みの報告書を読めるようにできます。[患者](./user-guide/patients.md#a-parent-or-guardian)をご覧ください。
- 分析装置が書き出したCSVまたはテキストファイルから検査結果を取り込めます。[検査結果の入力](./user-guide/result-entry.md#results-from-an-analysers-file)をご覧ください。

## 2026年12月31日 — 紙の報告書と、一つの検査の推移 {/* #31-december-2026--the-report-on-paper-and-a-test-over-time */}

- 患者は報告書をPDFでダウンロードでき、スタッフは同じファイルを印刷できます。[患者ポータル](./user-guide/patient-portal.md#reports-and-their-versions)をご覧ください。
- すべてのPDFにコードが付きます。紙を手にしている人は [labflow.aoneahsan.com/check](https://labflow.aoneahsan.com/check/) で、どの検査室が発行したか、新しいバージョンがあるかを確認できます。名前も検査結果も表示されません。
- 報告書で検査の名前を選ぶと、その検査の推移が見られます。[一つの検査の推移](./user-guide/patient-portal.md#one-test-over-time)をご覧ください。
- 患者の記録では、**SMSを送る**の横に**WhatsAppで送る**が加わりました。[患者](./user-guide/patients.md)をご覧ください。

## 2026年12月29日 — ログインしたまま使えます {/* #29-december-2026--staying-signed-in */}

- 検査室が選ばない限り、時間の経過でログアウトされることはなくなりました。オーナーと管理者は、「設定」→「管理」で選べます。操作がないまま15分、30分、2時間が経過したとき、毎日、または指定した日数ごとです。以前の初期値の30分のままだった検査室では、オフになりました。[設定](./user-guide/settings.md)をご覧ください。
- 記憶したブラウザーで二要素認証のコードを省略できる期間が、7日間から30日間になりました。スマートフォンアプリでは、コードの入力はログインごとに1回です。ログアウトで終わるのは、その端末のログインだけです。[二要素認証](./developers/two-factor.md)をご覧ください。

## 2026年12月2日 — 検査結果の確認と、公開ページの記述 {/* #2-december-2026--result-review-and-public-claims */}

- 検査結果を入力した人は、その結果を発行できません。人が行った訂正は、発行の前にもう一度確認に戻ります。
- 訂正を発行すると、つながりのある臨床医へのお知らせが送信待ちに入ります。公開デモは、6つの精度管理ルール、7種類の受け渡しの出来事、確定した報告書1件の共有、無料プランの10人という上限を示すようになりました。

## 2026年11月20日 — 外部との接続と二要素認証 {/* #20-november-2026--connections-and-two-factor-sign-in */}

- ほかのシステムから、アクセスキー、範囲を限ったAPIとOpenAPI文書、MCP接続、Webhookを使えるようになりました。[開発者ガイド](./developers/index.md)をご覧ください。
- 二要素認証に、一度だけ使えるリカバリーコード10個と、選んだ場合に7日間ブラウザーを記憶する機能が加わりました。管理ページと報告書の署名には、これまでどおり新しいコードが必要です。[二要素認証](./developers/two-factor.md)をご覧ください。

## 2026年10月14日 — スタッフ向けのAIヘルプ {/* #14-october-2026--staff-ai-help */}

- スタッフがLabFlowの使い方を質問し、入力したメモや「音声入力」で話した内容から標準作業手順書を下書きできるようになりました。患者の記録は処理しません。[スタッフ向けのAIヘルプ](./user-guide/ai-help.md)をご覧ください。

## 2026年10月10日 — カード払い {/* #10-october-2026--card-payments */}

- 検査室のオーナーが、ウェブの「設定」→「プランと請求」で「単一の検査室」と「複数拠点」のプランを購入できるようになりました。支払いは決済事業者のページで行います。[設定](./user-guide/settings.md)をご覧ください。

## 2026年9月27日 — メール、速さ、管理 {/* #27-september-2026--email-speed-and-administration */}

- すべてのメールが、テキスト版の付いた一つの共通のデザインになり、一つの送信待ちから送られるようになりました。[メール通知](./user-guide/email-notifications.md)をご覧ください。
- 公開ページは、あらかじめ作ったHTMLから読み込まれ、最初の画面に必要なコードが減りました。
- プラットフォーム管理に、プランとその上限、紹介の特典、サポートのためのアクセス、プラットフォームの切り替えが加わりました。[プラットフォーム管理](./user-guide/platform-administration.md)をご覧ください。

## 2026年9月26日 — レポート、研究、システム連携 {/* #26-september-2026--reporting-research-and-interoperability */}

- 保存できるレポートの定義、業務のダッシュボード、もとになったルールの名前を示す検出結果が加わりました。[レポートと分析](./user-guide/analytics.md)をご覧ください。
- 研究、同意、非識別化した書き出しと、少ない人数を伏せる集団の件数が加わりました。[研究、集団の健康、遠隔医療](./user-guide/research-population-telemedicine.md)をご覧ください。
- HL7 v2とFHIR R4のファイルの書き出しと取り込み、スライド閲覧が加わりました。[システム連携](./user-guide/interoperability.md)をご覧ください。

## 2026年9月25日 — 患者ポータルと臨床医ポータル {/* #25-september-2026--the-patient-and-clinician-portals */}

- 患者ポータル：分かりやすい言葉の検査結果、確定した報告書、請求書、共有とその停止。[患者ポータル](./user-guide/patient-portal.md)をご覧ください。
- 臨床医ポータル、検査室の申し込み、「自分の検査室」。[臨床医ポータル](./user-guide/clinician-portal.md)と[検査室の掲載と「自分の検査室」](./user-guide/listing-and-my-lab.md)をご覧ください。

## 2026年8月24日 — 作り直したLabFlowを公開 {/* #24-august-2026--the-rebuild-goes-live */}

- 作り直したアプリケーションが、同じアドレス、同じ公開URLのまま、以前のものに置き換わりました。

まだないものは[現状と制限](./roadmap.md)にあります。APIとWebhookの変更には[専用の変更履歴](./developers/changelog.md)があります。新しい記事は[サイトのフィード](/feed)にも届き、以前の記事は[ブログ](/blog)にあります。
