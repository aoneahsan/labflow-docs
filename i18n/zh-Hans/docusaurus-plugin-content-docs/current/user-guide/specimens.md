---
sidebar_position: 6
slug: /user-guide/specimens
title: 标本与标本流转记录
description: "LabFlow 如何跟踪一支采血管：六种标本状态、七种流转事件、从流转记录读出而不是手动输入的状态，以及采样行程。"
keywords:
  - 标本流转记录
  - 标本跟踪
  - 标本状态
  - 流转记录
  - 标本拒收
  - 采样行程
image: /img/labflow-social-card.png
---

# 标本与标本流转记录

**`/samples`**——*实验室保管的每一支采血管，以及它现在在哪里*。**`/samples/:accession`** 是一份标本。

地址中用的是**标本编号**，不是内部标识。这是有意的：标本编号不是姓名，也不是出生日期，而手里拿着采血管的人真正能输入的标识，就只有它。

## 一份检验申请，不止一支采血管 {/* #one-order-more-than-one-tube */}

为同一份检验申请采集的多支采血管，是**各自独立的标本，有各自的标本编号、各自的流转记录和各自的结局。** 其中一支可以被拒收，另一支照常检验。如果把它们合成一条记录，实验室系统就无法表达真实工作日中的一半情形。

## 标本流转记录 {/* #the-custody-trail */}

标本经过的每一双手都是一行：谁、何时、在哪里，以及标本当时的状况。半年后有人质疑某项结果时，调查要读的就是这份记录；这也是为什么**被拒收的标本带有理由，而不只是一个状态**。

流转记录**只能追加**。其中的内容不会被编辑，也不会被移除。

### 七种事件 {/* #seven-event-kinds */}

| 类型 | 会改变状态吗？ |
|---|---|
| `collected` | 会 |
| `received` | 会 |
| `stored` | 会 |
| `rejected` | 会 |
| `discarded` | 会 |
| `in_transit` | **不会**——说明它在哪里 |
| `temperature_excursion` | **不会**——说明它的状况 |

事后补记的温度超限会记录下来，**不会覆盖原有内容**。LabFlow 记录的是发生过超限，以及由谁或什么报告；它不会读取您的冰箱。

### 六种状态 {/* #six-statuses */}

`expected` · `collected` · `received` · `stored` · `rejected` · `discarded`

`expected` 是还没有任何事件的标本所处的状态。其余五种，各由同名的事件带来。

:::info[状态不是您可以编辑的字段]
**标本的状态是流转记录最后一行的缓存，没有任何角色有权直接写入。** 每次追加事件时，都会根据整份流转记录重新计算。因此状态与流转记录不可能不一致——被拒收的标本也是如此，把它扫描到检验台上，并不能悄悄取消拒收。
:::

## 采样行程 {/* #collection-runs */}

**`/samples/collections`**——*把标本送来的行程*。一次行程是 `scheduled`、`running` 或 `complete`；每一站是 `pending`、`en route` 或 `done`。

这里是采样**看板**。路线规划和优化器在[上门采样](./home-collection.md)中；核对外勤记录的内容在[外勤采样记录](./field-captures.md)中。

本页的流转记录，在[标本流转记录的架构说明](../architecture/records-and-trails.md)中有从数据库角度的描述。

**下一页：** [标本登记与检验台 →](./accessioning.md)
