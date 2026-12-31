---
sidebar_position: 89
slug: /changelog
sidebar_label: Journal des modifications
title: "Journal des modifications : ce qui a changé dans LabFlow, et quand"
description: "Chaque version web de LabFlow depuis la mise en ligne de la refonte, de la plus récente à la plus ancienne, en mots simples, pour ceux qui s’en servent."
keywords:
  - journal des modifications de LabFlow
  - notes de version de LabFlow
image: /img/labflow-social-card.png
---

# Journal des modifications

**La version refaite de LabFlow est l’application en ligne sur [labflow.aoneahsan.com](https://labflow.aoneahsan.com) depuis le 24 août 2026.** Chaque entrée ci-dessous est une version de l’application web, la plus récente d’abord. L’application Android suit les mêmes versions ; son état se trouve dans [L’application Android](./getting-started/android-app.md).

## 1er janvier 2027 : l’identifiant LabFlow, et le partage par section {/* #1-january-2027--the-labflow-id-and-sharing-by-section */}

- Le patient a un identifiant LabFlow à montrer à l’accueil. Un laboratoire s’en sert pour demander des résultats antérieurs, et le patient répond section par section. Voir [Votre identifiant LabFlow](./user-guide/patient-portal.md#your-labflow-id).
- Un laboratoire fait sa demande depuis le dossier du patient et lit les comptes rendus remis que le patient a choisis. Voir [Patients](./user-guide/patients.md#from-other-laboratories).

## 31 décembre 2026 : l’accès pour la famille, et des résultats depuis un fichier {/* #31-december-2026--family-access-and-results-from-a-file */}

- Un patient peut laisser un proche ou un aidant lire ses résultats, et y mettre fin à tout moment. Voir [Une personne de confiance](./user-guide/patient-portal.md#somebody-you-trust).
- Un laboratoire peut laisser le parent ou tuteur d’un enfant lire les comptes rendus remis de cet enfant. Voir [Patients](./user-guide/patients.md#a-parent-or-guardian).
- Des résultats peuvent venir d’un fichier CSV ou texte exporté par un automate. Voir [Saisie des résultats](./user-guide/result-entry.md#results-from-an-analysers-file).

## 31 décembre 2026 : le compte rendu sur papier, et une analyse dans le temps {/* #31-december-2026--the-report-on-paper-and-a-test-over-time */}

- Les patients peuvent télécharger un compte rendu en PDF, et le personnel peut imprimer le même fichier. Voir [Le portail patient](./user-guide/patient-portal.md#reports-and-their-versions).
- Chaque PDF porte un code. La personne qui tient le papier peut vérifier sur [labflow.aoneahsan.com/check](https://labflow.aoneahsan.com/check/) quel laboratoire l’a émis et s’il existe une version plus récente, sans voir de nom ni de résultat.
- Choisir le nom d’une analyse sur un compte rendu montre comment elle a évolué. Voir [Une analyse dans le temps](./user-guide/patient-portal.md#one-test-over-time).
- À côté de **Envoyer un SMS**, le dossier d’un patient propose maintenant **Envoyer sur WhatsApp**. Voir [Patients](./user-guide/patients.md).

## 29 décembre 2026 : la session reste ouverte {/* #29-december-2026--staying-signed-in */}

- Plus personne n’est déconnecté par une minuterie, sauf si son laboratoire le demande. Le propriétaire et les responsables le choisissent dans Paramètres → Administration : après 15 minutes, 30 minutes ou 2 heures sans activité, tous les jours, ou après un certain nombre de jours. Pour un laboratoire resté aux 30 minutes de départ, c’est maintenant désactivé. Voyez [Paramètres](./user-guide/settings.md).
- Un navigateur mémorisé évite le code à deux facteurs pendant 30 jours au lieu de sept, et l’application mobile demande un seul code par connexion. Se déconnecter ne ferme la session que sur cet appareil. Voyez [Deux facteurs](./developers/two-factor.md).

## 2 décembre 2026 : vérification des résultats et affirmations publiques {/* #2-december-2026--result-review-and-public-claims */}

- La personne qui a saisi un résultat ne peut pas le diffuser ; une rectification faite par une personne repasse par la vérification avant diffusion.
- Une rectification diffusée met en file un avis pour les cliniciens concernés. La démonstration publique montre maintenant les six règles de contrôle qualité, les sept types d’événement de traçabilité, le partage d’un compte rendu figé et la limite de dix personnes de la formule Gratuite.

## 20 novembre 2026 : connexions et second facteur {/* #20-november-2026--connections-and-two-factor-sign-in */}

- Des clés d’accès, une API à portées limitées avec un document OpenAPI, une connexion MCP et des webhooks sont disponibles pour d’autres systèmes. Voyez le [guide du développeur](./developers/index.md).
- La connexion à deux facteurs ajoute dix codes de récupération à usage unique et, si vous le voulez, un navigateur mémorisé pendant sept jours. Les pages d’administration et la signature des comptes rendus exigent toujours un code récent. Voyez [Deux facteurs](./developers/two-factor.md).

## 14 octobre 2026 : l’aide par IA pour le personnel {/* #14-october-2026--staff-ai-help */}

- Le personnel peut poser des questions sur l’utilisation de LabFlow et rédiger des procédures écrites à partir de notes tapées ou de paroles enregistrées avec Speak. Aucun dossier de patient n’est traité. Voyez [L’aide par IA pour le personnel](./user-guide/ai-help.md).

## 10 octobre 2026 : paiement par carte {/* #10-october-2026--card-payments */}

- Les propriétaires de laboratoire peuvent acheter les formules Laboratoire unique ou Multisite sur le web, dans Paramètres → Formule et facturation. Le paiement se fait sur la page du prestataire. Voyez les [paramètres](./user-guide/settings.md).

## 27 septembre 2026 : e-mails, vitesse et administration {/* #27-september-2026--email-speed-and-administration */}

- Tous les e-mails ont pris une même présentation à la marque, avec une version en texte brut, et partent d’une seule boîte d’envoi. Voyez [Notifications par e-mail](./user-guide/email-notifications.md).
- Les pages publiques se chargent à partir de HTML préparé d’avance, et le premier écran demande moins de code.
- Administration de la plateforme : les formules et leurs limites, les récompenses de parrainage, l’accès d’assistance et les interrupteurs de la plateforme. Voyez [Administration de la plateforme](./user-guide/platform-administration.md).

## 26 septembre 2026 : rapports, recherche et interopérabilité {/* #26-september-2026--reporting-research-and-interoperability */}

- Des définitions de rapport enregistrées, des tableaux de bord d’activité et des constats qui nomment leur règle. Voyez [Rapports et analyses](./user-guide/analytics.md).
- Les études de recherche, le consentement et les exports dépersonnalisés ; des comptages de population qui masquent les petits nombres. Voyez [Recherche, santé des populations et télémédecine](./user-guide/research-population-telemedicine.md).
- HL7 v2 et FHIR R4 exportés et importés sous forme de fichiers, et la visionneuse de lames. Voyez [Interopérabilité](./user-guide/interoperability.md).

## 25 septembre 2026 : les portails patient et clinicien {/* #25-september-2026--the-patient-and-clinician-portals */}

- Le portail patient : des résultats en mots simples, des comptes rendus figés, des factures, le partage et son arrêt. Voyez [Le portail patient](./user-guide/patient-portal.md).
- Le portail clinicien, les candidatures de laboratoires et Mon laboratoire. Voyez [Le portail clinicien](./user-guide/clinician-portal.md) et [Inscrire un laboratoire et Mon laboratoire](./user-guide/listing-and-my-lab.md).

## 24 août 2026 : la refonte est mise en ligne {/* #24-august-2026--the-rebuild-goes-live */}

- L’application refaite a remplacé la précédente à la même adresse, avec les mêmes adresses publiques.

Ce qui manque encore est tenu à jour dans [état et limites](./roadmap.md). Les changements de l’API et des webhooks ont [leur propre journal](./developers/changelog.md). Les nouveaux articles arrivent aussi dans [le flux du site](/feed), et les plus anciens sont dans [le blog](/blog).
