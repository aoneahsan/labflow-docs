---
sidebar_position: 90
slug: /roadmap
sidebar_label: Status and limits
title: Status and limits — what is not built
description: "Where LabFlow stands: every planned area is built, the web app is live, Android is on Google Play. What is not built yet, and the claims LabFlow does not make."
keywords:
  - LabFlow status
  - LabFlow roadmap
  - LIMS limitations
  - not built
image: /img/labflow-social-card.png
---

# Status and limits — what is not built

**Every product area planned for LabFlow is built, and the web application is live at [labflow.aoneahsan.com](https://labflow.aoneahsan.com).** The [user guide](./user-guide/overview.md) documents each one. This page lists what is still being finished, what is not built, and the claims LabFlow does not make.

## Newest parts, and where each one stands {/* #built-not-yet-finished */}

| Area | Where it stands |
|---|---|
| **The Android app** | On [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow). Each new version is released there after the website has it. See [The Android app](./getting-started/android-app.md) |
| **Card payments** | On. A laboratory's owner pays for Single laboratory or Multi-site by card on the website, under Settings → Plan & billing; see [settings](./user-guide/settings.md) |
| **API, MCP and webhooks** | Shipped with access keys, an OpenAPI document and scoped reads. See the [developer guide](./developers/index.md) for what each connection can reach |

## Things frequently assumed to exist {/* #things-frequently-assumed-to-exist */}

Some of these are named because an earlier version of this site claimed them. None is true today.

| Claim | Status |
|---|---|
| AI that reads patient records | **Not built.** The [AI help](./user-guide/ai-help.md) works on procedures and on questions about LabFlow, and is never given a patient, order, specimen or result |
| A live HL7, ASTM or FHIR interface to analysers, an EMR or a hospital system | **Not built.** HL7 v2 and FHIR R4 are [exported and imported as files](./user-guide/interoperability.md); nothing is sent or received automatically; results can also come in [from a file an analyser exports](./user-guide/result-entry.md#results-from-an-analysers-file) |
| Validated EMR vendor mappings (Epic, Cerner, and others) | **Not built, and never validated** against any EMR vendor |
| An iOS application | **Not built, and not planned** |
| A browser extension or an EMR add-on | **Not built** |
| Paying an invoice inside the patient portal | **Not offered.** A patient can tell the laboratory they intend to pay; the invoice payment is arranged outside LabFlow. Laboratory owners can buy a plan from Settings → Plan & billing on the web |
| Notifiable-disease reporting to a public-health authority | **Not built.** Population pages count; they submit nothing |
| A symptom checker or any diagnostic advice | **Refused by design.** See [telemedicine](./user-guide/research-population-telemedicine.md#telemedicine) |
| Whole-slide imaging | **Not built.** The slide viewer holds one uploaded image per specimen |
| Machine learning or predictive analytics | **Not built, and not intended.** Where LabFlow evaluates rules, they are arithmetic on recorded data, and the product says so |
| Patient statements | **Not claimed here** |
| Part 11 validation documentation | **Not built.** The audit trails and versioning exist; the documentation package does not |
| HIPAA compliance, FDA clearance, CAP or CLIA accreditation, SOC 2 | **Not claimed.** LabFlow is HIPAA-conscious — see [On compliance](./intro.md#on-compliance-said-honestly) |
| On-premise deployment, a dedicated VPC, a BAA, 24/7 phone support | **Not offered** |

## Two result statuses that exist but are never written {/* #two-result-statuses-that-exist-but-are-never-written */}

The `result_status` vocabulary carries eight values. Six are reachable from the application. **`preliminary` and `validated` are present and not written by any screen** — they are in the vocabulary and in the filter because the workflow they belong to is real. A status no screen can produce is documented here rather than quietly removed.

See [result review and release](./user-guide/result-review-and-release.md) for the statuses that are in use.

What has been finished is dated in the [changelog](./changelog.md). If you are weighing LabFlow against a system you already have, [the moving guides](./compare/index.md) name what would be left behind.
