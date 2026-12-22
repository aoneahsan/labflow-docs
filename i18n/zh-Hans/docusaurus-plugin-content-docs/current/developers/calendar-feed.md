---
sidebar_position: 6
slug: /developers/calendar-feed/
sidebar_label: "日历订阅"
title: "上门采样与设备的日历订阅"
description: "用您的日历订阅 LabFlow：患者得到标题为“LabFlow visit”的上门采样，员工得到设备校准和保养的到期日期，只读。"
keywords:
  - labflow api
  - 实验室 API
image: /img/labflow-social-card.png
---

# 日历订阅

**一份只读日历，由您的日历应用保持更新。** 患者得到自己已预约的上门采样，每项的标题只有 *LabFlow visit*，不含检验项目，也不含地址。员工得到所在实验室设备的校准和保养到期日期。

在**登录与应用**或**设置 → 应用与助手**中创建一个，复制地址，然后在 Google Calendar（**From URL**）、Outlook（**Subscribe from web**）或 Apple Calendar（**New Calendar Subscription**）中订阅。

地址自带 `lf_cal_` 令牌，只能读取这一份日历：请像对待密钥一样对待它。**移除**会立即停用。
