---
sidebar_position: 6
slug: /developers/calendar-feed/
title: Flux de calendrier
description: Un calendrier en lecture seule pour les rendez-vous des patients et les échéances de maintenance du matériel.
image: /img/labflow-social-card.png
---

# Flux de calendrier

**Un calendrier en lecture seule que votre application de calendrier tient à jour.** Les patients y voient leurs rendez-vous, tous intitulés *Rendez-vous LabFlow*, sans nom d’analyse ni adresse. Le personnel y voit les dates prévues d’étalonnage et de maintenance du matériel de son laboratoire.

Créez un flux dans **Connexion et applications** ou **Paramètres → Applications et assistants**, copiez son adresse, puis ajoutez-la dans Google Calendar (**À partir de l’URL**), Outlook (**S’abonner sur le Web**) ou Apple Calendar (**Nouvel abonnement à un calendrier**).

L’adresse contient son propre jeton `lf_cal_`, qui ne donne accès qu’à ce flux : protégez-la comme une clé. **Supprimer** coupe cet accès immédiatement.
