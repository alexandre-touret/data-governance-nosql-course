---
layout: section
---

# Gouvernance, qualité et sécurité

---
layout: image-right
image: /gouvernance_donnee_definition.jpeg
backgroundSize: contain
---

## Gouvernance de la donnée : Définition

<br/>

> Ensemble de **rôles, processus, règles et outils** garantissant que les données sont fiables, sécurisées, conformes et valorisées.

- Ce n'est **pas** seulement un sujet technique : c'est de l'organisation
- Gouvernance et gestion : la gouvernance **décide** et **contrôle**, la gestion **exécute**

---
layout: image-right
image: /raci_1.jpeg
backgroundSize: contain

---

## Qui fait quoi ? Les rôles clés

| Rôle | Responsabilité |
|---|---|
| **Data Owner** | Responsable métier d'un domaine de données ; décide des accès et de l'usage |
| **Data Steward** | Garant de la qualité, des définitions, de la cohérence au quotidien |
| **Data Engineer** | Construit et opère les pipelines et plateformes |
| Data Scientist / Analyst | Exploite et valorise |
| DPO | Garant de la conformité RGPD |

---

## Exemple d'un transporteur : qui est responsable de quoi ?

<br/>

| Donnée | Data Owner | Data Steward | Data Engineer |
|---|---|---|---|
| Abonnements | Direction commerciale | Equipe relation client | Equipe plateforme |
| Paiements | Direction financière | Contrôle de gestion | Equipe paiement |
| Validations | Exploitation réseau | Analyste exploitation | Equipe données |
| Capteurs stations | Maintenance | Référent technique | Equipe IoT |

---
layout: image-right
image: /Data-Governance.png 
backgroundSize: contain
---

<br/>

## Les processus de gouvernance

- Catalogue de données : quoi, qui ?
- Glossaire métier : « abonné actif » signifie quoi ?
- Référentiel : Ou est la source de vérité ?
- **Lineage** : d'où vient la donnée, par où est-elle passée ?
- Gestion des incidents qualité
- Revues d'accès périodiques

---
layout: image-right
image: /donnee_propre_sale.jpeg
backgroundSize: contain
---

## Qualité : qu'est-ce qu'une donnée « propre » ou « sale » ?

<br/>

| Propre | Sale |
|---|---|
| Identifiant unique | Doublons |
| Date de naissance cohérente | Valeurs nulles / aberrantes |
| Format respecté | Formats mixtes (`12/03/24`, `2024-03-12`) |
| A jour | Obsolète |

---

## Les dimensions de la qualité
<br/>

| Dimension | Question | Exemple transporteur |
|---|---|---|
| **Complétude** | Manque-t-il des valeurs ? | Validation sans ID de ligne |
| **Exactitude** | Reflète-t-elle la réalité ? | Station mal géolocalisée |
| **Cohérence** | Identique entre systèmes ? | Statut abonnement CRM & paiement |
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

1. **Prévenir** A la source (validation à la saisie, contrats de données)
2. **Mesurer** (règles, indicateurs, seuils)
3. **Corriger** (nettoyage, déduplication, standardisation)
4. **Surveiller** (alertes) & **observabilité**
5. **Remonter** les incidents au steward

PCDA : _Plan-Do-Check-Act_

---

## Cadre légal : vue d'ensemble

<br/>

| Texte | Idée clé |
|---|---|
| **RGPD** | Protection des données personnelles |
| **AI Act**[@AIAct] | Encadrement des systèmes d'IA selon le risque |
| **Data Act** | Accès et partage des données générées par les objets connectés |
| **Souveraineté** | Ou sont hébergées les données, quelle juridiction s'applique |

---

##  RGPD : ce qu'il faut retenir en tant qu'ingénieur
- Base légale et **consentement**
- **Minimisation** : ne collecter que le nécessaire
- **Limitation de conservation**
- Droits : accès, rectification, **effacement**, portabilité
- **Privacy by design** + **registre des traitements**
- Sanctions : jusqu'Ã  **20 million ou 4 % du CA mondial**

