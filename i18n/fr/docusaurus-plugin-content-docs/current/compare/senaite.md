---
slug: /compare/senaite
title: "Passer de SENAITE LIMS à LabFlow"
description: "Passer de SENAITE LIMS à LabFlow : ce qui vous suit, ce qui ne vous suit pas, et les prix et fonctions de SENAITE LIMS selon ses propres pages au 20 décembre 2026."
keywords:
  - alternative à SENAITE LIMS
  - passer de SENAITE LIMS à un autre système
  - LabFlow comparé à SENAITE LIMS
image: /img/labflow-social-card.png
last_update:
  date: 2026-12-20
---

# Passer de SENAITE LIMS à LabFlow

Un LIMS à code source ouvert sous GPLv2, que vous installez vous-même avec Docker ou depuis PyPI, ou que vous confiez à un prestataire, sans frais de licence. **Dernière vérification : 20 décembre 2026.** <a href="https://www.senaite.com" target="_blank" rel="noopener noreferrer nofollow">Vérifiez SENAITE LIMS vous-même</a> : si une page dit quelque chose de plus récent que celle-ci, c’est elle qui a raison.

La comparaison côte à côte, avec les limites de LabFlow lui-même, se trouve [sur le site de LabFlow](https://labflow.aoneahsan.com/compare/senaite/). Cette page explique comment faire le changement.

## Avant de changer {/* #before-you-move */}

- Prenez SENAITE si vous avez quelqu’un pour administrer un serveur Linux, si vous voulez détenir le code source sans frais de licence, et si votre laboratoire est un laboratoire d’essais plutôt qu’un laboratoire qui reçoit des patients.
- Prenez LabFlow si vous ne voulez rien héberger, si vous voulez que les patients lisent leurs résultats et que les cliniciens passent leurs demandes dans le même dossier, et si vous voulez une formule gratuite hébergée pour vous.

Ce que vous n’auriez plus, d’après les propres pages de SENAITE LIMS :

- Logiciel libre.

## Le changement, étape par étape {/* #the-move-step-by-step */}

1. **Sortez d’abord vos données de SENAITE LIMS.** SENAITE LIMS est un logiciel libre et c’est vous qui le faites fonctionner : une copie de votre base de données est donc déjà à vous. Gardez-la : LabFlow n’en lit rien directement.
2. **[Créez un compte](../getting-started/quick-start.md).** La connexion se fait avec Google, et il n’y a pas de mot de passe à choisir.
3. **[Configurez le laboratoire](../getting-started/create-or-join-a-laboratory.md).** Cinq étapes, dont son nom, ses secteurs et son fuseau horaire.
4. **[Constituez le catalogue des analyses](../user-guide/test-catalogue.md)**, puis les [bilans et intervalles de référence](../user-guide/panels-and-reference-ranges.md). Ils se saisissent à la main. Il n’y a pas d’import en masse.
5. **[Invitez votre personnel](../user-guide/users-and-access.md)** et donnez un rôle à chacun.
6. **[Ajoutez les patients](../user-guide/patients.md)** à mesure qu’ils arrivent. Il n’y a pas d’import en masse des patients ni des anciens résultats : votre ancien système reste donc l’archive de ce qui précède.
7. **[Prenez des demandes](../user-guide/orders.md).** Un système qui envoie des messages de demande HL7 v2 peut les transmettre un par un sous forme de fichiers, et chacun devient une demande à l’état de brouillon, comme l’explique [l’interopérabilité](../user-guide/interoperability.md). Il n’y a pas de flux en direct.
8. **[Saisissez](../user-guide/result-entry.md) et [diffusez](../user-guide/result-review-and-release.md) un résultat** sur un vrai échantillon avant de basculer la paillasse, et faites tourner les deux systèmes côte à côte jusqu’à ce que vous ayez confiance.

## Vous rendez les clés du serveur {/* #you-are-handing-over-the-server */}

Avec SENAITE, la base de données est à vous : en sortir les données est donc entre vos mains. Faites une sauvegarde complète, et gardez une copie en marche de l’ancienne instance sur une machine disponible pour consulter les anciens résultats. LabFlow n’en lit rien. Après le changement, vous n’avez plus de serveur à mettre à jour, ni de serveur à ouvrir. Il n’y a pas d’accès à la base de données, et les exports sont les [fichiers que proposent les écrans](../user-guide/interoperability.md), plus une [API en lecture seule](../developers/index.md).

Les mots de SENAITE diffèrent aussi. Ses clients sont des organisations qui envoient des échantillons ; dans LabFlow, le centre est un patient, et le médecin prescripteur reçoit un [compte de clinicien](../user-guide/clinician-portal.md). Si vos clients sont des entreprises qui envoient des échantillons d’eau ou d’aliments, arrêtez-vous ici, car LabFlow n’a pas ce type de client.

## Les prix de SENAITE LIMS {/* #senaite-limss-prices */}

Tels que ses propres pages les indiquaient le 20 décembre 2026, sans conversion de devise. Ceux de LabFlow sont sur la [page des prix](https://labflow.aoneahsan.com/pricing/).

| Formule | Prix | Ce qu’indique la page | Source |
|---|---|---|---|
| SENAITE LIMS | Gratuit | Sans frais de licence ; code source ouvert (GPLv2) ; l’hébergement et l’assistance sont à votre charge | <a href="https://www.senaite.com/" target="_blank" rel="noopener noreferrer nofollow">Source</a> |


## Ce que chacun dit faire {/* #what-each-one-says-it-does */}

« Non précisé sur les pages consultées » ne veut pas dire non. Demandez à SENAITE LIMS. La colonne de LabFlow n’énumère que ce qui est livré.

| Ce que nous avons cherché | SENAITE LIMS | LabFlow |
|---|---|---|
| Un prix sur la page publique | Oui (<a href="https://www.senaite.com/" target="_blank" rel="noopener noreferrer nofollow">source</a>) | Oui |
| Une formule gratuite, ou gratuit pour la personne | Oui (<a href="https://www.senaite.com/" target="_blank" rel="noopener noreferrer nofollow">source</a>) | Oui |
| Les patients lisent leurs propres résultats en ligne | Non indiqué sur les pages consultées | Oui. Pour les résultats des laboratoires qui utilisent LabFlow. |
| La personne décide qui peut voir un dossier | Non indiqué sur les pages consultées | Oui. Un compte rendu figé par un lien, le dossier entier à un proche ou un aidant, ou les sections choisies à un laboratoire. La personne peut mettre fin à chaque accès. |
| Partager une seule partie (une analyse, un compte rendu) | Non indiqué sur les pages consultées | Oui. La personne choisit pour un autre laboratoire les sections d’analyses, par exemple l’hématologie seulement, et peut les changer ensuite. Il lit des comptes rendus remis et ne change rien. |
| Un laboratoire demande l’accès avec l’identifiant de la personne, qui accepte | Non indiqué sur les pages consultées | Oui. La personne montre son identifiant LabFlow, le laboratoire s’en sert pour demander, et rien ne s’ouvre avant qu’elle ait dit oui. |
| L’accès peut être retiré par la suite | Non indiqué sur les pages consultées | Oui |
| Conservation pendant des années, annoncée sur la page | Non indiqué sur les pages consultées | En partie. La formule Gratuite conserve 12 mois, puis passe en lecture seule. Les formules payantes ne fixent pas de plafond. Aucun nombre d’années n’est promis. |
| Contrôle qualité intégré | En partie (<a href="https://www.senaite.com/" target="_blank" rel="noopener noreferrer nofollow">source</a>) | Oui |
| Interfaces HL7 ou FHIR | Non indiqué sur les pages consultées | En partie. Sous forme de fichiers, à l’entrée et à la sortie. Aucun flux en direct. |
| Plusieurs sites ou antennes sous un même compte | Non indiqué sur les pages consultées | Oui |
| Une application Android | Non indiqué sur les pages consultées | Oui |
| Fonctionne dans un navigateur | Oui (<a href="https://www.senaite.com/" target="_blank" rel="noopener noreferrer nofollow">source</a>) | Oui |
| Une application de bureau | Non indiqué sur les pages consultées | Non. Pas dans le produit aujourd’hui. Navigateur et Android seulement. |
| Un engagement de sauvegarde annoncé sur la page | Non indiqué sur les pages consultées | Non. Aucun engagement de sauvegarde ou de restauration n’est pris aujourd’hui. |
| Analyses de données pour le laboratoire | Non indiqué sur les pages consultées | Oui |
| Le travail de prélèvement continue sans connexion | Non indiqué sur les pages consultées | Oui |
| Comptes rendus envoyés par SMS ou WhatsApp depuis le système | Non indiqué sur les pages consultées | Non. Un lien SMS s’ouvre sur le téléphone. Rien n’est envoyé depuis le système. |
| Hébergé par le fournisseur (dans le cloud) | Non indiqué sur les pages consultées | Oui. Hébergement uniquement. Aucune installation sur site. |
| Code source ouvert | Oui (<a href="https://www.senaite.com/" target="_blank" rel="noopener noreferrer nofollow">source</a>) | Non |


## Ce que LabFlow n’a pas {/* #what-labflow-does-not-have */}

LabFlow n’a pas d’application de bureau, ne promet aucune durée de conservation et ne prend aucun engagement de sauvegarde. Aucun laboratoire ne l’utilise en production. [État et limites](../roadmap.md) en donne la liste complète.
