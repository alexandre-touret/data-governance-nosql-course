# Atelier en groupe — Gouvernance de la donnée et bases de données NoSQL

- **Public visé** : Élèves-ingénieurs BAC+4 (groupes de 3 à 4 étudiants)
- **Format** : **Atelier participatif de 2h00** en 2 actes successifs, mêlant travail en autonomie, débats contradictoires et mises en situation
- **Prérequis** : Support de cours (*Enjeux de la donnée*, *Gouvernance, qualité et sécurité*, *Technologies de stockage*, *NoSQL*, *Ingestion et pipelines*)

> **Remarque** : comme dans tout dossier d'architecture en entreprise, il n'existe pas une unique réponse parfaite. Plusieurs choix techniques peuvent être défendus à condition d'être **cohérents avec les volumes, les modes d'accès, les coûts d'exploitation et les exigences réglementaires** énoncés. Explicitez systématiquement vos hypothèses.

---

# PARTIE 1 — SUJETS ÉTUDIANTS

---

## Déroulé de la séance (2h00)

| **Séquence** | **Durée** | **Format** |
|---|---:|---|
| **Acte 1 — Comité d'architecture** | **55 min** | Briefing (5 min) → Travail en sous-groupes sur support visuel (30 min) → Confrontation des choix en comité d'architecture (20 min) |
| **Acte 2 — Cellule de crise qualité & RGPD** | **55 min** | Chasse aux anomalies en plénière sur l'extrait JSON (10 min) → Travail en sous-groupes (25 min) → Jeu de rôles et mise en commun (20 min) |
| **Clôture** | **10 min** | Synthèse collective des messages clés du module |

---

## Contexte général commun aux deux exercices

Vous intervenez comme équipe d'architecture et de gouvernance des données auprès d'un **opérateur national de recharge pour véhicules électriques**.

