---
sidebar_position: 14
slug: /user-guide/settings
sidebar_label: "Settings"
title: "Settings: workspace, security and MRNs"
description: "LabFlow settings for the workspace, yourself, security and the organisation: record number issuance, custom fields, validation rules and two-factor sign-in."
keywords:
  - LabFlow settings
  - laboratory settings
  - two-factor authentication
  - MRN issuance
  - custom fields
image: /img/labflow-social-card.png
---

# Settings

**`/settings`** is the general section; every other section is `/settings/<section>`, and security has its own subsections at `/settings/security/<subsection>`.

Settings are **one model and one form**, parameterised per section, rather than a page hand-rolled per topic. The rail, the mobile menu and the route table are all generated from the same registry, so a link can never exist in one and not the others.

## The sections {/* #the-sections */}

| Group | Sections |
|---|---|
| **Workspace** | General · Laboratory · Custom fields · Validation rules |
| **You** | Notifications · Display · Keyboard · Biometric sign-in |
| **Security** | Security, with subsections: Two-factor · Password · Sessions · Security keys · Alerts |
| **Organisation** | Administration · Plan and billing · Integrations · Updates |

## Settings worth knowing about {/* #settings-worth-knowing-about */}

**General** carries the workspace display name, the time zone, measurement units, the first day of the week, and where sign-in lands.

**Laboratory** carries the registered legal name, the licence number, the accession prefix and check-digit setting, and whether the laboratory accepts specimens from other sites.

**Administration** decides who may invite a colleague, the default role for an invited user, the inactivity sign-out, and whether bulk export of patient data is allowed.

**Two-factor authentication is real.** Enrolling an authenticator app produces a TOTP factor on your account, verified before it is active. LabFlow then shows ten single-use recovery codes once. The sign-in screen can remember one browser for seven days if you choose it; a remembered browser never counts for signing a report or opening an admin page. [The two-factor guide](../developers/two-factor.md) explains the code and recovery steps.

**Forced password rotation is off, deliberately.** Rotation makes people pick a weaker password with a number on the end and write it down; length and a second factor do more than a calendar does.

:::note[Where the security surface is honest about itself]
LabFlow's own sign-in is Google only, so a mistyped password is refused by Google before this product sees anything — there is no failed sign-in here for it to report. **Security keys are not registrable yet**, and a **per-device list is not available**. A session is not a device, and the page says so rather than implying otherwise.
:::

## Plan & billing and Integrations {/* #plan--billing-and-integrations */}

**Plan & billing** shows the plan this workspace is on, what it is limited to, and when that changes. While card payments are switched on, the laboratory's owner pays for Single laboratory or Multi-site by card here, on the web: the card is entered on the payment provider's page, and LabFlow never holds a card number. A paid plan renews until it is cancelled; cancelling stops the renewal and keeps the plan to the end of the period. While they are off, a change of plan is arranged with the LabFlow team and applied by an administrator. The mobile app shows the plan and has no card form. **Going over a limit never deletes anything** — records past the ceiling become read-only, and the page says which. Plan enforcement is switched off by default ([Platform administration](./platform-administration.md#plans-and-limits)).

**Integrations** lists the partner systems this workspace exchanges files with and the analysers results are entered from. *There is no live feed*, and nothing in it says "Connected" ([Interoperability](./interoperability.md)).

Changes made here affect what people see elsewhere: the [public listing](./listing-and-my-lab.md), the [email notices](./email-notifications.md) that go out, and the departments a person can be given in [users and access](./users-and-access.md).
