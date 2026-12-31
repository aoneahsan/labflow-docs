---
slug: /compare/openelis-global
title: "Passer de OpenELIS Global à LabFlow"
description: "Passer de OpenELIS Global à LabFlow : ce qui vous suit et ce qui ne vous suit pas, avec ses prix et ses fonctions selon ses propres pages au 20 décembre 2026."
keywords:
  - alternative à OpenELIS Global
  - passer de OpenELIS Global à un autre système
  - LabFlow comparé à OpenELIS Global
image: /img/labflow-social-card.png
last_update:
  date: 2026-12-20
---

# Passer de OpenELIS Global à LabFlow

Un système d’information de laboratoire à code source ouvert, conçu autour de FHIR, sous Mozilla Public License, déployé par des ministères et des intégrateurs, d’un seul établissement à des réseaux nationaux. **Dernière vérification : 20 décembre 2026.** <a href="https://openelis-global.org" target="_blank" rel="noopener noreferrer nofollow">Vérifiez OpenELIS Global vous-même</a> : si une page dit quelque chose de plus récent que celle-ci, c’est elle qui a raison.

La comparaison côte à côte, avec les limites de LabFlow lui-même, se trouve [sur le site de LabFlow](https://labflow.aoneahsan.com/compare/openelis-global/). Cette page explique comment faire le changement.

## Avant de changer {/* #before-you-move */}

- Prenez OpenELIS Global si vous êtes un ministère, un réseau de santé publique ou un intégrateur avec du personnel technique, et si votre but est un système conçu autour de FHIR, sans coût de licence, pour de nombreux établissements.
- Prenez LabFlow si vous êtes un seul laboratoire sans équipe d’intégration, si vous voulez que l’hébergement, un portail patient et une fiche dans l’annuaire soient compris, et si vous pouvez accepter HL7 et FHIR sous forme de fichiers plutôt qu’en flux en direct.

Ce que vous n’auriez plus, d’après les propres pages de OpenELIS Global :

- Logiciel libre.

## Le changement, étape par étape {/* #the-move-step-by-step */}

1. **Sortez d’abord vos données de OpenELIS Global.** OpenELIS Global est un logiciel libre et c’est vous qui le faites fonctionner : une copie de votre base de données est donc déjà à vous. Gardez-la : LabFlow n’en lit rien directement.
2. **[Créez un compte](../getting-started/quick-start.md).** La connexion se fait avec Google, et il n’y a pas de mot de passe à choisir.
3. **[Configurez le laboratoire](../getting-started/create-or-join-a-laboratory.md).** Cinq étapes, dont son nom, ses secteurs et son fuseau horaire.
4. **[Constituez le catalogue des analyses](../user-guide/test-catalogue.md)**, puis les [bilans et intervalles de référence](../user-guide/panels-and-reference-ranges.md). Ils se saisissent à la main. Il n’y a pas d’import en masse.
5. **[Invitez votre personnel](../user-guide/users-and-access.md)** et donnez un rôle à chacun.
6. **[Ajoutez les patients](../user-guide/patients.md)** à mesure qu’ils arrivent. Il n’y a pas d’import en masse des patients ni des anciens résultats : votre ancien système reste donc l’archive de ce qui précède.
7. **[Prenez des demandes](../user-guide/orders.md).** Un système qui envoie des messages de demande HL7 v2 peut les transmettre un par un sous forme de fichiers, et chacun devient une demande à l’état de brouillon, comme l’explique [l’interopérabilité](../user-guide/interoperability.md). Il n’y a pas de flux en direct.
8. **[Saisissez](../user-guide/result-entry.md) et [diffusez](../user-guide/result-review-and-release.md) un résultat** sur un vrai échantillon avant de basculer la paillasse, et faites tourner les deux systèmes côte à côte jusqu’à ce que vous ayez confiance.

## Demandez qui d’autre dépend de vos données {/* #ask-who-else-depends-on-your-data */}

Un site OpenELIS Global en est souvent un parmi beaucoup. Un ministère, un programme ou un laboratoire de référence y lit peut-être des données par FHIR, et LabFlow rompra ce lien, car il ne fait qu’[écrire du FHIR dans un fichier](../user-guide/interoperability.md) quand quelqu’un le demande. Trouvez qui est en aval avant de fixer une date. Si un rapport national est construit à partir de votre instance, la décision de changer n’appartient pas qu’à vous.

C’est plus facile pour un laboratoire privé qui le fait tourner seul. Faites une sauvegarde, gardez l’ancienne instance lisible, et commencez LabFlow avec les nouveaux patients à partir d’un lundi choisi. LabFlow ne déclare rien à une autorité de santé publique ; ses [pages de population](../user-guide/research-population-telemedicine.md) comptent et s’arrêtent là : la déclaration obligatoire reste donc un travail manuel.

## Les prix de OpenELIS Global {/* #openelis-globals-prices */}

Tels que ses propres pages les indiquaient le 20 décembre 2026, sans conversion de devise. Ceux de LabFlow sont sur la [page des prix](https://labflow.aoneahsan.com/pricing/).

| Formule | Prix | Ce qu’indique la page | Source |
|---|---|---|---|
| OpenELIS Global | Gratuit | Licence gratuite ; code source ouvert (MPL) ; l’hébergement et la mise en place sont à votre charge | <a href="https://openelis-global.org/" target="_blank" rel="noopener noreferrer nofollow">Source</a> |


## Ce que chacun dit faire {/* #what-each-one-says-it-does */}

« Non précisé sur les pages consultées » ne veut pas dire non. Demandez à OpenELIS Global. La colonne de LabFlow n’énumère que ce qui est livré.

| Ce que nous avons cherché | OpenELIS Global | LabFlow |
|---|---|---|
| Un prix sur la page publique | Oui (<a href="https://openelis-global.org/" target="_blank" rel="noopener noreferrer nofollow">source</a>) | Oui |
| Une formule gratuite, ou gratuit pour la personne | Oui (<a href="https://openelis-global.org/" target="_blank" rel="noopener noreferrer nofollow">source</a>) | Oui |
| Les patients lisent leurs propres résultats en ligne | Non indiqué sur les pages consultées | Oui. Pour les résultats des laboratoires qui utilisent LabFlow. |
| La personne décide qui peut voir un dossier | Non indiqué sur les pages consultées | Oui. Un compte rendu figé par un lien, le dossier entier à un proche ou un aidant, ou les sections choisies à un laboratoire. La personne peut mettre fin à chaque accès. |
| Partager une seule partie (une analyse, un compte rendu) | Non indiqué sur les pages consultées | Oui. La personne choisit pour un autre laboratoire les sections d’analyses, par exemple l’hématologie seulement, et peut les changer ensuite. Il lit des comptes rendus remis et ne change rien. |
| Un laboratoire demande l’accès avec l’identifiant de la personne, qui accepte | Non indiqué sur les pages consultées | Oui. La personne montre son identifiant LabFlow, le laboratoire s’en sert pour demander, et rien ne s’ouvre avant qu’elle ait dit oui. |
| L’accès peut être retiré par la suite | Non indiqué sur les pages consultées | Oui |
| Conservation pendant des années, annoncée sur la page | Non indiqué sur les pages consultées | En partie. La formule Gratuite conserve 12 mois, puis passe en lecture seule. Les formules payantes ne fixent pas de plafond. Aucun nombre d’années n’est promis. |
| Contrôle qualité intégré | Non indiqué sur les pages consultées | Oui |
| Interfaces HL7 ou FHIR | Oui (<a href="https://openelis-global.org/" target="_blank" rel="noopener noreferrer nofollow">source</a>) | En partie. Sous forme de fichiers, à l’entrée et à la sortie. Aucun flux en direct. |
| Plusieurs sites ou antennes sous un même compte | Oui (<a href="https://openelis-global.org/" target="_blank" rel="noopener noreferrer nofollow">source</a>) | Oui |
| Une application Android | Non indiqué sur les pages consultées | Oui |
| Fonctionne dans un navigateur | Non indiqué sur les pages consultées | Oui |
| Une application de bureau | Non indiqué sur les pages consultées | Non. Pas dans le produit aujourd’hui. Navigateur et Android seulement. |
| Un engagement de sauvegarde annoncé sur la page | Non indiqué sur les pages consultées | Non. Aucun engagement de sauvegarde ou de restauration n’est pris aujourd’hui. |
| Analyses de données pour le laboratoire | Non indiqué sur les pages consultées | Oui |
| Le travail de prélèvement continue sans connexion | Non indiqué sur les pages consultées | Oui |
| Comptes rendus envoyés par SMS ou WhatsApp depuis le système | Non indiqué sur les pages consultées | Non. Un lien SMS s’ouvre sur le téléphone. Rien n’est envoyé depuis le système. |
| Hébergé par le fournisseur (dans le cloud) | Non indiqué sur les pages consultées | Oui. Hébergement uniquement. Aucune installation sur site. |
| Code source ouvert | Oui (<a href="https://openelis-global.org/" target="_blank" rel="noopener noreferrer nofollow">source</a>) | Non |


## Ce que LabFlow n’a pas {/* #what-labflow-does-not-have */}

LabFlow n’a pas d’application de bureau, ne promet aucune durée de conservation et ne prend aucun engagement de sauvegarde. Aucun laboratoire ne l’utilise en production. [État et limites](../roadmap.md) en donne la liste complète.
