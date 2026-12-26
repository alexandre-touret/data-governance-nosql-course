# NoSQL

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
