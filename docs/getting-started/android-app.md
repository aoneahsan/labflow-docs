---
slug: /getting-started/android-app
title: The Android app
description: "LabFlow's Android app on Google Play: the same app as the website, with Google sign-in through the system browser, signed over-the-air updates and Play updates."
keywords:
  - LabFlow Android
  - LIMS Android app
  - Capacitor Android
  - over-the-air updates
image: /img/labflow-social-card.png
---

# The Android app

:::info[On Google Play]
The Android app is on [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow). LabFlow in a browser at [labflow.aoneahsan.com](https://labflow.aoneahsan.com) is the same application.
:::

The Android app is **the same application as the website**, packaged in a native shell (Capacitor). The screens, roles and data are identical; there is no reduced mobile edition. The package name is `com.aoneahsan.labflow`.

There is **no iOS app**, in any form.

## What the native shell adds {/* #what-the-native-shell-adds */}

| Capability | What it does |
|---|---|
| **Google sign-in through the system browser** | Google refuses sign-in inside an embedded web view, so the app opens the phone's browser and returns to the app on `labflow://auth/callback` |
| **Over-the-air updates** | A new web build reaches the app without a store release. Every update is signed and its signature checked before it is installed. The app asks before installing; it never updates silently |
| **Play in-app updates** | When a newer store version exists, the app offers it. This works only on a build installed from Google Play |
| **In-app review prompt** | Asked at most rarely: after at least five launches, at least three days after the first, and never twice within 120 days |

None of these load on the website.

## Permissions {/* #permissions */}

The [app permissions page](https://labflow.aoneahsan.com/app-permissions) explains each Android permission and what happens when you refuse it. The [Google Play listing](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow) marks LabFlow as **containing ads** and gives its current Data safety disclosure. Permissions depend on the feature you use and the version installed; the app does not ask for every permission when it opens.

## Links {/* #links */}

Links to `labflow.aoneahsan.com` open in the app on a build from Google Play once the Play signing fingerprint is published; until then they open in the browser. The `labflow://` scheme works either way.

**Related:** [Quick start](./quick-start.md) · [Finding your way around](./finding-your-way-around.md)
