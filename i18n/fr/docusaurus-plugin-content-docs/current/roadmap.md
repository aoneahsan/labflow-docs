---
sidebar_position: 90
slug: /roadmap
sidebar_label: État et limites
title: "État et limites : ce qui n’est pas construit"
description: "Où en est LabFlow : tout ce qui était prévu est construit, l’application web est en ligne, Android est sur Google Play. Ce qui manque, et ce qu’il n’affirme pas."
keywords:
  - état de LabFlow
  - feuille de route de LabFlow
  - limites d’un LIMS
  - non construit
image: /img/labflow-social-card.png
---

# État et limites : ce qui n’est pas construit

**Toutes les parties prévues pour LabFlow sont construites, et l’application web est en ligne sur [labflow.aoneahsan.com](https://labflow.aoneahsan.com).** Le [guide de l’utilisateur](./user-guide/overview.md) décrit chacune. Cette page énumère ce qui reste à terminer, ce qui n’est pas construit, et ce que LabFlow n’affirme pas.

## Les parties les plus récentes, et où en est chacune {/* #built-not-yet-finished */}

| Partie | Où elle en est |
|---|---|
| **L’application Android** | Sur [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow). Chaque nouvelle version y paraît après le site. Voyez [L’application Android](./getting-started/android-app.md) |
| **Le paiement par carte** | Activé. Le propriétaire d’un laboratoire paie par carte les formules Laboratoire unique ou Multisite sur le site, dans Paramètres → Formule et facturation ; voyez les [paramètres](./user-guide/settings.md) |
| **API, MCP et webhooks** | Livrés, avec des clés d’accès, un document OpenAPI et des lectures limitées par portée. Voyez le [guide du développeur](./developers/index.md) pour ce que chaque connexion peut atteindre |

## Ce que l’on croit souvent exister {/* #things-frequently-assumed-to-exist */}

Certains de ces points sont nommés parce qu’une ancienne version de ce site les affirmait. Aucun n’est vrai aujourd’hui.

| Affirmation | État |
|---|---|
| Une IA qui lit les dossiers des patients | **Pas construite.** L’[aide par IA](./user-guide/ai-help.md) travaille sur les procédures et sur les questions à propos de LabFlow, et ne reçoit jamais un patient, une demande, un prélèvement ou un résultat |
| Une interface HL7, ASTM ou FHIR en direct avec des automates, un dossier médical ou un système hospitalier | **Pas construite.** HL7 v2 et FHIR R4 s’[exportent et s’importent sous forme de fichiers](./user-guide/interoperability.md) ; rien n’est envoyé ni reçu automatiquement; des résultats peuvent aussi venir [d’un fichier exporté par un automate](./user-guide/result-entry.md#results-from-an-analysers-file) |
| Des correspondances validées avec des éditeurs de dossiers médicaux (Epic, Cerner et d’autres) | **Pas construites, et jamais validées** avec un éditeur |
| Une application iOS | **Pas construite, et pas prévue** |
| Une extension de navigateur ou un module pour dossier médical | **Pas construit** |
| Le paiement d’une facture dans le portail patient | **Pas proposé.** Un patient peut dire au laboratoire qu’il a l’intention de payer ; le paiement de la facture se convient en dehors de LabFlow. Un propriétaire de laboratoire peut acheter une formule sur le web, dans Paramètres → Formule et facturation |
| La déclaration des maladies à déclaration obligatoire à une autorité de santé | **Pas construite.** Les pages de population comptent ; elles n’envoient rien |
| Un vérificateur de symptômes ou un conseil diagnostique | **Refusé par choix.** Voyez la [télémédecine](./user-guide/research-population-telemedicine.md#telemedicine) |
| L’imagerie de lames entières | **Pas construite.** La visionneuse de lames contient une image envoyée par prélèvement |
| L’apprentissage automatique ou l’analyse prédictive | **Pas construits, et pas prévus.** Quand LabFlow évalue des règles, ce sont des calculs sur des données enregistrées, et le produit le dit |
| Les relevés de compte des patients | **Pas affirmé ici** |
| La documentation de validation Part 11 | **Pas construite.** Les pistes d’audit et les versions existent ; le dossier de documentation, non |
| La conformité HIPAA, une autorisation de la FDA, une accréditation CAP ou CLIA, SOC 2 | **Pas affirmé.** LabFlow est attentif à HIPAA : voyez [La conformité](./intro.md#on-compliance-said-honestly) |
| L’installation sur site, un VPC dédié, un accord BAA, une assistance téléphonique 24 h/24 et 7 j/7 | **Pas proposé** |

## Deux états de résultat qui existent mais ne sont jamais écrits {/* #two-result-statuses-that-exist-but-are-never-written */}

Le vocabulaire `result_status` contient huit valeurs. L’application en atteint six. **`preliminary` et `validated` sont présents et aucun écran ne les écrit** : ils figurent dans le vocabulaire et dans le filtre parce que la façon de travailler à laquelle ils correspondent est réelle. Un état qu’aucun écran ne peut produire est décrit ici au lieu d’être retiré sans bruit.

Voyez [vérification et diffusion des résultats](./user-guide/result-review-and-release.md) pour les états utilisés.

Ce qui a été terminé est daté dans le [journal des modifications](./changelog.md). Si vous comparez LabFlow à un système que vous avez déjà, [les guides de passage](./compare/index.md) nomment ce que vous laisseriez derrière vous.
