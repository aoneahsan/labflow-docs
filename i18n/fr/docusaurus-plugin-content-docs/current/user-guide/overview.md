---
sidebar_position: 1
slug: /user-guide/overview
title: Vue d’ensemble du guide
description: "Chaque partie de LabFlow, page par page : du patient au résultat diffusé, la gestion du laboratoire, les portails, les analyses, les échanges et l’administration."
keywords:
  - guide de l’utilisateur LabFlow
  - fonctionnement d’un LIMS
  - écrans de LabFlow
  - logiciel de gestion de laboratoire
image: /img/labflow-social-card.png
---

# Vue d’ensemble du guide

Une page par partie livrée de LabFlow. Chacune nomme les adresses qu’elle couvre : rien ici ne décrit donc un écran qui n’existe pas. Ce qui n’est pas construit se trouve dans [État et limites](../roadmap.md).

## La colonne vertébrale clinique {/* #the-clinical-spine */}

Un prélèvement peut être demandé, prélevé, enregistré, étiqueté, mis sur une paillasse, saisi, vérifié, diffusé et rectifié. Ces pages suivent ce chemin.

| Page | Ce qu’elle couvre |
|---|---|
| [Patients](./patients.md) | `/patients`, la fiche, sa modification, l’attribution des numéros de dossier, la fusion des doublons |
| [Catalogue des analyses](./test-catalogue.md) | `/tests`, et l’ajout, la lecture et la modification d’une analyse |
| [Bilans et intervalles de référence](./panels-and-reference-ranges.md) | `/tests/panels`, `/reference-ranges`, `/results/personalized-ranges` |
| [Demandes](./orders.md) | `/orders` et `/tests/orders`, la priorité, l’état d’une demande, l’import d’une demande HL7 |
| [Prélèvements et chaîne de traçabilité](./specimens.md) | `/samples`, la fiche du prélèvement, `/samples/register`, `/samples/collections` |
| [Enregistrement et paillasse](./accessioning.md) | `/samples/scan` et la réception d’une livraison |
| [Étiquettes et codes-barres](./labels.md) | `/labels` et `/tools/barcode-generator` |
| [Saisie des résultats](./result-entry.md) | `/results/entry`, `/results`, la fiche du résultat |
| [Vérification et diffusion des résultats](./result-review-and-release.md) | `/results/review`, `/results/validation-rules`, les escalades, les rectifications |
| [Tableau de bord](./dashboard.md) | `/dashboard` |

## Gérer le laboratoire {/* #running-the-laboratory */}

| Page | Ce qu’elle couvre |
|---|---|
| [Utilisateurs et accès](./users-and-access.md) | `/users`, les rôles, le périmètre de diffusion, le retrait et le rétablissement d’un accès |
| [Votre profil et la vérification d’identité](./profile-and-identity.md) | `/profile`, `/profile/verification` |
| [Paramètres](./settings.md) | `/settings` et ses sections |
| [Formulaires](./forms.md) | `/forms`, `/forms/builder`, les réponses |
| [Outils pratiques](./tools.md) | `/tools/calculators`, `/tools/document-scanner` |
| [Facturation, paiements et demandes de remboursement](./billing.md) | `/billing`, `/billing/payments`, `/billing/claims`, `/billing/reports` |
| [Stock et matériel](./inventory-and-equipment.md) | `/inventory`, `/equipment` |
| [Contrôle qualité](./quality-control.md) | `/quality-control`, `/quality-control/materials`, les quatre outils `/quality/*` |
| [Conformité, piste d’audit et signatures](./compliance-and-audit.md) | `/compliance/*`, `/audit-trail`, `/signatures` |
| [Documents, procédures et règles de travail](./documents-and-workflow.md) | `/files`, `/knowledgebase`, `/workflow` |
| [Aide par IA pour le personnel](./ai-help.md) | le menu Aide, `/knowledgebase` |
| [Rendez-vous et calendrier](./appointments-and-calendar.md) | `/appointments`, `/calendar` |
| [Prélèvement à domicile](./home-collection.md) | `/home-collection`, ses tournées et la saisie sur téléphone |
| [Saisies de terrain](./field-captures.md) | `/samples/field-captures` |
| [Inscrire un laboratoire et Mon laboratoire](./listing-and-my-lab.md) | `/apply-lab-owner`, `/my-lab/*`, les sollicitations entre cliniciens et laboratoires |

## Analyses et échanges {/* #analysis-and-exchange */}

| Page | Ce qu’elle couvre |
|---|---|
| [Rapports et analyses](./analytics.md) | `/reports`, `/analytics/*` |
| [Recherche, santé des populations et télémédecine](./research-population-telemedicine.md) | `/research/*`, `/population/*`, `/telemedicine/*` |
| [Interopérabilité](./interoperability.md) | Les fichiers HL7 v2 et FHIR R4, `/emr/connections`, `/integration/*` |
| [Notifications par e-mail](./email-notifications.md) | Ce qui est envoyé, à qui, et ce qu’un e-mail ne contient jamais |

## Les portails et la plateforme {/* #portals-and-the-platform */}

| Page | Ce qu’elle couvre |
|---|---|
| [Portail patient](./patient-portal.md) | `/portal/*`, le lien vers un seul compte rendu, les avis |
| [Portail clinicien](./clinician-portal.md) | `/clinician/*` |
| [Programme de parrainage](./referral-programme.md) | `/profile/referrals` |
| [Administration de la plateforme](./platform-administration.md) | `/admin/*`, `/maintenance` |

## Deux règles valables partout {/* #two-rules-that-apply-everywhere */}

**Un seul auteur par valeur.** Tout ce qui est mis en cache dans ce système est écrit par un seul chemin, et aucun rôle client ne peut l’écrire directement. L’état d’un prélèvement se déduit de sa chaîne de traçabilité ; l’état d’un résultat ne change que par une seule fonction de transition. Deux chemins qui écrivent un même champ, c’est ainsi qu’un système de laboratoire commence à se contredire.

**Rien n’est supprimé.** Une affiliation retirée, un prélèvement rejeté, une analyse retirée du catalogue, un résultat remplacé et une fiche de patient fusionnée existent toujours. Un enregistrement qui disparaît, c’est un laboratoire qui ne peut pas expliquer ce qui s’est passé.

Vous découvrez le sujet ? Commencez par [ce qu’est un LIMS](/blog/what-is-a-lims). Toutes les pages figurent aussi dans le [plan du site](/sitemap), où vous pouvez les chercher.
