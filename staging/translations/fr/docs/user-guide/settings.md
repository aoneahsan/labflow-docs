---
sidebar_position: 14
slug: /user-guide/settings
title: Paramètres
description: Les paramètres de LabFlow regroupent l’espace de travail, le compte, la sécurité et l’organisation, dont l’attribution des numéros de dossier, les champs personnalisés, les règles de validation et la double authentification.
keywords:
  - paramètres LabFlow
  - paramètres de laboratoire
  - double authentification
  - numéro de dossier patient
  - champs personnalisés
image: /img/labflow-social-card.png
---

# Paramètres

**`/settings`** ouvre la section générale. Les autres sections se trouvent à `/settings/<section>`, et la sécurité possède ses propres sous-sections à `/settings/security/<subsection>`.

Les paramètres utilisent **un même modèle et un même formulaire**, adaptés à chaque section. Le menu latéral, le menu mobile et les routes proviennent du même registre : un lien ne peut donc pas exister dans l’un sans exister dans les autres.

## Les sections

| Groupe | Sections |
|---|---|
| **Espace de travail** | Général · Laboratoire · Champs personnalisés · Règles de validation |
| **Votre compte** | Notifications · Affichage · Clavier · Connexion biométrique |
| **Sécurité** | Sécurité, puis : Double authentification · Mot de passe · Sessions · Clés de sécurité · Alertes |
| **Organisation** | Administration · Abonnement et facturation · Intégrations · Mises à jour |

## Paramètres à connaître

**Général** contient le nom affiché de l’espace de travail, le fuseau horaire, les unités de mesure, le premier jour de la semaine et la page ouverte après la connexion.

**Laboratoire** contient la dénomination légale, le numéro de licence, le préfixe des numéros de prélèvement et son chiffre de contrôle, ainsi que l’acceptation éventuelle de prélèvements provenant d’autres sites.

**Administration** définit qui peut inviter un collègue, le rôle attribué par défaut, la déconnexion pour inactivité et l’autorisation d’exporter en masse les données des patients.

**La double authentification fonctionne.** L’activation d’une application d’authentification ajoute un facteur TOTP au compte, vérifié avant de devenir actif. LabFlow affiche ensuite dix codes de récupération à usage unique, une seule fois. La connexion peut mémoriser un navigateur pendant sept jours si vous le choisissez ; ce navigateur ne dispense jamais de saisir un nouveau code pour signer un compte rendu ou ouvrir une page d’administration. [Le guide de la double authentification](../developers/two-factor.md) décrit les codes et la récupération.

**La rotation obligatoire des mots de passe est désactivée, volontairement.** Elle pousse à choisir un mot de passe plus faible, à lui ajouter un chiffre ou à le noter. Un mot de passe long et un second facteur sont plus utiles qu’une échéance arbitraire.

:::note[Ce que la page de sécurité indique clairement]
La connexion normale à LabFlow passe uniquement par Google. Un mot de passe erroné est donc refusé par Google avant d’atteindre le produit : LabFlow n’a aucun échec de mot de passe à afficher. **Les clés de sécurité ne peuvent pas encore être enregistrées**, et **la liste par appareil n’est pas disponible**. Une session n’est pas un appareil ; la page ne les confond pas.
:::

## Abonnement et facturation, puis Intégrations

**Abonnement et facturation** indique l’offre de cet espace de travail, ses limites et la date de leur changement. Quand les paiements par carte sont activés, le propriétaire du laboratoire achète l’offre Laboratoire unique ou Multisite ici, sur le Web : il saisit sa carte sur la page du prestataire de paiement, jamais dans LabFlow. Un abonnement payant se renouvelle jusqu’à sa résiliation ; la résiliation arrête le renouvellement et conserve l’offre jusqu’à la fin de la période. Quand les paiements sont désactivés, le changement d’offre se règle avec l’équipe LabFlow et est appliqué par un administrateur. L’application mobile affiche l’offre sans formulaire de carte. **Dépasser une limite ne supprime aucune donnée** : les dossiers au-delà du plafond deviennent consultables sans modification, et la page indique lesquels. L’application des limites est désactivée par défaut ([Administration de la plateforme](./platform-administration.md#plans-and-limits)).

**Intégrations** liste les systèmes partenaires avec lesquels l’espace de travail échange des fichiers et les analyseurs dont les résultats sont saisis. *Il n’existe aucun flux en direct* ; la page ne prétend pas être « connectée » ([Interopérabilité](./interoperability.md)).
