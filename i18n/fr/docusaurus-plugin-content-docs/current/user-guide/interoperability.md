---
slug: /user-guide/interoperability
title: "Interopérabilité : HL7 et FHIR sous forme de fichiers"
description: "Ce que fait la partie interopérabilité de LabFlow : HL7 v2 et FHIR R4 en fichiers à télécharger ou à importer, un registre de systèmes partenaires, sans lien direct."
keywords:
  - export HL7 v2
  - FHIR R4 DiagnosticReport
  - import HL7 ORM
  - intégration avec un dossier médical
  - raccordement d’automates
  - visionneuse de lames
image: /img/labflow-social-card.png
---

# Interopérabilité : automates, dossiers médicaux et fichiers HL7/FHIR

:::warning[Il n’existe aucune interface directe]
LabFlow n’a **aucune connexion directe** avec un automate, un dossier médical ou un système hospitalier. Il n’envoie aucun message et n’en reçoit aucun. HL7 v2 et FHIR circulent **sous forme de fichiers**, qu’une personne télécharge ou importe. Chaque page de cette partie le dit là où cela compte.
:::

## HL7 v2 et FHIR R4 sous forme de fichiers {/* #hl7-v2-and-fhir-r4-as-files */}

Les deux sens s’exécutent dans le navigateur ; rien n’est envoyé à un serveur pour la conversion.

**Export.** Un compte rendu diffusé se télécharge en **message HL7 v2 `ORU^R01`** ou en **paquet FHIR R4 `DiagnosticReport`**, depuis le groupe **Télécharger** du compte rendu dans le [portail patient](./patient-portal.md#reports-and-their-versions). Ce qu’il advient ensuite du fichier dépend de la personne qui l’a téléchargé.

**Import.** Dans **`/orders`**, **Importer une demande HL7** lit un seul message de demande HL7 v2 (`ORM^O01`), collé ou choisi comme fichier `.hl7` ou `.txt` de 64 Ko au plus. Il crée une demande à l’état de **brouillon** : *« Rien n’est créé tant que vous n’avez pas confirmé. »* Dans le panneau de la demande, une personne choisit ensuite **Passer cette demande** ou **Abandonner le brouillon**. Un fichier qui n’est pas un message `ORM^O01` est refusé et rien n’en est lu.

Aucune validation n’a été faite avec l’implémentation d’un éditeur de dossier médical.

## Connexions aux dossiers médicaux : un registre {/* #emr-connections--a-register */}

**`/emr/connections`** et **`/emr/connections/:connectionId`** : *« C’est un registre. »* Chaque ligne note un système partenaire : son nom, son protocole, son adresse technique, la personne à contacter chez eux et son état. **L’adresse technique est notée pour mémoire ; LabFlow n’y envoie rien.** La page de détail porte la mention *« Aucun message ne passe encore par LabFlow. »*

Les systèmes s’ajoutent et se modifient dans une fenêtre **Enregistrer un système**. Un laboratoire ne peut pas enregistrer deux systèmes du même nom.

## Liens avec les automates et tableau en direct {/* #instrument-links-and-the-live-board */}

**`/integration/instruments`** : *« Chaque automate, et comment ses résultats arrivent dans LabFlow. »* La page est construite à partir de ce qui est enregistré : les séries par automate, les résultats avec leur heure de saisie, et ce qui n’est pas diffusé. Elle précise qu’il n’existe aucun raccordement d’automate et que **les heures affichées sont celles de la saisie d’un résultat, pas celles de sa production par l’automate.**

**`/integration/equipment-hub`** : le **tableau en direct**, pour un écran au mur du laboratoire. Il montre la dernière série de chaque automate, combien de résultats ne sont pas diffusés, et si le contrôle qualité retient les siens. Il n’affiche **aucun chiffre d’utilisation, de cadence ou d’efficacité**, car rien ne les mesure.

## Visionneuse de lames {/* #slide-viewer */}

**`/integration/pathology-viewer`** : une image envoyée par prélèvement (JPG ou PNG, jusqu’à 15 Mo), avec des constats marqués dessus. Ouvrez-la en saisissant le numéro d’un prélèvement (`?specimen=<accession>`), ou par le lien **Visionneuse de lames** sur la fiche d’un prélèvement. Chaque marque enregistre sa position, le grossissement, son auteur et sa date. Une marque se retire avec un motif, elle n’est jamais supprimée. Il n’y a ni imagerie de lame entière ni découpage en tuiles.

## Paramètres → Intégrations {/* #settings--integrations */}

`/settings/integrations` énumère les systèmes partenaires enregistrés et les automates dont les résultats sont saisis. Rien n’y affiche « Connecté ».

Si vous hésitez entre les deux formats de fichier, [HL7 v2 et FHIR R4 côte à côte](/blog/hl7-v2-vs-fhir-r4) explique quand chacun est demandé.

**À lire aussi :** [Demandes](./orders.md) · [Stock et matériel](./inventory-and-equipment.md)
