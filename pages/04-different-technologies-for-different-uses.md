 - Stockage objet

   - RDBMS : Oracle, PostgreSQL, MariaDB

   - NoSQL : clé-valeur, document, orienté colonne, graphe

   - Ingestion et pipelines de données : ETL, ELT, Datalake

       . Exemple : ingestion de données provenant de terminaux de transport en commun. De l'ingestion de logs au machine learning

   - Retour d'expérience : quand utiliser quoi ?


   ---

   A trier

   
# 3. TECHNOLOGIES (45 min)

## Slide 25 â€” Du besoin au stockage
Questions Ã  se poser **avant** de choisir une technologie :
1. Quelle est la **nature** des donnÃ©es (structurÃ©e, semi-structurÃ©e) ?
2. Quels sont les **accÃ¨s** (lecture/Ã©criture, requÃªtes, latence) ?
3. Quelle **volumÃ©trie** et quelle **croissance** ?
4. Quelles exigences de **cohÃ©rence** (transactions ?) ?
5. Quelles **contraintes de gouvernance** (sÃ©curitÃ©, durÃ©e de conservation, localisation) ?

**Visuel** : arbre de dÃ©cision simplifiÃ©.

## Slide 26 â€” Bases relationnelles (RDBMS)
- **SchÃ©ma fixe**, tables, clÃ©s Ã©trangÃ¨res, **jointures**
- Transactions **ACID**
- SQL : langage standard, outils matures

| SGBD | Positionnement |
|---|---|
| **Oracle** | Ã‰diteur commercial, grands comptes, fonctions avancÃ©es |
| **PostgreSQL** | Open source, trÃ¨s riche (JSONB, extensions) |
| **MariaDB** | Open source, hÃ©ritier de MySQL, web et applications standards |

**Visuel** : mini-schÃ©ma Utilisateur â€” Abonnement â€” Paiement.
**Notes** : Pour TransCitÃ© : abonnements et paiements = **PostgreSQL** (cohÃ©rence, comptabilitÃ©).

## Slide 27 â€” Les limites du relationnel
- SchÃ©ma rigide : coÃ»teux Ã  faire Ã©voluer
- ScalabilitÃ© **verticale** d'abord (monter en gamme le serveur)
- Jointures coÃ»teuses sur de trÃ¨s grands volumes
- DonnÃ©es hÃ©tÃ©rogÃ¨nes ou trÃ¨s variables

â†’ D'oÃ¹ l'Ã©mergence du **NoSQL** (volume, vÃ©locitÃ©, variÃ©tÃ©).

**Visuel** : courbe charge vs coÃ»t.
**Notes** : Le relationnel n'est pas Â« dÃ©passÃ© Â» : PostgreSQL gÃ¨re trÃ¨s bien du JSON. Ne pas caricaturer.

## Slide 28 â€” NoSQL : les 4 familles
| Famille | ModÃ¨le | Exemple | Cas d'usage |
|---|---|---|---|
| ClÃ©-valeur | clÃ© â†’ valeur | Redis | Cache, sessions |
| **Document** | JSON/BSON | **MongoDB** | Catalogues, profils, Ã©vÃ©nements |
| OrientÃ©e colonne | familles de colonnes | Cassandra | IoT, sÃ©ries temporelles |
| Graphe | nÅ“uds + relations | Neo4j | Fraude, recommandation, rÃ©seau |

> Dans ce cours, on **dÃ©taille le modÃ¨le document** ; les autres sont des repÃ¨res de culture gÃ©nÃ©rale.

**Visuel** : 4 pictogrammes.
**Notes** : Rester bref (3 min). Ã‰voquer simplement un cas TransCitÃ© par famille : cache des horaires (Redis), capteurs (Cassandra), graphe du rÃ©seau (Neo4j).

## Slide 29 â€” Pourquoi NoSQL ? CAP et compromis
- **3 V** : Volume, VÃ©locitÃ©, VariÃ©tÃ©
- **ThÃ©orÃ¨me CAP** : en cas de **partition rÃ©seau**, on choisit entre **CohÃ©rence** et **DisponibilitÃ©**
- **ACID vs BASE** : cohÃ©rence forte vs cohÃ©rence Ã  terme
- ScalabilitÃ© **horizontale** : *sharding* (rÃ©partition), *rÃ©plication* (copies)

**Visuel** : triangle CAP, MongoDB placÃ© cÃ´tÃ© CP.
**Notes** : Le CAP est une simplification : le vrai choix est un spectre (niveaux de cohÃ©rence configurables).

## Slide 30 â€” Le modÃ¨le document : principe
- Un **document** = un objet JSON autonome
- Documents regroupÃ©s en **collections**
- **SchÃ©ma flexible** (mais `schema validation` possible)
- On modÃ©lise selon les **accÃ¨s**, pas selon la normalisation

