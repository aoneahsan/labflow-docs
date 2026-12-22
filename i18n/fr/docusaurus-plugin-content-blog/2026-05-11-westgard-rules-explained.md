---
slug: westgard-rules-explained
title: Les règles de Westgard du contrôle qualité, expliquées
authors: [labflow-team]
topics: [quality-control, lims, healthcare]
description: "Les six règles de base de Westgard, de 1-2s à 10-x : ce que chacune détecte, comment les combiner, pourquoi 1-2s avertit sans rejeter, et lire une carte."
keywords:
  - règles de Westgard
  - règle 1-3s
  - règle 2-2s
  - règle R-4s
  - règle 4-1s
  - règle 10-x
  - carte de Levey-Jennings
  - règles multiples de contrôle qualité
  - contrôle qualité au laboratoire
---

**Les règles de Westgard sont les motifs statistiques avec lesquels un laboratoire clinique décide si une série de contrôle qualité est maîtrisée ou hors limites.** Publiées pour la première fois par James Westgard dans *Clinical Chemistry* en 1981, les six règles de base (`1-2s`, `1-3s`, `2-2s`, `R-4s`, `4-1s`, `10-x`) se combinent en jeux de règles qui repèrent les erreurs analytiques aléatoires et systématiques avec un faible taux de faux rejets. Cet article sert de référence : la condition exacte de chaque règle, son interprétation clinique, pourquoi `1-2s` est un avertissement et non un rejet, le jeu de règles de référence, et comment lire une carte de Levey-Jennings qui réunit le tout. Il se lit seul, sans lien avec un produit.

:::note[Ceci est une introduction]
Cet article explique les règles de Westgard en général. La façon dont LabFlow les applique (une violation bloque la diffusion des résultats de patients de la série) est décrite dans [le contrôle qualité](/docs/user-guide/quality-control).
:::

{/* truncate */}

---

## D’abord, le vocabulaire {/* #the-vocabulary-first */}

Une mesure de contrôle est une seule lecture d’un matériau de contrôle, une substance fabriquée dont on connaît la concentration cible. Le laboratoire passe le contrôle dans son automate comme un échantillon de patient, porte la valeur mesurée sur une carte de Levey-Jennings et vérifie les règles. Le vocabulaire :

| Terme | Signification |
|---|---|
| **Matériau de contrôle** | Un liquide acheté (ou lyophilisé) avec une concentration cible connue d’un paramètre (par exemple, du glucose à 60 mg/dL) |
| **Niveau de contrôle** | Un contrôle précis à une concentration précise. Un laboratoire passe en général deux ou trois niveaux par paramètre (bas, normal, haut) |
| **Lot de contrôle** | Un lot de fabrication d’un matériau de contrôle, avec son numéro, sa date de péremption et la moyenne et l’écart-type établis par le fabricant |
| **Moyenne** | La valeur moyenne mesurée pour ce lot sur cet automate, sur de nombreuses séries de contrôle |
| **Écart-type (ET)** | Une mesure de la dispersion des valeurs autour de la moyenne |
| **Score z** | `(measured − mean) / SD` : à combien d’écarts-types de la moyenne se trouve la mesure actuelle |
| **Maîtrisé** | La série de contrôle est dans ce qu’on attend statistiquement ; les comptes rendus des patients continuent |
| **Hors limites** | La série de contrôle enfreint une règle de rejet ; les comptes rendus des patients sont bloqués jusqu’à une action corrective |
| **Carte de Levey-Jennings** | Un nuage de points dans le temps des mesures de contrôle, avec des lignes horizontales à ±1 ET, ±2 ET, ±3 ET |

La moyenne et l’écart-type viennent de l’une de deux sources. Le fabricant fournit une valeur titrée avec chaque lot (la moyenne de nombreux laboratoires) ; le laboratoire calcule aussi sa propre moyenne et son propre écart-type après 20 mesures sur place. Les valeurs du laboratoire sont en général plus resserrées que celles du fabricant ; le laboratoire les utilise dès qu’il les a.

---

## Les six règles de base {/* #the-six-base-rules */}

Le nom de chaque règle dit ce qui la déclenche : combien de mesures consécutives, à combien d’écarts-types de la moyenne, de quel côté.

### 1-2s : l’avertissement, pas le rejet {/* #1-2s--the-warning-not-the-rejection */}

**Déclenchement :** 1 mesure est à plus de 2 ET de la moyenne (d’un côté ou de l’autre).

**Verdict :** avertissement. Ce n’est pas une règle de rejet à elle seule.

