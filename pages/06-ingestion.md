## Slide 34 â€” Ingestion et pipelines de donnÃ©es
```
Sources â†’ Ingestion â†’ Transformation â†’ Stockage â†’ Consommation
```
- **Batch** (fichiers, requÃªtes planifiÃ©es) ou **streaming** (flux d'Ã©vÃ©nements)
- ContrÃ´les qualitÃ© **intÃ©grÃ©s au pipeline** (rejets, quarantaine, alertes)
- TraÃ§abilitÃ© de bout en bout (lineage)

**Visuel** : schÃ©ma en 5 blocs.

## Slide 35 â€” ETL vs ELT
| | **ETL** | **ELT** |
|---|---|---|
| Ordre | Extract â†’ **Transform** â†’ Load | Extract â†’ **Load** â†’ Transform |
| Transformation | Avant le stockage, outil dÃ©diÃ© | Dans la plateforme cible |
| Atout | DonnÃ©es propres dÃ¨s l'entrÃ©e, moins de volume stockÃ© | FlexibilitÃ©, donnÃ©es brutes conservÃ©es |
| Risque | Rigide, goulot d'Ã©tranglement | Stocke tout (coÃ»t, conformitÃ©) |
| Contexte | EntrepÃ´ts classiques | Cloud, data lake |

**Visuel** : deux flux parallÃ¨les.
**Notes** : Du point de vue gouvernance : ELT = donnÃ©es brutes (parfois personnelles) stockÃ©es â†’ classification et accÃ¨s Ã  traiter dÃ¨s l'arrivÃ©e.

## Slide 36 â€” Data lake
- Stockage **brut**, Ã  grande Ã©chelle, **tous formats** (S3, Azure Data Lakeâ€¦)
- SchÃ©ma **Ã  la lecture** (*schema-on-read*)
- Organisation en couches :

| Couche | Contenu |
|---|---|
| **Bronze** | Brut, tel que reÃ§u |
| **Silver** | NettoyÃ©, standardisÃ© |
| **Gold** | AgrÃ©gÃ©, prÃªt pour usage mÃ©tier |

âš ï¸ Sans gouvernance : **data swamp** (marÃ©cage de donnÃ©es).

**Visuel** : trois bassins bronze/silver/gold.

## Slide 37 â€” Exemple : ingestion des terminaux de transport en commun
```



## Slide 37 â€” Exemple : ingestion des terminaux de transport en commun
```
Terminaux â”€â–º Kafka (topic "validations") â”€â–º ContrÃ´les qualitÃ© â”€â”¬â”€â–º Data lake brut (bronze)
 (bus, tram)     (flux d'Ã©vÃ©nements)       (schÃ©ma, doublons)  â”œâ”€â–º MongoDB (historique rÃ©cent, API)
                                                                â””â”€â–º EntrepÃ´t / PostgreSQL (reporting)
                                                  rejets â”€â–º quarantaine + alerte au steward
```
Points d'attention :
- Terminaux hors ligne â†’ **arrivÃ©e tardive**, doublons â†’ **idempotence**
- Pseudonymisation **dÃ¨s l'ingestion**
- Volume : ordre de grandeur de plusieurs millions d'Ã©vÃ©nements/jour

**Visuel** : schÃ©ma dÃ©taillÃ© Ã  animer Ã©tape par Ã©tape.
**Notes** : Kafka n'est pas dÃ©taillÃ© ici ; on le prÃ©sente comme tampon de flux. Faire le lien avec chaque Ã©tape du cycle de vie (slide 10).