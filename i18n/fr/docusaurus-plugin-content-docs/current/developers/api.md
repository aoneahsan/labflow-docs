---
sidebar_position: 3
slug: /developers/api/
title: "L’API de LabFlow"
description: "L’API REST en lecture seule de LabFlow : l’adresse de base, le fichier OpenAPI 3.1, ce que peuvent lire les patients et le personnel, et la pagination par curseur."
keywords:
  - api labflow
  - api de laboratoire
image: /img/labflow-social-card.png
---

# L’API de LabFlow

**Une API REST en lecture seule, entièrement décrite par un fichier OpenAPI construit à partir du code qu’elle exécute.**

```text
https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/api/v1
```

```bash
curl -H "Authorization: Bearer $LABFLOW_KEY" "https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/api/v1/equipment?limit=5"
```

## Référence {/* #reference */}

| Fichier | Adresse |
|---|---|
| OpenAPI 3.1, JSON | [`/v1/openapi.json`](https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/api/v1/openapi.json) |
| Le même, en Markdown | [`/v1/openapi.md`](https://yqsjetrfhjjollsyjyie.supabase.co/functions/v1/api/v1/openapi.md) |

## Ressources {/* #resources */}

Chaque ressource ne répond qu’à `GET` : une liste, et un enregistrement par identifiant.

| Pour | Ressources |
|---|---|
| Patients | `reports`, `report_results`, `orders`, `my_visits`, `invoices`, `invoice_lines` |
| Personnel | `workload`, `qc_materials`, `qc_runs`, `equipment`, `equipment_due`, `stock_items`, `stock_lots`, `tests`, `reference_ranges`, `panels` |

Les ressources du personnel sont construites à partir de colonnes qui ne peuvent pas identifier un patient : la charge de travail sort sous forme de nombres et de minutes médianes par laboratoire, jour et secteur, jamais de lignes sur un prélèvement.

## Pagination {/* #pagination */}

Les listes renvoient **20 lignes par page**, **50 au plus**. Quand il y a une suite, `meta.next_cursor` est rempli ; renvoyez-le dans `cursor`. Les limites et les erreurs sont décrites dans [Clés d’accès](./authentication.md#rate-limits-and-errors).
