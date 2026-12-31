---
slug: /user-guide/patient-portal
title: Le portail patient
description: "Ce que voit un patient dans LabFlow : des résultats en mots simples, son historique, ses comptes rendus, ses factures, les accès qu’il donne ou retire, et les liens."
keywords:
  - portail patient
  - résultats d’analyses en ligne
  - partager ses résultats d’analyses
  - facture du patient
  - téléchargement HL7 v2
  - téléchargement FHIR R4
image: /img/labflow-social-card.png
---

# Le portail patient

Le portail est un espace à part pour les patients, sous **`/portal`**. Il montre les résultats qu’un laboratoire vous a diffusés, de tous les laboratoires où vous êtes passé, et rien de ce qu’un laboratoire n’a pas diffusé. Ce n’est pas une affiliation à un laboratoire : un compte de patient ne peut voir ni une liste de travail, ni un prélèvement, ni le dossier de quelqu’un d’autre.

C’est le laboratoire qui relie votre compte à votre fiche de patient. Tant qu’aucun laboratoire n’a rien diffusé, le portail le dit clairement : *« Aucun laboratoire n’a partagé de résultat avec vous. »*

## Les pages {/* #the-pages */}

| Adresse | Ce qu’elle montre |
|---|---|
| `/portal` | Les résultats arrivés récemment, chacun avec une lecture en une ligne et la suite |
| `/portal/history` | *« Tout, du plus récent au plus ancien. »* Chaque résultat et chaque message, de tous les laboratoires, dans une seule liste dont rien n’est retiré. Filtres : Tout, Résultats, Messages |
| `/portal/notifications` | Les messages sur vos résultats et vos visites |
| `/portal/reports/:reportId` | Un compte rendu, avec ses versions et ses notes |
| `/portal/results/:resultId` | Une analyse dans le temps, de tous les laboratoires qui l’ont mesurée |
| `/portal/invoices/:invoiceId` | Une facture et la façon dont elle se règle |
| `/portal/orders/:orderId` · `/portal/home-collections/:collectionId` | Une demande, ou une visite à domicile réservée |
| `/portal/shares` | Qui peut lire vos résultats, et le lien vers un seul compte rendu |
| `/portal/people` · `/portal/people/:accessId` | Les personnes qui vous laissent lire leurs résultats, et le dossier de l’une d’elles |
| `/portal/id` · `/portal/requests/:requestId` · `/portal/shares/:shareId` | Votre identifiant LabFlow, un laboratoire qui fait une demande, et ce qu’un laboratoire peut lire |
| `/portal/profile` | *« Ce que nous détenons sur vous, et qui l’y a inscrit. »* |

## Des résultats en mots simples {/* #results-in-plain-words */}

La carte d’un résultat dit si chaque nombre est dans l’intervalle habituel ou en dehors, et rien de plus. **Ce n’est pas un diagnostic.** Le portail précise qu’*« un résultat hors de l’intervalle habituel n’est pas forcément un problème »*, et il ne vous dit volontairement pas ce qu’un nombre signifie pour vous : le médecin qui a demandé l’analyse connaît votre histoire et peut le faire.

La partie « Ce qui se passe ensuite » est construite à partir de ce que contient réellement le dossier. Quand la demande nomme un clinicien lié au laboratoire, la page dit que votre médecin a le résultat. Sinon, elle dit qui a demandé l’analyse et que *« le laboratoire n’envoie les résultats à personne d’autre à votre place ».*

## Les comptes rendus et leurs versions {/* #reports-and-their-versions */}

Un compte rendu est une copie figée de résultats diffusés, assemblée par le laboratoire. Il n’est jamais modifié :

