---
sidebar_position: 89
slug: /changelog
sidebar_label: 更新记录
title: 更新记录：LabFlow 何时更新了什么
description: LabFlow 重建版上线以来的网页应用更新，按时间从新到旧列出各版本的变化。
keywords:
  - LabFlow 更新记录
  - LabFlow 版本说明
image: /img/labflow-social-card.png
---

# 更新记录

**重建后的 LabFlow 自 2026 年 8 月 24 日起在 [labflow.aoneahsan.com](https://labflow.aoneahsan.com) 运行。** 以下每项对应一个网页应用版本，按时间从新到旧排列。Android 应用遵循同一版本节奏；其发布状态见 [Android 应用](./getting-started/android-app.md)。

## 2026 年 12 月 2 日：结果复核与公开声明

- 录入结果的人不能发布该结果；人工修订会先返回复核，再重新发布。
- 修订结果发布后，系统会为关联临床医生排队发送通知。公开演示现在展示六条质量控制规则、七类保管链事件、一份冻结报告共享，以及免费套餐最多十人的限制。

## 2026 年 11 月 20 日：外部连接与双重身份验证

- 其他系统可使用访问密钥、附有 OpenAPI 文档且范围受限的 API、MCP 连接和 Webhook。参见[开发者指南](./developers/index.md)。
- 双重身份验证提供十个一次性恢复码，并可选择让浏览器被记住七天。打开管理页面和签署报告仍须输入新验证码。参见[双重身份验证](./developers/two-factor.md)。

## 2026 年 10 月 14 日：员工 AI 帮助

- 员工可以询问 LabFlow 的使用方法，并用键入的笔记或 Speak 捕获的语音起草标准操作规程。此功能不处理患者记录。

## 2026 年 10 月 10 日：银行卡付款

- 实验室所有者可在网页版“设置 → 套餐与账单”中购买“单一实验室”或“多站点”套餐。结账在支付服务商页面完成。参见[设置](./user-guide/settings.md)。

## 2026 年 9 月 27 日：邮件、速度和管理

- 所有邮件使用统一的品牌版式，附有纯文本版本，并通过同一个发件队列发送。参见[邮件通知](./user-guide/email-notifications.md)。
- 公开页面由预渲染 HTML 加载，首屏所需代码更少。
- 平台管理包括套餐及限制、推荐奖励、支持访问和平台开关。参见[平台管理](./user-guide/platform-administration.md)。

## 2026 年 9 月 26 日：报告、研究与互操作

- 可保存报告定义、查看业务仪表板，以及显示所用规则名称的规则结果。参见[分析](./user-guide/analytics.md)。
- 研究项目、知情同意、去标识化导出，以及对小样本群体隐藏计数。参见[研究、人群健康与远程医疗](./user-guide/research-population-telemedicine.md)。
- 通过文件导入和导出 HL7 v2 与 FHIR R4，并查看切片图片。参见[互操作性](./user-guide/interoperability.md)。

## 2026 年 9 月 25 日：患者与临床医生门户

- 患者门户提供通俗的结果说明、冻结报告、账单，以及共享和停止共享。参见[患者门户](./user-guide/patient-portal.md)。
- 临床医生门户、实验室申请和“我的实验室”。参见[临床医生门户](./user-guide/clinician-portal.md)及[实验室列表与我的实验室](./user-guide/listing-and-my-lab.md)。

## 2026 年 8 月 24 日：重建版上线

- 重建后的应用在同一地址取代旧版，保留了相同的公开网址。
