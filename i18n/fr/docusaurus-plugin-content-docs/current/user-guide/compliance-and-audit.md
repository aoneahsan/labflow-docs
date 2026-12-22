---
sidebar_position: 19
slug: /user-guide/compliance-and-audit
title: Conformité, piste d’audit et signatures
description: "Le registre de conformité et la piste d’audit de LabFlow : ni modification ni suppression, l’ouverture d’un dossier est tracée, une signature lie une seule version."
keywords:
  - piste d’audit
  - ajout seul
  - HIPAA
  - actions correctives et préventives
  - signature électronique
  - 21 CFR Part 11
image: /img/labflow-social-card.png
---

# Conformité, piste d’audit et signatures

## La piste d’audit n’a ni modification ni suppression {/* #the-audit-trail-has-no-edit-and-no-delete */}

**`/audit-trail`** : une seule lecture de toutes les pistes en ajout seul que tient le produit.

Il n’y a ni commande de modification, ni commande de suppression, ni action sur une ligne. **Pas une commande désactivée, pas une commande derrière une autorisation : aucune.** Cette absence est la fonction même, et c’est la première chose que cherche un évaluateur.

Elle n’est pas imposée en masquant des boutons. **Aucun rôle client ne détient INSERT, UPDATE ou DELETE sur une table d’événements**, ce qui est vérifié dans les catalogues de droits de la base elle-même, et non supposé.

**Lire le dossier d’un patient est un événement.** La plupart des lignes de la piste sont des lectures, car la question que pose une enquête est presque toujours : qui a *regardé*.

**Une exportation est elle-même tracée** : elle figure dans la piste avec le filtre qui l’a produite, écrite avant que l’exportation ne soit proposée, et non après.

## Le tableau de couverture énumère ce qui n’est pas couvert {/* #the-coverage-table-lists-what-is-not-covered */}

**`/compliance/hipaa`** publie ce que le produit enregistre réellement, compté, par laboratoire, et une action sans source n’affiche rien, au lieu d’un zéro.

> Un tableau de couverture qui n’énumère que ce qui est couvert décrit un système dont personne ne peut trouver les trous.

Une ligne est un aveu assumé : une recherche vide n’est pas enregistrée, et la page le dit.

## Les incidents suivent un parcours correctif et préventif {/* #incidents-carry-a-capa-state-machine */}

**`/compliance/incidents`** : un incident passe de l’enquête à l’action corrective et préventive (CAPA), et chaque passage est un événement, pas un champ que quelqu’un écrase.

**`/compliance/documents`**, **`/compliance/training`** et **`/compliance/reports`** partagent un même cadre, accessible par ses onglets.

## Une signature lie une version, pas un document {/* #a-signature-binds-a-version-not-a-document */}

**`/signatures`** : les attestations 21 CFR Part 11.

Une attestation **redemande l’authentification**, et elle lie la **version exacte du document** qui a été signée. Si le document change ensuite, l’ancienne signature ne suit pas : l’attestation remplacée est barrée et conservée, et la nouvelle version doit être signée à son tour.

> Une coche verte sur un contenu que personne n’a approuvé est pire que pas de coche du tout.

La piste d’audit présentée ici découle des règles énoncées dans [dossiers et pistes](../architecture/records-and-trails.md). Qui détient quel rôle aujourd’hui se trouve dans [utilisateurs et accès](./users-and-access.md).
