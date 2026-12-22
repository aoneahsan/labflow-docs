---
slug: /user-guide/research-population-telemedicine
title: 研究、人群健康与远程医疗
description: "LabFlow 的三个小区域及其限制：以知情同意为前提的研究、从不变成名单的人群计数，以及从不从事医疗的远程医疗。"
keywords:
  - 生物样本库知情同意
  - 去标识化导出
  - 人群健康计数
  - 实验室远程医疗
  - 研究标本
image: /img/labflow-social-card.png
---

# 研究、人群健康与远程医疗

这三个区域有意做得很小，每个都是平台管理员可以为所有人关闭的模块（请看[平台管理](./platform-administration.md#platform-settings-and-maintenance)）。每个区域是一个带标签页的页面。

## 研究 {/* #research */}

**`/research/biospecimens`**、**`/research/consents`**、**`/research/analytics`**、**`/research/deidentify`**、**`/research/genomics`**——“为研究保留的标本，以及允许您保留它们的知情同意。”

- **研究项目**在“知情同意”标签页中添加，填写研究代码和标题。
- **为研究保留标本，必须有针对该研究的现行知情同意**；否则写入会被拒绝。
- 知情同意记录患者所同意的知情说明书是哪个版本。撤回会作为历史记录下来，从不删除。
- **队列计数**使用年龄段，从不使用出生日期，不足五人的计数不会显示。
- **去标识化导出**生成一份研究人员可以带走的数据集。重新识别的密钥留在实验室。
- **基因组**记录外送到其他机构的转诊，以及之后收到报告的日期。

## 人群健康 {/* #population-health */}

**`/population/surveillance`**、**`/population/chronic-care`**、**`/population/sdoh`**、**`/population/vaccinations`**——“是计数，不是个人。”这个区域回答“有多少”，从不回答“是谁”。

- **监测**按周和检验项目统计阳性结果。**LabFlow 不提交法定传染病报告。**
- **慢性病照护**统计三个固定队列，按 LOINC 代码匹配（HbA1c、eGFR、LDL，依据最近两次结果）。只有实验室对应了 LOINC 代码的检验项目才会计入。
- **采样点视图**只按采样点汇总，从不按个人特征汇总，并隐藏每个不足五人的计数。
- **血清学**统计“符合免疫表现”的结果——从不说“已免疫”。哪些结果计入，由检验项目表单上的逐项设置决定。

## 远程医疗 {/* #telemedicine */}

**`/telemedicine/consultations`**、**`/telemedicine/education`**、**`/telemedicine/medications`**、**`/telemedicine/symptom-checker`**——“四个远程界面，没有一个从事医疗。”

- **问诊**——与临床医生的预约，“是预约，不是临床记录。”取消后预约仍留在记录中，标为已取消；不会自动通知任何人。
- **教育**——解释检验项目的文章，从不解释某项结果。
- **用药**——由患者自行填报，也这样标明，可以附注某种药物可能干扰哪些检验项目。
- **症状自查**——页面说明它为什么拒绝充当症状自查工具，并建议改为预约问诊。

为研究保留的样本，起初只是从[已登记的患者](./patients.md)采集的一份普通[标本](./specimens.md)。

**相关内容：** [报表与数据分析](./analytics.md) · [合规与审计](./compliance-and-audit.md)
