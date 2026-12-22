---
sidebar_position: 5
slug: /developers/webhooks/
sidebar_label: "Webhooks"
title: "Webhooks : des alertes signées de LabFlow"
description: "Les webhooks de LabFlow : comptes rendus diffusés, demandes, factures, contrôle qualité, matériel et stock. Signés, renvoyés en cas d’échec, jamais de résultat."
keywords:
  - api labflow
  - api de laboratoire
image: /img/labflow-social-card.png
---

# Webhooks

**LabFlow prévient votre serveur quand quelque chose se passe, avec une signature pour que vous puissiez vérifier que cela vient de nous.** Un webhook ne porte que des identifiants, des états et des heures, jamais la valeur d’un résultat ni rien qui identifie un patient ; quand il vous en faut plus, lisez l’enregistrement par l’[API](./api.md) avec votre propre clé.

## Événements {/* #events */}

| Événement | Qui le reçoit | Quand il est envoyé |
|---|---|---|
| `report.released` | Le patient | Un laboratoire vous diffuse un compte rendu (identifiant et heure de diffusion) |
| `order.status_changed` | Le patient | Une de vos demandes avance |
| `invoice.issued` | Le patient | Une facture vous est adressée (identifiant, dates d’émission et d’échéance) |
| `qc.out_of_control` | Le personnel dont le rôle ouvre le contrôle qualité | Une série de contrôle est hors limites |
| `equipment.status_changed` | Le personnel dont le rôle ouvre le matériel | Un automate entre en service ou en sort |
| `inventory.low_stock` | Le personnel dont le rôle ouvre le stock | La quantité en stock atteint le seuil de réapprovisionnement |
| `webhook.test` | Vous | Vous appuyez sur **Envoyer un événement d’essai** |

## Adresses {/* #addresses */}

`https://` uniquement, sur 443 ou 8443. Les adresses privées, locales, de lien local et de métadonnées des hébergeurs sont refusées, même quand un nom d’hôte mène à l’une d’elles.

## Vérifier une requête {/* #checking-a-request */}

LabFlow suit <a href="https://www.standardwebhooks.com/" target="_blank" rel="noopener noreferrer nofollow">Standard Webhooks</a> : `webhook-id` (le même à chaque renvoi), `webhook-timestamp` et `webhook-signature` (`v1,` et un HMAC-SHA256 en base64). Le secret commence par `whsec_`.

```js
import { Webhook } from 'standardwebhooks';
const wh = new Webhook(process.env.LABFLOW_WEBHOOK_SECRET);
const event = wh.verify(rawBody, headers); // throws on a bad signature or an old timestamp
```

Vérifiez les octets exacts que vous avez reçus, avant de les analyser. Refusez un horodatage à plus de 300 secondes de l’heure actuelle.

## Renvois {/* #retries */}

Toute réponse `2xx` vaut livraison. Sinon, LabFlow renvoie aussitôt, puis après 5 secondes, 5 minutes, 30 minutes, 2 heures, 5 heures, 10 heures et 10 heures. Une adresse n’est désactivée que par `410 Gone` ou après 5 jours d’échecs, et vous recevez alors un e-mail. **Renvoyer**, le journal des envois et **Mettre en pause** se trouvent sur la ligne de l’adresse.