L'entreprise exploite aujourd'hui **4 000 bornes** avec un système historique monolithique adossé à une unique instance relationnelle sous-dimensionnée. Suite à une levée de fonds, elle doit passer à **30 000 points de charge** répartis en voirie, sur autoroute et dans des parkings souterrains (pour des clients particuliers ainsi que des flottes d'entreprises).

La direction technique vous confie deux chantiers successifs :
1. **Exercice 1 (55 min)** : définir la nouvelle architecture de stockage, arbitrer entre SQL, NoSQL et stockage objet, et concevoir le pipeline d'ingestion.
2. **Exercice 2 (55 min)** : structurer la gouvernance des données face à un premier incident de production et à une mise en demeure RGPD.

---

## Exercice 1 — Comité d'architecture : choix de stockage et pipeline d'ingestion (55 min)

### Organisation du temps
- **5 min** : lecture du contexte et clarification des contraintes.
- **30 min en sous-groupes (sur tableau blanc, *paperboard* ou Excalidraw)** : qualification des six périmètres et conception des livrables.
- **20 min en comité d'architecture** : deux groupes ayant retenu des approches différentes présentent leurs choix pendant 4 minutes chacun, puis la salle challenge les coûts d'exploitation et les cas limites.

### Cahier des charges et flux de données identifiés

L'audit préalable a recensé **six périmètres de données** aux caractéristiques très différentes :

1. **Clients, contrats d'abonnement et facturation**
   - **Contenu** : 500 000 comptes particuliers, 2 500 contrats de flottes d'entreprises, moyens de paiement, sessions facturées au kWh et factures mensuelles soumises aux obligations comptables françaises.
   - **Volumétrie estimée** : environ **180 Go** sur 5 ans.
   - **Exigences** : aucune perte ni incohérence tolérée lors d'un paiement ou d'une émission de facture ; requêtes relationnelles fréquentes entre contrat, grille tarifaire et facture.

2. **Catalogue des stations et caractéristiques techniques des bornes**
   - **Contenu** : localisation géographique, horaires d'accès, types de prises (Type 2, CCS, CHAdeMO), puissance maximale, services associés sur place et métadonnées spécifiques variables d'un constructeur de borne ou d'un réseau partenaire d'itinérance à l'autre (schéma JSON amené à évoluer chaque trimestre).
   - **Volumétrie estimée** : 30 000 stations locales + 120 000 stations partenaires en Europe (~**15 Go**).
   - **Accès** : lecture très fréquente d'une fiche station complète par identifiant ou zone géographique depuis l'application mobile ; mises à jour modérées.

3. **État de disponibilité des prises en temps réel**
   - **Contenu** : statut instantané de chaque point de charge (`LIBRE`, `OCCUPE`, `HORS_SERVICE`, puissance délivrée à l'instant *t*).
   - **Accès** : jusqu'à **10 000 lectures par seconde** sur la carte de l'application mobile lors des départs en week-end, avec un objectif de temps de réponse inférieur à **10 ms**. La perte d'un état vieux de deux minutes en cas de redémarrage n'est pas critique (la borne renvoie son état périodiquement).

4. **Télémesures IoT des bornes**
   - **Contenu** : chaque point de charge envoie toutes les **30 secondes** ses mesures électriques et thermiques (tension, intensité, température interne de l'onduleur, code d'état).
   - **Volumétrie estimée** : ~**85 millions de relevés par jour**, soit près de **4 To par an**.
   - **Accès** : écritures continues à très fort débit ; requêtes d'agrégation par borne et par fenêtre temporelle (moyenne horaire d'échauffement, détection de dérive avant panne).

5. **Événements de sessions de recharge**
   - **Contenu** : début de charge, badge ou identifiant utilisé, courbe de charge résumée, énergie totale délivrée (kWh), fin de session.
   - **Contrainte terrain majeure** : **25 % des bornes sont installées dans des parkings souterrains** où la couverture 4G est instable. Lors d'une coupure réseau, la borne stocke les événements en mémoire locale et les transmet via les **API d'ingestion** dès le rétablissement de la connexion (parfois plusieurs heures plus tard, avec des réémissions possibles en cas de *timeout* HTTP).
   - **Usages aval** : affichage rapide des 20 dernières recharges dans l'application mobile du client, calcul de la facturation mensuelle et alimentation des analyses prédictives d'occupation des stations sur plusieurs années.

6. **Rapports d'intervention et preuves visuelles de maintenance**
   - **Contenu** : comptes rendus PDF signés par les techniciens sur site et photographies haute définition des dégradations ou pannes constatées (~**2,5 To par an**).

### Consignes et livrables attendus

En vous appuyant sur les critères de décision et la règle d'or vus en cours (ne pas multiplier inutilement les briques sans besoin mesurable) :

1. **Livrable 1 — Justification des choix de stockage (canevas à compléter)**
   - Pour chacun des six périmètres, complétez le tableau ci-dessous en justifiant votre choix en 2 ou 3 arguments précis (nature de la donnée, cohérence ACID/BASE, volumétrie par rapport au seuil de 1 To, latence).
   - *Question de réflexion* : sur le périmètre n° 2 (catalogue des stations aux attributs variables), faut-il déployer une base orientée document dédiée ou s'appuyer sur une base relationnelle existante ? Argumentez votre arbitrage et précisez comment vous modéliseriez les prises d'une station (*embedding* ou référencement).

| **Périmètre** | **Technologie(s) retenue(s)** | **Arguments clés (cohérence, volume, latence, accès)** |
|---|---|---|
| **1. Clients, abonnements, facturation** | | |
| **2. Catalogue des stations et bornes** | | |
| **3. Disponibilité temps réel des prises** | | |
| **4. Télémesures IoT (30 s)** | | |
| **5. Sessions de recharge** | | |
| **6. Rapports PDF et photos** | | |

2. **Livrable 2 — Schéma d'architecture de haut niveau**
   - Tracez un schéma lisible montrant les sources (bornes, application mobile, techniciens), la couche d'exposition/collecte par API, les traitements intermédiaires, les différents stockages retenus et les consommateurs aval (facturation, application mobile, supervision, analytique).
   - Veillez à respecter trois critères :
     - **Niveau d'abstraction** : représenter des briques (sources, API, contrôles, stockages, usages aval), pas des tables SQL ni des classes applicatives ;
     - **Flux nommés** : indiquer sur les flèches la nature du flux ou le protocole (`HTTPS`, `POST /...`, lot quotidien…) ;
     - **Rôle de chaque stockage** : préciser en quelques mots sous chaque base *quelles données* y sont stockées.

#### Exemple de niveau d'abstraction attendu (autre domaine : plateforme e-commerce)

> *Cet exemple illustre uniquement la granularité et la lisibilité attendues sur un autre domaine métier ; il ne constitue pas un modèle à recopier tel quel pour les bornes de recharge.*

```mermaid
flowchart TB
    subgraph Sources["1. Sources"]
        Client["Site Web & App Mobile"]
        Partenaire["Flux Catalogue Fournisseurs"]
    end

    subgraph Entree["2. Exposition & Ingestion"]
        API["Passerelle API\n(Auth, routage)"]
        Controle["Contrôles Qualité\n(Schéma, formats)"]
        Rejet["Quarantaine\n(Anomalies)"]
    end

    subgraph Stockage["3. Stockages"]
        SQL[("Base Relationnelle\nClients, Commandes, Paiements")]
        Cache[("Cache Clé-Valeur\nPaniers & fiches populaires")]
        Obj[("Stockage Objet\nFactures PDF & exports bruts")]
    end

    subgraph Usages["4. Consommateurs"]
        Compta["Comptabilité"]
        BI["Tableaux de bord BI"]
    end

    Client -->|"Commandes (HTTPS)"| API
    Partenaire -->|"Imports produits (API)"| API
    API -->|"Lecture rapide"| Cache
    API -->|"Événements & flux"| Controle
    Controle -->|"Rejets"| Rejet
    Controle -->|"Données validées"| SQL
    Controle -->|"Archives & PDF"| Obj
    SQL --> Compta
    Obj --> BI
```

3. **Livrable 3 — Définition du pipeline d'ingestion des sessions et télémesures**
   - Précisez si vous retenez une logique **ETL**, **ELT** ou hybride selon la cible, et comment vous organisez votre éventuel *data lake* (couches).
   - Expliquez concrètement comment votre chaîne d'ingestion gère les **bornes en parking souterrain** (coupures réseau, arrivées tardives, risque de double facturation en cas d'envoi en doublon).

