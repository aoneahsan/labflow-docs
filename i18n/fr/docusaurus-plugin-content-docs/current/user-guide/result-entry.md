---
sidebar_position: 9
slug: /user-guide/result-entry
sidebar_label: "Saisie des résultats"
title: "Saisir des résultats depuis la liste de la paillasse"
description: "Saisir des résultats dans LabFlow : la liste de la paillasse, l’intervalle de référence à l’écran, un seul chemin d’écriture en ligne ou hors ligne, la recherche."
keywords:
  - saisie des résultats
  - liste de travail du laboratoire
  - paillasse
  - file d’envoi hors ligne
  - signalement d’un résultat
image: /img/labflow-social-card.png
---

# Saisie des résultats

**`/results/entry`** : *saisir une valeur pendant que tout ce qu’il faut pour la juger est déjà à l’écran*.

**`/results`** énumère les résultats, et **`/results/:resultId`** est l’un d’eux.

## La liste de travail de la paillasse {/* #the-bench-worklist */}

L’écran de saisie est limité à une **paillasse**. Les prélèvements y apparaissent dès qu’ils y sont enregistrés ; scannez-en un pour l’ajouter, ou changez de paillasse.

Le numéro est attribué **à la réception et ne change pas** quand un tube est aliquoté vers une seconde paillasse : un prélèvement absent de votre liste est donc en général sur une autre paillasse, et non perdu.

## Juger une valeur là où on la saisit {/* #judging-a-value-where-it-is-entered */}

Tout l’intérêt de l’écran est que le contexte arrive avec le champ. L’intervalle de référence est **déjà résolu pour ce patient**, selon l’âge, le sexe et la méthode : le signalement fait donc partie du résultat, et le lecteur n’a pas à le déduire d’un intervalle imprimé.

Voyez [bilans et intervalles de référence](./panels-and-reference-ranges.md) pour savoir comment l’intervalle est choisi.

## Résultats du fichier d’un automate {/* #results-from-an-analysers-file */}

**Depuis un fichier**, sur cette page, ouvre `/results/import`. Choisissez le fichier CSV ou texte exporté par votre automate, dites une seule fois quelle colonne porte le numéro d’échantillon, l’analyse et le résultat, et LabFlow s’en souvient pour le fichier suivant. Le fichier est lu dans votre navigateur et n’est pas conservé. La limite est de 1 Mo et 1 000 résultats.

Vous voyez ensuite chaque ligne, avec la raison à côté de celles qui restent dehors : un échantillon inconnu, une analyse non demandée, une autre unité, un résultat qui a déjà une valeur. **Rien n’est converti et rien n’est remplacé.** Ce qui entre est *saisi*, exactement comme si vous l’aviez tapé, et attend toujours sa [vérification](./result-review-and-release.md).

## Un seul chemin d’écriture, en ligne ou hors ligne {/* #one-write-path-online-or-offline */}

Une saisie est écrite par **une seule fonction**, et cette fonction est **idempotente sur une clé de saisie** créée avant l’écriture.

C’est ce seul fait qui rend sûre une file hors ligne. Quand une écriture ne peut pas être envoyée, elle reste dans la file d’envoi, l’écran dit combien de saisies il retient, et la vider plus tard ne peut pas produire de résultat en double : rejouer une saisie déjà arrivée ne fait rien, au lieu d’ajouter une seconde valeur à la même analyse.

Le chemin en ligne et le chemin hors ligne exécutent **le même code**.

## Trouver un résultat {/* #finding-a-result */}

Cherchez par **numéro de prélèvement** plutôt que par nom d’analyse. Un prélèvement porte plusieurs analyses : son numéro retrouve donc tout le tube, là où un nom d’analyse retrouve un seul paramètre chez de nombreux patients.

## « Rectifié » n’est pas un état {/* #amended-is-not-a-status */}

Vous ne le trouverez pas dans le filtre. Une rectification est une **nouvelle version** du résultat, qui pointe vers celle qu’elle remplace : voyez [vérification et diffusion des résultats](./result-review-and-release.md).

Avant de taper une valeur, vérifiez [l’unité et la précision de l’analyse](./test-catalogue.md) et [l’intervalle avec lequel elle sera lue](./panels-and-reference-ranges.md).

**Suite :** [Vérification et diffusion des résultats →](./result-review-and-release.md)
