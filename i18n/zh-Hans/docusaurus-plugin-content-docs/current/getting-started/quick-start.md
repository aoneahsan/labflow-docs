---
sidebar_position: 1
slug: /getting-started/quick-start
title: 创建账户
description: "进入 LabFlow：用 Google 登录，不需要密码；选择您正在工作的实验室；以及账户还没有实验室时您会看到什么。"
keywords:
  - LabFlow 登录
  - LabFlow 账户
  - Google 登录
  - 实验室成员身份
  - LabFlow 入门
image: /img/labflow-social-card.png
---

# 创建账户

LabFlow 在浏览器中运行，地址是 **[labflow.aoneahsan.com](https://labflow.aoneahsan.com)**；用这种方式不需要安装任何东西。同一个应用也[在 Google Play 上提供 Android 版](./android-app.md)。

## 没有密码 {/* #there-is-no-password */}

**LabFlow 自己不保存任何密码。** 登录只用 Google 账户，通过 Supabase 完成，没有其他方式。您的实验室在您的用户记录上登记了一个特定的 Google 地址，这个地址就是您的钥匙。

由此有四个结果，都是有意为之：

1. **LabFlow 从未收到的密码，它就不可能泄露。** 没有凭据表，没有重置令牌，也没有密码哈希迁移。
2. **撤销访问只需在一处做一个动作，并且立即生效。** 实验室在 `/users` 移除某人，门就关上了——不用更换密码，没有检验台共用的登录账号，也不会有因为没人记得而一直留着的账户。
3. **两步验证由 Google 负责，而且已经生效。** 您的机构对账户的任何要求——安全密钥、受管手机上的提示——都在到达 LabFlow 之前执行，LabFlow 不必自己实现其中任何一项。
4. **它是一个单一的依赖点，这是实实在在的代价。** 员工没有 Google 账户的实验室不能使用 LabFlow；Google 发生故障时，大门也就打不开。

## 两步：先账户，后实验室 {/* #two-steps-the-account-then-the-laboratory */}

在 `/login` 登录分两步。

**第 1 步——您的账户。** 用 Google 继续。LabFlow 索取您的姓名、邮箱地址和头像，此外什么都不要。

**第 2 步——实验室。** 一个 Google 账户可以属于多家实验室，所以要由您选择正在工作的那一家。**没有默认选项**，因为一旦猜错，就会把一家实验室的数据显示给正在另一家工作的人。您的角色和您能看到的一切，都由您选择的实验室决定。

这次登录会作为事件记录下来，您的角色**直接写在这一行上**，而不是以后再去查——查询时才读取的角色回答的是“这个人现在能做什么”，而对于三月份发生的事，这个问题问错了。

## 注册 {/* #registering */}

`/register` 是同样的 Google 步骤，供从未用过 LabFlow 的人使用。它会先收集一点背景信息——您的姓名、城镇、职务——并往下传递，所以设置向导打开时已经填好，不是空白的。

注册后您会来到 `/onboarding`。请看[创建或加入实验室](./create-or-join-a-laboratory.md)。

## 账户没问题，LabFlow 却说您没有访问权限 {/* #when-the-account-works-but-labflow-says-you-have-no-access */}

这不是身份验证失败。它表示您登录所用的账户不在任何实验室的用户名单上——最常见的原因是用了个人地址而不是工作地址，或者记录还没有创建。

**只有实验室能解决**，而且只能由那里的 `lab_manager` 或 `lab_owner` 来做。LabFlow 的任何人都不能代替实验室授予对其数据的访问权限；这正是界线在起作用，不是客服能力有限。`/forgot-password` 页面涵盖了三种情形：您进不了 Google 账户；您不记得用的是哪个账户；账户没有问题，但没有成员身份。

## 接受邀请 {/* #accepting-an-invitation */}

如果是患者或临床医生的邀请链接，请用收到邀请的 Google 地址登录。LabFlow 会在登录后接受邀请，并打开相应的门户；这条路径不需要选择实验室。需要选择实验室的员工，按上面的两步进行。

## 实验室撤回了您的访问权限 {/* #when-a-laboratory-has-withdrawn-your-access */}

您的账户没有任何问题。它登录成功，您的其他成员身份也不受影响；是那家实验室的某个人把您移出了用户名单，只关上了那一扇门，别的都没有动。只有那家实验室能恢复。

访问权限是**撤回，从不删除**——您录入的每项结果，所指向的记录都仍然存在。恢复时，您的角色和签发权限都会一并恢复。

## 实验室被暂停，或 LabFlow 正在维护 {/* #when-a-laboratory-is-suspended-or-labflow-is-under-maintenance */}

被 LabFlow 团队暂停的实验室，在登录时仍会列出，但不能进入：“LabFlow 已暂停这家实验室；其中没有删除任何内容，请与实验室所有者联系。”

维护模式开启期间，除平台管理员之外，所有人看到的都是 `/maintenance` 的维护界面，上面写明原因，如果已提供，还会写明 LabFlow 预计何时恢复。

**下一页：** [创建或加入实验室 →](./create-or-join-a-laboratory.md)