**Pourquoi un avertissement :** environ 5 % des mesures maîtrisées tombent par hasard hors de ±2 ET (l’aire d’une loi normale au-delà de ±2 ET est d’environ 4,55 %). Traiter chaque 1-2s comme un rejet donne 5 % de faux rejets, bien trop pour le travail courant. L’article de Westgard de 1981 mettait précisément en garde contre l’usage de 1-2s seule.

**Comment s’en servir :** utilisez 1-2s comme le **déclencheur** qui fait évaluer les règles plus strictes. Si `1-2s` se déclenche sur une mesure, le système évalue `1-3s`, `2-2s`, `R-4s`, `4-1s` et `10-x` dans l’ordre. Si aucune ne se déclenche, la série est maîtrisée, avec un avertissement 1-2s enregistré. Si l’une d’elles se déclenche, la série est hors limites.

### 1-3s : repérer l’erreur aléatoire {/* #1-3s--the-random-error-catcher */}

**Déclenchement :** 1 mesure est à plus de 3 ET de la moyenne (d’un côté ou de l’autre).

**Verdict :** rejet.

**Interprétation clinique :** une mesure à plus de 3 ET a une probabilité naturelle d’environ 0,27 % (l’aire d’une loi normale au-delà de ±3 ET, des deux côtés réunis). Un 1-3s sur une série réellement maîtrisée est rare ; il signale en général une seule erreur aléatoire : un échantillon mal manipulé, une erreur de pipetage, un incident isolé de l’automate. Regardez le dernier entretien ou le dernier changement d’opérateur, et repassez le contrôle.

### 2-2s : repérer le décalage systématique {/* #2-2s--the-systematic-shift-catcher */}

**Déclenchement :** 2 mesures consécutives (sur le même niveau ou à travers les séries du laboratoire, voir plus bas) sont à plus de 2 ET de la moyenne, **du même côté**.

**Verdict :** rejet.

**Interprétation clinique :** deux mesures consécutives à plus de 2 ET du même côté arrivent rarement par hasard (probabilité d’environ 0,1 %). Cela signale en général un décalage systématique : un nouveau lot de réactif à recalibrer, un étalonnage qui a dérivé, une température anormale dans l’automate. Le remède est un nouvel étalonnage ou un changement de lot, puis un nouveau contrôle.

La condition « du même côté » est essentielle. Deux mesures à +2,1 ET et −2,1 ET ne déclenchent pas 2-2s ; elles déclencheraient plutôt R-4s (une imprécision aléatoire accrue). C’est la constance du sens qui fait de 2-2s un signal systématique.

### R-4s : repérer l’imprécision aléatoire {/* #r-4s--the-random-imprecision-catcher */}

**Déclenchement :** dans la même série de contrôle (ou entre séries consécutives sur le même automate et le même paramètre), 2 mesures diffèrent de plus de 4 ET, l’une au-dessus de +2 ET et l’autre en dessous de −2 ET.

**Verdict :** rejet.

**Interprétation clinique :** une erreur aléatoire accrue ; l’automate est devenu imprécis. Causes courantes : une pipette qui se bloque, un réactif en partie périmé, une aiguille de prélèvement contaminée. Le remède est une intervention sur le matériel (nettoyer, remplacer, étalonner), puis un nouveau contrôle.

### 4-1s : repérer le petit décalage systématique {/* #4-1s--the-smaller-systematic-shift-catcher */}

**Déclenchement :** 4 mesures consécutives sont à plus de 1 ET de la moyenne, **du même côté**.

**Verdict :** rejet.

**Interprétation clinique :** comme 2-2s, mais avec des écarts plus petits et un motif plus long. Un décalage systématique persistant mais léger, souvent un étalonnage ou un changement de lot repéré avant qu’il ne devienne un 2-2s. Même remède que pour 2-2s.

### 10-x : repérer la dérive longue {/* #10-x--the-long-drift-catcher */}

**Déclenchement :** 10 mesures consécutives sont du même côté de la moyenne (quelle que soit leur distance à celle-ci).

**Verdict :** rejet.

**Interprétation clinique :** une dérive systématique de longue durée ; l’automate s’est lentement éloigné de sa cible. Cause courante : la lente dégradation d’un réactif (un flacon ouvert depuis trop longtemps), un étalonnage qui glisse peu à peu, une température qui évolue. Le remède est un nouvel étalonnage, puis un nouveau contrôle. 10-x est sensible à de légères dérives que les autres règles manquent.

Certains laboratoires utilisent 8-x ou 12-x au lieu de 10-x ; le nombre exact est un réglage dans la plupart des LIMS. Le principe est le même.

