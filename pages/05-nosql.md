---
layout: section
---

# Bases de données NoSQL

---
layout: image-right
image: /nosql_4_familles.svg
backgroundSize: contain
class: "text-xs leading-snug [&_td]:py-1.5 [&_th]:py-1.5"
---

## NoSQL : les 4 familles

Le terme **NoSQL** (*Not Only SQL*) regroupe quatre grandes familles complémentaires :

| **Famille** | **Modèle** | **Exemple** | **Cas d'usage** |
|---|---|---|---|
| **Clé-valeur** | Clé → valeur | Redis | Cache, sessions, horaires |
| **Document** | JSON / BSON | **MongoDB** | Catalogues, profils, événements |
| **Orientée colonne** | Familles de colonnes | Cassandra | IoT, séries temporelles |
| **Graphe** | Nœuds et relations | Neo4j | Fraude, recommandation, réseau |

> Dans ce cours, nous **détaillons le modèle document** ; les autres familles constituent des repères de culture générale.

<!--
Rester synthétique (environ 3 minutes). Illustrer brièvement un cas d'usage concret sur un réseau de transport pour chaque famille : cache des horaires en temps réel (Redis), télémétrie des capteurs en station (Cassandra), graphe des correspondances du réseau (Neo4j) et événements de validation (MongoDB).
-->

---
layout: image-right
image: /nosql_cap_triangle.svg
backgroundSize: contain
class: "text-sm leading-snug [&_h2]:!text-[28px] [&_h2]:!leading-tight [&_li]:my-1"
---

## Pourquoi le NoSQL ? Théorème CAP et compromis

Les moteurs NoSQL répondent aux limites du relationnel face aux systèmes distribués :

- **Les 3 V** : **Volume** massif, **Vélocité** des flux, **Variété** des structures
- **Théorème CAP** : en cas de **partition réseau** (*Partition tolerance*), il faut arbitrer entre **Cohérence** (*Consistency*) et **Disponibilité** (*Availability*)
- **ACID vs BASE** : cohérence forte immédiate face à une disponibilité prioritaire et une **cohérence à terme** (*eventual consistency*)
- **Scalabilité horizontale** (*scale-out*) : ***sharding*** (répartition des données) et **réplication** (copies redondantes)

<!--
Préciser que le théorème CAP est une simplification pédagogique : sur un moteur moderne comme MongoDB (positionné côté CP par défaut), le compromis se règle finement par requête grâce à des niveaux de cohérence configurables (read concern et write concern).
-->

---
layout: image-right
image: /nosql_relationnel_vs_document.svg
backgroundSize: contain
class: "text-xs leading-snug [&_h2]:!text-[28px] [&_h2]:!leading-tight [&_li]:my-0.5 [&_pre]:!py-2 [&_pre]:!px-3 [&_code]:!text-[10.5px]"
---

## Le modèle document : principe

- Un **document** correspond à un objet **JSON** autonome (stocké en binaire **BSON**)
- Les documents sont rassemblés au sein de **collections**
- **Schéma flexible** (*schemaless*), mais encadrable par *schema validation*
- La modélisation suit les **accès applicatifs**, et non la normalisation

```json
{
  "_id": "val_20260312_0001",
  "terminalId": "T-4521",
  "ligne": "T2",
  "horodatage": "2026-03-12T08:41:03Z",
  "titre": {
    "type": "abonnement",
    "userRef": "USR_8f3a"
  },
  "position": { "lat": 48.8566, "lon": 2.3522 }
}
```

<!--
Faire remarquer qu'un unique document embarque l'ensemble des informations d'une validation de transport qu'il faudrait reconstituer par plusieurs jointures en SQL. Noter aussi l'usage de l'identifiant pseudonymisé USR_8f3a dès l'enregistrement.
-->

