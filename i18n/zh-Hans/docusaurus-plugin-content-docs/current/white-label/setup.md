---
title: 设置获得许可的部署
description: "从支付 LabFlow 白标许可，到您的部署在自己的域名上可以访问，中间一步一步会发生什么，以及每一步需要什么。"
keywords:
  - LabFlow 白标设置
  - 白标部署
  - 自定义域名 LIMS
image: /img/labflow-social-card.png
last_update:
  date: 2026-12-20
---

# 设置获得许可的部署

1. **您选择平台并付款。** [定价页面](https://labflow.aoneahsan.com/white-label/pricing/)会向我们的许可服务查询您所选内容的总价，并按该金额打开付款页面。您通过银行转账付款到我们的 Wise 账户，并在那里填写转账参考号。
2. **许可邮件送达。** 我们确认转账后发出邮件，其中附有许可密钥和证书。付款后返回的页面只读取一次订单，它本身不授予任何内容。
3. **您回复域名和品牌资料。** 域名仍以您的名义注册。请在同一封回复中附上徽标文件和配色。
4. **我们部署。** 我们连接域名，设置其证书，应用品牌样式，并在网址可以访问后发送给您。

第 4 步不承诺时限：它取决于您域名的 DNS，以及品牌文件何时送达。

## 实验室要做的那一半 {/* #the-laboratorys-half-of-the-work */}

网址可以访问时，它是一个空的 LabFlow。有四件事只能由您的实验室填入，按彼此依赖的顺序排列：

| 第一周 | 为什么排在这里 |
|---|---|
| [创建实验室](../getting-started/create-or-join-a-laboratory.md)：名称、城镇、检验科室、时区 | 其他每条记录都属于某家实验室，您勾选的检验科室会成为您分配的签发权限 |
| [录入检验目录](../user-guide/test-catalogue.md)及其[参考范围](../user-guide/panels-and-reference-ranges.md) | 两者有意以空白交付。参考范围必须是您针对自己的方法验证过的 |
| [添加质控品](../user-guide/quality-control.md)，附至少二十个分析批得出的均值和标准差 | 质控品有了这些数字，质控分析批才有判断的依据 |
| [邀请员工](../user-guide/users-and-access.md)，并说明谁可以签发什么 | 邀请发往 Google 地址，所以请先收集这些地址 |

然后在真正的标本到来之前，登记一位测试患者，申请一个检验项目，在您自己的品牌样式下一直走到[已签发的结果](../user-guide/result-review-and-release.md)。

## 付款之前值得先定下来的事 {/* #things-worth-settling-before-you-pay */}

- **谁持有域名的登录凭据。** 连接您的网址需要添加一条 DNS 记录，而这一步最常卡在等人。
- **您的员工是否有 Google 账户。** 无论是获得许可的部署还是我们自己的部署，LabFlow 都不保存密码。
- **过去的结果怎么办。** 不会导入任何内容，所以您的旧系统必须保持可读。

## 部署提供什么 {/* #what-the-deployment-serves */}

每个获得许可的部署，都在 `/.well-known/labflow-white-label-license.json` 提供许可文件，旁边还有 PDF 格式的证书。两者都由我们在部署时添加，您不需要做。任何人都可以在[验证页面](https://labflow.aoneahsan.com/verify-license/)查询。