---

## Le jeu de règles de référence {/* #the-canonical-multi-rule-set */}

La recommandation de référence de Westgard, encore la plus utilisée en 2026 :

> **`1-2s` comme avertissement → si elle se déclenche, évaluer `1-3s` / `2-2s` / `R-4s` / `4-1s` / `10-x` dans l’ordre. Rejeter à la première qui se déclenche. Si aucune, série maîtrisée avec un avertissement 1-2s enregistré.**

L’ordre d’évaluation compte. La règle la plus stricte (`1-3s`) passe en premier ; la plus sensible aux petites dérives (`10-x`) passe en dernier. Un 1-3s sur la mesure actuelle est un rejet, que 4-1s se déclenche aussi ou non : le système s’arrête à la première règle déclenchée.

En schéma (les étiquettes restent en anglais) :

```text
new measurement
  ↓
| is 1-2s tripped? |
  ↓ no             ↓ yes
 in-control       check 1-3s
                  ↓ no
                  check 2-2s
                  ↓ no
                  check R-4s
                  ↓ no
                  check 4-1s
                  ↓ no
                  check 10-x
                  ↓ no
                  in-control with 1-2s warning logged
```

Les règles qui demandent plus d’une mesure (`2-2s`, `R-4s`, `4-1s`, `10-x`) prennent la série actuelle et les N−1 dernières séries maîtrisées sur **le même paramètre, le même automate et le même niveau**. « Le même automate » compte dans un laboratoire qui en a plusieurs : une tendance 10-x sur le Cobas-A ne doit pas bloquer les comptes rendus du Cobas-B, car les automates sont indépendants.

---

## Lire une carte de Levey-Jennings {/* #how-to-read-a-levey-jennings-chart */}

Une carte de Levey-Jennings (LJ) porte dans le temps les mesures de contrôle d’un seul paramètre à un seul niveau. L’axe horizontal est le numéro de série ou l’heure ; l’axe vertical, la valeur mesurée. Des lignes horizontales marquent les écarts-types :

```
       value
         |
  +3 SD ─┼───────────────────────  reject band (1-3s)
         |
  +2 SD ─┼───────────────────────  warning band (1-2s)
         |
  +1 SD ─┼───────────────────────
         |
   mean  ┼━━━━━━━━━━━━━━━━━━━━━━━  target
         |
  -1 SD ─┼───────────────────────
         |
  -2 SD ─┼───────────────────────  warning band (1-2s)
         |
  -3 SD ─┼───────────────────────  reject band (1-3s)
         |
         └───────────────────────────────────── time / run
```

Chaque mesure de contrôle est un point sur la carte. Les motifs à repérer :

- **Un seul point au-dessus de +3 ET ou en dessous de −3 ET** : rejet 1-3s.
- **Deux points consécutifs au-dessus de +2 ET (ou en dessous de −2 ET)** : rejet 2-2s.
- **Un point au-dessus de +2 ET et le suivant en dessous de −2 ET** : rejet R-4s.
- **Quatre points consécutifs au-dessus de +1 ET (ou en dessous de −1 ET)** : rejet 4-1s.
- **Dix points consécutifs tous au-dessus de la moyenne (ou tous en dessous)** : rejet 10-x.
- **Une montée ou une descente lente et régulière** : une dérive ; 10-x finira par la repérer, mais un œil humain la voit plus tôt.

Une bonne carte marque aussi les changements de lot (des traits verticaux en pointillé), car chaque nouveau lot remet à zéro la moyenne et l’écart-type du laboratoire, et elle affiche le code de la règle enfreinte pour chaque point au lieu de seulement le colorer.

---

## Que se passe-t-il quand une règle se déclenche {/* #what-happens-when-a-rule-trips */}

Quand une règle rejette, la série de contrôle est marquée hors limites et le système bloque les comptes rendus des patients pour ce paramètre et cet automate, jusqu’à ce que le laboratoire en prenne acte et agisse. Les actions possibles :

| Action | Quand l’employer |
|---|---|
| **Étalonner et repasser le contrôle** | L’étalonnage de l’automate a dérivé ; étalonnez et repassez le contrôle |
| **Nouveau lot de réactif** | Le réactif est en cause (par exemple un 2-2s après un changement de lot) : changez de lot et repassez le contrôle |
| **Erreur d’opérateur : repasser** | Un cas isolé évident (une erreur de pipetage) : repassez avec attention |
| **Panne de l’automate : appeler l’assistance** | Un problème matériel ; l’automate a besoin d’un technicien |
| **Dérogation (avec un motif clinique écrit)** | Un responsable du laboratoire lève le blocage pour un motif écrit ; la dérogation est inscrite dans l’audit et figure en note sur les comptes rendus concernés |

