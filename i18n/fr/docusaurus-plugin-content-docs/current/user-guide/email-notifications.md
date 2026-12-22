---
slug: /user-guide/email-notifications
title: Notifications par e-mail
description: Les événements pour lesquels LabFlow envoie un e-mail, qui reçoit chacun, et pourquoi aucun ne porte un résultat, un nom d’analyse ou le nom d’un patient.
keywords:
  - notifications par e-mail d’un LIMS
  - e-mail de résultat prêt
  - notification d’un résultat critique
  - confidentialité des notifications aux patients
image: /img/labflow-social-card.png
---

# Notifications par e-mail

LabFlow n’envoie que des **e-mails de service** : un message parce qu’il s’est passé quelque chose qui vous concerne. Il n’y a pas d’envois commerciaux.

:::note[Un e-mail est un avis ; l’application fait foi]
Tous les e-mails ont la même présentation à la marque, avec une version en texte brut. Tout ce qu’un e-mail mentionne se trouve aussi dans l’application : prenez donc l’e-mail comme un avis et l’application comme la référence.
:::

## Aucun contenu clinique dans un e-mail {/* #no-clinical-content-in-an-email */}

**Un e-mail ne porte jamais un résultat, une valeur, un nom d’analyse ou le nom d’un patient.** Il dit que quelque chose attend et vous invite à vous connecter :

- Pour un patient, *« Un compte rendu est prêt »* invite à **se connecter pour le lire**.
- Pour le personnel, *« Un résultat critique est vérifié »* suit la même règle : ni patient, ni analyse, ni valeur.
- *« Une demande a été passée pour votre patient »* ne nomme pas le patient.

Deux e-mails qu’envoyait une ancienne version du produit ont disparu pour la même raison : **aucun code de double authentification n’est envoyé par e-mail** (elle passe par une application d’authentification), et **LabFlow n’envoie jamais le lien d’un compte rendu** à une adresse saisie par quelqu’un ; un patient partage un compte rendu avec le [lien vers un seul compte rendu](./patient-portal.md#sharing-and-stopping-it).

## Ce qui est envoyé par e-mail {/* #what-is-emailed */}

| Groupe | E-mails |
|---|---|
| **Compte et accès** | Invitation du personnel · Invitation au portail patient · Invitation d’un clinicien · Alerte de sécurité pour un nouvel appareil · Alerte de sécurité quand la double authentification change |
| **Décisions d’examen** | Vérification d’identité approuvée, à compléter ou rejetée · Candidature d’un laboratoire approuvée ou rejetée |
| **Contact et demandes sur les données** | Un message de contact ou une demande sur les données qui arrive chez LabFlow · Confirmation à la personne qui a fait la demande · La réponse : prise en compte, exécutée ou retirée |
| **Patients** | Un compte rendu est prêt · Une facture attend · Un laboratoire demande un avis · Une visite est confirmée, déplacée ou annulée |
| **Avis au personnel** | Un résultat critique est vérifié · Une série de contrôle est rejetée · Un prélèvement est rejeté à la réception · Une facture dépasse 30 jours · Un compte rendu que vous avez signé est rectifié |
| **Cliniciens** | Une demande a été passée pour votre patient. Désactivé tant que vous ne l’activez pas dans **Vos coordonnées → E-mails** |
| **Avis de la plateforme** | Les conditions ou la politique de confidentialité changent · Les limites des formules commencent à s’appliquer |

Il n’y a **pas d’e-mail de bienvenue** : chaque compte commence par une invitation ou une candidature approuvée, et les deux font déjà l’objet d’un e-mail.

## Demandes d’avis {/* #feedback-requests */}

L’e-mail de demande d’avis part vers l’adresse du compte du patient sur le portail. Le lien ouvre `/feedback/:token`, qui ne connecte personne et ne montre aucun résultat. Voyez [Votre avis après une visite](./patient-portal.md#feedback-after-a-visit).

**À lire aussi :** [Portail patient](./patient-portal.md) · [Paramètres](./settings.md)
