---
slug: /user-guide/interoperability
title: "互操作性：以文件形式使用 HL7 和 FHIR"
description: "LabFlow 的互操作性区域做什么：以文件形式下载或导入 HL7 v2 和 FHIR R4、合作电子病历系统的登记，以及仪器页面。没有实时连接。"
keywords:
  - HL7 v2 导出
  - FHIR R4 DiagnosticReport
  - HL7 ORM 导入
  - 电子病历集成
  - 分析仪接口
  - 病理玻片阅览器
image: /img/labflow-social-card.png
---

# 互操作性——仪器、电子病历系统与 HL7/FHIR 文件

:::warning[不存在任何实时接口]
LabFlow 与任何分析仪、电子病历或医院系统都**没有实时连接**。它不发送消息，也不接收消息。HL7 v2 和 FHIR **以文件形式**流转，由人下载或导入。这个区域的每个页面，都在要紧的地方写明了这一点。
:::

## 以文件形式使用 HL7 v2 和 FHIR R4 {/* #hl7-v2-and-fhir-r4-as-files */}

两个方向都在浏览器中运行；没有任何内容会发送到服务器去转换。

**导出。** 已签发的检验报告可以从[患者门户](./patient-portal.md#reports-and-their-versions)中该报告的**下载**组，下载为 **HL7 v2 `ORU^R01` 消息**或 **FHIR R4 `DiagnosticReport` 包**。文件之后怎样处理，由下载的人决定。

**导入。** 在 **`/orders`** 上，**导入 HL7 检验申请**会读取一条 HL7 v2 申请消息（`ORM^O01`），可以粘贴，也可以选择不超过 64 KB 的 `.hl7` 或 `.txt` 文件。它会创建一份**草稿**申请：“在您确认之前，不会创建任何内容。”然后由人在申请抽屉中选择**提交此检验申请**或**放弃草稿**。不是 `ORM^O01` 消息的文件会被拒绝，也不会从中读取任何内容。

没有针对任何电子病历厂商的实现做过验证。

## 电子病历连接——一份登记 {/* #emr-connections--a-register */}

**`/emr/connections`** 和 **`/emr/connections/:connectionId`**——“这是一份登记。”每一行记录一个合作系统：名称、协议、端点、对方的联系人及其状态。**端点仅供记录；LabFlow 不会向它发送任何内容。** 详情页上写有一行“目前没有任何消息通过 LabFlow 交换。”

系统在**登记系统**对话框中添加和编辑。一家实验室不能登记两个同名的系统。

## 仪器连接与实时看板 {/* #instrument-links-and-the-live-board */}

**`/integration/instruments`**——“每台分析仪，以及它的结果如何进入 LabFlow。”内容来自已记录的数据：每台仪器的分析批、结果及其录入时间，以及尚未签发的部分。页面写明没有任何分析仪接口，并且**显示的时间是结果录入的时间，不是分析仪得出结果的时间。**

**`/integration/equipment-hub`**——**实时看板**，供实验室墙上的屏幕使用：每台分析仪最近的分析批、有多少结果尚未签发，以及质量控制是否暂缓了它的结果。它**不显示利用率、吞吐量或效率数字**，因为没有任何东西在测量它们。

## 玻片阅览器 {/* #slide-viewer */}

**`/integration/pathology-viewer`**——每份标本一张上传的图片（JPG 或 PNG，不超过 15 MB），发现的内容标注在图上。输入标本编号即可打开（`?specimen=<accession>`），也可以从标本记录上的**玻片阅览器**链接打开。每处标注都记录位置、放大倍数、由谁标注和时间。标注撤回时要写明理由，从不删除。没有全玻片成像，也没有分块加载。

## 设置 → 集成 {/* #settings--integrations */}

`/settings/integrations` 列出已登记的合作系统，以及结果由人工从哪些分析仪录入。其中没有任何一项写着“已连接”。

如果您正在两种文件格式之间选择，[HL7 v2 与 FHIR R4 的对照](/blog/hl7-v2-vs-fhir-r4)说明了各自在什么情况下会用到。

**相关内容：** [检验申请](./orders.md) · [库存与设备](./inventory-and-equipment.md)
