---
slug: /compare/senaite
title: Moving from SENAITE LIMS to LabFlow
description: "Moving from SENAITE LIMS to LabFlow: what comes across, what does not, and SENAITE LIMS's prices and features as its own pages gave them on 20 December 2026."
keywords:
  - SENAITE LIMS alternative
  - moving from SENAITE LIMS
  - LabFlow compared with SENAITE LIMS
image: /img/labflow-social-card.png
last_update:
  date: 2026-12-20
---

# Moving from SENAITE LIMS to LabFlow

An open-source LIMS under GPLv2 that you install yourself with Docker or from PyPI, or run with a service provider, with no licence fee. **Last checked 20 December 2026.** <a href="https://www.senaite.com" target="_blank" rel="noopener noreferrer nofollow">Check SENAITE LIMS yourself</a>, because a page that says something newer than this one is right.

The side-by-side comparison, with LabFlow's own limits, is [on the LabFlow site](https://labflow.aoneahsan.com/compare/senaite/). This page is about making the move.

## Before you move {/* #before-you-move */}

- Choose SENAITE if you have someone to run a Linux server, want the source code in your own hands and no licence fee, and your laboratory is a testing laboratory rather than a patient-facing one.
- Choose LabFlow if you do not want to host anything, want patients to read their results and clinicians to order through the same record, and want the free plan to be hosted for you.

What you would give up, going by SENAITE LIMS's own pages:

- Open source.

## The move, step by step {/* #the-move-step-by-step */}

1. **Get your data out of SENAITE LIMS first.** SENAITE LIMS is open source and you run it, so a copy of your database is already yours to take. Keep it: LabFlow reads none of it directly.
2. **[Create an account](../getting-started/quick-start.md).** Sign-in is with Google, and there is no password to set.
3. **[Set up the laboratory](../getting-started/create-or-join-a-laboratory.md).** Five steps, including its name, departments and time zone.
4. **[Build the test catalogue](../user-guide/test-catalogue.md)**, then [panels and reference ranges](../user-guide/panels-and-reference-ranges.md). These are typed in. There is no bulk import.
5. **[Invite your staff](../user-guide/users-and-access.md)** and give each person a role.
6. **[Add patients](../user-guide/patients.md)** as they arrive. There is no bulk import of patients or of past results, so your old system stays your archive for what came before.
7. **[Take orders](../user-guide/orders.md).** A system that sends HL7 v2 order messages can hand them over one at a time as files, each becoming a draft order, as [interoperability](../user-guide/interoperability.md) explains. There is no live feed.
8. **[Enter](../user-guide/result-entry.md) and [release](../user-guide/result-review-and-release.md) a result** on a real sample before you switch the bench over, and run both systems side by side until you trust it.

## You are handing over the server {/* #you-are-handing-over-the-server */}

With SENAITE you own the database, so getting data out is in your hands: make a full backup, and keep a running copy of the old instance on a spare machine for looking up past results. LabFlow reads none of it. After the move there is no server for you to patch, and none for you to open up either. There is no database login, and exports are the [files the screens offer](../user-guide/interoperability.md) plus a [read-only API](../developers/index.md).

SENAITE's words also differ. Its clients are organisations that send samples; in LabFlow the centre is a patient, and the ordering doctor gets a [clinician account](../user-guide/clinician-portal.md). If your customers are companies sending water or food samples, stop here, because LabFlow has no such customer.

## SENAITE LIMS's prices {/* #senaite-limss-prices */}

As its own pages stated them on 20 December 2026, not converted between currencies. LabFlow's are on the [pricing page](https://labflow.aoneahsan.com/pricing/).

| Plan | Price | What the page says | Source |
|---|---|---|---|
| SENAITE LIMS | Free | No license fees; open source (GPLv2); hosting and support are your own cost | <a href="https://www.senaite.com/" target="_blank" rel="noopener noreferrer nofollow">Source</a> |


## What each one says it does {/* #what-each-one-says-it-does */}

"Not stated on the pages we checked" is not a no. Ask SENAITE LIMS. LabFlow's column lists only what has shipped.

| What we looked for | SENAITE LIMS | LabFlow |
|---|---|---|
| A price on the public page | Yes (<a href="https://www.senaite.com/" target="_blank" rel="noopener noreferrer nofollow">source</a>) | Yes |
| A free plan, or free for the person | Yes (<a href="https://www.senaite.com/" target="_blank" rel="noopener noreferrer nofollow">source</a>) | Yes |
| Patients read their own results online | Not stated on the pages we checked | Yes. For results from laboratories that run LabFlow. |
| The person decides who sees a record | Not stated on the pages we checked | Yes. One frozen report by a link, the whole record to a relative or carer, or picked sections to a laboratory. The person can stop each of them. |
| Share one section only (one test, one report) | Not stated on the pages we checked | Yes. The person picks test sections for another laboratory, such as haematology only, and can change them later. It reads released reports and changes nothing. |
| A laboratory asks for access by the person's ID and the person accepts | Not stated on the pages we checked | Yes. The person shows a LabFlow ID, the laboratory asks with it, and nothing opens before the person says yes. |
| Access can be withdrawn later | Not stated on the pages we checked | Yes |
| Records kept for years, stated on the page | Not stated on the pages we checked | In part. Free keeps 12 months, then read-only. The paid plans set no cap. No number of years is promised. |
| Quality control (QC) built in | In part (<a href="https://www.senaite.com/" target="_blank" rel="noopener noreferrer nofollow">source</a>) | Yes |
| HL7 or FHIR interfaces | Not stated on the pages we checked | In part. As files, in and out. No live feed. |
| Several sites or branches under one account | Not stated on the pages we checked | Yes |
| An Android app | Not stated on the pages we checked | Yes |
| Works in a browser | Yes (<a href="https://www.senaite.com/" target="_blank" rel="noopener noreferrer nofollow">source</a>) | Yes |
| A desktop application | Not stated on the pages we checked | No. Not in the product today. Browser and Android only. |
| A backup commitment stated on the page | Not stated on the pages we checked | No. No backup or recovery commitment is made today. |
| Analytics for the laboratory | Not stated on the pages we checked | Yes |
| Collection work continues offline | Not stated on the pages we checked | Yes |
| Reports sent by SMS or WhatsApp from the system | Not stated on the pages we checked | No. An SMS link opens on the handset. Nothing is sent from the system. |
| Hosted by the vendor (cloud) | Not stated on the pages we checked | Yes. Hosted only. On-premise is not offered. |
| Open source | Yes (<a href="https://www.senaite.com/" target="_blank" rel="noopener noreferrer nofollow">source</a>) | No |


## What LabFlow does not have {/* #what-labflow-does-not-have */}

LabFlow has no desktop app, promises no retention period and makes no backup commitment. No laboratories run it in production. [Status and limits](../roadmap.md) has the full list.
