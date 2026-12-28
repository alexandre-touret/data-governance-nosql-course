---
layout: section
---

# Enjeux de la donnée en entreprise

---
layout: image-right
image: /construction-project-monitoring.webp
---

## Pourquoi la donnée est-elle stratégique pour les entreprises ?

- Décider (pilotage, prévision)
- Optimiser (processus, coûts, maintenance)
- Créer de nouveaux services (information voyageurs en temps réel)
- Alimenter l'IA et l'analyse prédictive

---

## Quels types de données sont collectés et utilisés par les entreprises ?

<br/>

- **Données métier** : lignes, horaires, tarifs, abonnements
- **Données clients** : identité, titres de transport, historiques de voyages
- **Données financières** : recettes, remboursements, fraude
- **Données opérationnelles** : validations, fréquentation, état des terminaux
- **Données techniques** : logs applicatifs, capteurs, traces des équipements
- **Données de marché** : trafic concurrent, tendances de mobilité

---

## Les enjeux métiers d'un réseau de transport

<br/>

| Enjeu | Exemple |
|---|---|
| Performance | <v-click> Assurer la distribution et gérer les pics de fréquentation </v-click> |
| Revenu | <v-click> Lutter contre la fraude à la validation </v-click> |
| Expérience client | <v-click> Prévision d'affluence et alertes dans l'app </v-click> |
| Risque | <v-click> Fuite de données, amende RGPD </v-click> |
| Maintenance | <v-click> Analyser et prédire les pannes </v-click> |

---



## Exemple avec France Num : un portail pour aider les entreprises à exploiter leurs données[@FranceNum]

### Bénéfices d'une entreprise pilotée par la donnée

- **Levier de compétitivité** : Exploitation des données pour innover, optimiser le modèle d'affaires et consolider l'avantage concurrentiel des PME/ETI.
- **Gouvernance et conformité** : Création de valeur conditionnée au strict respect du RGPD et à l'intégration du *Privacy by design*.
- **Acculturation stratégique** : Appropriation des concepts clés (Big Data, IA/Machine Learning, Open Data, écosystèmes de plateformes) à tous les niveaux de l'organisation.
- **Ressource de référence** : Guide pratique « Tous acteurs des données » (Syntec Numérique & Renaissance numérique) illustrant la transformation via des cas d'industrie 4.0.

Source : [France Num - Guide sur la gestion, le traitement et l'analyse des données](https://www.francenum.gouv.fr/guides-et-conseils/pilotage-de-lentreprise/gestion-traitement-et-analyse-des-donnees/entreprises)

---

### Comparaison entre l'approche traditionnelle et l'entreprise pilotée par la donnée

<br/>

| Dimension | Approche traditionnelle | Entreprise pilotée par la donnée |
| :--- | :--- | :--- |
| **Prise de décision** | Basée sur l'intuition, l'expérience ou des bilans passés. | Basée sur des faits mesurés en temps réel et l'analyse prédictive. |
| **Gestion de la donnée** | *Silotée* par service (fichiers épars, doublons), perçue comme un coût technique. | Centralisée, gouvernée et traitée comme un actif stratégique immatériel. |
| **Conformité (RGPD)** | Subie comme une contrainte administrative *a posteriori*. | Intégrée dès la conception (*Privacy by design*) comme gage de confiance client. |
| **Création de valeur** | Optimisation de l'existant. | Innovation continue, personnalisation et ouverture vers des écosystèmes/plateformes. |


Source : [France Num - Guide sur la gestion, le traitement et l'analyse des données](https://www.francenum.gouv.fr/guides-et-conseils/pilotage-de-lentreprise/gestion-traitement-et-analyse-des-donnees/entreprises)

---

## Deux types de données utilisées par une société de transport : donnée métier / donnée technique

<br/>

| | **Donnée métier** | **Donnée technique** |
|---|---|---|
| **Exemples** | Client, abonnement, paiement, ligne, tarif | Logs applicatifs, métriques, traces, événements capteurs |
| **Porteur** | Un métier | IT |
| **Durée de vie** | Longue | Courte (ex. : rétention de 1 mois et archivage) |
| **Format** | Souvent relationnelle | Souvent semi-structurée ou sous forme de séries temporelles |

Attention : une donnée technique devient métier quand elle est exploitée (ex. : log de validation). Ne pas les opposer de manière rigide.

---
layout: image-right
image: /schema-des-donnees-structuree-vs-non-structurees-zoom.jpg
backgroundSize: contain
---

## Données structurées, semi-structurées, non structurées

<br/>

- **Structurées** : tables (abonnements)
- **Semi-structurées** : JSON (événements de validation), XML
- **Non structurées** : images caméras, PDF, e-mails

Le type de donnée (et son coût) influence le **choix de stockage**

---
layout: two-cols
---

## À quoi veut-on arriver ?

::left::

> **Plus une donnée est propre, mieux c'est**

- Données **fiables** (on peut s'y fier)
- **Accessibles** (trouvables, documentées)
- **Sécurisées** et **conformes**
- **Valorisées** (reporting, analytique, IA)

::right::

## Exemples

- Données fiables : un flux de validation correctement horodaté et géolocalisé
- Données accessibles : un catalogue de données avec métadonnées et dictionnaire de données
- Données sécurisées et conformes : chiffrement des données sensibles, anonymisation des données personnelles
- Données valorisées : un tableau de bord de suivi de fréquentation et d'affluence, un modèle prédictif d'affluence

La qualité des données est un investissement : on investit là où l'usage le justifie. Cela permet de créer de la valeur pour l'entreprise et ses clients en facilitant la création de services.

---

## Quid de l'IA ?

- L'IA amplifie la bonne qualité… **et** la mauvaise qualité
- Biais, données d'entraînement non représentatives
- Traçabilité : d'où viennent les données d'entraînement ?
- Encadrement légal : **AI Act**
- L'IA est aussi un outil pour la gouvernance : classification, détection d'anomalies, catalogage automatique

Exemple de mauvaise qualité : un modèle de prévision d'affluence entraîné sur des données de la période COVID donne des prévisions fausses.

<!-- TODO ajouter analyse des erreurs des valideurs -->

---
layout: image
---

## Cycle de vie de la donnée

![Cycle Vie Donnée](/cycle_vie_donnee.jpeg)

