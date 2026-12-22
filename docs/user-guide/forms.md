---
sidebar_position: 15
slug: /user-guide/forms
sidebar_label: "Forms"
title: "Requisition forms and published versions"
description: "LabFlow's form builder: the requisition form made on first open, published versions that never change, numbered from 1.0, and unsaved edits kept on the device."
keywords:
  - form builder
  - requisition form
  - form versioning
  - immutable versions
image: /img/labflow-social-card.png
---

# Forms

**`/forms/builder`** builds a form; **`/forms/builder/:formId`** opens a particular one.

*Place a question, then move it with the arrow keys.* Questions are added from a palette of types, worded in the inspector, and reordered with the keyboard rather than a drag handle.

## The requisition form {/* #the-requisition-form */}

Opening the builder for the first time creates one form — the **requisition** — from the approved design's own five specimen questions. Opening it again finds that form and creates nothing.

A laboratory has **one requisition to start with**.

## Versions are immutable {/* #versions-are-immutable */}

A form's first version is **1.0**, and each save publishes the **next minor version, whole**. Nothing ever updates a published version.

The reason is simple to state and expensive to get wrong: *the submissions against 5.2 keep answering 5.2's questions forever*. If a published version could be edited, an old submission would silently start answering questions nobody was asked.

Version numbers are minted under the form's own lock, so two simultaneous saves cannot produce one number.

## Unsaved edits live on your device {/* #unsaved-edits-live-on-your-device */}

A draft is held locally until you save, keyed by the form **and by the version it started from** — so a draft begun against 1.1 is never offered on top of a 1.2 that was published elsewhere.

## What saving refuses {/* #what-saving-refuses */}

Stated before the round trip, not after it:

- an empty form — *publishing one would put a form in front of people that asks them nothing and still records a submission*
- a blank question
- a choice with no options
- a blank option

An empty form is a legitimate **draft**. It just cannot be published.

## Reading and writing {/* #reading-and-writing */}

The browser **reads** forms and never writes them. Both write paths are server-side functions bounded to laboratory owners and managers.

## The list and the submissions {/* #the-list-and-the-submissions */}

**`/forms`** lists every form with its version, how many questions it asks, whether any answer identifies a person, how many submissions it has received, and whether it is live or a draft. A draft prints no version. **Build a form** opens the builder.

**`/forms/:formId/submissions`** shows the responses to one version. *A submission belongs to the version that was on screen when it was answered*, so editing a live form never rewrites an answer already given.

A form is usually filled in beside a [patient record](./patients.md) at the front desk. What a collector's device records at the doorstep is different: it is compared with the laboratory's record under [field captures](./field-captures.md).
