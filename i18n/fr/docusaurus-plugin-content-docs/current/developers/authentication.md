---
sidebar_position: 2
slug: /developers/authentication/
sidebar_label: "Clés d’accès"
title: "Les clés d’accès à l’API de LabFlow"
description: "Créer une clé d’accès LabFlow en lecture seule, la revoir dans les dix minutes qui suivent la connexion, et rester dans les limites. Le rôle fixe sa portée."
keywords:
  - api labflow
  - api de laboratoire
image: /img/labflow-social-card.png
---

# Clés d’accès

**Une clé d’accès permet à votre propre script de lire LabFlow en votre nom.** Elle commence par `lf_pat_`, se place dans l’en-tête `Authorization` et ne peut que lire.

## Comment en créer une ? {/* #how-do-you-make-one */}

1. Patients : **Connexion et applications** dans le portail. Personnel : **Paramètres → Applications et assistants**.
2. Choisissez **Créer une clé** et donnez-lui le nom de l’endroit où elle servira.
3. Cochez ce qu’elle peut lire. Le personnel ne voit que les domaines que son rôle ouvre dans LabFlow.
4. Choisissez 30, 90 ou 365 jours, ou aucune date de fin. LabFlow vous écrit sept jours avant l’expiration d’une clé.
5. Copiez-la. LabFlow ne l’affiche en entier que cette fois.

## Peut-on revoir une clé ? {/* #can-you-see-a-key-again */}

Oui, dans les **dix minutes qui suivent la connexion**. Ensuite, LabFlow vous demande de vous reconnecter et, si le second facteur est activé, de donner un code. Un navigateur mémorisé ne suffit jamais ici.

## Portées {/* #scopes */}

| Portée | Pour qui | Ce qu’elle lit |
|---|---|---|
| `reports:read` | Patients | Vos comptes rendus diffusés et leurs résultats |
| `orders:read` | Patients | Vos demandes et vos visites réservées |
| `invoices:read` | Patients | Vos factures et leurs lignes |
| `workload:read` | Personnel | Prélèvements reçus, résultats diffusés et délai médian, sous forme de nombres |
| `qc:read` | Personnel | Matériaux et séries de contrôle, avec les règles de Westgard déclenchées |
| `equipment:read` | Personnel | Le matériel, son état et ses dates d’étalonnage et d’entretien |
| `inventory:read` | Personnel | Articles, lots et seuils de réapprovisionnement |
| `catalogue:read` | Personnel | Analyses, intervalles de référence et bilans |

## Remplacer et retirer {/* #replace-and-remove */}

**Remplacer** donne une nouvelle clé et laisse l’ancienne fonctionner pendant 24 heures. **Retirer** arrête une clé aussitôt.

## Limites de débit et erreurs {/* #rate-limits-and-errors */}

Chaque clé peut envoyer **120 requêtes par minute**, et votre compte a un total quotidien fixé par votre formule. Les en-têtes `RateLimit-*` disent où vous en êtes ; au-delà d’une limite, l’API répond `429` avec `Retry-After`. Toutes les erreurs ont la même forme :

```json
{ "error": { "code": "scope_required", "message": "This credential needs the qc:read permission.", "details": { "scope": "qc:read" }, "correlation_id": "req_…" } }
```

Programmez à partir de `code`. Citez `correlation_id` si vous nous écrivez à propos d’une requête.
