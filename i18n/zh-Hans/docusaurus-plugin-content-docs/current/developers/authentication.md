---
sidebar_position: 2
slug: /developers/authentication/
sidebar_label: "访问密钥"
title: "LabFlow API 的访问密钥"
description: "创建只读的 LabFlow 访问密钥，在登录后十分钟内再次查看它，并遵守速率限制。员工密钥只能触及其角色能打开的内容。"
keywords:
  - labflow api
  - 实验室 API
image: /img/labflow-social-card.png
---

# 访问密钥

**访问密钥让您自己的脚本以您的身份读取 LabFlow。** 它以 `lf_pat_` 开头，放在 `Authorization` 标头中，而且只能读取。

## 如何创建？ {/* #how-do-you-make-one */}

1. 患者：门户中的**登录与应用**。员工：**设置 → 应用与助手**。
2. 选择**创建密钥**，按它将要使用的地方命名。
3. 勾选它可以读取的内容。员工只会看到自己的角色在 LabFlow 中能打开的区域。
4. 选择 30、90 或 365 天，或永不过期。密钥到期前七天，LabFlow 会给您发邮件。
5. 复制密钥。LabFlow 只在这一次完整显示它。

## 还能再次查看密钥吗？ {/* #can-you-see-a-key-again */}

**登录后十分钟内**可以。之后 LabFlow 会要求您重新登录；如果开启了双重身份验证，还会要求输入验证码。被记住的浏览器在这里从不作数。

## 权限范围 {/* #scopes */}

| 权限范围 | 适用于 | 可读取 |
|---|---|---|
| `reports:read` | 患者 | 您已签发的报告及其结果 |
| `orders:read` | 患者 | 您的检验申请和已预约的上门采样 |
| `invoices:read` | 患者 | 您的账单及其明细 |
| `workload:read` | 员工 | 接收的标本、签发的结果和检验周转时间中位数，均为计数 |
| `qc:read` | 员工 | 质控品和分析批，以及每个分析批触发的 Westgard 规则 |
| `equipment:read` | 员工 | 设备、其状态以及校准和保养日期 |
| `inventory:read` | 员工 | 库存物品、批号和再订购点 |
| `catalogue:read` | 员工 | 检验项目、参考范围和检验组合 |

## 更换与移除 {/* #replace-and-remove */}

**更换**会给出新密钥，旧密钥在 24 小时内仍可使用。**移除**会立即停用密钥。

## 速率限制与错误 {/* #rate-limits-and-errors */}

每个密钥每分钟可发送 **120 次请求**，您的账户还有由套餐决定的每日总量。`RateLimit-*` 标头说明您目前的用量；超出限制时，API 会应答 `429` 并附 `Retry-After`。每个错误都是同一种结构：

```json
{ "error": { "code": "scope_required", "message": "This credential needs the qc:read permission.", "details": { "scope": "qc:read" }, "correlation_id": "req_…" } }
```

请针对 `code` 编写程序。如果就某个请求写信给我们，请附上 `correlation_id`。
