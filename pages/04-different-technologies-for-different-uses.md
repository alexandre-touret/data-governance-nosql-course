---
layout: section
---

# Différentes technologies pour différents usages

---
layout: image-right
image: /choix_stockage_arbre.svg
backgroundSize: contain
class: text-sm leading-snug
---

## Du besoin au stockage

Avant de choisir une technologie de stockage, il est essentiel de qualifier le besoin :

1. **Nature des données** : sont-elles structurées, semi-structurées ou non structurées ?
2. **Modes d'accès** : quelle proportion de lectures et d'écritures, quelles requêtes et quelle latence ?
3. **Volumétrie et croissance** : quel volume initial et quel rythme d'évolution ?
4. **Exigences de cohérence** : a-t-on besoin de transactions fortes ?
5. **Contraintes de gouvernance** : quelles règles de sécurité, de conservation et d'hébergement ?

---
layout: image-right
image: /rdbms_schema_transport.svg
backgroundSize: contain
class: "text-sm leading-snug [&_td]:py-1.5 [&_th]:py-1.5"
---

## Les bases relationnelles (RDBMS)

Les bases de données relationnelles reposent sur un modèle éprouvé :

- **Modèle structuré** : schéma fixe, tables, clés étrangères et **jointures**
- **Garanties transactionnelles** : respect des propriétés **ACID**
- **Standardisation** : langage **SQL** et outils matures

| **SGBD** | **Positionnement** |
|---|---|
| **Oracle** | Éditeur commercial, grands comptes, fonctions avancées |
| **PostgreSQL** | Open source, très riche (support `JSONB` et extensions) |
| **MariaDB** | Open source, héritier de MySQL, applications web courantes |

<!--
Pour notre réseau de transport : la gestion des abonnements et des paiements s'appuie naturellement sur PostgreSQL afin de garantir la cohérence transactionnelle et comptable.
-->

---
layout: image-right
image: /limites_relationnel_scalabilite.svg
backgroundSize: contain
class: text-sm leading-snug
---

## Les limites du relationnel

Malgré leur maturité, les bases relationnelles montrent leurs limites face à certains usages :

- **Schéma rigide** : coûteux à faire évoluer sur de très grands volumes
- **Scalabilité verticale d'abord** : nécessite de monter en gamme le serveur (*scale-up*)
- **Coût des jointures** : performances dégradées sur des volumes massifs distribués
- **Données hétérogènes** : peu adapté aux structures très variables

Ces contraintes ont conduit à l'émergence des bases **NoSQL** pour répondre aux enjeux de **volume**, de **vélocité** et de **variété**.

<!--
Le modèle relationnel n'est pas « dépassé » : PostgreSQL gère par exemple très bien le format JSON (JSONB). Il ne faut pas caricaturer ni opposer systématiquement les deux approches.
-->

---
layout: image-right
image: /matrice_besoin_technologie.svg
backgroundSize: contain
class: "text-xs leading-snug [&_td]:py-2 [&_th]:py-2"
---

## Retour d'expérience : quand utiliser quoi ?

| **Besoin** | **Choix** | **Exemple transport** |
|---|---|---|
| **Transactions, cohérence** | **SQL** | Paiements, abonnements |
| **Données *schemaless*** | **Document** | Validations, profils |
| **Cache, faible latence** | **Clé-valeur** | Horaires en temps réel |
| **Agrégation, séries temporelles** | **Colonne** | Capteurs en station |
| **Relations complexes** | **Graphe** | Détection de fraude |
| **Fichiers, données brutes** | **Stockage objet** | Archives multi-formats |

<!--
Utiliser une technologie par usage est courant dans les systèmes d'information modernes, mais chaque brique ajoutée entraîne un coût d'exploitation et de gouvernance supplémentaire.
-->

---
layout: image
image: /decision_tree_anonymized.svg
backgroundSize: contain
---

<!--
Analyse de cet arbre de décision réel en grande entreprise :
1. Approche prudente (« RDBMS par défaut ») : dès qu'il y a un besoin de transactions ACID, de liens relationnels OU d'environnement sécurisé et soumis à conformité légale, le flux oriente vers du relationnel (MySQL, Oracle, PostgreSQL).
2. Intégration de l'exploitation et des SLA (Critical Stake) : le choix ne s'arrête pas au produit (MySQL, Oracle, PgSQL) ; il décline des niveaux de service (Bronze, Silver, Gold, Platinum) allant de l'instance mutualisée jusqu'au cluster multi-sites avec PRA (DRP).
3. Maturité opérationnelle du NoSQL (historique d'entreprise) : les briques NoSQL sont classées « tolérées sous conditions » ou « à l'étude » (Hazelcast, Cassandra), cantonnées aux environnements non régulés avec peu d'outillage d'administration. Cela reflète le décalage classique entre l'envie des équipes projet et la capacité de la production à industrialiser sécurité, sauvegardes et conformité.
4. Orientation par cas d'usage côté NoSQL : cache/session (Redis, Hazelcast), document/archivage (MongoDB), recherche multicritère (ELK), analytique et séries volumineuses (Cassandra, Hadoop, Greenplum).
5. Recul critique : depuis la rédaction de cet arbre, l'écosystème a mûri (sécurité/chiffrement natif sur MongoDB et Cassandra, montée en puissance de PostgreSQL qui couvre de plus en plus de cas, et remplacement progressif de Hadoop par le stockage objet couplé à des moteurs analytiques).
-->

---
layout: image-right
image: /pieges_architecture_donnees.svg
backgroundSize: contain
class: "text-sm leading-snug [&_li]:my-0.5 [&_blockquote]:mt-2"
---

## Les pièges classiques : retours de terrain

Voici les écueils fréquemment rencontrés sur le terrain :

- **Céder à l'effet de mode** : choisir MongoDB alors que les données sont très relationnelles
- **Négliger la clé de partition** : création de *points chauds* sur un nœud
- **Alimenter le *data lake* sans catalogue** : dérive vers un *data swamp*
- **Multiplier les technologies** sans disposer des compétences pour les opérer
- **Oublier la gouvernance** jusqu'au premier audit réglementaire

> **Règle d'or** : commencer simple (ex. : PostgreSQL) et évoluer uniquement lorsqu'un besoin mesurable l'exige.

<!--
Illustrer avec une anecdote personnelle et un retour d'expérience terrain (surcoût d'exploitation, migration inverse vers PostgreSQL, etc.).
-->
