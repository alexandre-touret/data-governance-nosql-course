---
layout : section
---

# Enjeux de la donnée en entreprise

---
layout : image-right
image: /construction-project-monitoring.webp
--- 

## Pourquoi la donnée est-elle stratégique pour les entreprises ?

- Décider (pilotage, prévision)
- Optimiser (processus, coûts, maintenance)
- Créer de nouveaux services (info voyageurs temps réel)
- Alimenter l'IA et l'analyse prédictive

---

## Les enjeux métiers d'un réseau de transport

| Enjeu | Exemple |
|---|---|
| Performance | <v-click> Assurer la distribution et gérer les pics de fréquentation </v-click>|
| Revenu | <v-click> Lutter contre la fraude à la validation </v-click>|
| Expérience client | <v-click> Prévision d'affluence et alertes dans l'app </v-click>|
| Risque | <v-click> Fuite de données, amende RGPD </v-click>|
| Maintenance | <v-click> Analyser et prédir les pannes </v-click>|

---

## Quels types de données sont collectés et utilisés par les entreprises ?

- **Données métier** : lignes, horaires, tarifs, abonnements
- **Données clients** : identité, titres de transport, historiques de voyages
- **Données financières** : recettes, remboursements, fraude
- **Données opérationnelles** : validations, fréquentation, état des terminaux
- **Données techniques** : logs applicatifs, capteurs, traces des équipements
- **Données de marché** : trafic concurrent, tendances de mobilité

---

## Exemple avec [France Num : un portail pour aider les entreprises à exploiter leurs données](@FranceNum)

### bénéfices d'une entreprise pilotée par la donnée

- **Levier de compétitivité** : Exploitation des données pour innover, optimiser le modèle d'affaires et consolider l'avantage concurrentiel des PME/ETI.
- **Gouvernance & Conformité** : Création de valeur conditionnée au strict respect du RGPD et à l'intégration du privacy by design.
- **Acculturation stratégique** : Appropriation des concepts clés (Big Data, IA/Machine Learning, Open Data, écosystèmes de plateformes) à tous les niveaux de l'organisation.
- **Ressource de référence** : Guide pratique « Tous acteurs des données » (Syntec Numérique & Renaissance numérique) illustrant la transformation via des cas d'industrie 4.0.

