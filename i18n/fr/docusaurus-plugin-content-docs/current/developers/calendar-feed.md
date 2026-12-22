---
sidebar_position: 6
slug: /developers/calendar-feed/
sidebar_label: "Calendrier"
title: "S’abonner au calendrier des visites et du matériel"
description: "Abonnez votre agenda à LabFlow : les patients reçoivent leurs visites, le personnel les échéances d’étalonnage et d’entretien du matériel, en lecture seule."
keywords:
  - api labflow
  - api de laboratoire
image: /img/labflow-social-card.png
---

# Calendrier

**Un calendrier en lecture seule que votre application d’agenda tient à jour.** Les patients reçoivent leurs visites réservées, chacune sous le seul titre *LabFlow visit*, sans analyse ni adresse. Le personnel reçoit les échéances d’étalonnage et d’entretien du matériel de son laboratoire.

Créez-en un dans **Connexion et applications** ou dans **Paramètres → Applications et assistants**, copiez son adresse et abonnez-vous depuis Google Agenda (**À partir de l’URL**), Outlook (**S’abonner à partir du web**) ou Calendrier d’Apple (**Nouvel abonnement à un calendrier**).

L’adresse porte son propre jeton `lf_cal_`, qui ne lit que ce calendrier : traitez-la comme une clé. **Retirer** l’arrête aussitôt.