Les comptes rendus se débloquent automatiquement quand le contrôle suivant est maîtrisé. Une dérogation appartient à une personne nommée qui a l’autorité pour la faire, et la ligne d’audit porte ce nom et le motif.

---

## Au-delà des six règles de base {/* #beyond-the-six-base-rules */}

Les six règles de base forment le jeu de référence. Des extensions existent pour des cas particuliers :

| Extension | Déclenchement | Usage |
|---|---|---|
| `2-3s` | 2 consécutives >3 ET du même côté | Version plus stricte de 2-2s pour des méthodes très maîtrisées |
| `3-1s` | 3 consécutives >1 ET du même côté | Version plus serrée de 4-1s pour des suites plus courtes |
| `7-T` | 7 consécutives qui évoluent dans le même sens | Repère une dérive progressive plus tôt que 10-x |
| `6-1s` | 6 consécutives >1 ET du même côté | Intermédiaire entre 4-1s et 10-x |

La plupart des LIMS modernes les proposent comme combinaisons réglables pour chaque paramètre. Le réglage livré est en général le jeu de référence de Westgard ; les règles sur mesure s’activent au choix.

---

## La métrique sigma : le complément moderne {/* #sigma-metrics--the-modern-complement */}

La métrique sigma chiffre la performance analytique d’une méthode par une « valeur sigma » : en gros, combien d’écarts-types de tolérance tiennent entre le biais de la méthode et son erreur admise. La formule :

```
sigma = (TEa - |bias|) / CV
```

où TEa est l’erreur totale admise (souvent tirée des limites CLIA), `|bias|` le biais systématique absolu de la méthode par rapport à une référence, et CV le coefficient de variation (ET / moyenne × 100).

Une méthode à **sigma ≥ 6** est « de classe mondiale » : presque n’importe quel jeu de règles repérera les erreurs avant qu’elles n’atteignent les patients. Une méthode à **sigma ≤ 3** est fragile et a besoin du jeu le plus strict possible, ne serait-ce que pour rester sûre. L’équipe de Westgard a publié des tableaux (« Westgard Sigma Rules ») qui indiquent quelle combinaison employer selon la valeur sigma :

| Sigma | Jeu de règles conseillé |
|---|---|
| ≥ 6 | 1-3s seule (très simple) |
| 5 | 1-3s + 2-2s + R-4s |
| 4 | 1-3s + 2-2s + R-4s + 4-1s |
| ≤ 3 | Le jeu de référence complet 1-2s/1-3s/2-2s/R-4s/4-1s/10-x |

La métrique sigma n’intervient pas dans l’évaluation des règles ; c’est un élément de preuve pour les revues de performance et une aide au choix du jeu de règles. Un laboratoire la suit pour chaque paramètre et la revoit chaque trimestre.

---

## Questions fréquentes {/* #frequently-asked-questions */}

### Pourquoi 1-2s n’est-elle pas une règle de rejet ? {/* #why-isnt-1-2s-a-rejection-rule */}

Parce qu’environ 5 % des séries maîtrisées déclenchent 1-2s par hasard (l’aire d’une loi normale au-delà de ±2 ET). Traiter chaque 1-2s comme un rejet donne 5 % de faux rejets, bien trop pour un travail clinique courant. L’article de Westgard de 1981 mettait précisément en garde contre cela. Utilisez 1-2s comme le déclencheur qui fait évaluer les règles plus strictes.

### Combien de mesures sur place faut-il avant de passer de la moyenne et de l’écart-type du fabricant à ceux du laboratoire ? {/* #how-many-in-house-measurements-do-i-need-before-i-can-switch-from-manufacturers-mean--sd-to-in-house */}

Vingt est la réponse de référence : vingt mesures sur place, pour le même niveau, le même lot et le même automate, stabilisent assez la moyenne et l’écart-type du laboratoire pour s’en servir. Certains laboratoires en font 25 à 30 pour les paramètres très variables ; descendre à 15 se fait parfois, mais donne des statistiques plus bruitées. La plupart des LIMS modernes fixent 20 par défaut et laissent le laboratoire changer ce nombre pour chaque paramètre.

### Comment cela marche-t-il dans un laboratoire à plusieurs automates ? {/* #how-does-this-work-in-a-multi-instrument-lab */}

