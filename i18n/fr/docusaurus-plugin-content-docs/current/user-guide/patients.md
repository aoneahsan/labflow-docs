---
sidebar_position: 2
slug: /user-guide/patients
sidebar_label: "Patients"
title: "Fiches des patients, numéros de dossier et doublons"
description: "La fiche du patient dans LabFlow : la recherche, les champs qui décident d’un intervalle de référence, les numéros par laboratoire, les alertes et la fusion."
keywords:
  - fiche du patient
  - numéro de dossier médical
  - attribution des numéros de dossier
  - fusion de doublons
  - gestion des patients dans un LIMS
image: /img/labflow-social-card.png
---

# Patients

**`/patients`** énumère les patients du laboratoire. **`/patients/:patientId`** est une fiche, et **`/patients/:patientId/edit`** le formulaire qui la modifie.

Un patient est une **personne, pas une visite**. Une seule fiche porte toutes les demandes qu’elle a jamais eues.

## Trouver un patient {/* #finding-a-patient */}

La zone de recherche inscrit ce que vous tapez dans l’adresse (`?q=`) : une recherche peut donc être partagée, mise en favori et rouverte là où vous l’aviez laissée.

L’identifiant dans l’adresse est un identifiant interne. **C’est le seul qui apparaisse jamais dans une adresse de LabFlow, et il peut y figurer sans risque parce qu’il ne signifie rien en dehors de cette base de données** : ce n’est ni un nom, ni un numéro de dossier, ni un numéro national.

## Le numéro de dossier médical {/* #the-medical-record-number */}

L’attribution des numéros est un **choix de chaque laboratoire**, inscrit dans ses propres paramètres :

- **Automatique** : laissez le champ vide et LabFlow en attribue un. Le formulaire ne l’annonce que si l’attribution automatique est activée pour ce laboratoire, car une promesse non tenue est pire que pas de promesse.
- **Saisi** : vous l’entrez vous-même. Un numéro qui vient d’un système hospitalier est saisi ici pour que les deux systèmes concordent.

Changer un numéro de dossier **change l’étiquette de tous les prélèvements à venir, mais pas celle des prélèvements déjà étiquetés**. Les étiquettes déjà posées restent telles qu’imprimées.

## Le numéro national de santé {/* #the-national-health-number */}

Le numéro que le système de l’hôpital utilise pour le patient se saisit sur la page de modification de la fiche. Il est facultatif, de 32 caractères au plus, avec **un seul patient par numéro dans un laboratoire** : un numéro déjà présent sur une autre fiche est refusé, sans dire à qui elle appartient. Chaque changement (ajout, modification, effacement) est inscrit dans l’historique de la fiche ; l’historique dit que le numéro a changé, pas ce qu’il était.

## Les champs qui ont un rôle clinique {/* #the-fields-that-do-clinical-work */}

L’essentiel de la fiche est administratif. Quatre champs sont lus par le reste du système :

| Champ | À quoi il sert |
|---|---|
| **Date de naissance** | Détermine la tranche d’âge de chaque intervalle de référence. L’âge en est déduit, jamais saisi |
| **Sexe** | Sert uniquement à choisir les intervalles de référence |
| **Grossesse** | Remplace la tranche d’âge tant qu’elle est indiquée : la TSH, la créatinine et l’hémoglobine ont toutes des intervalles qui varient selon le trimestre |
| **Clinicien prescripteur** | Nom et cabinet. C’est à cette personne que parvient un compte rendu diffusé et qu’est signalé un résultat critique ; une initiale et un nom de famille ne suffisent donc pas |

Le service et le lit sont des textes libres, car la liste diffère d’un site à l’autre et une liste fixe serait périmée au premier service renommé. Laissez-les vides pour un patient externe : **le vide est la valeur honnête, pas un tiret**.

Les coordonnées du patient sont pour le patient. Elles ne servent **jamais à envoyer un résultat** : un résultat va à un clinicien.

**Envoyer un SMS** et **Envoyer sur WhatsApp** ouvrent votre propre application de messagerie avec un court message déjà écrit. Vous le lisez et vous l’envoyez ; LabFlow n’envoie rien. Le message ne contient **ni résultat, ni nom d’analyse, ni nom de laboratoire**. WhatsApp fonctionne aussi depuis un ordinateur. Le lien n’apparaît pas quand le pays du numéro ne peut pas être déterminé.

## Parent ou tuteur {/* #a-parent-or-guardian */}

Quand un patient a moins de 18 ans, l’accueil, un responsable du laboratoire ou le propriétaire peut choisir **Ajouter un parent ou tuteur** dans la vue d’ensemble du patient. Vérifiez d’abord le document de cette personne : la page vous demande de confirmer que vous l’avez fait, et garde votre nom. Le tuteur lit depuis son propre compte les comptes rendus que votre laboratoire a remis. L’accès **prend fin de lui-même le jour des 18 ans de l’enfant**, et vous pouvez y mettre fin plus tôt.

## Venant d’autres laboratoires {/* #from-other-laboratories */}

Quand un patient a des résultats dans un autre laboratoire sur LabFlow, vous pouvez demander à les lire. **Demander avec un identifiant LabFlow**, dans le dossier du patient, prend l’identifiant que le patient vous montre, tapé ou lu avec un lecteur à main, et un motif. L’accueil, un responsable du laboratoire ou le propriétaire peut l’envoyer, jusqu’à cinquante fois par jour. Vous n’apprenez ni si un identifiant appartient à quelqu’un, ni si le patient a refusé. Une demande sans réponse prend fin au bout de sept jours.

Si le patient accepte, les techniciens, techniciens principaux, pathologistes, responsables du laboratoire et le propriétaire peuvent ouvrir les comptes rendus remis des sections choisies. Chacun nomme le laboratoire qui l’a fait et garde ses intervalles de référence. **Ces valeurs n’entrent pas dans vos propres résultats, et aucun écart n’est calculé avec elles.** Chaque ouverture est notée, et le patient la voit. Si LabFlow signale que le nom ou la date de naissance diffère, vérifiez qu’il s’agit de la même personne avant de vous fier à un compte rendu. **Retirer de ce dossier** met fin à l’accès de votre côté.

## Alertes du patient {/* #patient-alerts */}

Une alerte est une seule ligne, lue d’un coup d’œil, avec un ton : avertissement ou erreur. Elle enregistre **qui l’a ajoutée et ce qu’elle change**, car c’est ce qui évite que le lecteur suivant la supprime faute de savoir si elle vaut encore.

## Fusionner un doublon {/* #merging-a-duplicate */}

Il arrive qu’une personne ait deux fiches. La fusion demande laquelle **reste** ; l’autre en devient le doublon.

La note de fusion est **conservée sur les deux fiches, pour toujours**, et le formulaire vous invite à écrire *ce que vous avez vérifié*, pas *que vous avez vérifié*. Aucune fiche n’est supprimée : une fiche fusionnée reste consultable, car un résultat saisi dessus doit continuer à pointer vers une ligne qui existe.

Une fois la fiche en place, la page suivante est [demander une analyse pour ce patient](./orders.md). Les questions d’accueil se préparent dans les [formulaires conçus par votre laboratoire](./forms.md), et ce que voit le patient lui-même est [le portail patient](./patient-portal.md).
