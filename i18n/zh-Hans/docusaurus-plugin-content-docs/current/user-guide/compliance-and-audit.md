---
sidebar_position: 19
slug: /user-guide/compliance-and-audit
title: 合规、审计记录与签名
description: "LabFlow 的合规登记与只能追加的审计记录：没有编辑或删除，打开患者记录本身也会被记录，签名只绑定一个版本。"
keywords:
  - 审计记录
  - 只能追加
  - HIPAA
  - CAPA
  - 电子签名
  - 21 CFR Part 11
image: /img/labflow-social-card.png
---

# 合规、审计记录与签名

## 审计记录没有编辑，也没有删除 {/* #the-audit-trail-has-no-edit-and-no-delete */}

**`/audit-trail`**——一次读取产品保存的所有只能追加的记录。

没有编辑控件，没有删除控件，也没有针对某一行的操作。**不是停用了，也不是要有权限才能用——而是根本没有。** “没有”本身就是功能，也是评审员首先查看的内容。

这不是靠隐藏按钮来实现的。**没有任何客户端角色对任何事件表拥有 INSERT、UPDATE 或 DELETE 权限**，这一点对照数据库自己的权限目录加以断言，而不是假定。

**读取患者记录也是一个事件。** 审计记录中大部分的行都是读取，因为调查所问的，几乎总是谁*看过*。

**导出本身也会被审计**——它连同产生它的筛选条件一起出现在审计记录中，并且在提供导出之前就写入，不是之后。

## 覆盖情况表列出没有覆盖的内容 {/* #the-coverage-table-lists-what-is-not-covered */}

**`/compliance/hipaa`** 按租户公布产品实际记录了什么，并附计数——没有来源的操作什么也不显示，不会显示为零。

> 只列出已覆盖内容的覆盖情况表，描述的是一个没有人能找到漏洞的系统。

其中有一行公开承认：没有结果的搜索不会被记录，页面也这样写明。

## 事件带有 CAPA 状态流程 {/* #incidents-carry-a-capa-state-machine */}

**`/compliance/incidents`**——一起事件从调查走到纠正和预防措施，每次转换都是一条事件记录，而不是某人覆盖的一个字段。

**`/compliance/documents`**、**`/compliance/training`** 和 **`/compliance/reports`** 共用一个框架，通过标签栏进入。

## 签名绑定的是版本，不是文件 {/* #a-signature-binds-a-version-not-a-document */}

**`/signatures`**——21 CFR Part 11 签署确认。

签署确认要求**重新验证身份**，并绑定所签署的确切**文件版本**。如果文件之后有改动，旧签名不会沿用：被取代的签署确认会划上删除线并保留，新版本需要重新签署。

> 给没有人批准过的内容打上绿色对勾，比完全没有对勾更糟。

这里的审计记录，依据的是[记录与流转轨迹](../architecture/records-and-trails.md)中列出的规则。今天谁担任哪个角色，在[用户与访问权限](./users-and-access.md)中。
