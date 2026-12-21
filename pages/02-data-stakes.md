# Enjeux de la donnée en entreprise

## Pourquoi la donnée est-elle importante pour les entreprises ?

## Quels types de données sont collectés et utilisés par les entreprises ?

Données métier, données clients, données financières, données opérationnelles, données de marché, etc.

## Quid de l'IA ?

## Cycle de vie de la donnée



---

A trier


# 1. ENJEUX DE LA DONNÃ‰E (20 min)

## Slide 4 â€” Pourquoi la donnÃ©e est-elle stratÃ©gique ?
- DÃ©cider (pilotage, prÃ©vision)
- Optimiser (processus, coÃ»ts, maintenance)
- CrÃ©er de nouveaux services (info voyageurs temps rÃ©el)
- Alimenter l'IA et l'analyse prÃ©dictive

**Visuel** : 4 icÃ´nes autour d'une donnÃ©e centrale.
**Notes** : Â« La donnÃ©e n'a de valeur que si on lui fait confiance et qu'on peut la retrouver. Â»

## Slide 5 â€” Les enjeux mÃ©tiers (exemples TransCitÃ©)
| Enjeu | Exemple |
|---|---|
| Performance | Ajuster les frÃ©quences selon la frÃ©quentation |
| Revenu | Lutter contre la fraude Ã  la validation |
| ExpÃ©rience client | PrÃ©vision d'affluence dans l'app |
| Risque | Fuite de donnÃ©es de paiement, amende RGPD |
| Maintenance | PrÃ©dire les pannes de portiques |

**Visuel** : tableau avec une icÃ´ne par ligne.
**Notes** : Faire trouver aux Ã©tudiants les enjeux avant d'afficher la colonne de droite.

## Slide 6 â€” Deux grandes familles : donnÃ©e mÃ©tier / donnÃ©e technique
| DonnÃ©e mÃ©tier | DonnÃ©e technique |
|---|---|
| Client, abonnement, paiement, ligne, tarif | Logs applicatifs, mÃ©triques, traces, Ã©vÃ©nements capteurs |
| Porteur : un mÃ©tier | Porteur : IT / exploitation |
| DurÃ©e de vie longue | VolumÃ©trie Ã©levÃ©e, durÃ©e courte |
| Souvent relationnelle | Souvent semi-structurÃ©e / sÃ©ries temporelles |

**Visuel** : deux colonnes avec exemples de TransCitÃ©.
**Notes** : Une donnÃ©e technique devient mÃ©tier quand elle est exploitÃ©e (ex. log de validation â†’ frÃ©quentation). Ne pas opposer de maniÃ¨re rigide.

## Slide 7 â€” StructurÃ©e, semi-structurÃ©e, non structurÃ©e
- **StructurÃ©e** : tables (abonnements)
- **Semi-structurÃ©e** : JSON (Ã©vÃ©nements de validation), XML
- **Non structurÃ©e** : images camÃ©ras, PDF, e-mails

â†’ Le type de donnÃ©e influence le **choix de stockage** (on y revient en partie 3).

**Visuel** : trois exemples cÃ´te Ã  cÃ´te (table, JSON, photo).

## Slide 8 â€” Ã€ quoi veut-on arriver ?
> **Â« Plus une donnÃ©e est propre, mieux c'est Â»**

- DonnÃ©es **fiables** (on peut s'y fier)
- **Accessibles** (trouvables, documentÃ©es)
- **SÃ©curisÃ©es** et **conformes**
- **ValorisÃ©es** (reporting, analytique, IA)

*Attention Ã  la nuance* : Â« propre Â» ne veut pas dire Â« parfaite Â» â†’ **adaptÃ©e Ã  l'usage** (fit for purpose).

**Visuel** : pyramide Fiable â†’ Accessible â†’ SÃ©curisÃ©e â†’ ValorisÃ©e.
**Notes** : Un coÃ»t de nettoyage existe : on investit lÃ  oÃ¹ l'usage le justifie.

## Slide 9 â€” Quid de l'IA ?
- L'IA amplifie la qualitÃ©â€¦ **et** la mauvaise qualitÃ© (*garbage in, garbage out*)
- Biais, donnÃ©es d'entraÃ®nement non reprÃ©sentatives
- TraÃ§abilitÃ© : d'oÃ¹ viennent les donnÃ©es d'entraÃ®nement ?
- Encadrement lÃ©gal : **AI Act** (voir partie 2)
- L'IA est aussi un outil pour la gouvernance : classification, dÃ©tection d'anomalies, catalogage automatique

**Visuel** : schÃ©ma Â« donnÃ©es â†’ modÃ¨le â†’ dÃ©cision Â», avec un point d'alerte sur chaque flÃ¨che.
**Notes** : Exemple TransCitÃ© : un modÃ¨le de prÃ©vision d'affluence entraÃ®nÃ© sur des donnÃ©es de pÃ©riode COVID donne des prÃ©visions fausses.

## Slide 10 â€” Le cycle de vie de la donnÃ©e
Collecte â†’ Transformation â†’ Stockage â†’ Exploitation â†’ Archivage â†’ Suppression

| Ã‰tape | Risque principal |
|---|---|
| Collecte | DonnÃ©es incomplÃ¨tes, collecte excessive |
| Transformation | AltÃ©ration, erreurs de rÃ¨gles |
| Stockage | Perte, fuite |
| Exploitation | Mauvaise interprÃ©tation, accÃ¨s abusif |
| Archivage | Conservation excessive |
| Suppression | Non-conformitÃ© (RGPD : droit Ã  l'effacement) |

**Visuel** : frise horizontale, avec un risque sous chaque Ã©tape.
**Notes** : Ce cycle est le **fil conducteur de tout le cours** : on retrouvera chaque Ã©tape dans la gouvernance, puis dans les pipelines.
