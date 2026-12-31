---
slug: /user-guide/patient-portal
title: The patient portal
description: "What a patient sees in LabFlow: results in plain words, their history, reports and versions, invoices, sharing access and stopping it, and one-report links."
keywords:
  - patient portal
  - lab results portal
  - share lab results
  - patient invoice
  - HL7 v2 download
  - FHIR R4 download
image: /img/labflow-social-card.png
---

# The patient portal

The portal is a separate shell for patients, under **`/portal`**. It shows the results a laboratory has released to you, from every laboratory you have used, and nothing a laboratory has not released. It is not a laboratory membership: a patient account cannot see a worklist, a specimen or anybody else's record.

Your account is linked to your patient record by the laboratory. Until a laboratory releases something, the portal says so plainly: *"No laboratory has shared a result with you."*

## The pages {/* #the-pages */}

| Address | What it shows |
|---|---|
| `/portal` | Results that came back recently, each with a one-line reading and what happens next |
| `/portal/history` | *"Everything, oldest at the bottom."* Every result and every message, from every laboratory, in one list that nothing is removed from. Filters: Everything, Results, Messages |
| `/portal/notifications` | Messages about your results and visits |
| `/portal/reports/:reportId` | One report, with its versions and notes |
| `/portal/results/:resultId` | One test over time, from every laboratory that measured it |
| `/portal/invoices/:invoiceId` | One invoice and how it is settled |
| `/portal/orders/:orderId` · `/portal/home-collections/:collectionId` | An order, or a booked home visit |
| `/portal/shares` | Who can read your results, and the one-report link |
| `/portal/people` · `/portal/people/:accessId` | The people who let you read their results, and one person’s record |
| `/portal/id` · `/portal/requests/:requestId` · `/portal/shares/:shareId` | Your LabFlow ID, a laboratory that asks, and what one laboratory may read |
| `/portal/profile` | *"What we hold about you, and who put it there."* |

## Results in plain words {/* #results-in-plain-words */}

A result card says whether each number is inside or outside the usual range and nothing more. **It is not a diagnosis.** The portal states that *"a result outside the usual range is not automatically a problem"*, and it deliberately does not tell you what a number means for you — the doctor who asked for the test has your history and can.

"What happens next" is built from what the record actually holds. When the order names a clinician with an accepted link to the laboratory, the page says your doctor has the result. When it does not, it says who ordered the test and that *"the laboratory does not send results to anyone else on your behalf."*

## Reports and their versions {/* #reports-and-their-versions */}

A report is a fixed snapshot of released results that the laboratory puts together. It is never edited:

- A corrected report is a **new version**. The earlier one is kept exactly as it was, and the page tells you which version you are reading and whether a newer one exists.
- **Questions and notes** under a report are append-only. Nothing written there is edited or deleted.
- **PDF to read or print** is the report as a real document: the laboratory, your name, every value with its unit, range and flag, and the version. The laboratory's staff print the same file, so the two cannot differ.
- **Download** gives the report as an **HL7 v2 message** or a **FHIR R4 bundle** — *"files for another system to read. There is no live feed, so nothing is sent anywhere unless you send the file yourself."* See [HL7 v2 and FHIR as files](./interoperability.md#hl7-v2-and-fhir-r4-as-files).

## One test over time {/* #one-test-over-time */}

On a report, pick a test's name. **`/portal/results/:resultId`** draws every released result of that test on a line, with the usual range behind it, says how far the newest one moved since the time before, and lists them all in a table.

Results in another unit, or written in words, appear in the table only. **The line never joins two units.** Like the rest of the portal, the page says what moved and not what it means.

## The code on a printed report {/* #the-code-on-a-printed-report */}

The PDF carries a QR code and a short code of twelve characters. Whoever holds the paper can scan it, or type the code at [labflow.aoneahsan.com/check](https://labflow.aoneahsan.com/check/), without signing in. The page answers with the laboratory, the report's number, version and date, and whether a newer version has replaced it.

It **never shows whose report it is, what was tested or what was found**. A mistyped code is told apart from one that was never issued, so you know when to read it again.

## Invoices, without a checkout {/* #invoices-without-a-checkout */}

An invoice page shows what it covers and who it is from. **Nothing is purchasable in the portal.** The pay page (`/portal/invoices/:invoiceId/pay`) lets you tell the laboratory you intend to pay; in the product's own words, *"it does not take a card, it is not a checkout, and pressing the button does not move any money."* The invoice stays unpaid until the laboratory records the payment.

## Sharing, and stopping it {/* #sharing-and-stopping-it */}

**`/portal/shares`** lists everyone who can read your results. Stopping somebody's access is immediate, needs no reason, and they are not told. The page is honest about the limit: stopping access *"cannot un-see anything they have already read."*

**A laboratory can never see this list**, so a laboratory cannot tell that you also use another laboratory.

**Giving access back.** A clinician you stopped stays on the page, marked with the day you stopped them, with **Give access back**. It takes effect at once, and the confirmation offers **Undo**. If the clinician no longer works with the laboratory that ran your tests, the page says so instead of offering the button. A one-report link cannot be given back; create a new one.

**One-report link.** To show a report to somebody who is not on the list, create a link for it. It opens at `/portal/shared/:token`, needs no sign-in, shows that report with every test in it and nothing else, and **stops working on its own after seven days**. You can stop it sooner. A link is not a login: anybody holding it can open that one report, so send it the way you would send anything private.

## Somebody you trust {/* #somebody-you-trust */}

On `/portal/shares`, **Add somebody** lets a relative or a carer read your record from their own account. You choose **Your results** or **Your results and appointments**. They get a link by email that works for 14 days, and they sign in with the Google account of that address. The email carries no health information.

They read your released reports, the PDF and each test over time, and **they can change nothing**. You see when they last opened your record. Stopping it takes effect at once, and they are not told why; **Give access back** undoes it. Five people can read a record at the same time.

Whoever reads for somebody finds them under **People you look after** (`/portal/people`). Every page there says whose record is open.

## Your LabFlow ID {/* #your-labflow-id */}

**Your LabFlow ID** (`/portal/id`) is twelve letters and numbers, also shown as a square to scan. Show it at the desk of a laboratory you have not used before. On its own it opens nothing: the laboratory can only ask. You then get an email that carries no health information, and the request waits on your overview. If somebody has your ID who should not, **Take a new ID** replaces it at once.

The request shows which laboratory asks and why. Pick the sections it may read, for example only haematology, and press **Share these**, or press **Refuse**. The laboratory is not told about a refusal, and a request nobody answers ends after seven days. After a yes, the people there who work on results see your name, your date of birth and the reports other laboratories have released to you in those sections. **They can change nothing.**

Under **Who can see this** (`/portal/shares`) you open that laboratory to change its sections or stop it, and it takes effect at once. **Who opened what** lists the openings: the date, the tests and the person’s role, not their name.

## Your details {/* #your-details */}

`/portal/profile` separates what you can change yourself (the name used when contacting you, a phone number, the language for messages, whether you are told when a result is ready) from what only a laboratory can correct, because it is part of a clinical record. Offers from laboratories near you are **off unless you turn them on**.

## Feedback after a visit {/* #feedback-after-a-visit */}

A laboratory may ask for feedback through a link to `/feedback/:token`. That page signs nobody in and shows no result. Comments are read by the laboratory's quality team and are not scored by software. *"Nobody replies to this box, and nothing here reaches a clinician."*

**Related:** [Email notifications](./email-notifications.md) · [Clinician portal](./clinician-portal.md)