---

## Exercice 2 — Cellule de crise : gouvernance, incident qualité et conformité RGPD (55 min)

### Organisation du temps
- **10 min en plénière interactive (« Chasse aux anomalies live »)** : inspection collective de l'extrait JSON projeté pour repérer les défauts de qualité et de sécurité.
- **25 min en sous-groupes** : complétion de la grille d'attribution des rôles, définition des règles du pipeline et préparation de la réponse RGPD / sécurité.
- **20 min de jeu de rôles et confrontation** : un groupe endosse le rôle du *DPO* face à la mise en demeure de Mme Dubois, la salle vérifie la conformité juridique et technique de la réponse et des droits d'accès.

### Contexte : six mois après la mise en production

La nouvelle plateforme est en service. L'organisation interne comprend les équipes suivantes :
- **Direction Commerciale & Abonnés** (porte l'offre particulier et grands comptes)
- **Direction Exploitation & Maintenance du réseau** (pilote le parc de bornes et les techniciens organisés par grandes régions : Nord, Île-de-France, Ouest, Sud-Est…)
- **Direction Financière** (comptabilité et recouvrement)
- **Équipe Relation Client & Qualité Exploitation** (analyse au quotidien les anomalies de sessions et les réclamations)
- **Équipe Data & Plateforme** (développe et opère les API d'ingestion, les bases de données et les pipelines)
- **Équipe BI & Data Science** (produit les tableaux de bord nationaux et les modèles de prévision de charge)
- **DPO (*Data Protection Officer*)**

#### Événement A — Incident de qualité de données en production

Le lundi matin, trois signaux remontent simultanément :
- Le support client croule sous les appels d'abonnés ayant reçu deux notifications de prélèvement pour une même recharge effectuée le week-end, ou des factures affichant une consommation négative.
- Les analystes BI constatent une **baisse brutale de 45 % du nombre de sessions** sur la région Sud-Est depuis la mise à jour logicielle poussée samedi soir sur une série de bornes.
- En inspectant les fichiers bruts arrivés sur l'API d'ingestion, l'équipe Data extrait l'échantillon suivant :

```json
[
  {
    "eventId": "evt_99201",
    "borneId": "BRN-LYON-042",
    "horodatageDebut": "2026-10-18T09:15:00Z",
    "horodatageFin": "2026-10-18T09:55:00Z",
    "energieKwh": 28.4,
    "client": {
      "idClient": "CLI_48291",
      "nom": "Claire Dubois",
      "email": "claire.dubois@exemple.fr",
      "carteBancaire": "4970-1234-5678-9010"
    }
  },
  {
    "eventId": "evt_99201",
    "borneId": "BRN-LYON-042",
    "horodatageDebut": "2026-10-18T09:15:00Z",
    "horodatageFin": "2026-10-18T09:55:00Z",
    "energieKwh": 28.4,
    "client": {
      "idClient": "CLI_48291",
      "nom": "Claire Dubois",
      "email": "claire.dubois@exemple.fr",
      "carteBancaire": "4970-1234-5678-9010"
    }
  },
  {
    "eventId": "evt_99204",
    "borneId": null,
    "horodatageDebut": "18/10/2026 10:12",
    "horodatageFin": "2026-10-18T09:05:00Z",
    "energieKwh": -14.2,
    "client": { "idClient": "CLI_77310" }
  },
  {
    "eventId": "evt_99209",
    "borneId": "BRN-NICE-118",
    "horodatageDebut": "2029-01-01T00:00:00Z",
    "horodatageFin": "2029-01-01T00:42:00Z",
    "energieKwh": 35.0,
    "client": { "idClient": "CLI_10452" }
  }
]
```

#### Événement B — Demande d'effacement RGPD et revue des accès

Mécontente d'avoir été débitée deux fois et inquiète pour la sécurité de ses informations, **Mme Claire Dubois (`CLI_48291`)** résilie son abonnement et adresse un courrier recommandé au DPO au titre de l'article 17 du RGPD :

> *« J'exige l'effacement immédiat et définitif de l'intégralité de mes données personnelles, de mes coordonnées bancaires, de mon historique de recharges et de toutes mes factures sur l'ensemble de vos systèmes informatiques et sauvegardes. »*

Par ailleurs, un audit interne révèle que :
- les techniciens de maintenance d'une région peuvent actuellement interroger en base les sessions et diagnostics de toutes les régions de France ;
- l'équipe BI & Data Science requête directement la zone brute (*Bronze*) contenant les JSON ci-dessus pour construire ses rapports de fréquentation.

### Consignes et livrables attendus

1. **Livrable 1 — Attribution des rôles et responsabilités (*Data Owner*, *Data Steward*, *Data Engineer*, *DPO*)**
   - Rattachez d'abord les trois domaines de données (*Clients & Abonnements*, *Facturation & Paiements*, *Événements de charge & Parc de bornes*) aux bonnes directions métiers (*Data Owner*).
   - Complétez ensuite le tableau suivant pour bien séparer la **décision**, la **qualification métier** et l'**implémentation technique** sur les cinq activités clés :

| **Situation / Activité** | **Qui décide ? (Owner / DPO)** | **Qui qualifie / anime ? (Steward)** | **Qui implémente ? (Engineer)** |
|---|---|---|---|
| **1. Définition des règles qualité et du glossaire des sessions** | | | |
| **2. Mise en œuvre des contrôles et de la quarantaine dans le pipeline** | | | |
| **3. Qualification et arbitrage d'un incident qualité en production** | | | |
| **4. Attribution et revue des droits d'accès aux données de recharge** | | | |
| **5. Traitement d'une demande d'effacement RGPD** | | | |

2. **Livrable 2 — Qualification de l'incident et règles de contrôle qualité du pipeline**
   - *(Amorçage en plénière)* Rattachez chaque anomalie de l'extrait JSON à l'une des **6 dimensions de la qualité** ou aux principes RGPD vus en cours.
   - *(En sous-groupe)* Définissez les **règles de contrôle automatique**, la politique de **quarantaine / alerte** et les indicateurs d'**observabilité** à intégrer dans le pipeline ELT/ETL pour détecter et bloquer ces anomalies avant qu'elles n'impactent la facturation ou les tableaux de bord.

3. **Livrable 3 — Conformité RGPD et sécurité sur toute la chaîne**
   - **Traitement de la demande d'effacement de Mme Dubois** : rédigez la procédure opérationnelle étape par étape sur toute votre architecture (base SQL, base NoSQL éventuelle, *data lake*, cache, sauvegardes). **Peut-on accéder à 100 % de sa demande (notamment sur les factures) ?** Expliquez comment concilier droit à l'effacement, obligations légales et conservation des statistiques anonymes de consommation électrique.
   - **Contrôle d'accès et protection des données** : proposez le modèle de contrôle d'accès adapté (**RBAC**, **ABAC**, ***resource scoping***) et les mesures de protection (**pseudonymisation**, **tokenisation**) pour chaque acteur de la chaîne (bornes sur l'API d'ingestion, techniciens régionaux, analystes BI, service comptable).
