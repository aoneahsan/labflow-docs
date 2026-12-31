---
sidebar_position: 89
slug: /changelog
sidebar_label: Changelog
title: Changelog — what changed in LabFlow, and when
description: "Every LabFlow web release since the rebuild went live, newest first, with what each one added in plain words, for staff, patients and clinicians who use it."
keywords:
  - LabFlow changelog
  - LabFlow release notes
image: /img/labflow-social-card.png
---

# Changelog

**The rebuilt LabFlow has been the live application at [labflow.aoneahsan.com](https://labflow.aoneahsan.com) since 24 August 2026.** Each entry below is one release of the web application, newest first. The Android app follows the same releases; its own status is on [The Android app](./getting-started/android-app.md).

## 1 January 2027 — the LabFlow ID, and sharing by section {/* #1-january-2027--the-labflow-id-and-sharing-by-section */}

- A patient has a LabFlow ID to show at the desk. A laboratory uses it to ask for earlier results, and the patient answers section by section. See [Your LabFlow ID](./user-guide/patient-portal.md#your-labflow-id).
- A laboratory asks from the patient’s record and reads the released reports the patient picked. See [Patients](./user-guide/patients.md#from-other-laboratories).

## 31 December 2026 — family access, and results from a file {/* #31-december-2026--family-access-and-results-from-a-file */}

- A patient can let a relative or a carer read their results, and stop it at any time. See [Somebody you trust](./user-guide/patient-portal.md#somebody-you-trust).
- A laboratory can let the parent or guardian of a child read that child’s released reports. See [Patients](./user-guide/patients.md#a-parent-or-guardian).
- Results can come in from a CSV or text file an analyser exports. See [Result entry](./user-guide/result-entry.md#results-from-an-analysers-file).

## 31 December 2026 — the report on paper, and a test over time {/* #31-december-2026--the-report-on-paper-and-a-test-over-time */}

- Patients can download a report as a PDF, and staff can print the same file. See [The patient portal](./user-guide/patient-portal.md#reports-and-their-versions).
- Every PDF carries a code. Anyone holding the paper can check at [labflow.aoneahsan.com/check](https://labflow.aoneahsan.com/check/) which laboratory issued it and whether a newer version exists, without seeing a name or a result.
- Picking a test's name on a report shows how that test has moved over time. See [One test over time](./user-guide/patient-portal.md#one-test-over-time).
- Beside **Send a text**, a patient record now has **Send on WhatsApp**. See [Patients](./user-guide/patients.md).

## 29 December 2026 — staying signed in {/* #29-december-2026--staying-signed-in */}

- Nobody is signed out by a timer unless their laboratory asks for it. The owner and managers choose it in Settings → Administration: after 15 minutes, 30 minutes or 2 hours without activity, every day, or every so many days. A laboratory still on 30 minutes, the old start value, is now off. See [Settings](./user-guide/settings.md).
- A remembered browser skips the two-factor code for 30 days instead of seven, and the phone app asks for one code per sign-in. Signing out ends the sign-in on that device only. See [Two-factor](./developers/two-factor.md).

## 2 December 2026 — result review and public claims {/* #2-december-2026--result-review-and-public-claims */}

- The person who entered a result cannot release it; a human amendment returns to review before release.
- A released amendment queues a notice for linked clinicians. The public demonstration now shows the six quality-control rules, seven custody event kinds, one frozen report share and the Free plan's ten-person limit.

## 20 November 2026 — connections and two-factor sign-in {/* #20-november-2026--connections-and-two-factor-sign-in */}

- Access keys, a scoped API with an OpenAPI document, an MCP connection and webhooks are available to other systems. See the [developer guide](./developers/index.md).
- Two-factor sign-in adds ten single-use recovery codes and an optional seven-day remembered browser. Admin pages and report signatures still require a fresh code. See [Two-factor](./developers/two-factor.md).

## 14 October 2026 — staff AI help {/* #14-october-2026--staff-ai-help */}

- Staff can ask about using LabFlow and draft standard operating procedures from typed notes or speech captured with Speak. This does not process patient records. See [AI help for staff](./user-guide/ai-help.md).

## 10 October 2026 — card payments {/* #10-october-2026--card-payments */}

- Laboratory owners can buy Single laboratory or Multi-site plans from Settings → Plan & billing on the web. Checkout is on the payment provider's page. See [Settings](./user-guide/settings.md).

## 27 September 2026 — email, speed and administration {/* #27-september-2026--email-speed-and-administration */}

- Every email moved onto one branded layout with a plain-text part, sent through one outbox. See [Email notifications](./user-guide/email-notifications.md).
- Public pages load from prerendered HTML, and the first screen asks for less code.
- Platform administration: plans and their limits, referral rewards, support access and the platform switches. See [Platform administration](./user-guide/platform-administration.md).

## 26 September 2026 — reporting, research and interoperability {/* #26-september-2026--reporting-research-and-interoperability */}

- Saved report definitions, operational dashboards and rule-based findings that name their rule. See [Analytics](./user-guide/analytics.md).
- Research studies, consent and de-identified exports; population counts with small-cohort suppression. See [Research, population health and telemedicine](./user-guide/research-population-telemedicine.md).
- HL7 v2 and FHIR R4 exported and imported as files, and the slide viewer. See [Interoperability](./user-guide/interoperability.md).

## 25 September 2026 — the patient and clinician portals {/* #25-september-2026--the-patient-and-clinician-portals */}

- The patient portal: results in plain words, frozen reports, invoices, sharing and stopping it. See [The patient portal](./user-guide/patient-portal.md).
- The clinician portal, laboratory applications and My lab. See [The clinician portal](./user-guide/clinician-portal.md) and [Listing a laboratory and My lab](./user-guide/listing-and-my-lab.md).

## 24 August 2026 — the rebuild goes live {/* #24-august-2026--the-rebuild-goes-live */}

- The rebuilt application replaced the earlier one at the same address, with the same public URLs.

What is still missing is kept on [status and limits](./roadmap.md). Changes to the API and webhooks have [their own changelog](./developers/changelog.md). New posts also reach [the site feed](/feed), and older ones are on [the blog](/blog).
