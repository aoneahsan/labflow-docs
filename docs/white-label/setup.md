---
title: Setting up a licensed deployment
description: "What happens between paying for a LabFlow white-label licence and your deployment answering at your own domain, one step at a time, and what each step needs."
keywords:
  - LabFlow white-label setup
  - white-label deployment
  - custom domain LIMS
image: /img/labflow-social-card.png
last_update:
  date: 2026-12-20
---

# Setting up a licensed deployment

1. **You choose the platforms and pay.** The [pricing page](https://labflow.aoneahsan.com/white-label/pricing/) asks our licensing service for the total of your selection and opens its payment page for that figure. You pay by bank transfer to our Wise account and enter the transfer reference there.
2. **The licence email arrives.** It is sent once we confirm the transfer, with the licence key and its certificate. The page you return to after paying reads the order once and grants nothing by itself.
3. **You reply with your domain and branding.** The domain stays registered in your name. Send your logo files and colours in the same reply.
4. **We deploy.** We connect the domain, set up its certificate, apply the branding and send you the address once it answers.

No timescale is promised for step 4: it depends on your domain's DNS and on the branding files arriving.

## The laboratory's half of the work {/* #the-laboratorys-half-of-the-work */}

When the address answers, it is an empty LabFlow. Four things only your laboratory can put in, in the order they depend on each other:

| First week | Why it comes here |
|---|---|
| [Create the laboratory](../getting-started/create-or-join-a-laboratory.md): name, town, departments, time zone | Every other record belongs to a laboratory, and the departments you tick become the release rights you hand out |
| [Enter the test catalogue](../user-guide/test-catalogue.md) and its [reference ranges](../user-guide/panels-and-reference-ranges.md) | Both arrive empty on purpose. The ranges have to be the ones you verified for your own methods |
| [Add control materials](../user-guide/quality-control.md), with a mean and standard deviation from at least twenty runs | Until a material has those figures, a control run has nothing to be judged against |
| [Invite the staff](../user-guide/users-and-access.md) and say who may release what | An invitation goes to a Google address, so collect those first |

Then register one test patient, order one test and take it all the way to a [released result](../user-guide/result-review-and-release.md) in your own branding, before a real specimen arrives.

## Things worth settling before you pay {/* #things-worth-settling-before-you-pay */}

- **Who holds the domain login.** Connecting your address means adding a DNS record, and that is the step that most often waits for somebody.
- **Whether your staff have Google accounts.** LabFlow keeps no passwords, in a licensed deployment or in ours.
- **What happens to past results.** Nothing is imported, so your old system has to stay readable.

## What the deployment serves {/* #what-the-deployment-serves */}

Every licensed deployment serves its licence file at `/.well-known/labflow-white-label-license.json` and its certificate beside it as a PDF. We add both when we deploy; you do not need to. Anyone can check them on the [verify page](https://labflow.aoneahsan.com/verify-license/).
