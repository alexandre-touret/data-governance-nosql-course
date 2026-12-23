---
layout: section
---

# Gouvernance, qualité et sécurité

---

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


 2. GOUVERNANCE, QUALITÃ‰, SÃ‰CURITÃ‰ (40 min)

## Slide 11 â€” Gouvernance de la donnÃ©e : dÃ©finition
> Ensemble de **rÃ´les, processus, rÃ¨gles et outils** garantissant que les donnÃ©es sont fiables, sÃ©curisÃ©es, conformes et valorisÃ©es.

- Ce n'est **pas** seulement un sujet technique : c'est de l'organisation
- Gouvernance â‰  gestion : la gouvernance **dÃ©cide** et **contrÃ´le**, la gestion **exÃ©cute**

**Visuel** : trois cercles : Personnes / Processus / Technologie.

## Slide 12 â€” Qui fait quoi ? Les rÃ´les clÃ©s
| RÃ´le | ResponsabilitÃ© |
|---|---|
| **Data Owner** | Responsable mÃ©tier d'un domaine de donnÃ©es ; dÃ©cide des accÃ¨s et de l'usage |
| **Data Steward** | Garant de la qualitÃ©, des dÃ©finitions, de la cohÃ©rence au quotidien |
| **Data Engineer** | Construit et opÃ¨re les pipelines et plateformes |
| Data Scientist / Analyst | Exploite et valorise |
| DPO | Garant de la conformitÃ© RGPD |

**Visuel** : organigramme avec flÃ¨ches Â« dÃ©cide / contrÃ´le / construit / utilise Â».
**Notes** : Insister sur la diffÃ©rence **Owner (dÃ©cide)** / **Steward (fait vivre)** / **Engineer (outille)**. L'ingÃ©nieur n'est pas propriÃ©taire de la donnÃ©e qu'il manipule.

## Slide 13 â€” Exemple TransCitÃ© : qui est responsable de quoi ?
| DonnÃ©e | Owner | Steward | Engineer |
|---|---|---|---|
| Abonnements | Direction commerciale | Ã‰quipe relation client | Ã‰quipe plateforme |
| Paiements | Direction financiÃ¨re | ContrÃ´le de gestion | Ã‰quipe paiement |
| Validations | Exploitation rÃ©seau | Analyste exploitation | Ã‰quipe donnÃ©es |
| Capteurs stations | Maintenance | RÃ©fÃ©rent technique | Ã‰quipe IoT |

**Visuel** : tableau Ã  complÃ©ter en live avec la salle.
**Notes** : PrÃ©pare la **matrice RACI** du TD.

## Slide 14 â€” Les processus de gouvernance
- Catalogue de donnÃ©es : quoi, oÃ¹, qui ?
- Glossaire mÃ©tier : Â« abonnÃ© actif Â» signifie quoi ?
- **Lineage** : d'oÃ¹ vient la donnÃ©e, par oÃ¹ est-elle passÃ©e ?
- Gestion des incidents qualitÃ©
- Revues d'accÃ¨s pÃ©riodiques

**Visuel** : capture d'un catalogue (DataHub, OpenMetadata, Collibraâ€¦).
**Notes** : Exemple de piÃ¨ge : Â« client actif Â» dÃ©fini diffÃ©remment par le marketing et la finance.

## Slide 15 â€” QualitÃ© : qu'est-ce qu'une donnÃ©e Â« propre Â» ou Â« sale Â» ?
| Propre | Sale |
|---|---|
| Identifiant unique | Doublons |
| Date de naissance cohÃ©rente | Valeurs nulles / aberrantes |
| Format respectÃ© | Formats mixtes (`12/03/24`, `2024-03-12`) |
| Ã€ jour | ObsolÃ¨te |

**Visuel** : mini-tableau de validations avec des erreurs surlignÃ©es.
**Notes** : Demander Â« combien d'erreurs voyez-vous ? Â» sur un extrait de validations (zone GPS Ã  0,0 ; heure future ; doublon).

## Slide 16 â€” Les dimensions de la qualitÃ©
| Dimension | Question | Exemple TransCitÃ© |
|---|---|---|
| ComplÃ©tude | Manque-t-il des valeurs ? | Validation sans ID de ligne |
| Exactitude | ReflÃ¨te-t-elle la rÃ©alitÃ© ? | Station mal gÃ©olocalisÃ©e |
| CohÃ©rence | Identique entre systÃ¨mes ? | Statut abonnement CRM â‰  paiement |
| ValiditÃ© | Respecte-t-elle le format ? | Code postal sur 3 chiffres |
| FraÃ®cheur | Est-elle Ã  jour ? | Capteur muet depuis 2 jours |
| UnicitÃ© | Pas de doublons ? | Double badgeage |

**Visuel** : radar Ã  6 axes.

## Slide 17 â€” Comment rend-on une donnÃ©e Â« propre Â» ?
1. **PrÃ©venir** Ã  la source (validation Ã  la saisie, contrats de donnÃ©es)
2. **Mesurer** (rÃ¨gles, indicateurs, seuils)
3. **Corriger** (nettoyage, dÃ©duplication, standardisation)
4. **Surveiller** (alertes) â†’ **observabilitÃ©**
5. **Remonter** les incidents au steward

**Visuel** : boucle PDCA (mesurer â†’ corriger â†’ surveiller).
**Notes** : Le meilleur nettoyage est celui qu'on n'a pas Ã  faire : corriger Ã  la source coÃ»te moins cher qu'en aval.