```json
{
  "_id": "val_20260312_0001",
  "terminalId": "T-4521",
  "ligne": "T2",
  "horodatage": "2026-03-12T08:41:03Z",
  "titre": { "type": "abonnement", "userRef": "USR_8f3a" },
  "position": { "lat": 48.8566, "lon": 2.3522 }
}
```

**Visuel** : tableau relationnel Ã  gauche, document JSON Ã  droite.
**Notes** : Un seul document contient ce qu'il faudrait reconstituer par jointure en SQL.

## Slide 31 â€” ModÃ©lisation : intÃ©grer ou rÃ©fÃ©rencer ?
| | IntÃ©grer (embedding) | RÃ©fÃ©rencer |
|---|---|---|
| Principe | DonnÃ©es imbriquÃ©es dans le document | Identifiant vers un autre document |
| Atout | Une lecture suffit, atomicitÃ© | Pas de duplication |
| Risque | Duplication, documents trop gros | Plusieurs requÃªtes |
| Quand | DonnÃ©es lues ensemble, peu changeantes | DonnÃ©es partagÃ©es, trÃ¨s changeantes |

**RÃ¨gle** : *Â« Ce qui est lu ensemble est stockÃ© ensemble. Â»*

**Visuel** : deux versions du mÃªme modÃ¨le (commande + lignes).
**Notes** : Limite MongoDB : 16 Mo par document.

## Slide 32 â€” Le modÃ¨le document en pratique (MongoDB)
```javascript
// InsÃ©rer
db.validations.insertOne({ terminalId: "T-4521", ligne: "T2", ts: new Date() })

// Chercher
db.validations.find({ ligne: "T2", ts: { $gte: ISODate("2026-03-12") } })

// AgrÃ©ger : frÃ©quentation par ligne
db.validations.aggregate([
  { $match: { ts: { $gte: ISODate("2026-03-12") } } },
  { $group: { _id: "$ligne", total: { $sum: 1 } } }
])
```
- **Index** : essentiels pour les performances
- **RÃ©plication** (replica set), **sharding** (clÃ© de partition)

**Visuel** : capture MongoDB Compass.
**Notes** : Insister sur le choix de la **clÃ© de partition** (ex. terminalId + date plutÃ´t que date seule : Ã©vite le Â« point chaud Â»).

## Slide 33 â€” Gouvernance et NoSQL : les angles morts
| Risque | Pourquoi ? | Parade |
|---|---|---|
| SchÃ©ma flexible â†’ **dÃ©rive** | Chaque Ã©quipe Ã©crit comme elle veut | *Schema validation*, contrats de donnÃ©es |
| **Duplication** | DonnÃ©es dÃ©normalisÃ©es | Cartographier, lineage |
| **Effacement RGPD** | MÃªme donnÃ©e copiÃ©e Ã  plusieurs endroits | RÃ©fÃ©rencer l'identifiant, registre |
| SÃ©curitÃ© par dÃ©faut insuffisante | Instances exposÃ©es, pas d'authentification | Chiffrement, RBAC, rÃ©seau fermÃ© |

**Visuel** : lien avec les slides 20, 22 et 23.
**Notes** : Le NoSQL **dÃ©place** la responsabilitÃ© du schÃ©ma de la base vers l'application et la gouvernance.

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

## Slide 38 â€” Retour d'expÃ©rience : quand utiliser quoi ?
| Besoin | Choix | Exemple TransCitÃ© |
|---|---|---|
| Transactions, cohÃ©rence forte | **SQL** | Paiements, abonnements |
| DonnÃ©es variables, Ã©volutives, lecture par objet | **Document** | Ã‰vÃ©nements de validation, profils |
| Cache, latence ultra-faible | ClÃ©-valeur | Horaires temps rÃ©el |
| SÃ©ries temporelles massives | Colonne | Capteurs de stations |
| Relations complexes | Graphe | DÃ©tection de fraude |
| DonnÃ©es brutes, multi-formats, exploration | **Data lake** | Archive brute |
| Flux temps rÃ©el | **Streaming** | Validations |

**Visuel** : matrice besoin â†’ techno.
**Notes** : Le message : **la polyglot persistence** (une techno par usage) est courante, mais chaque techno ajoutÃ©e = coÃ»t d'exploitation et de gouvernance supplÃ©mentaire.

## Slide 39 â€” PiÃ¨ges classiques (retours de terrain)
- Â« Mongo parce que c'est Ã  la mode Â» alors que les donnÃ©es sont trÃ¨s relationnelles
- Pas de **clÃ© de partition** rÃ©flÃ©chie â†’ points chauds
- Tout dans le data lake, **sans catalogue** â†’ data swamp
- Multiplier les technologies sans compÃ©tences pour les opÃ©rer
- Oublier la gouvernance jusqu'au premier audit
- **RÃ¨gle d'or** : commencer simple (PostgreSQL), Ã©voluer quand un besoin mesurable l'exige

**Visuel** : liste avec icÃ´nes d'alerte.
**Notes** : InsÃ©rer ici une anecdote personnelle (REX).