Le contrôle qualité se suit par paramètre, automate, niveau et lot. Un laboratoire qui a deux automates Cobas pour la même analyse contrôle chacun séparément ; l’évaluation des règles respecte la frontière entre eux, si bien qu’une tendance 10-x sur le Cobas-A ne bloque pas les comptes rendus du Cobas-B. C’est la pratique de référence ; un LIMS qui mélange les contrôles de plusieurs automates a un défaut.

### Quelle différence entre les règles de Westgard et celles du CLSI ? {/* #whats-the-difference-between-westgard-and-clsi-rules */}

Elles répondent à des questions différentes. Les règles de Westgard disent quand rejeter une série. Les documents du CLSI disent comment organiser le contrôle qualité autour de règles comme celles-ci : C24 traite du contrôle qualité statistique des procédures de mesure quantitatives, et EP23 du contrôle qualité du laboratoire fondé sur la gestion des risques. Un laboratoire qui prépare son accréditation (CAP, CLIA, ISO 15189) a en général besoin des deux : un plan qui dit à quelle fréquence il passe des contrôles et ce qu’il consigne, et les règles qu’il applique à chaque série.

### Peut-on appliquer les règles de Westgard à des analyses qualitatives (positif ou négatif) ? {/* #can-i-run-westgard-rules-on-qualitative-tests-positive--negative-results */}

Pas directement : elles sont conçues pour des mesures quantitatives qui suivent à peu près une loi normale. Les analyses qualitatives ont un autre schéma : en général, un contrôle positif et un contrôle négatif passent avec chaque lot, et le verdict est binaire (le contrôle positif est-il sorti positif, et le négatif, négatif ?).

### Quel est le taux de faux rejets du jeu de référence ? {/* #whats-the-false-rejection-rate-of-the-canonical-multi-rule-set */}

Plus élevé que celui de n’importe laquelle de ses règles prise seule. 1-3s seule rejette à tort environ 0,27 % des mesures maîtrisées : le jeu complet ne peut donc pas faire moins, et chaque règle et chaque niveau de contrôle ajoutés l’augmentent un peu. Il reste très en dessous des 5 % environ que donne un rejet sur 1-2s seule, et c’est la raison d’être de ce jeu. Votre propre taux dépend du nombre de niveaux que vous passez et des règles que vous activez.

### Dois-je apprendre les règles, ou le LIMS s’en charge-t-il ? {/* #do-i-need-to-learn-the-rules-myself-or-does-the-lims-handle-them */}

Un LIMS qui fait du contrôle qualité évalue les règles et affiche sur la série le code de celle qui est enfreinte ; le responsable du laboratoire doit comprendre ce que veut dire chaque rejet pour choisir la bonne action corrective. Savoir que « 1-3s signale en général une erreur aléatoire → regarder l’opérateur ou le dernier entretien », c’est ce qu’apporte le responsable. (LabFlow évalue les six règles de base sur chaque série de contrôle et retient les résultats de patients d’une série qui en enfreint une : voyez [le contrôle qualité](/docs/user-guide/quality-control).)

### Les règles de Westgard servent-elles en dehors de la biochimie clinique ? {/* #are-westgard-rules-used-outside-clinical-chemistry */}

Oui : les mêmes règles valent pour tout contrôle qualité quantitatif, y compris l’hématologie, l’immunoanalyse, le diagnostic moléculaire, les analyses d’environnement et la sécurité des aliments. La décision « maîtrisé ou hors limites » ne dépend pas de la méthode, et les règles non plus. Les valeurs de référence (moyenne, écart-type) sont propres à chaque méthode ; la logique des règles est universelle.

---

## Pour aller plus loin {/* #where-to-read-more */}

- [Le contrôle qualité de LabFlow](/docs/user-guide/quality-control), et [ce que LabFlow n’a pas construit](/docs/roadmap).
- L’article original de Westgard : J.O. Westgard, P.L. Barry, M.R. Hunt, T. Groth, « A Multi-Rule Shewhart Chart for Quality Control in Clinical Chemistry », *Clinical Chemistry* 1981.
- CLSI C24 (contrôle qualité statistique des procédures de mesure quantitatives) et CLSI EP23 (contrôle qualité du laboratoire fondé sur la gestion des risques).
- Westgard.com : le site de référence de la famille, avec des exemples détaillés et d’autres combinaisons de règles.

---

**À propos de LabFlow** : écrit par l’équipe LabFlow. Joignez l’équipe à `aoneahsan@gmail.com` ; voyez [À propos de LabFlow](/docs/author).

Les règles ne sont qu’une partie de la vie d’un laboratoire. [Ce qu’est un LIMS](/blog/what-is-a-lims) montre où elles se placent.
