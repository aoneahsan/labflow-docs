---
sidebar_position: 3
slug: /getting-started/finding-your-way-around
title: Se repérer
description: "Se repérer dans LabFlow : le menu construit pour votre rôle, le tiroir sur téléphone, les neuf réglages d’apparence, les parcours et les adresses des écrans."
keywords:
  - navigation dans LabFlow
  - interface de LabFlow
  - réglage du thème LabFlow
  - écrans de LabFlow
image: /img/labflow-social-card.png
---

# Se repérer

Une fois connecté, LabFlow est un seul cadre : un menu à gauche, une barre en haut et la page.

## Le menu {/* #the-navigation-rail */}

Le menu est **construit pour votre rôle**. Un technicien voit les groupes de la paillasse, de la qualité et des références ; un agent d’accueil voit l’accueil ; un responsable de laboratoire voit la vue d’ensemble, les opérations, le laboratoire et l’interopérabilité ; un responsable qualité voit la qualité, la conformité et les procédures ; un agent de facturation voit la facturation et le stock ; un propriétaire de laboratoire voit Mon laboratoire, Demandes et Compte. Les patients et les cliniciens ont chacun leur cadre, le [portail patient](../user-guide/patient-portal.md) et le [portail clinicien](../user-guide/clinician-portal.md), et les administrateurs de la plateforme ont [la plateforme](../user-guide/platform-administration.md).

**Il ne montre que les entrées que cette personne peut réellement ouvrir.** Un groupe dont toutes les entrées sont masquées n’est pas affiché du tout, au lieu de rester comme un titre vide. Une entrée d’un module qu’un administrateur de la plateforme a désactivé est masquée aussi, et son adresse est refusée.

Chaque écran a aussi une adresse, que le [guide d’utilisation](../user-guide/overview.md) nomme : une page absente de votre menu peut donc être liée directement, et l’accès est de toute façon vérifié à l’ouverture.

En dessous de 1024 px, le menu est remplacé par un bouton qui ouvre un tiroir avec les mêmes entrées. C’est la même application à toutes les largeurs, pas une version réduite.

## La barre du haut {/* #the-top-bar */}

La barre du haut contient la recherche du laboratoire, le réglage du thème et le menu de votre compte, où vous vous déconnectez.

**La zone de recherche** trouve les patients par nom ou par numéro de dossier médical, les prélèvements par numéro de prélèvement et les demandes par numéro, dans votre laboratoire uniquement. Tapez trois caractères ; la liste sous la zone montre jusqu’à cinq éléments de chaque type. Les flèches la parcourent et Entrée ouvre la fiche en surbrillance. Ce que vous tapez n’est jamais placé dans la barre d’adresse. La page Patients cherche dans tout le registre.

## Le réglage du thème {/* #the-theme-control */}

Un seul bouton, un seul panneau, **neuf axes** : clair et sombre, couleurs, arrondi des coins, densité, taille du texte, police, style des surfaces, mouvement et son. Le pointeur est toujours celui de votre navigateur. Chaque axe est appliqué avant le premier affichage : le mauvais thème n’apparaît donc jamais un instant, et votre choix est retenu sur votre appareil.

Il est disponible connecté ou non.

## Parcours des pages {/* #page-tours */}

Juste avant le réglage du thème se trouve **Découvrir cette page**, le même bouton au même endroit sur toutes les pages qui ont un parcours. Voyez [Parcours des pages et Comment LabFlow fonctionne](./tours-and-walkthrough.md).

## Fil d’Ariane et liens entre les fiches {/* #breadcrumbs-and-record-links */}

Les fiches renvoient les unes aux autres au lieu de vous obliger à naviguer. Un résultat nomme son patient ; une demande nomme le patient pour qui elle a été passée ; un prélèvement nomme la demande dont il vient. Suivre ces liens est généralement plus rapide que n’importe quel menu.

## Ce qui voyage dans une adresse, et ce qui n’y voyage pas {/* #what-travels-in-a-url-and-what-does-not */}

**Aucun nom, e-mail ou matricule n’apparaît jamais dans une adresse de LabFlow.** Une personne y est désignée par une référence imprimable (`u-1001`), et par rien qui l’identifie.

La recherche de patients est l’exception voulue : la zone de recherche écrit ce que vous avez tapé dans `?q=`, pour qu’une recherche puisse être partagée, mise en favori et rouverte. C’est une décision prise en connaissant son coût ; voyez [architecture](../architecture/overview.md) pour ce qui en découle.

Si vous préférez qu’on vous montre, [suivez le parcours d’une page](./tours-and-walkthrough.md). Une fois à l’aise, le [guide d’utilisation](../user-guide/overview.md) a une page pour chaque partie, et les choix qui valent pour tout le laboratoire sont dans les [paramètres](../user-guide/settings.md).
