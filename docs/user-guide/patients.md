---
sidebar_position: 2
slug: /user-guide/patients
sidebar_label: "Patients"
title: "Patient records, MRNs and duplicate merges"
description: "The LabFlow patient record: search, the fields that decide a reference range, record numbers issued per laboratory, alerts, and merging a duplicate safely."
keywords:
  - patient record
  - medical record number
  - MRN issuance
  - patient merge
  - LIMS patient management
image: /img/labflow-social-card.png
---

# Patients

**`/patients`** lists the laboratory's patients. **`/patients/:patientId`** is one record, and **`/patients/:patientId/edit`** is the form behind it.

A patient is a **person, not a visit**. One record carries every order they have ever had.

## Finding a patient {/* #finding-a-patient */}

The search box writes what you typed into the address (`?q=`), so a search can be shared, bookmarked and reopened where you left it.

The identifier in the address is an internal one. **It is the only identifier that ever appears in a LabFlow URL, and the reason it is safe there is that it means nothing outside this database** — it is not a name, an MRN or a national number.

## The medical record number {/* #the-medical-record-number */}

MRN issuance is a **per-laboratory choice**, held on the laboratory's own settings record:

- **Auto** — leave the field blank and LabFlow issues one. The form says so only when auto-issue is on for this laboratory, because a promise that is not kept is worse than no promise.
- **Typed** — you enter it. An MRN coming from a hospital information system is entered here so the two systems agree.

Changing an MRN **re-labels every future specimen and does not re-label the printed ones**. Labels already on tubes stay as they were printed.

## The national health number {/* #the-national-health-number */}

The number the hospital's own system uses for the patient is entered on the record's edit page. It is optional, at most 32 characters, and **one patient per number within a laboratory** — a number already on another record is refused, without saying whose record it is. Every change (added, changed, cleared) is written to the record's history; the history says that it changed, not what it was.

## The fields that do clinical work {/* #the-fields-that-do-clinical-work */}

Most of the record is demographic. Four fields are read by the rest of the system:

| Field | What reads it |
|---|---|
| **Date of birth** | Resolves the age band every reference range is read from. Age is derived from it, never entered |
| **Sex** | Used only to resolve reference ranges |
| **Pregnancy** | Overrides the age band while it is set — TSH, creatinine and haemoglobin all have ranges that differ by trimester |
| **Ordering clinician** | Name and practice. This is who a released report reaches and who a critical result is escalated to, which is why an initial and a surname is not enough |

Ward and bed are free text, because the list differs per site and a fixed one goes stale the first time a ward is renamed. Blank for an outpatient — and **blank is the honest value, not a dash**.

The patient's own contact details are for the patient. They are **never used to send a result**: a result goes to a clinician.

**Send a text** and **Send on WhatsApp** open your own messaging app with a short message already written. You read it and you send it; LabFlow sends nothing. The message holds **no result, no test name and no laboratory name**. WhatsApp also works from a computer. The link is not shown when the number's country cannot be told.

## A parent or guardian {/* #a-parent-or-guardian */}

When a patient is under 18, the front desk, a laboratory manager or the owner can press **Add a parent or guardian** on the patient’s overview. Check the person’s document first: the page asks you to confirm that you did, and keeps your name with it. The guardian reads the reports your laboratory has released, from their own account. The access **ends by itself on the child’s 18th birthday**, and you can stop it sooner.

## From other laboratories {/* #from-other-laboratories */}

When a patient has results at another laboratory on LabFlow, you can ask to read them. **Ask with a LabFlow ID** in the patient’s record takes the ID the patient shows you, typed or read with a handheld scanner, and a reason. The front desk, a laboratory manager or the owner can send it, up to fifty a day. You are not told whether an ID belongs to anybody or whether the patient refused. A request without an answer ends after seven days.

After a yes, technicians, senior technicians, pathologists, laboratory managers and the owner can open the released reports of the sections the patient picked. Each one names the laboratory that made it and keeps that laboratory’s reference ranges. **These values do not enter your own results, and no delta is counted against them.** Every opening is written down, and the patient sees it. If LabFlow says that the name or the date of birth is different, make sure it is the same person before you rely on a report. **Remove from this record** ends the access from your side.

## Patient alerts {/* #patient-alerts */}

An alert is one line, read at a glance, with a tone — a warning or an error. It records **who added it and what it changes**, because that is what stops the next reader deleting it when they cannot tell whether it still applies.

## Merging a duplicate {/* #merging-a-duplicate */}

Two records for one person happen. Merging asks for the record that **survives**; the other becomes its duplicate.

The merge note is **kept on both records permanently**, and the guidance in the form is to write *what you checked*, not *that you checked*. Neither record is deleted — a merged record stays queryable, because a result entered against it must keep pointing at a row that exists.

With the record in place, the next page is [ordering a test for that patient](./orders.md). Intake questions are set up under [forms your laboratory designs](./forms.md), and the patient's own view is [the patient portal](./patient-portal.md).
