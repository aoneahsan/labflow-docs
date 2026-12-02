---
sidebar_position: 89
slug: /changelog
sidebar_label: Historique des versions
title: Historique des versions — les changements de LabFlow
description: Les versions de l’application Web LabFlow depuis la mise en ligne de sa reconstruction, de la plus récente à la plus ancienne.
keywords:
  - historique de LabFlow
  - notes de version de LabFlow
image: /img/labflow-social-card.png
---

# Historique des versions

**La version reconstruite de LabFlow est en ligne sur [labflow.aoneahsan.com](https://labflow.aoneahsan.com) depuis le 24 août 2026.** Chaque entrée ci-dessous correspond à une version de l’application Web, de la plus récente à la plus ancienne. L’application Android suit ces versions ; son état propre figure dans [L’application Android](./getting-started/android-app.md).

## 2 décembre 2026 — révision des résultats et affirmations publiques

- La personne qui a saisi un résultat ne peut pas le publier ; une correction humaine retourne en révision avant publication.
- La publication d’une correction ajoute un avis à envoyer aux cliniciens liés. La démonstration publique montre désormais six règles de contrôle qualité, sept types d’événement de traçabilité, un partage de compte rendu figé et la limite de dix personnes de l’offre gratuite.

## 20 novembre 2026 — connexions et double authentification

- Des clés d’accès, une API à portée limitée avec un document OpenAPI, une connexion MCP et des webhooks sont disponibles pour d’autres systèmes. Voir le [guide développeur](./developers/index.md).
- La double authentification apporte dix codes de récupération à usage unique et la possibilité de mémoriser un navigateur pendant sept jours. Les pages d’administration et les signatures de comptes rendus demandent toujours un nouveau code. Voir [Double authentification](./developers/two-factor.md).

## 14 octobre 2026 — aide IA pour le personnel

- Le personnel peut poser des questions sur l’utilisation de LabFlow et préparer des procédures opératoires à partir de notes saisies ou de la parole captée avec Speak. Les dossiers des patients ne sont pas traités.

## 10 octobre 2026 — paiements par carte

- Les propriétaires de laboratoire peuvent acheter les offres Laboratoire unique ou Multisite sur le Web, dans Paramètres → Abonnement et facturation. Le paiement se fait sur la page du prestataire. Voir [Paramètres](./user-guide/settings.md).

## 27 septembre 2026 — courriels, rapidité et administration

- Tous les courriels utilisent désormais une seule présentation de marque avec une version en texte brut et passent par une seule boîte d’envoi. Voir [Notifications par courriel](./user-guide/email-notifications.md).
- Les pages publiques s’ouvrent depuis du HTML prégénéré et le premier écran charge moins de code.
- Administration de la plateforme : offres et limites, récompenses de parrainage, accès à l’assistance et réglages de la plateforme. Voir [Administration de la plateforme](./user-guide/platform-administration.md).

## 26 septembre 2026 — rapports, recherche et échange de données

- Définitions de rapports enregistrées, tableaux de bord d’activité et constats fondés sur des règles qui nomment la règle appliquée. Voir [Analyses](./user-guide/analytics.md).
- Études, consentement, exports dépersonnalisés et décomptes de population masquant les petits groupes. Voir [Recherche, santé des populations et télémédecine](./user-guide/research-population-telemedicine.md).
- Import et export de fichiers HL7 v2 et FHIR R4, et visualiseur de lames. Voir [Interopérabilité](./user-guide/interoperability.md).

## 25 septembre 2026 — portails des patients et des cliniciens

- Portail patient : résultats en mots simples, comptes rendus figés, factures, partage et arrêt du partage. Voir [Portail patient](./user-guide/patient-portal.md).
- Portail clinicien, demandes adressées aux laboratoires et Mon laboratoire. Voir [Portail clinicien](./user-guide/clinician-portal.md) et [Référencer un laboratoire et Mon laboratoire](./user-guide/listing-and-my-lab.md).

## 24 août 2026 — mise en ligne de la reconstruction

- L’application reconstruite a remplacé la précédente à la même adresse, avec les mêmes URL publiques.