<!--
**Notes** : Conséquence technique : savoir **retrouver et supprimer** toutes les données d'une personne dans **tous** les systèmes (y compris sauvegardes, data lake, caches) â†’ c'est l'enjeu de l'Exercice 2 du TD.
-->

---
layout: image-right
image: /pyramide_ia_act.png
--- 
## AI Act et souveraineté
- **AI Act** : approche par niveaux de risque (inacceptable / haut / limité / minimal)
- Systèmes Ã  haut risque : exigences de qualité des données, documentation, traÃ§abilité, supervision humaine
- **Souveraineté** : cloud hors UE, lois extraterritoriales ; choix d'hébergement, de chiffrement, de clés (BYOK/HYOK)



<!--
**Notes** : Exemple : la reconnaissance faciale dans les stations est un cas sensible. L'info voyageurs est de risque minimal.
-->

---

##  Contrôle d'accès : RBAC, ABAC, ReBAC, resource scoping

<br/>

| Modèle | Principe | Exemple |
|---|---|---|
| **RBAC** | Accès selon le **rôle** | « Analyste » lit les validations |
| **ABAC** | Accès selon des **attributs** (utilisateur, ressource, contexte) | Un manager accède aux données de **sa** région, en heures ouvrées |
| **ReBAC** | Accès selon les relations entre les utilisateurs et ressources | Un manager accède aux données |
| **Resource scoping** | Limiter le **périmètre** d'une ressource ou d'un jeton | Jeton limité à une collection ou à une ligne |

Principe commun : **moindre privilège**.

<!-- 
**Notes** : RBAC est simple mais explose en nombre de rôles ; ABAC est plus fin mais plus complexe Ã  auditer.
-->

---

##  Protéger la donnée : pseudonymisation et tokenisation

<br/>

La protection des données se au repos et lors des transferts

| Technique | Principe | Réversible ? | Exemple |
|---|---|---|---|
| **Pseudonymisation** | Remplacer l'identifiant par un pseudonyme ; table de correspondance séparée | Oui (avec la clé) | `Alice Martin`  `USR_8f3a` |
| **Tokenisation** | Remplacer la valeur par un jeton ; coffre sécurisé | Oui (via le coffre) | `4970 xxxx`  `TKN_91c2` |
| Anonymisation | Irréversible | Non | Agrégats |

Une donnée pseudonymisée **reste personnelle** au sens du RGPD.

## Synthèse partie  : la gouvernance dans le cycle de vie
| Etape | Gouvernance associée |
|---|---|
| Collecte | Base légale, minimisation, contrat de données |
| Transformation | Règles qualité, lineage |
| Stockage | Chiffrement, classification, scoping |
| Exploitation | RBAC/ABAC, pseudonymisation |
| Archivage / suppression | Durées de conservation, effacement |














<!--
- Qui fait quoi dans une entreprise ? Data steward, Engineer, DPO

   - Qualité et observabilité

       . Qu'est-ce qu'une donnée « propre » / « sale » ?

       . Comment rend-on une donnée « propre » ?

       parler de référentiel

   - Cadre légal, sécurité

       . RGPD, AI Act, souveraineté

       . RBAC, ABAC

       . Resource scoping

       . Pseudonymisation, tokenisation

---

A trier 


 2. GOUVERNANCE, QUALITE, SECURITE (40 min)

## Slide 11 â€” Gouvernance de la donnée : définition
> Ensemble de **rôles, processus, règles et outils** garantissant que les données sont fiables, sécurisées, conformes et valorisées.

- Ce n'est **pas** seulement un sujet technique : c'est de l'organisation
- Gouvernance â‰  gestion : la gouvernance **décide** et **contrôle**, la gestion **exécute**

**Visuel** : trois cercles : Personnes / Processus / Technologie.

