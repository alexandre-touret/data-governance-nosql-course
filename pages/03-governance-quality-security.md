---
layout: section
---

# Gouvernance, qualité et sécurité

---
layout: image-right
image: /gouvernance_donnee_definition.jpeg
backgroundSize: contain
---

## Gouvernance de la donnée : définition

<br/>

> Ensemble de **rôles, processus, règles et outils** garantissant que les données sont fiables, sécurisées, conformes et valorisées.

<br/>

- Ce n'est **pas** seulement un sujet technique : c'est de l'organisation
- Gouvernance et gestion : la gouvernance **décide** et **contrôle**, la gestion **exécute**

---
layout: image-right
image: /raci_1.jpeg
backgroundSize: contain

---

## Qui fait quoi ? Les rôles clés

| **Rôle** | **Responsabilité** |
|---|---|
| **Data Owner** | Responsable métier d'un domaine de données ; décide des accès et de l'usage |
| **Data Steward** | Garant de la qualité, des définitions, de la cohérence au quotidien |
| **Data Engineer** | Construit et opère les pipelines et plateformes |
| **Data Scientist / Analyst** | Exploite et valorise les données |
| **DPO** | Garant de la conformité RGPD |

---

## Exemple d'un transporteur : qui est responsable de quoi ?

<br/>

| **Donnée** | **Data Owner** | **Data Steward** | **Data Engineer** |
|---|---|---|---|
| Abonnements | Direction commerciale | Équipe relation client | Équipe plateforme |
| Paiements | Direction financière | Contrôle de gestion | Équipe paiement |
| Validations | Exploitation réseau | Analyste exploitation | Équipe données |
| Capteurs stations | Maintenance | Référent technique | Équipe IoT |

---
layout: image-right
image: /Data-Governance.png 
backgroundSize: contain
---

## Les processus de gouvernance

<br/>

- Catalogue de données : quoi, qui ?
- Glossaire métier : que signifie « abonné actif » ?
- Référentiel : où est la source de vérité ?
- **_Lineage_** : d'où vient la donnée, par où est-elle passée ?
- Gestion des incidents qualité
- Revues d'accès périodiques

---
layout: image-right
image: /donnee_propre_sale.jpeg
backgroundSize: contain
---

## Qualité : qu'est-ce qu'une donnée _« propre »_ ou _« sale »_ ?

<br/>

| **Propre** | **Sale** |
|---|---|
| Identifiant unique | Doublons |
| Date de naissance cohérente | Valeurs nulles / aberrantes |
| Format respecté | Formats mixtes (`12/03/24`, `2024-03-12`) |
| À jour | Obsolète |

---

## Les dimensions de la qualité

<br/>

| **Dimension** | **Question** | **Exemple transporteur** |
|---|---|---|
| **Complétude** | Manque-t-il des valeurs ? | Validation sans ID de ligne |
| **Exactitude** | Reflète-t-elle la réalité ? | Station mal géolocalisée |
| **Cohérence** | Identique entre systèmes ? | Statut abonnement CRM ≠ paiement |
| **Validité** | Respecte-t-elle le format ? | Code postal sur 3 chiffres |
| **Fraîcheur** | Est-elle à jour ? | Capteur muet depuis 2 jours |
| **Unicité** | Pas de doublons ? | Double badgeage |

---
layout: image-right
image: /rendre_donnee_propre.jpeg
backgroundSize: contain

---


## Comment rend-on une donnée « propre » ?

<br/>

1. **Prévenir** à la source (validation à la saisie, contrats de données)
2. **Mesurer** (règles, indicateurs, seuils)
3. **Corriger** (nettoyage, déduplication, standardisation)
4. **Surveiller** (alertes, observabilité)
5. **Remonter** les incidents au steward

PDCA : _Plan-Do-Check-Act_

---

## Cadre légal : vue d'ensemble

<br/>

| Texte | Idée clé |
|---|---|
| **RGPD**[@RGPD] | Protection des données personnelles |
| **AI Act**[@AIAct] | Encadrement des systèmes d'IA selon le risque |
| **Data Act**[@DataAct] | Accès et partage des données générées par les objets connectés |
| **Souveraineté** | Où sont hébergées les données, quelle juridiction s'applique ? |

---
layout: image-right
image: /personal_data.jpeg
backgroundSize: contain

---

## RGPD : les points clés

<br/>

- Base légale et **consentement**
- **Minimisation** : ne collecter que le nécessaire
- **Limitation de la conservation**
- Droits : accès, rectification, **effacement**, portabilité
- **_Privacy by design_** + **registre des traitements**
- Sanctions : jusqu'à **20 millions d'euros ou 4 % du CA mondial**

<!--
**Notes** : Conséquence technique : savoir **retrouver et supprimer** toutes les données d'une personne dans **tous** les systèmes (y compris sauvegardes, data lake, caches) → c'est l'enjeu de l'Exercice 2 du TD.
-->

---
layout: image-right
image: /pyramide_ia_act.png
backgroundSize: contain

--- 

## AI Act et souveraineté

<br/>

> L'AI Act (ou Règlement européen sur l'intelligence artificielle, Règlement (UE) 2024/1689) est le premier cadre juridique complet au monde qui régule l'intelligence artificielle au sein de l'Union européenne. Inspiré par le RGPD, il vise à garantir que les systèmes d'IA déployés sur le marché européen soient sûrs, transparents, respectueux des droits fondamentaux et proportionnés aux risques.

- Systèmes à haut risque : exigences de qualité des données, documentation, traçabilité, supervision humaine
- **Souveraineté** : cloud hors UE, lois extraterritoriales ; choix d'hébergement, de chiffrement, de clés (BYOK/HYOK)

Exemple : la reconnaissance faciale dans les stations est un cas sensible. L'information voyageurs présente un risque minimal.

<!--

TODO voir si c'est pertinent 

**Notes** : Exemple : la reconnaissance faciale dans les stations est un cas sensible. L'information voyageurs présente un risque minimal.
-->

---

## Contrôle d'accès : RBAC, ABAC, ReBAC, resource scoping

<br/>

| **Modèle** | **Principe** | **Exemple** |
|---|---|---|
| **RBAC** | Accès selon le **rôle** | « Analyste » lit les validations |
| **ABAC** | Accès selon des **attributs** (utilisateur, ressource, contexte) | Un manager accède aux données de **sa** région, en heures ouvrées |
| **ReBAC** | Accès selon les relations entre les utilisateurs et les ressources | Un manager accède aux données de son équipe |
| **Resource scoping** | Limiter le **périmètre** d'une ressource ou d'un jeton | Jeton limité à une collection ou à une ligne |

Principe commun : **moindre privilège**.

<!-- 
**Notes** : RBAC est simple mais explose en nombre de rôles ; ABAC est plus fin mais plus complexe à auditer.
-->

---

## Protéger la donnée : pseudonymisation et tokenisation

<br/>

La protection des données s'opère au repos **ET** lors des transferts (API, fichiers).

| **Technique** | **Principe** | **Réversible ?** | **Exemple** |
|---|---|---|---|
| **Pseudonymisation** | Remplacer l'identifiant par un pseudonyme ; table de correspondance séparée | Oui (avec la clé) | `Alice Martin` → `USR_8f3a` |
| **Tokenisation** | Remplacer la valeur par un jeton ; coffre sécurisé | Oui (via le coffre) | `4970 xxxx` → `TKN_91c2` |
| **Anonymisation** | Irréversible | Non | Agrégats |

Une donnée pseudonymisée **reste personnelle** au sens du RGPD.

---
layout: image
image: /governance_summary.jpeg
backgroundSize: contain
---