Source : [France Num - Guide sur la gestion, le traitement et l'analyse des données](https://www.francenum.gouv.fr/guides-et-conseils/pilotage-de-lentreprise/gestion-traitement-et-analyse-des-donnees/entreprises)

---

### Comparaison entre approche traditionnelle et entreprise pilotée par la donnée

| Dimension | Approche traditionnelle | Entreprise pilotée par la donnée |
| :--- | :--- | :--- |
| **Prise de décision** | Basée sur l'intuition, l'expérience ou des bilans passés. | Basée sur des faits mesurés en temps réel et l'analyse prédictive. |
| **Gestion de la donnée** | _Silotée_ par service (fichiers épars, doublons), perçue comme un coût technique. | Centralisée, gouvernée et traitée comme un actif stratégique immatériel. |
| **Conformité (RGPD)** | Subie comme une contrainte administrative *a posteriori*. | Intégrée dès la conception (*Privacy by design*) comme gage de confiance client. |
| **Création de valeur** | Optimisation de l'existant. | Innovation continue, personnalisation et ouverture vers des écosystèmes/plateformes. |


Source : [France Num - Guide sur la gestion, le traitement et l'analyse des données](https://www.francenum.gouv.fr/guides-et-conseils/pilotage-de-lentreprise/gestion-traitement-et-analyse-des-donnees/entreprises)

---

## Deux types de données utilisées par une société de transport : donnée métier / donnée technique
|| **Donnée métier** | **Donnée technique** |
|---|---|---|
**Exemples**|  Client, abonnement, paiement, ligne, tarif | Logs applicatifs, métriques, traces, événements capteurs |
| **Porteur** | Un métier | IT |
| **Durée de vie** | Longue | Courte (ex. rétention de 1 mois et archivage)|
| **Format** | Souvent relationnelle | Souvent semi-structurée / séries temporelles |

Attention : une donnée technique devient métier quand elle est exploitée (ex. log de validation). Ne pas opposer de manière rigide.

---



## Quid de l'IA ?

## Cycle de vie de la donnée

---


<!--
A trier

Exemple de donnée structurée
https://transport.data.gouv.fr/datasets/fil-bleu-syndicat-des-mobilites-gtfs-gtfs-rt

https://www.francenum.gouv.fr/guides-et-conseils/pilotage-de-lentreprise/gestion-traitement-et-analyse-des-donnees/entreprises


# 1. ENJEUX DE LA DONNÃ‰E (20 min)

## Slide 4 â€” Pourquoi la donnée est-elle stratégique ?
- Décider (pilotage, prévision)
- Optimiser (processus, coÃ»ts, maintenance)
- Créer de nouveaux services (info voyageurs temps réel)
- Alimenter l'IA et l'analyse prédictive

**Visuel** : 4 icÃ´nes autour d'une donnée centrale.
**Notes** : Â« La donnée n'a de valeur que si on lui fait confiance et qu'on peut la retrouver. Â»

## Slide 5 â€” Les enjeux métiers (exemples TransCité)
| Enjeu | Exemple |
|---|---|
| Performance | Ajuster les fréquences selon la fréquentation |
| Revenu | Lutter contre la fraude Ã  la validation |
| Expérience client | Prévision d'affluence dans l'app |
| Risque | Fuite de données de paiement, amende RGPD |
| Maintenance | Prédire les pannes de portiques |

**Visuel** : tableau avec une icÃ´ne par ligne.
**Notes** : Faire trouver aux étudiants les enjeux avant d'afficher la colonne de droite.

## Slide 6 â€” Deux grandes familles : donnée métier / donnée technique
| Donnée métier | Donnée technique |
|---|---|
| Client, abonnement, paiement, ligne, tarif | Logs applicatifs, métriques, traces, événements capteurs |
| Porteur : un métier | Porteur : IT / exploitation |
| Durée de vie longue | Volumétrie élevée, durée courte |
| Souvent relationnelle | Souvent semi-structurée / séries temporelles |

**Visuel** : deux colonnes avec exemples de TransCité.
**Notes** : Une donnée technique devient métier quand elle est exploitée (ex. log de validation â†’ fréquentation). Ne pas opposer de manière rigide.

## Slide 7 â€” Structurée, semi-structurée, non structurée
- **Structurée** : tables (abonnements)
- **Semi-structurée** : JSON (événements de validation), XML
- **Non structurée** : images caméras, PDF, e-mails

â†’ Le type de donnée influence le **choix de stockage** (on y revient en partie 3).

**Visuel** : trois exemples cÃ´te Ã  cÃ´te (table, JSON, photo).

## Slide 8 â€” Ã€ quoi veut-on arriver ?
> **Â« Plus une donnée est propre, mieux c'est Â»**

- Données **fiables** (on peut s'y fier)
- **Accessibles** (trouvables, documentées)
- **Sécurisées** et **conformes**
- **Valorisées** (reporting, analytique, IA)

*Attention Ã  la nuance* : Â« propre Â» ne veut pas dire Â« parfaite Â» â†’ **adaptée Ã  l'usage** (fit for purpose).

**Visuel** : pyramide Fiable â†’ Accessible â†’ Sécurisée â†’ Valorisée.
**Notes** : Un coÃ»t de nettoyage existe : on investit lÃ  oÃ¹ l'usage le justifie.

## Slide 9 â€” Quid de l'IA ?
- L'IA amplifie la qualitéâ€¦ **et** la mauvaise qualité (*garbage in, garbage out*)
- Biais, données d'entraÃ®nement non représentatives
- TraÃ§abilité : d'oÃ¹ viennent les données d'entraÃ®nement ?
- Encadrement légal : **AI Act** (voir partie 2)
- L'IA est aussi un outil pour la gouvernance : classification, détection d'anomalies, catalogage automatique

**Visuel** : schéma Â« données â†’ modèle â†’ décision Â», avec un point d'alerte sur chaque flèche.
**Notes** : Exemple TransCité : un modèle de prévision d'affluence entraÃ®né sur des données de période COVID donne des prévisions fausses.

## Slide 10 â€” Le cycle de vie de la donnée
Collecte â†’ Transformation â†’ Stockage â†’ Exploitation â†’ Archivage â†’ Suppression

| Ã‰tape | Risque principal |
|---|---|
| Collecte | Données incomplètes, collecte excessive |
| Transformation | Altération, erreurs de règles |
| Stockage | Perte, fuite |
| Exploitation | Mauvaise interprétation, accès abusif |
| Archivage | Conservation excessive |
| Suppression | Non-conformité (RGPD : droit Ã  l'effacement) |

**Visuel** : frise horizontale, avec un risque sous chaque étape.
**Notes** : Ce cycle est le **fil conducteur de tout le cours** : on retrouvera chaque étape dans la gouvernance, puis dans les pipelines.
-->