## Slide 12 â€” Qui fait quoi ? Les rôles clés
| Rôle | Responsabilité |
|---|---|
| **Data Owner** | Responsable métier d'un domaine de données ; décide des accès et de l'usage |
| **Data Steward** | Garant de la qualité, des définitions, de la cohérence au quotidien |
| **Data Engineer** | Construit et opère les pipelines et plateformes |
| Data Scientist / Analyst | Exploite et valorise |
| DPO | Garant de la conformité RGPD |

**Visuel** : organigramme avec flèches Â« décide / contrôle / construit / utilise Â».
**Notes** : Insister sur la différence **Owner (décide)** / **Steward (fait vivre)** / **Engineer (outille)**. L'ingénieur n'est pas propriétaire de la donnée qu'il manipule.

## Slide 13 â€” Exemple TransCité : qui est responsable de quoi ?
| Donnée | Owner | Steward | Engineer |
|---|---|---|---|
| Abonnements | Direction commerciale | Equipe relation client | Equipe plateforme |
| Paiements | Direction financière | Contrôle de gestion | Equipe paiement |
| Validations | Exploitation réseau | Analyste exploitation | Equipe données |
| Capteurs stations | Maintenance | Référent technique | Equipe IoT |

**Visuel** : tableau Ã  compléter en live avec la salle.
**Notes** : Prépare la **matrice RACI** du TD.

## Slide 14 â€” Les processus de gouvernance
- Catalogue de données : quoi, oÃ¹, qui ?
- Glossaire métier : Â« abonné actif Â» signifie quoi ?
- **Lineage** : d'oÃ¹ vient la donnée, par oÃ¹ est-elle passée ?
- Gestion des incidents qualité
- Revues d'accès périodiques

**Visuel** : capture d'un catalogue (DataHub, OpenMetadata, Collibraâ€¦).
**Notes** : Exemple de piège : Â« client actif Â» défini différemment par le marketing et la finance.

## Slide 15 â€” Qualité : qu'est-ce qu'une donnée Â« propre Â» ou Â« sale Â» ?
| Propre | Sale |
|---|---|
| Identifiant unique | Doublons |
| Date de naissance cohérente | Valeurs nulles / aberrantes |
| Format respecté | Formats mixtes (`12/03/24`, `2024-03-12`) |
| Ã€ jour | Obsolète |

**Visuel** : mini-tableau de validations avec des erreurs surlignées.
**Notes** : Demander Â« combien d'erreurs voyez-vous ? Â» sur un extrait de validations (zone GPS Ã  0,0 ; heure future ; doublon).

## Slide 16 â€” Les dimensions de la qualité
| Dimension | Question | Exemple TransCité |
|---|---|---|
| Complétude | Manque-t-il des valeurs ? | Validation sans ID de ligne |
| Exactitude | Reflète-t-elle la réalité ? | Station mal géolocalisée |
| Cohérence | Identique entre systèmes ? | Statut abonnement CRM â‰  paiement |
| Validité | Respecte-t-elle le format ? | Code postal sur 3 chiffres |
| Fraîcheur | Est-elle Ã  jour ? | Capteur muet depuis 2 jours |
| Unicité | Pas de doublons ? | Double badgeage |