- Un compte rendu corrigé est une **nouvelle version**. La précédente est conservée telle quelle, et la page vous dit quelle version vous lisez et s’il en existe une plus récente.
- Les **questions et notes** sous un compte rendu sont en ajout seul. Rien de ce qui y est écrit n’est modifié ni supprimé.
- **PDF à lire ou à imprimer** est le compte rendu sous forme de vrai document : le laboratoire, votre nom, chaque valeur avec son unité, son intervalle et son signalement, et la version. Le personnel du laboratoire imprime le même fichier, les deux ne peuvent donc pas différer.
- **Télécharger** donne le compte rendu en **message HL7 v2** ou en **paquet FHIR R4** : *« des fichiers destinés à un autre système. Il n’y a pas de flux en direct ; rien n’est donc envoyé nulle part, sauf si vous envoyez vous-même le fichier. »* Voyez [HL7 v2 et FHIR sous forme de fichiers](./interoperability.md#hl7-v2-and-fhir-r4-as-files).

## Une analyse dans le temps {/* #one-test-over-time */}

Sur un compte rendu, choisissez le nom d’une analyse. **`/portal/results/:resultId`** trace sur une ligne tous les résultats diffusés de cette analyse, avec l’intervalle habituel derrière, dit de combien le plus récent a changé depuis la fois précédente, et les énumère tous dans un tableau.

Les résultats dans une autre unité, ou écrits en mots, figurent seulement dans le tableau. **La ligne ne relie jamais deux unités.** Comme le reste du portail, la page dit ce qui a changé, pas ce que cela signifie.

## Le code d’un compte rendu imprimé {/* #the-code-on-a-printed-report */}

Le PDF porte un code QR et un code court de douze caractères. La personne qui tient le papier peut le scanner, ou saisir le code sur [labflow.aoneahsan.com/check](https://labflow.aoneahsan.com/check/), sans se connecter. La page répond par le laboratoire, le numéro, la version et la date du compte rendu, et dit si une version plus récente l’a remplacé.

Elle **ne montre jamais à qui est le compte rendu, ce qui a été analysé ni ce qui a été trouvé**. Un code mal saisi est distingué d’un code jamais émis, pour que vous sachiez quand le relire.

## Les factures, sans paiement en ligne {/* #invoices-without-a-checkout */}

La page d’une facture montre ce qu’elle couvre et de qui elle vient. **Rien ne s’achète dans le portail.** La page de paiement (`/portal/invoices/:invoiceId/pay`) vous permet de dire au laboratoire que vous avez l’intention de payer : elle ne prend pas de carte, ce n’est pas une caisse, et appuyer sur le bouton ne déplace pas d’argent. La facture reste impayée jusqu’à ce que le laboratoire enregistre le paiement.

## Partager, et arrêter {/* #sharing-and-stopping-it */}

**`/portal/shares`** énumère toutes les personnes qui peuvent lire vos résultats. Retirer l’accès de quelqu’un est immédiat, ne demande aucun motif, et la personne n’est pas prévenue. La page est honnête sur la limite : retirer un accès n’efface pas ce que la personne a déjà lu.

**Un laboratoire ne peut jamais voir cette liste** : il ne peut donc pas savoir que vous passez aussi par un autre laboratoire.

**Rendre l’accès.** Un clinicien dont vous avez retiré l’accès reste sur la page, avec la date du retrait et le bouton **Rendre l’accès**. L’effet est immédiat, et la confirmation propose **Annuler**. Si le clinicien ne travaille plus avec le laboratoire qui a fait vos analyses, la page le dit au lieu de proposer le bouton. Un lien vers un seul compte rendu ne peut pas être rendu ; créez-en un nouveau.

**Le lien vers un seul compte rendu.** Pour montrer un compte rendu à quelqu’un qui n’est pas dans la liste, créez un lien pour celui-ci. Il s’ouvre sous `/portal/shared/:token`, sans connexion, montre ce compte rendu avec toutes ses analyses et rien d’autre, et **cesse tout seul de fonctionner au bout de sept jours**. Vous pouvez l’arrêter avant. Un lien n’est pas une connexion : toute personne qui le détient peut ouvrir ce compte rendu. Envoyez-le donc comme vous enverriez n’importe quoi de confidentiel.

## Une personne de confiance {/* #somebody-you-trust */}

Sur `/portal/shares`, **Ajouter quelqu’un** permet à un proche ou à un aidant de lire votre dossier depuis son propre compte. Vous choisissez **Vos résultats** ou **Vos résultats et rendez-vous**. Cette personne reçoit par e-mail un lien valable 14 jours et se connecte avec le compte Google de cette adresse. L’e-mail ne contient aucune information de santé.

Elle lit vos comptes rendus remis, le PDF et chaque analyse dans le temps, et **ne peut rien changer**. Vous voyez quand elle a ouvert votre dossier pour la dernière fois. L’arrêt est immédiat et la raison ne lui est pas donnée ; **Rendre l’accès** l’annule. Cinq personnes peuvent lire un dossier en même temps.

Qui lit pour quelqu’un le retrouve sous **Vos proches** (`/portal/people`). Chaque page y dit de qui est le dossier ouvert.

## Votre identifiant LabFlow {/* #your-labflow-id */}

**Votre identifiant LabFlow** (`/portal/id`) compte douze lettres et chiffres, et s’affiche aussi sous forme de carré à scanner. Montrez-le à l’accueil d’un laboratoire où vous n’êtes jamais allé. Seul, il n’ouvre rien : le laboratoire peut seulement demander. Vous recevez alors un e-mail sans aucune information de santé, et la demande vous attend sur votre vue d’ensemble. Si quelqu’un a votre identifiant sans raison, **Prendre un nouvel identifiant** le remplace aussitôt.

La demande indique quel laboratoire la fait et pourquoi. Choisissez les sections qu’il peut lire, par exemple l’hématologie seulement, puis **Partager ces sections**, ou bien **Refuser**. Le laboratoire n’est pas informé d’un refus, et une demande sans réponse prend fin au bout de sept jours. Si vous acceptez, les personnes qui y travaillent sur les résultats voient votre nom, votre date de naissance et les comptes rendus que d’autres laboratoires vous ont remis dans ces sections. **Elles ne peuvent rien changer.**

Sous **Qui peut voir ceci** (`/portal/shares`), ouvrez ce laboratoire pour changer ses sections ou y mettre fin, avec effet immédiat. **Qui a ouvert quoi** liste les ouvertures : la date, les analyses et la fonction de la personne, pas son nom.

## Vos coordonnées {/* #your-details */}

`/portal/profile` sépare ce que vous pouvez changer vous-même (le nom à employer pour vous contacter, un numéro de téléphone, la langue des messages, si l’on vous prévient quand un résultat est prêt) de ce que seul un laboratoire peut corriger, parce que cela fait partie d’un dossier clinique. Les offres de laboratoires près de chez vous sont **désactivées tant que vous ne les activez pas**.

## Votre avis après une visite {/* #feedback-after-a-visit */}

Un laboratoire peut demander votre avis par un lien vers `/feedback/:token`. Cette page ne connecte personne et ne montre aucun résultat. Les commentaires sont lus par l’équipe qualité du laboratoire et ne sont pas notés par un logiciel. *« Personne ne répond à cette case, et rien d’ici ne parvient à un clinicien. »*

**À lire aussi :** [Notifications par e-mail](./email-notifications.md) · [Portail clinicien](./clinician-portal.md)
