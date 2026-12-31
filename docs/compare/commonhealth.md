---
slug: /compare/commonhealth
title: Moving from CommonHealth to LabFlow
description: "Moving from CommonHealth to LabFlow: what comes across, what does not, and CommonHealth's prices and features as its own pages gave them on 20 December 2026."
keywords:
  - CommonHealth alternative
  - moving from CommonHealth
  - LabFlow compared with CommonHealth
image: /img/labflow-social-card.png
last_update:
  date: 2026-12-20
---

# Moving from CommonHealth to LabFlow

A public-service app from The Commons Project that collects a person's health data from several providers, stores it only on the device and shares it with the services the person trusts. **Last checked 20 December 2026.** <a href="https://www.commonhealth.org" target="_blank" rel="noopener noreferrer nofollow">Check CommonHealth yourself</a>, because a page that says something newer than this one is right.

The side-by-side comparison, with LabFlow's own limits, is [on the LabFlow site](https://labflow.aoneahsan.com/compare/commonhealth/). This page is about making the move.

## Before you move {/* #before-you-move */}

- Choose CommonHealth if you want your data kept only on your own phone, never in a cloud, and your providers already offer the connections it imports from.
- Choose LabFlow if the laboratories you use are the ones producing the result, because the record is written there once and reaches you without an import, and it is still there if the phone is lost.

## The move, step by step {/* #the-move-step-by-step */}

There is no way to bring a record across. LabFlow imports nothing from CommonHealth or from any other system.

1. **Keep what CommonHealth holds.** Download what it lets you download and keep it somewhere of your own. The pages we checked do not say how long it stays available after you leave.
2. **Find a laboratory that runs LabFlow.** The [directory](https://labflow.aoneahsan.com/laboratories/) lists those that have published a listing. LabFlow's portal only holds results from laboratories on LabFlow.
3. **[Open the patient portal](../user-guide/patient-portal.md)** once a laboratory has linked your account to your record and released something.
4. **[Share a report, and stop sharing it](../user-guide/patient-portal.md#sharing-and-stopping-it)** when you choose. A link opens one whole report. Another laboratory asks with [your LabFlow ID](../user-guide/patient-portal.md#your-labflow-id), and you answer section by section.

## Your data stays on that phone {/* #your-data-stays-on-that-phone */}

CommonHealth keeps what it has collected on your device. Deleting the app may delete the only copy, so do not remove it to make room for LabFlow. There is nothing to replace: LabFlow cannot read what is on your phone, and it offers no connection for CommonHealth to collect from.

What changes is where the new results live. A laboratory that uses LabFlow keeps them in a hosted account, which you open by [signing in](../getting-started/quick-start.md) from a phone or a computer. If you chose CommonHealth because you did not want your health data on a company's servers, read [how LabFlow separates laboratories and patients](../architecture/tenancy-and-rls.md) before you agree, and say no if it does not satisfy you. The laboratory can give you paper.

## CommonHealth's prices {/* #commonhealths-prices */}

As its own pages stated them on 20 December 2026, not converted between currencies. LabFlow's are on the [pricing page](https://labflow.aoneahsan.com/pricing/).

| Plan | Price | What the page says | Source |
|---|---|---|---|
| CommonHealth | No price stated | No price stated on the page | <a href="https://www.commonhealth.org/" target="_blank" rel="noopener noreferrer nofollow">Source</a> |


## What each one says it does {/* #what-each-one-says-it-does */}

"Not stated on the pages we checked" is not a no. Ask CommonHealth. LabFlow's column lists only what has shipped.

| What we looked for | CommonHealth | LabFlow |
|---|---|---|
| A price on the public page | No (<a href="https://www.commonhealth.org/" target="_blank" rel="noopener noreferrer nofollow">source</a>) | Yes |
| A free plan, or free for the person | Not stated on the pages we checked | Yes |
| The person decides who sees a record | Yes (<a href="https://www.commonhealth.org/" target="_blank" rel="noopener noreferrer nofollow">source</a>) | Yes. One frozen report by a link, the whole record to a relative or carer, or picked sections to a laboratory. The person can stop each of them. |
| Share one section only (one test, one report) | Not stated on the pages we checked | Yes. The person picks test sections for another laboratory, such as haematology only, and can change them later. It reads released reports and changes nothing. |
| A laboratory asks for access by the person's ID and the person accepts | Not stated on the pages we checked | Yes. The person shows a LabFlow ID, the laboratory asks with it, and nothing opens before the person says yes. |
| Access can be withdrawn later | Not stated on the pages we checked | Yes |
| Records from more than one laboratory or clinic in one place | Yes (<a href="https://www.commonhealth.org/" target="_blank" rel="noopener noreferrer nofollow">source</a>) | In part. Every LabFlow laboratory the person used. Nothing is imported from outside LabFlow. |
| Records kept for years, stated on the page | Not stated on the pages we checked | In part. Free keeps 12 months, then read-only. The paid plans set no cap. No number of years is promised. |
| An Android app | Not stated on the pages we checked | Yes |
| Works in a browser | Not stated on the pages we checked | Yes |


## What LabFlow does not have {/* #what-labflow-does-not-have */}

LabFlow has no desktop app, promises no retention period and makes no backup commitment. No laboratories run it in production. [Status and limits](../roadmap.md) has the full list.
