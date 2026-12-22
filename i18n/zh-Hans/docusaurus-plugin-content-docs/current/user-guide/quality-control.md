---
sidebar_position: 18
slug: /user-guide/quality-control
title: 质量控制
description: "LabFlow 的质量控制：按每种质控品自身的均值和标准差绘制的 Levey-Jennings 质控图、会阻止签发的 Westgard 规则，以及四个用 SQL 计算的质量工具。"
keywords:
  - 质量控制
  - Levey-Jennings
  - Westgard 规则
  - 质控品
  - 检验周转时间
  - 六西格玛
image: /img/labflow-social-card.png
---

# 质量控制

## 质控图按质控品自身的统计值绘制 {/* #the-chart-is-drawn-against-the-materials-own-statistics */}

**`/quality-control`**——绘制成图的质控分析批。

每种质控品都带有**存储的均值和标准差**，由至少二十个分析批确立，并附上确立时所用的批数。质控图依据的是**这些数值**，绝不是当前屏幕上各点的统计值。

> 按自身数据拟合的质控图，发现不了偏移。

这些数字保存在 **`/quality-control/materials`**，每个批号的到期日期也在那里——可以筛选出九十天内到期的批号，这正是该页的空状态说明一直提到的那个控件。

## 违反 Westgard 规则会阻止签发，而不是发通知 {/* #a-westgard-violation-blocks-it-does-not-notify */}

分析批违反规则时，它的质控状态变为 `out_of_control`，**签发关卡就会拒绝**。它不是一条某人可能会读到的消息。

> 通知可能被错过，关卡不会。

尚未评估的分析批是 `not_run`，它**不会**阻止签发——没有做过检查，与检查未通过，不是同一件事；如果同等对待，一家只是还没来得及做质控的实验室就会被迫停下。

## 四个质量工具 {/* #the-four-quality-tools */}

**`/quality/tat-optimizer`**、**`/quality/six-sigma`**、**`/quality/inventory-forecast`** 和 **`/quality/csat`** 是同一个界面的四种内容，通过标签栏切换。

上面的每个数字都是**对真实记录的算术，用 SQL 计算**。没有模型，这里也没有任何内容被称为 AI——那样说既不真实，也通不过应用商店的审核。

满意度是唯一需要专门建立数据来源的一项：实验室发出链接，收到的人在一个不需要登录、也不透露任何一次检验情况的页面上作答，工具公布计数和平均值。**留言由人阅读，从不评分。**

分析批未通过，还会影响另外两个页面：[结果复核与签发](./result-review-and-release.md)，结果在那里等待；以及[设备登记](./inventory-and-equipment.md)，有故障的分析仪在那里停用。规则本身请阅读 [Westgard 规则详解](/blog/westgard-rules-explained)。