## Slide 18 â€” ObservabilitÃ© des donnÃ©es
Surveiller en continu :
- **Volumes** (chute brutale = capteurs en panne)
- **FraÃ®cheur** (retard d'ingestion)
- **Taux d'erreur / de rejet**
- **SchÃ©ma** (colonne ajoutÃ©e ou supprimÃ©e)
- **Distribution** (dÃ©rive des valeurs)

**Visuel** : dashboard avec alerte rouge Â« volume âˆ’60 % vs J-7 Â».
**Notes** : C'est le monitoring applicatif, appliquÃ© aux donnÃ©es.

## Slide 19 â€” Cadre lÃ©gal : vue d'ensemble
| Texte | IdÃ©e clÃ© |
|---|---|
| **RGPD** | Protection des donnÃ©es personnelles |
| **AI Act** | Encadrement des systÃ¨mes d'IA selon le risque |
| **Data Act** | AccÃ¨s et partage des donnÃ©es gÃ©nÃ©rÃ©es par les objets connectÃ©s |
| **SouverainetÃ©** | OÃ¹ sont hÃ©bergÃ©es les donnÃ©es, quelle juridiction s'applique |

**Visuel** : frise des textes europÃ©ens.
**Notes** : Ne pas faire un cours de droit : l'objectif est de savoir ce que Ã§a implique pour l'architecture.

## Slide 20 â€” RGPD : ce qu'il faut retenir en tant qu'ingÃ©nieur
- Base lÃ©gale et **consentement**
- **Minimisation** : ne collecter que le nÃ©cessaire
- **Limitation de conservation**
- Droits : accÃ¨s, rectification, **effacement**, portabilitÃ©
- **Privacy by design** + **registre des traitements**
- Sanctions : jusqu'Ã  **20 Mâ‚¬ ou 4 % du CA mondial**

**Visuel** : icÃ´nes des droits.
**Notes** : ConsÃ©quence technique : savoir **retrouver et supprimer** toutes les donnÃ©es d'une personne dans **tous** les systÃ¨mes (y compris sauvegardes, data lake, caches) â†’ c'est l'enjeu de l'Exercice 2 du TD.

## Slide 21 â€” AI Act et souverainetÃ©
- **AI Act** : approche par niveaux de risque (inacceptable / haut / limitÃ© / minimal)
- SystÃ¨mes Ã  haut risque : exigences de qualitÃ© des donnÃ©es, documentation, traÃ§abilitÃ©, supervision humaine
- **SouverainetÃ©** : cloud hors UE, lois extraterritoriales ; choix d'hÃ©bergement, de chiffrement, de clÃ©s (BYOK/HYOK)

**Visuel** : pyramide des risques de l'AI Act.
**Notes** : Exemple : la reconnaissance faciale dans les stations est un cas sensible. L'info voyageurs est de risque minimal.

## Slide 22 â€” ContrÃ´le d'accÃ¨s : RBAC, ABAC, resource scoping
| ModÃ¨le | Principe | Exemple |
|---|---|---|
| **RBAC** | AccÃ¨s selon le **rÃ´le** | Â« Analyste Â» lit les validations |
| **ABAC** | AccÃ¨s selon des **attributs** (utilisateur, ressource, contexte) | Un manager accÃ¨de aux donnÃ©es de **sa** rÃ©gion, en heures ouvrÃ©es |
| **Resource scoping** | Limiter le **pÃ©rimÃ¨tre** d'une ressource ou d'un jeton | Jeton limitÃ© Ã  une collection ou Ã  une ligne |

Principe commun : **moindre privilÃ¨ge**.

**Visuel** : matrice rÃ´les Ã— ressources, puis une rÃ¨gle ABAC en pseudo-code.
**Notes** : RBAC est simple mais explose en nombre de rÃ´les ; ABAC est plus fin mais plus complexe Ã  auditer.

## Slide 23 â€” ProtÃ©ger la donnÃ©e : pseudonymisation et tokenisation
| Technique | Principe | RÃ©versible ? | Exemple |
|---|---|---|---|
| **Pseudonymisation** | Remplacer l'identifiant par un pseudonyme ; table de correspondance sÃ©parÃ©e | Oui (avec la clÃ©) | `Alice Martin` â†’ `USR_8f3a` |
| **Tokenisation** | Remplacer la valeur par un jeton ; coffre sÃ©curisÃ© | Oui (via le coffre) | `4970 xxxx` â†’ `TKN_91c2` |
| Anonymisation | IrrÃ©versible | Non | AgrÃ©gats |

âš ï¸ Une donnÃ©e pseudonymisÃ©e **reste personnelle** au sens du RGPD.

**Visuel** : schÃ©ma Â« base d'analyse â† pseudonymes | table de correspondance isolÃ©e Â».
**Notes** : Autres couches : chiffrement au repos/en transit, masquage dynamique.

## Slide 24 â€” SynthÃ¨se partie 2 : la gouvernance dans le cycle de vie
| Ã‰tape | Gouvernance associÃ©e |
|---|---|
| Collecte | Base lÃ©gale, minimisation, contrat de donnÃ©es |
| Transformation | RÃ¨gles qualitÃ©, lineage |
| Stockage | Chiffrement, classification, scoping |
| Exploitation | RBAC/ABAC, pseudonymisation |
| Archivage / suppression | DurÃ©es de conservation, effacement |

**Visuel** : la frise du cycle de vie (slide 10) enrichie.
**Question de transition** : Â« OÃ¹ stocke-t-on tout cela ? Â» â†’ partie 3.

-->