---
layout: image-right
image: /nosql_embedding_vs_reference.svg
backgroundSize: contain
class: "text-xs leading-snug [&_h2]:!text-[26px] [&_h2]:!leading-tight [&_h2]:!mb-2 [&_p]:!my-1.5 [&_td]:!py-1 [&_th]:!py-1 [&_blockquote]:!mt-2 [&_blockquote]:!py-1"
---

## Modélisation : intégrer (*embedding*) ou référencer ?

Le choix d'imbrication dépend du cycle de vie et de la cardinalité des données :

| **Critère** | **Intégrer (*embedding*)** | **Référencer** |
|---|---|---|
| **Principe** | Données imbriquées dans le document | Identifiant pointant vers un autre document |
| **Atout** | Une seule lecture suffit, atomicité | Pas de duplication, mises à jour ciblées |
| **Risque** | Duplication, documents trop volumineux | Plusieurs requêtes ou jointures `$lookup` |
| **Quand** | Données lues ensemble, peu changeantes | Données partagées, volumineuses ou très mutables |

> **Règle d'or** : « Ce qui est lu ensemble est stocké ensemble. »

<!--
Rappeler la limite technique de MongoDB fixée à 16 Mo par document BSON : on intègre volontiers les lignes d'une commande, mais jamais l'historique illimité des validations d'un voyageur dans son document profil.
-->

---
layout: image-right
image: /nosql_mongodb_compass.svg
backgroundSize: contain
class: "text-xs leading-snug [&_h2]:!text-[27px] [&_h2]:!leading-tight [&_h2]:!mb-2 [&_pre]:!py-1.5 [&_pre]:!px-2.5 [&_code]:!text-[10px] [&_code]:!leading-snug [&_li]:my-0.5"
---

## Le modèle document en pratique avec MongoDB

```javascript
// Insérer un événement
db.validations.insertOne({
  terminalId: "T-4521", ligne: "T2", ts: new Date()
})

// Rechercher par filtre
db.validations.find({
  ligne: "T2", ts: { $gte: ISODate("2026-03-12") }
})

// Agréger : fréquentation par ligne
db.validations.aggregate([
  { $match: { ts: { $gte: ISODate("2026-03-12") } } },
  { $group: { _id: "$ligne", total: { $sum: 1 } } }
])
```

- **Index** : indispensables sur les champs filtrés pour maintenir les performances
- **Réplication** (*replica set*) : haute disponibilité et tolérance aux pannes
- ***Sharding*** : répartition horizontale selon une **clé de partition** équilibrée

<!--
Insister sur le choix critique de la clé de partition (shard key) : sur un réseau de transport, combiner par exemple terminalId et la date plutôt que d'utiliser l'horodatage seul, afin d'éviter un « point chaud » concentrant toutes les écritures en temps réel sur un unique nœud.
-->

---
layout: image-right
image: /nosql_gouvernance_risques.svg
backgroundSize: contain
class: "text-xs leading-snug [&_td]:py-1.5 [&_th]:py-1.5"
---

## Gouvernance et NoSQL : points d'attention

La souplesse du modèle document implique d'appliquer certaines bonnes pratiques :

| **Risque** | **Pourquoi ?** | **Solution** |
|---|---|---|
| **Dérive du schéma** | Chaque équipe écrit librement ses champs | *Schema validation*, contrats de données |
| **Duplication** | Données dénormalisées entre collections | Cartographier les copies, *lineage* |
| **Effacement RGPD** | Même donnée copiée à plusieurs endroits | Référencer l'identifiant, registre et TTL |
| **Sécurité par défaut insuffisante** | Instances exposées, accès trop larges | Chiffrement, *RBAC*, réseau fermé |

<!--
Faire le lien direct avec les principes vus au chapitre Gouvernance (contrats de qualité, droit à l'effacement RGPD, contrôle d'accès RBAC et pseudonymisation) : le NoSQL déplace la responsabilité du schéma de la base de données vers l'application et la gouvernance.
-->
