---
slug: /user-guide/clinician-portal
title: 临床医生门户
description: "LabFlow 的临床医生门户：向已接受您执业机构的实验室申请检验，阅读已签发的结果，确认收到危急值，以及查看谁受理您的申请。"
keywords:
  - 临床医生门户
  - 检验开单
  - 确认收到危急值
  - 电子检验申请
  - 转诊医生门户
image: /img/labflow-social-card.png
---

# 临床医生门户

临床医生门户位于 **`/clinician`** 之下。“这是一个阅读界面，不是缩小版的实验室。”临床医生申请检验并阅读结果；这里的任何操作都不涉及标本、分析批或签发。

**临床医生账户不是实验室的成员身份。** 一位临床医生可以与多家实验室建立关系，每家实验室各自授予或撤回。

## 各个页面 {/* #the-pages */}

| 地址 | 用途 |
|---|---|
| `/clinician` | 等待您处理的危急值、尚未完成的检验申请，以及签发给您的结果 |
| `/clinician/orders/new` | 提交检验申请——“检验申请真正从这里开始” |
| `/clinician/orders` · `/clinician/orders/:orderId` | 您申请过的一切，以及每份申请进行到哪一步 |
| `/clinician/patients` · `/clinician/patients/:patientId` | 您为其申请过检验的人——“不是患者登记册” |
| `/clinician/results` · `/clinician/results/:resultId` | 已签发的结果，附得出时适用的参考范围 |
| `/clinician/critical-results` | 等待您确认收到的危急值 |
| `/clinician/test-catalog` | 实验室的目录，只读，附检验周转时间和是否外送 |
| `/clinician/profile` | 您的信息，以及哪些实验室受理您的申请 |

## 让实验室受理您的检验申请 {/* #getting-a-laboratory-to-accept-your-orders */}

检验申请需要有一家已接受您执业机构的实验室。您在 **`/requests/new`** 发出请求——每份请求一家实验室——并在 **`/my-requests`** 跟踪。实验室在自己那一侧答复（请看[展示实验室与“我的实验室”](./listing-and-my-lab.md#requests)）。

在 `/clinician/profile` 上，“未询问”不等于“已拒绝”：您从未询问过的实验室，并没有对您作出任何决定。在受理您的第一份申请之前，实验室会核对您的注册号；回拨电话号码是必填项，因为出现危急值时，实验室拨打的就是这个号码。

## 提交检验申请 {/* #placing-an-order */}

申请表单询问为谁申请、向哪家实验室、哪些检验项目，以及原因。患者以**不透明的标识符识别，从不使用姓名、出生日期或病历号**，所以任何能识别身份的内容都不会进入网址或分析事件。只显示已接受您执业机构的实验室。临床问题是由人阅读的自由文本；系统不解析它，也不用它来建议检验项目。

## 危急值要确认收到，不只是显示 {/* #critical-results-are-acknowledged-not-just-shown */}

“只是显示过的危急值，还不算已经传达。”在 `/clinician/critical-results` 上确认收到，会记录是谁、在何时看到的，实验室正是凭这条记录得知结果已送达某个人。阅读结果与确认收到是两个不同的动作。已确认的结果会继续显示七天。

如果页面加载失败，它会直说，而不会显示空队列：实验室也会通过电话升级上报危急值。

## 临床医生能看到什么 {/* #what-a-clinician-can-see */}

只能看到自己在临床上参与的记录：由本人或其执业机构提交的检验申请。其他任何记录都会回答“您无权阅读这条记录”。更正后的结果会同时显示两个数值——您原先看到的，以及取代它的那个。

**相关内容：** [结果复核与签发](./result-review-and-release.md) · [患者门户](./patient-portal.md)
