---
layout: section
---

# Ingestion et pipelines de données

---
layout: image-right
image: /ingestion_pipeline_5_blocs.svg
backgroundSize: contain
class: "text-sm leading-snug [&_li]:my-1 [&_p]:my-2 [&_blockquote]:mt-2"
---

## Ingestion et pipelines de données

Un pipeline achemine et fiabilise la donnée en cinq étapes : **Sources → Ingestion → Transformation → Stockage → Consommation**.

- **Modes de collecte** : par lots planifiés (*batch*, fichiers ou requêtes) ou en continu (*streaming*, flux d'événements)
- **Qualité intégrée** : contrôles dès l'entrée avec **rejets**, mise en **quarantaine** et **alertes**
- **Traçabilité (*lineage*)** : suivi de bout en bout de l'origine, des traitements et des usages

> Un pipeline industriel ne déplace pas seulement la donnée : il la **filtre, la documente et la protège**.

<!--
Faire le lien avec la gouvernance abordée précédemment : intégrer les contrôles qualité directement dans le pipeline évite de propager des anomalies vers les tableaux de bord ou les modèles d'IA, où leur détection et leur correction coûtent beaucoup plus cher.
-->

---
layout: image-right
image: /ingestion_etl_vs_elt.svg
backgroundSize: contain
class: "text-xs leading-snug [&_td]:py-1.5 [&_th]:py-1.5 [&_p]:my-1.5 [&_blockquote]:mt-2"
---

## ETL vs ELT

Le choix entre **ETL** et **ELT** dépend du lieu d'exécution des transformations et des capacités de la cible :

| **Critère** | **ETL** | **ELT** |
|---|---|---|
| **Ordre** | *Extract* → ***Transform*** → *Load* | *Extract* → ***Load*** → *Transform* |
| **Transformation** | Avant le stockage, via un outil dédié | Directement dans la plateforme cible |
| **Atout** | Données propres dès l'entrée, volume réduit | Flexibilité, conservation des données brutes |
| **Risque** | Chaîne rigide, goulot d'étranglement | Stockage massif (coûts, conformité RGPD) |
| **Contexte** | Entrepôts relationnels classiques | Plateformes *cloud*, *data lake* |

> En **ELT**, les données brutes (parfois personnelles) sont stockées immédiatement : classification et contrôle d'accès s'imposent dès l'arrivée.

<!--
Du point de vue de la gouvernance, l'approche ELT implique que des données brutes — potentiellement personnelles ou sensibles — atterrissent telles quelles sur le stockage. La classification, le chiffrement et le cloisonnement des accès doivent donc être appliqués dès l'arrivée dans la zone brute.
-->

---
layout: image-right
image: /ingestion_datalake_medallion.svg
backgroundSize: contain
class: "text-xs leading-snug [&_td]:py-1.5 [&_th]:py-1.5 [&_li]:my-0.5 [&_p]:my-1.5 [&_blockquote]:mt-2"
---

## Le *data lake*

Le *data lake* stocke à grande échelle des données brutes hétérogènes sur du **stockage objet** (Amazon S3, Azure Data Lake Storage, MinIO) :

- **Tous formats** : fichiers JSON, CSV, Parquet, journaux techniques ou images conservés à coût maîtrisé
- **Schéma à la lecture (*schema-on-read*)** : la structure est appliquée lors de l'exploitation et non à l'écriture
- **Organisation en couches** (architecture médaillon) :

| **Couche** | **Contenu** |
|---|---|
| **Bronze** | Données **brutes**, conservées telles que reçues |
| **Silver** | Données **nettoyées**, filtrées et standardisées |
| **Gold** | Données **agrégées**, prêtes pour l'usage métier |

> **Mise en garde** : sans gouvernance (catalogue, propriétaires, rétention), un *data lake* dérive en ***data swamp*** (marécage de données inexploitable).

<!--
Rappeler le piège classique vu au chapitre précédent : le faible coût du stockage objet incite à tout déverser sans documentation. Sans catalogage ni règles de cycle de vie, la donnée devient introuvable, non fiable et risquée au regard du RGPD.
-->

---
layout: image-right
image: /ingestion_exemple_terminaux.svg
backgroundSize: contain
class: "text-xs leading-snug [&_h2]:text-2xl [&_h2]:leading-tight [&_h2]:mb-2 [&_p]:my-1.5 [&_ol]:my-1 [&_ul]:my-1 [&_li]:my-0.5"
---

## Exemple : ingestion des terminaux de transport en commun

Sur un réseau de bus et de tramway, les validations suivent une chaîne d'ingestion exposée par API :

1. **Collecte par API** : les terminaux envoient leurs événements à des **API d'ingestion** (`POST /validations`) qui authentifient et régulent les flux
2. **Contrôles qualité** : validation du schéma et des doublons ; les rejets partent en **quarantaine** avec alerte au *steward*
3. **Distribution ciblée** : ***data lake*** (brut), **MongoDB** (historique récent et API) et **PostgreSQL** (*reporting*)

**Points d'attention** :
- **Mode hors ligne** : arrivées tardives et doublons imposent l'**idempotence** des appels API
- **Protection RGPD** : **pseudonymisation** appliquée dès l'ingestion
- **Volumétrie** : ordre de grandeur de plusieurs millions d'événements par jour

<!--
Présenter les API d'ingestion comme le point d'entrée maîtrisé (authentification des terminaux, contrat d'interface, limitation de débit et envois unitaires ou par lots après une coupure réseau) qui découple les équipements embarqués des bases de stockage. Relier cet exemple complet à chaque étape du cycle de vie de la donnée (chapitre 2) et aux technologies choisies par usage (chapitres 4 et 5).
-->
