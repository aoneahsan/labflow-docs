---
sidebar_position: 6
slug: /developers/calendar-feed/
title: 日历订阅
description: 只读日历，供患者查看预约，并供员工查看设备校准和维护到期日期。
image: /img/labflow-social-card.png
---

# 日历订阅

**在日历应用中保持更新的只读日历。** 患者可以看到自己预约的到访，标题统一为 *LabFlow 到访*，不包含检查项目或地址。员工可以看到所属实验室设备的校准和维护到期日期。

在**登录与应用**或**设置 → 应用与助手**中创建订阅，复制地址，然后在 Google Calendar 中选择**通过网址添加**、在 Outlook 中选择**从 Web 订阅**，或在 Apple Calendar 中选择**新建日历订阅**。

地址中含有专用的 `lf_cal_` 令牌，只允许读取这份日历。请像保护密钥一样保护它。点击**移除**会立即终止访问。
