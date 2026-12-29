---
sidebar_position: 14
slug: /user-guide/settings
sidebar_label: "Settings"
title: "Settings: workspace, security and MRNs"
description: "LabFlow settings for the workspace, yourself and the organisation: record numbers, email notices, automatic sign-out, validation rules and two-factor sign-in."
keywords:
  - LabFlow settings
  - laboratory settings
  - two-factor authentication
  - MRN issuance
  - automatic sign-out
image: /img/labflow-social-card.png
---

# Settings

**`/settings`** is the general section; every other section is `/settings/<section>`, and security has its own subsections at `/settings/security/<subsection>`.

Settings are **one model and one form**, parameterised per section, rather than a page hand-rolled per topic. The rail, the mobile menu and the route table are all generated from the same registry, so a link can never exist in one and not the others.

## The sections {/* #the-sections */}

| Group | Sections |
|---|---|
| **Workspace** | General · Laboratory · Validation rules |
| **You** | Notifications · Display · Keyboard · Apps and assistants |
| **Security** | Security, with subsections: Two-factor · Sign-in · Sessions · Security keys · Alerts |
| **Organisation** | Administration · Plan and billing · Integrations · Updates |

## Settings worth knowing about {/* #settings-worth-knowing-about */}

**General** carries the workspace display name, the time zone, measurement units, the first day of the week, and where sign-in lands.

**Laboratory** keeps the registered legal name and the licence number, so anyone on the team can quote them exactly. Reports do not print either. The page also shows how an accession number is built: a letter, the year, a sequence and a check digit.

**Notifications** decides which events reach you by email. Each person sets their own, and every event is off until you turn it on. An email about a critical result is always sent.

**Administration** decides who may invite a colleague, the default role for an invited user, and whether people are signed out automatically. That is off until the laboratory turns it on: after 15 minutes, 30 minutes or 2 hours without activity, every day, or every so many days, from 1 to 365. It applies to everyone who works in the laboratory and counts in the browser; the phone app stays signed in until the person signs out. A warning comes one minute before. A device with no connection, or with work still waiting to be sent, stays signed in.

Only the laboratory's owner and managers can change Laboratory and Administration.

**Two-factor authentication is real.** Enrolling an authenticator app produces a TOTP factor on your account, verified before it is active. LabFlow then shows ten single-use recovery codes once. The sign-in screen can remember one browser for 30 days if you choose it; a remembered browser never counts for signing a report or opening an admin page. [The two-factor guide](../developers/two-factor.md) explains the code and recovery steps.

**Forced password rotation is off, deliberately.** Rotation makes people pick a weaker password with a number on the end and write it down; length and a second factor do more than a calendar does.

:::note[Where the security surface is honest about itself]
LabFlow's own sign-in is Google only, so a mistyped password is refused by Google before this product sees anything — there is no failed sign-in here for it to report. **Security keys are added to your Google account**, where you sign in, not to LabFlow. A **per-device list is not available**. A session is not a device, and the page says so rather than implying otherwise.
:::

## Plan & billing and Integrations {/* #plan--billing-and-integrations */}

**Plan & billing** shows the plan this workspace is on, what it is limited to, and when that changes. While card payments are switched on, the laboratory's owner pays for Single laboratory or Multi-site by card here, on the web: the card is entered on the payment provider's page, and LabFlow never holds a card number. A paid plan renews until it is cancelled; cancelling stops the renewal and keeps the plan to the end of the period. While they are off, a change of plan is arranged with the LabFlow team and applied by an administrator. The mobile app shows the plan and has no card form. **Going over a limit never deletes anything** — records past the ceiling become read-only, and the page says which. Plan enforcement is switched off by default ([Platform administration](./platform-administration.md#plans-and-limits)).

**Integrations** lists the partner systems this workspace exchanges files with and the analysers results are entered from. *There is no live feed*, and nothing in it says "Connected" ([Interoperability](./interoperability.md)).

Changes made here affect what people see elsewhere: the [public listing](./listing-and-my-lab.md), the [email notices](./email-notifications.md) that go out, and the departments a person can be given in [users and access](./users-and-access.md).
