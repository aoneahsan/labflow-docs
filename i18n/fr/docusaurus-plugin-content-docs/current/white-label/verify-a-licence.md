---
title: Vérifier une licence
description: Comment vérifier une licence LabFlow en marque blanche par sa clé ou par le domaine d’une installation, ce que veut dire chaque réponse et ce qu’elle ne montre jamais.
keywords:
  - vérifier une licence LabFlow
  - contrôle d’une licence en marque blanche
  - vérification d’une clé de licence
image: /img/labflow-social-card.png
last_update:
  date: 2026-12-20
---

# Vérifier une licence

La [page de vérification](https://labflow.aoneahsan.com/verify-license/) contrôle une licence de deux façons. La réponse vient de notre service de licences.

**Par clé.** Saisissez la clé reçue dans l’e-mail de licence. Les clés commencent par `LABFLOW-WL-`.

**Par domaine.** Saisissez l’adresse où répond une installation, par exemple `app.yourlab.com`. Le service lit le fichier de licence à l’adresse `https://<domain>/.well-known/labflow-white-label-license.json` et contrôle la clé qu’il nomme.

## Qui en a besoin en général {/* #who-usually-needs-this */}

**Un patient invité à se connecter à une adresse qu’il ne connaît pas.** Le site d’un laboratoire sous licence porte son propre nom et ses propres couleurs : il ne ressemblera donc pas à LabFlow. Vérifier le domaine vous dit si la licence nomme ce laboratoire. Cela ne dit rien de la qualité de ses analyses ; pour cela, demandez son certificat d’accréditation et vérifiez le numéro auprès de l’organisme qui l’a délivré.

**Un laboratoire à qui un revendeur propose LabFlow.** Demandez la clé avant de signer. Comparez les plateformes et la fin de la période de mises à jour avec ce qu’on vous a dit.

**Un titulaire de licence qui ajoute une seconde adresse.** Un nouveau site sur un nouveau domaine n’est pas couvert tant qu’il n’a pas été ajouté à la licence. Vérifiez-le ici avant de l’imprimer sur [une étiquette ou un compte rendu](../user-guide/labels.md).

## Les réponses {/* #the-answers */}

| Réponse | Signification |
|---|---|
| Valide | La licence est active. |
| Délivrée et en cours de mise en place | Payée, et l’installation n’est pas encore en ligne. |
| Révoquée | La licence n’est plus active. |
| Domaine non couvert | Le domaine sert un fichier de licence, mais cette licence ne le couvre pas. |
| Pas de fichier de licence | Le domaine ne sert aucun fichier de licence LabFlow. |
| Injoignable | Le domaine n’a pas répondu en HTTPS dans les cinq secondes. |

## Ce que montre une réponse, et ce qu’elle ne montre jamais {/* #what-an-answer-shows-and-never-shows */}

Elle montre à qui est la licence, ses domaines, ses plateformes et ses dates. Elle ne montre jamais une adresse e-mail, un numéro de téléphone ou le prix payé, et la vérification ne lit jamais rien à l’intérieur d’une installation.

À titre de comparaison, ce que les patients et le personnel d’un laboratoire voient dans une installation est décidé par [le cloisonnement et la sécurité par ligne](../architecture/tenancy-and-rls.md), et aucune vérification de licence n’y passe.

## Une installation dont la licence n’est pas active {/* #a-deployment-whose-licence-is-not-active */}

Une installation sous licence contrôle sa propre licence une fois au démarrage, puis à chaque réouverture. Si la licence est révoquée, ou si le domaine n’est pas couvert, elle indique que la licence n’est pas active et renvoie ici. Rien n’y est supprimé. Si notre service de licences est injoignable, l’installation continue de fonctionner et vérifie de nouveau au démarrage suivant.
