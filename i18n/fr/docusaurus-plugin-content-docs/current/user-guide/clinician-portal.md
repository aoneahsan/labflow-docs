---
slug: /user-guide/clinician-portal
title: Le portail clinicien
description: "Le portail clinicien de LabFlow : passer des demandes aux laboratoires qui ont accepté votre cabinet, lire les résultats diffusés et accuser réception des critiques."
keywords:
  - portail clinicien
  - demande d’analyses
  - accusé de réception d’un résultat critique
  - demande d’analyses électronique
  - portail du médecin prescripteur
image: /img/labflow-social-card.png
---

# Le portail clinicien

Le portail clinicien se trouve sous **`/clinician`**. *« C’est un espace de lecture, pas un laboratoire en plus petit. »* Un clinicien demande et lit ; rien ici ne touche à un prélèvement, à une série ou à une diffusion.

**Un compte de clinicien n’est pas une affiliation à un laboratoire.** Un même clinicien peut être en relation avec plusieurs laboratoires, et chacun accorde ou retire la sienne.

## Les pages {/* #the-pages */}

| Adresse | À quoi elle sert |
|---|---|
| `/clinician` | Les résultats critiques qui vous attendent, les demandes encore en cours et les résultats qui vous ont été diffusés |
| `/clinician/orders/new` | Passer une demande : *« C’est d’ici que part réellement une demande. »* |
| `/clinician/orders` · `/clinician/orders/:orderId` | Tout ce que vous avez demandé, et où en est chaque demande |
| `/clinician/patients` · `/clinician/patients/:patientId` | Les personnes pour qui vous avez passé une demande ; ce n’est *« pas un registre de patients »* |
| `/clinician/results` · `/clinician/results/:resultId` | Les résultats diffusés, avec l’intervalle de référence qui valait au moment de chacun |
| `/clinician/critical-results` | Les résultats critiques dont vous devez accuser réception |
| `/clinician/test-catalog` | Le catalogue d’un laboratoire, en lecture seule, avec le délai de rendu et si une analyse est sous-traitée |
| `/clinician/profile` | Vos coordonnées, et les laboratoires qui acceptent vos demandes |

## Faire accepter vos demandes par un laboratoire {/* #getting-a-laboratory-to-accept-your-orders */}

Pour passer une demande, il faut un laboratoire qui a accepté votre cabinet. Vous le sollicitez dans **`/requests/new`**, un laboratoire par sollicitation, et vous suivez la réponse dans **`/my-requests`**. Le laboratoire répond de son côté (voyez [Fiche d’un laboratoire et Mon laboratoire](./listing-and-my-lab.md#requests)).

Dans `/clinician/profile`, *« pas sollicité » ne veut pas dire « refusé »* : un laboratoire que vous n’avez jamais sollicité n’a rien décidé à votre sujet. Votre numéro d’inscription est vérifié par le laboratoire avant l’acceptation de votre première demande, et un numéro de téléphone de rappel est obligatoire, car c’est celui que le laboratoire compose quand une valeur critique revient.

## Passer une demande {/* #placing-an-order */}

Le formulaire demande pour qui est la demande, à quel laboratoire elle va, quelles analyses, et pourquoi. Le patient est désigné par **un identifiant opaque, jamais par un nom, une date de naissance ou un numéro de dossier médical**, si bien qu’aucun détail identifiant n’atteint une adresse ou un événement statistique. Seuls les laboratoires qui ont accepté votre cabinet apparaissent. La question clinique est un texte libre qui parvient à une personne ; elle n’est ni analysée ni utilisée pour suggérer des analyses.

## Un résultat critique fait l’objet d’un accusé de réception, pas d’un simple affichage {/* #critical-results-are-acknowledged-not-just-shown */}

*« Un résultat critique qui n’a été qu’affiché n’a pas été communiqué. »* Accuser réception dans `/clinician/critical-results` enregistre qui l’a vu et quand, et c’est cet enregistrement qui dit au laboratoire que le résultat est parvenu à une personne. Lire un résultat et en accuser réception sont deux actes différents. Les résultats dont vous avez accusé réception restent visibles pendant sept jours.

Si la page ne se charge pas, elle le dit et n’affiche pas une file vide : le laboratoire transmet aussi les résultats critiques par téléphone.

## Ce que peut voir un clinicien {/* #what-a-clinician-can-see */}

Seulement les dossiers où il intervient : les demandes passées par lui ou par son cabinet. Tout le reste répond *« Vous n’avez pas à lire ce dossier. »* Les résultats rectifiés montrent les deux valeurs : celle que vous aviez et celle qui l’a remplacée.

**À lire aussi :** [Vérification et diffusion des résultats](./result-review-and-release.md) · [Portail patient](./patient-portal.md)
