---
slug: /compare/starlims
title: Moving from STARLIMS to LabFlow
description: "How to move from STARLIMS to LabFlow, what comes across and what does not, with STARLIMS's prices and features as its own pages stated them on 20 December 2026."
keywords:
  - STARLIMS alternative
  - moving from STARLIMS
  - LabFlow compared with STARLIMS
image: /img/labflow-social-card.png
last_update:
  date: 2026-12-20
---

# Moving from STARLIMS to LabFlow

A LIMS and lab informatics platform (LIMS, SDMS, LES, ELN, analytics) for research and development, quality control, public health and clinical diagnostics laboratories. **Last checked 20 December 2026.** <a href="https://www.starlims.com" target="_blank" rel="noopener noreferrer nofollow">Check STARLIMS yourself</a>, because a page that says something newer than this one is right.

The side-by-side comparison, with LabFlow's own limits, is [on the LabFlow site](https://labflow.aoneahsan.com/compare/starlims/). This page is about making the move.

## Before you move {/* #before-you-move */}

- Choose STARLIMS if you want one vendor's LIMS, SDMS, LES and ELN together and your laboratory spans research as well as diagnostics.
- Choose LabFlow if you are a clinical laboratory first, want patients and referring clinicians on the same record, and want the price on the page.

## The move, step by step {/* #the-move-step-by-step */}

1. **Get your data out of STARLIMS first.** Ask STARLIMS how your data leaves it before you cancel anything; we have not checked that. Keep the copy: LabFlow reads none of it directly.
2. **[Create an account](../getting-started/quick-start.md).** Sign-in is with Google, and there is no password to set.
3. **[Set up the laboratory](../getting-started/create-or-join-a-laboratory.md).** Five steps, including its name, departments and time zone.
4. **[Build the test catalogue](../user-guide/test-catalogue.md)**, then [panels and reference ranges](../user-guide/panels-and-reference-ranges.md). These are typed in. There is no bulk import.
5. **[Invite your staff](../user-guide/users-and-access.md)** and give each person a role.
6. **[Add patients](../user-guide/patients.md)** as they arrive. There is no bulk import of patients or of past results, so your old system stays your archive for what came before.
7. **[Take orders](../user-guide/orders.md).** A system that sends HL7 v2 order messages can hand them over one at a time as files, each becoming a draft order, as [interoperability](../user-guide/interoperability.md) explains. There is no live feed.
8. **[Enter](../user-guide/result-entry.md) and [release](../user-guide/result-review-and-release.md) a result** on a real sample before you switch the bench over, and run both systems side by side until you trust it.

## Move one department, not the platform {/* #move-one-department-not-the-platform */}

STARLIMS is sold as several products on one platform, and a laboratory may be using a data archive and a notebook along with the LIMS. LabFlow replaces none of those two. Ask which of them your clinical bench really opens, because an archive that quality staff rely on will have to stay.

A sensible trial is one department for one month. Register it as a laboratory with a [single department](../getting-started/create-or-join-a-laboratory.md), enter the twenty tests it reports most, and set up its [control materials](../user-guide/quality-control.md) with the mean and standard deviation you already have on file. LabFlow wants those figures from at least twenty runs. When the month ends you will know whether the fixed workflow suits you, and nothing in STARLIMS has been touched.

## STARLIMS's prices {/* #starlimss-prices */}

As its own pages stated them on 20 December 2026, not converted between currencies. STARLIMS's site turned away a direct request on that date. Its home and pricing pages were read through a tool that fetches a page and returns its words, so check anything that matters to you on the site itself. LabFlow's are on the [pricing page](https://labflow.aoneahsan.com/pricing/).

| Plan | Price | What the page says | Source |
|---|---|---|---|
| STARLIMS | Quote only | Quote only; no price on the page | <a href="https://www.starlims.com/" target="_blank" rel="noopener noreferrer nofollow">Source</a> |


## What each one says it does {/* #what-each-one-says-it-does */}

"Not stated on the pages we checked" is not a no. Ask STARLIMS. LabFlow's column lists only what has shipped.

| What we looked for | STARLIMS | LabFlow |
|---|---|---|
| A price on the public page | No (<a href="https://www.starlims.com/" target="_blank" rel="noopener noreferrer nofollow">source</a>) | Yes |
| A free plan, or free for the person | Not stated on the pages we checked | Yes |
| Patients read their own results online | Not stated on the pages we checked | Yes. For results from laboratories that run LabFlow. |
| The person decides who sees a record | Not stated on the pages we checked | Yes. One frozen report by a link, the whole record to a relative or carer, or picked sections to a laboratory. The person can stop each of them. |
| Share one section only (one test, one report) | Not stated on the pages we checked | Yes. The person picks test sections for another laboratory, such as haematology only, and can change them later. It reads released reports and changes nothing. |
| A laboratory asks for access by the person's ID and the person accepts | Not stated on the pages we checked | Yes. The person shows a LabFlow ID, the laboratory asks with it, and nothing opens before the person says yes. |
| Access can be withdrawn later | Not stated on the pages we checked | Yes |
| Records kept for years, stated on the page | Not stated on the pages we checked | In part. Free keeps 12 months, then read-only. The paid plans set no cap. No number of years is promised. |
| Quality control (QC) built in | Not stated on the pages we checked | Yes |
| HL7 or FHIR interfaces | Not stated on the pages we checked | In part. As files, in and out. No live feed. |
| Several sites or branches under one account | Not stated on the pages we checked | Yes |
| An Android app | Not stated on the pages we checked | Yes |
| Works in a browser | Not stated on the pages we checked | Yes |
| A desktop application | Not stated on the pages we checked | No. Not in the product today. Browser and Android only. |
| A backup commitment stated on the page | Not stated on the pages we checked | No. No backup or recovery commitment is made today. |
| Analytics for the laboratory | Yes (<a href="https://www.starlims.com/" target="_blank" rel="noopener noreferrer nofollow">source</a>) | Yes |
| Collection work continues offline | Not stated on the pages we checked | Yes |
| Reports sent by SMS or WhatsApp from the system | Not stated on the pages we checked | No. An SMS link opens on the handset. Nothing is sent from the system. |
| Hosted by the vendor (cloud) | In part (<a href="https://www.starlims.com/" target="_blank" rel="noopener noreferrer nofollow">source</a>) | Yes. Hosted only. On-premise is not offered. |
| Open source | Not stated on the pages we checked | No |


## What LabFlow does not have {/* #what-labflow-does-not-have */}

LabFlow has no desktop app, promises no retention period and makes no backup commitment. No laboratories run it in production. [Status and limits](../roadmap.md) has the full list.
