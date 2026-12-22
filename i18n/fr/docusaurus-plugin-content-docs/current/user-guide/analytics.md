---
slug: /user-guide/analytics
title: Rapports et analyses
description: "Les rapports de LabFlow : rapports enregistrés et partagés sur les résultats diffusés, chiffres clés définis, prévisions de volume, comparaison et règles."
keywords:
  - rapports de laboratoire
  - statistiques LIMS
  - délai de rendu
  - indicateurs du laboratoire
  - comparaison entre laboratoires
  - constats des règles de Westgard
image: /img/labflow-social-card.png
---

# Rapports et analyses

Chaque chiffre de ces pages est calculé à partir de résultats **diffusés** et d’événements enregistrés. Aucune n’écrit quoi que ce soit : une page qui ne se charge pas ne peut donc pas toucher au dossier d’un patient. Aucune n’utilise l’apprentissage automatique : quand une règle est évaluée, c’est un calcul sur des données que le laboratoire a enregistrées.

Pour le compte rendu destiné au patient, ce document figé et versionné qu’il lit, voyez [le portail patient](./patient-portal.md#reports-and-their-versions).

## Rapports enregistrés {/* #saved-reports */}

**`/reports`** : *« Établissez un rapport, ou lancez-en un que quelqu’un a déjà établi. »* Un rapport porte sur des résultats diffusés, regroupés et comptés, et peut être enregistré. **Un rapport enregistré est partagé, pas personnel** : deux personnes qui lancent le même rapport obtiennent la même définition. Le travail en cours ne se compte pas ici, car un chiffre qui change selon l’instant où on le calcule est un chiffre sur lequel deux personnes ne seront pas d’accord.

## Chiffres clés {/* #key-figures */}

**`/analytics`** et **`/analytics/kpi`** : *« Chaque chiffre dit ce qu’il compte et quand il cesse de compter. »* Résultats diffusés, délai de rendu, prélèvements rejetés et résultats critiques escaladés, chacun avec un tableau qui précise ce qu’il compte et ce qu’il exclut, plus une répartition par secteur.

Le délai est toujours qualifié : **de la réception au résultat**, c’est ce que le laboratoire maîtrise ; **du prélèvement au résultat**, c’est ce que vit un clinicien. Le produit n’affiche jamais un « délai » sans précision. Avec moins de cinq résultats diffusés dans le mois, l’écran montre l’état vide au lieu d’une médiane.

## Prévisions de volume et comparaison {/* #volume-outlook-and-peer-benchmark */}

**`/analytics/forecast`** et **`/analytics/peer-benchmark`** sont deux onglets d’une même page de graphiques.

- **Prévisions de volume** : les résultats diffusés par mois, sur un axe vertical qui part de zéro et reste fixe pour chaque laboratoire. La projection est le même mois de l’année précédente multiplié par la croissance des trois derniers mois : un calcul, présenté comme une projection, tracé seulement après **douze mois mesurés**, et qui n’alimente rien d’autre.
- **Comparaison** : le délai de rendu face à des laboratoires semblables, sur une échelle fixe de 0 à 72 heures. Le texte est calculé à partir des chiffres ; la page ne nomme jamais une cause, car le système ne peut pas en déduire une. Avec moins de cinq laboratoires semblables, il n’y a pas de titre de comparaison.

## Constats des règles {/* #rule-findings */}

**`/analytics/smart-validation`** et ses onglets (*Validation, Anomalies, Matériel, Répétitions, Comptes rendus, Interprétation, Rejets, Effectifs, Ajouts d’analyses*) énumèrent chacun des constats, avec un titre et une ligne de justification remplie à partir des données enregistrées.

Là où les données du produit ne permettent pas d’exécuter une règle, il le dit au lieu d’inventer un résultat :

- Les règles sur le matériel lisent les **dates d’entretien et d’étalonnage**, pas des compteurs de séries.
- **Effectifs** affiche *« Ce laboratoire n’enregistre pas de planning ; ces règles n’ont donc rien à lire. »*, jamais « rien trouvé », qui prétendrait que les règles ont été exécutées.
- Un nombre de personnes inférieur à cinq n’est pas affiché.

## Outils de qualité {/* #quality-tools */}

Le délai de rendu, le Six Sigma, la couverture de stock et la satisfaction forment un seul écran à quatre onglets sous `/quality/*`, décrit avec le [contrôle qualité](./quality-control.md#the-four-quality-tools).

## Autres domaines d’analyse {/* #other-analytical-areas */}

Les registres de recherche, les comptages de population et les réservations de télémédecine ont leur propre page : [Recherche, santé des populations et télémédecine](./research-population-telemedicine.md).

**À lire aussi :** [Tableau de bord](./dashboard.md) · [Les statistiques du laboratoire dans Mon laboratoire](./listing-and-my-lab.md#my-lab)