!!
## Slide 18 â€” Observabilité des données
Surveiller en continu :
- **Volumes** (chute brutale = capteurs en panne)
- **Fraîcheur** (retard d'ingestion)
- **Taux d'erreur / de rejet**
- **Schéma** (colonne ajoutée ou supprimée)
- **Distribution** (dérive des valeurs)

**Visuel** : dashboard avec alerte rouge Â« volume âˆ’60 % vs J-7 Â».
**Notes** : C'est le monitoring applicatif, appliqué aux données.

## Slide 19 â€” Cadre légal : vue d'ensemble
| Texte | Idée clé |
|---|---|
| **RGPD** | Protection des données personnelles |
| **AI Act** | Encadrement des systèmes d'IA selon le risque |
| **Data Act** | Accès et partage des données générées par les objets connectés |
| **Souveraineté** | OÃ¹ sont hébergées les données, quelle juridiction s'applique |

**Visuel** : frise des textes européens.
**Notes** : Ne pas faire un cours de droit : l'objectif est de savoir ce que Ã§a implique pour l'architecture.

## Slide 20 â€” RGPD : ce qu'il faut retenir en tant qu'ingénieur
- Base légale et **consentement**
- **Minimisation** : ne collecter que le nécessaire
- **Limitation de conservation**
- Droits : accès, rectification, **effacement**, portabilité
- **Privacy by design** + **registre des traitements**
- Sanctions : jusqu'Ã  **20 Mâ‚¬ ou 4 % du CA mondial**

**Visuel** : icônes des droits.
**Notes** : Conséquence technique : savoir **retrouver et supprimer** toutes les données d'une personne dans **tous** les systèmes (y compris sauvegardes, data lake, caches) â†’ c'est l'enjeu de l'Exercice 2 du TD.

## Slide 21 â€” AI Act et souveraineté
- **AI Act** : approche par niveaux de risque (inacceptable / haut / limité / minimal)
- Systèmes Ã  haut risque : exigences de qualité des données, documentation, traÃ§abilité, supervision humaine
- **Souveraineté** : cloud hors UE, lois extraterritoriales ; choix d'hébergement, de chiffrement, de clés (BYOK/HYOK)

**Visuel** : pyramide des risques de l'AI Act.
**Notes** : Exemple : la reconnaissance faciale dans les stations est un cas sensible. L'info voyageurs est de risque minimal.

## Slide 22 â€” Contrôle d'accès : RBAC, ABAC, resource scoping
| Modèle | Principe | Exemple |
|---|---|---|
| **RBAC** | Accès selon le **rôle** | Â« Analyste Â» lit les validations |
| **ABAC** | Accès selon des **attributs** (utilisateur, ressource, contexte) | Un manager accède aux données de **sa** région, en heures ouvrées |
| **Resource scoping** | Limiter le **périmètre** d'une ressource ou d'un jeton | Jeton limité Ã  une collection ou Ã  une ligne |

Principe commun : **moindre privilège**.

**Visuel** : matrice rôles Ã— ressources, puis une règle ABAC en pseudo-code.
**Notes** : RBAC est simple mais explose en nombre de rôles ; ABAC est plus fin mais plus complexe Ã  auditer.

## Slide 23 â€” Protéger la donnée : pseudonymisation et tokenisation
| Technique | Principe | Réversible ? | Exemple |
|---|---|---|---|
| **Pseudonymisation** | Remplacer l'identifiant par un pseudonyme ; table de correspondance séparée | Oui (avec la clé) | `Alice Martin` â†’ `USR_8f3a` |
| **Tokenisation** | Remplacer la valeur par un jeton ; coffre sécurisé | Oui (via le coffre) | `4970 xxxx` â†’ `TKN_91c2` |
| Anonymisation | Irréversible | Non | Agrégats |

âš ï¸ Une donnée pseudonymisée **reste personnelle** au sens du RGPD.

**Visuel** : schéma Â« base d'analyse â† pseudonymes | table de correspondance isolée Â».
**Notes** : Autres couches : chiffrement au repos/en transit, masquage dynamique.

## Slide 24 â€” Synthèse partie 2 : la gouvernance dans le cycle de vie
| Etape | Gouvernance associée |
|---|---|
| Collecte | Base légale, minimisation, contrat de données |
| Transformation | Règles qualité, lineage |
| Stockage | Chiffrement, classification, scoping |
| Exploitation | RBAC/ABAC, pseudonymisation |
| Archivage / suppression | Durées de conservation, effacement |

**Visuel** : la frise du cycle de vie (slide 10) enrichie.
**Question de transition** : Â« OÃ¹ stocke-t-on tout cela ? Â» â†’ partie 3.

-->