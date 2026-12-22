---
sidebar_position: 4
slug: /user-guide/panels-and-reference-ranges
title: Bilans et intervalles de référence
description: "Les bilans et les intervalles de référence de LabFlow : demander des analyses ensemble, un intervalle par patient, et un résultat diffusé qui garde le sien."
keywords:
  - bilan d’analyses
  - intervalle de référence
  - valeurs de référence
  - intervalle personnalisé
  - seuil de valeur critique
image: /img/labflow-social-card.png
---

# Bilans et intervalles de référence

## Bilans {/* #panels */}

**`/tests/panels`** : *ce qui se demande ensemble, et dans quel ordre cela figure au compte rendu*.

Un bilan est un groupe nommé d’analyses du catalogue, avec un **ordre de compte rendu déclaré** et une phrase qui dit pourquoi ce bilan existe, écrite pour la personne qui relira la liste dans trois ans.

Changer l’ordre se fait avec **deux boutons, volontairement**. Il n’y a pas de poignée à faire glisser, et il n’y en aura pas. Un ordre qui change parce qu’un doigt a glissé sur un écran tactile, c’est un compte rendu qui se lit autrement sans raison enregistrée.

## Intervalles de référence {/* #reference-ranges */}

**`/reference-ranges`** : *un intervalle de référence est une fonction, pas une colonne*.

C’est la différence entre un système qui imprime un intervalle à côté d’un nombre et un système qui l’a déjà résolu :

| | |
|---|---|
| **Imprimé** | `Haemoglobin 9.1 g/dL` · `Normal: 12.0–15.5`. Le lecteur fait le calcul. Rien ne dit à quelle population appartient cet intervalle, s’il convient à ce patient, ni quelle méthode l’a produit |
| **Résolu** | `Haemoglobin 9.1 g/dL Low` · `ref 12.0 to 15.5 · adult female · this method`. L’intervalle a été choisi selon l’âge, le sexe et la méthode, et le signalement fait partie du résultat au lieu d’en être un affichage |

Les intervalles sont tenus par **tranches**. Une tranche porte sa limite basse et sa limite haute et, si vous le voulez, ses propres seuils critiques bas et haut. **Laissez les deux champs critiques vides, et cette tranche ne pourra jamais déclencher un signalement critique.**

:::info[Les intervalles sont les vôtres]
LabFlow applique les intervalles que votre laboratoire a vérifiés pour ses propres méthodes et sa population. **Il ne fournit pas d’intervalles de référence cliniques.**
:::

### Un résultat diffusé garde l’intervalle avec lequel il a été lu {/* #a-released-result-keeps-the-range-it-was-read-against */}

Les intervalles changent. Modifier une tranche change ce que signifie le **prochain** résultat, sans revenir en arrière. Un résultat diffusé conserve l’intervalle qui valait quand il a été produit, exactement comme une ligne d’audit conserve le rôle qui valait quand elle a été écrite.

## Intervalles personnalisés {/* #personalised-ranges */}

**`/results/personalized-ranges`** : *les patients pour qui l’intervalle de la population est la mauvaise réponse*.

Certains patients ont besoin de leur propre intervalle : celui de la population signalerait tous leurs résultats, ou aucun de ceux qui comptent. Un intervalle personnalisé remplace la tranche pour ce patient et cette analyse.

**Changer un intervalle personnalisé ne réécrit jamais un résultat existant.** La comparaison entre hier et aujourd’hui accompagne les résultats diffusés : un lecteur voit donc à la fois ce qui a servi et ce qui servirait maintenant.

L’intervalle choisi ici est celui que voit un technicien pendant la [saisie des résultats](./result-entry.md), et il est enregistré avec le résultat quand un vérificateur le [diffuse](./result-review-and-release.md).
