---
sidebar_position: 89
slug: /changelog
sidebar_label: 更新日志
title: 更新日志——LabFlow 改了什么，在什么时候
description: "重新开发的 LabFlow 上线以来的每次网页版发布，最新的在前，用平实的话写明每次增加了什么，供使用它的员工、患者和临床医生阅读。"
keywords:
  - LabFlow 更新日志
  - LabFlow 发布说明
image: /img/labflow-social-card.png
---

# 更新日志

**自 2026年8月24日起，[labflow.aoneahsan.com](https://labflow.aoneahsan.com) 上运行的就是重新开发的 LabFlow。** 下面每一条是网页应用的一次发布，最新的在前。Android 应用跟随同样的发布；它自己的现状在 [Android 应用](./getting-started/android-app.md)中。

## 2027年1月1日——LabFlow ID，以及按类别共享 {/* #1-january-2027--the-labflow-id-and-sharing-by-section */}

- 患者有一个 LabFlow ID，可以在前台出示。实验室凭它申请阅读以前的结果，患者按类别答复。请参阅[您的 LabFlow ID](./user-guide/patient-portal.md#your-labflow-id)。
- 实验室在患者记录中提出申请，并阅读患者选定的已发出报告。请参阅[患者](./user-guide/patients.md#from-other-laboratories)。

## 2026年12月31日——家人访问，以及从文件录入结果 {/* #31-december-2026--family-access-and-results-from-a-file */}

- 患者可以让亲属或照护者阅读自己的结果，并随时停止。请参阅[您信任的人](./user-guide/patient-portal.md#somebody-you-trust)。
- 实验室可以让孩子的家长或监护人阅读这个孩子已发出的报告。请参阅[患者](./user-guide/patients.md#a-parent-or-guardian)。
- 结果可以从分析仪导出的 CSV 或文本文件录入。请参阅[结果录入](./user-guide/result-entry.md#results-from-an-analysers-file)。

## 2026年12月31日——纸质报告，以及一项检验随时间的变化 {/* #31-december-2026--the-report-on-paper-and-a-test-over-time */}

- 患者可以把报告下载为 PDF，工作人员可以打印同一个文件。请参阅[患者门户](./user-guide/patient-portal.md#reports-and-their-versions)。
- 每份 PDF 都带有代码。拿着报告的人可以在 [labflow.aoneahsan.com/check](https://labflow.aoneahsan.com/check/) 核对由哪家实验室签发、是否有更新的版本，页面不显示姓名或结果。
- 在报告中点选检验项目的名称，即可查看该检验随时间的变化。请参阅[一项检验随时间的变化](./user-guide/patient-portal.md#one-test-over-time)。
- 患者记录中，**发送短信**旁边现在有**用 WhatsApp 发送**。请参阅[患者](./user-guide/patients.md)。

## 2026年12月29日——保持登录 {/* #29-december-2026--staying-signed-in */}

- 除非实验室自己选择，否则不会再有人被定时退出登录。所有者和经理可以在“设置 → 管理”中选择：15 分钟、30 分钟或 2 小时无操作后，每天，或每隔指定天数。仍为原初始值 30 分钟的实验室，现已改为关闭。请看[设置](./user-guide/settings.md)。
- 记住的浏览器可以在 30 天内跳过双重身份验证的验证码，原来是七天；移动应用每次登录只要求一次验证码。退出登录只结束该设备上的登录。请看[双重身份验证](./developers/two-factor.md)。

## 2026年12月2日——结果复核与公开声明 {/* #2-december-2026--result-review-and-public-claims */}

- 录入结果的人不能签发它；由人作出的更正在签发之前要重新复核。
- 签发更正后，会为已关联的临床医生排入一条通知。公开演示现在显示六条质量控制规则、七种流转事件类型、一次内容固定的报告共享，以及免费套餐的十人上限。

## 2026年11月20日——连接与双重身份验证登录 {/* #20-november-2026--connections-and-two-factor-sign-in */}

- 其他系统可以使用访问密钥、带 OpenAPI 文档且限定范围的 API、MCP 连接和 webhook。请看[开发者指南](./developers/index.md)。
- 双重身份验证登录增加了十个一次性恢复代码，以及可选的七天内记住浏览器。管理页面和报告签署仍需要新的验证码。请看[双重身份验证](./developers/two-factor.md)。

## 2026年10月14日——面向员工的 AI 帮助 {/* #14-october-2026--staff-ai-help */}

- 员工可以询问如何使用 LabFlow，并根据输入的笔记或用 Speak 录下的口述起草标准操作规程。它不处理患者记录。请看[面向员工的 AI 帮助](./user-guide/ai-help.md)。

## 2026年10月10日——银行卡付款 {/* #10-october-2026--card-payments */}

- 实验室所有者可以在网页版的“设置 → 套餐与账单”中购买“单一实验室”或“多院区”套餐。结账在支付提供方的页面上进行。请看[设置](./user-guide/settings.md)。

## 2026年9月27日——邮件、速度与管理 {/* #27-september-2026--email-speed-and-administration */}

- 所有邮件都改用同一套品牌版式，附纯文本部分，并通过同一个发件队列发送。请看[邮件通知](./user-guide/email-notifications.md)。
- 公开页面从预先渲染的 HTML 加载，首屏所需的代码更少。
- 平台管理：套餐及其限额、推荐奖励、支持人员的访问和平台开关。请看[平台管理](./user-guide/platform-administration.md)。

## 2026年9月26日——报表、研究与互操作性 {/* #26-september-2026--reporting-research-and-interoperability */}

- 可保存的报表定义、运营看板，以及写明所依据规则的发现。请看[数据分析](./user-guide/analytics.md)。
- 研究项目、知情同意和去标识化导出；人群计数会隐藏过小的数字。请看[研究、人群健康与远程医疗](./user-guide/research-population-telemedicine.md)。
- 以文件形式导出和导入 HL7 v2 和 FHIR R4，以及玻片阅览器。请看[互操作性](./user-guide/interoperability.md)。

## 2026年9月25日——患者门户与临床医生门户 {/* #25-september-2026--the-patient-and-clinician-portals */}

- 患者门户：用平实的话说明的结果、内容固定的报告、账单、共享与停止共享。请看[患者门户](./user-guide/patient-portal.md)。
- 临床医生门户、实验室申请和“我的实验室”。请看[临床医生门户](./user-guide/clinician-portal.md)和[展示实验室与“我的实验室”](./user-guide/listing-and-my-lab.md)。

## 2026年8月24日——重新开发的版本上线 {/* #24-august-2026--the-rebuild-goes-live */}

- 重新开发的应用在同一地址取代了之前的应用，公开网址保持不变。

仍然缺少的内容，记在[状态与限制](./roadmap.md)中。API 和 webhook 的变更有[自己的更新日志](./developers/changelog.md)。新文章也会出现在[网站订阅源](/feed)，较早的文章在[博客](/blog)上。
