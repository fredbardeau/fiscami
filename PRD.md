# FiscAmi — PRD v0.1

## Problème

Remplir sa déclaration d'impôts est anxiogène pour une majorité de Français, même dans les cas courants. Les causes sont multiples et cumulatives :
- Les documents utiles (relevés bancaires, reçus fiscaux, avis de taxe foncière, relevés d'assurance-vie, etc.) arrivent de sources multiples et à des moments différents
- Les informations pour "bien faire" sont éparpillées entre impots.gouv, guides fiscaux, sites spécialisés, documents envoyés par les tiers (banques, employeurs, assurances)
- Il n'existe pas de "2ème avis" accessible : peu appellent l'administration, peu ont un comptable, les aidants proches sont souvent ni compétents ni disponibles
- Le résultat est anxiogène : on n'est jamais sûr de n'avoir rien oublié, de ne pas avoir commis d'erreur

## Solution

Une application desktop et mobile, open source, qui combine :
1. **Upload de documents** — l'utilisateur dépose ses documents fiscaux (PDF, photos), l'app extrait les informations pertinentes et identifie les cases correspondantes
2. **Chat guidé** — un assistant conversationnel répond aux questions, explique les cases, propose un contrôle de cohérence final
3. **Transparence des sources** — chaque recommandation est sourcée (bulletin officiel, guide impots.gouv, texte de loi)

L'app n'est pas un logiciel de comptabilité. C'est un ami compétent qui t'aide à comprendre ce que tu fais et à ne rien oublier. Elle documente ses sources mais n'engage pas sa responsabilité sur le résultat final.

## Utilisateurs cibles

**Persona principal — Le particulier autonome anxieux**
Salarié prélevé à la source, situation fiscale courante (enfants, divorce éventuel, propriétaire ou locataire, quelques placements). Compétent numériquement mais pas fiscalement. Veut faire ça seul mais cherche une validation externe. Aujourd'hui il appelle un ami ou laisse trainer jusqu'au dernier moment.

**Persona secondaire — L'aidant associatif ou familial** *(v2)*
Aide 20-50 personnes par an à remplir leur déclaration. A besoin d'un outil, pas d'une pédagogie. Hors scope v1.

## Cas couverts par la v1 (80/20)

- Revenus salariaux prélevés à la source
- Enfants à charge, garde alternée, pension alimentaire versée/reçue
- Propriétaire résidence principale (taxe foncière, intérêts d'emprunt si applicable)
- Locataire (rien de particulier, mais rassurance)
- Compte-titres ordinaire (plus-values, dividendes)
- Assurance-vie (rachats partiels)
- Dons avec reçus fiscaux (associations, partis politiques)
- Réductions d'impôt courantes (emploi à domicile, frais de garde)

## Cas hors scope v1

- Revenus fonciers (location meublée, LMNP, SCI)
- Revenus indépendants / micro-entreprise
- Patrimoine complexe (démembrement, succession)
- Impôt sur la fortune immobilière (IFI)
- Non-résidents fiscaux

## User stories MVP

1. En tant qu'utilisateur, je veux uploader mes documents fiscaux pour que l'app identifie automatiquement les cases et montants correspondants
2. En tant qu'utilisateur, je veux poser une question en langage naturel ("j'ai reçu un reçu fiscal d'une asso, qu'est-ce que je fais ?") et obtenir une réponse sourcée
3. En tant qu'utilisateur, je veux un récapitulatif de ma situation avant soumission, avec les cases à remplir et les montants, exportable en PDF
4. En tant qu'utilisateur, je veux un contrôle de cohérence ("tu as déclaré X enfants mais pas de frais de garde — tu en as ?") pour ne rien oublier
5. En tant qu'utilisateur, je veux comprendre pourquoi on me demande telle information, avec le lien vers la source officielle

## Critères de succès (mesurables)

- Un utilisateur avec une situation standard (salarié, 1 enfant, quelques dons) peut finaliser sa déclaration en moins de 30 minutes, sans appeler personne
- Taux de satisfaction post-utilisation > 80% sur "je me sens plus confiant sur ma déclaration"
- 0 erreur factuelle dans les recommandations sur les 10 cas couverts (validé manuellement)

## Positionnement légal

L'app est un outil pédagogique et d'aide à la saisie. Elle documente toutes ses recommandations avec des sources officielles vérifiables. Elle ne fournit pas de conseil fiscal au sens légal. Un disclaimer clair est affiché à l'entrée et sur chaque recommandation sensible. Le code est open source et auditable.

## Données et confidentialité

Les documents uploadés transitent par un LLM cloud (API Anthropic) pour extraction et analyse. Un disclaimer explicite est affiché avant tout upload : "Vos documents sont envoyés à un service tiers pour analyse. Ne rien stocker côté serveur au-delà du traitement immédiat. L'utilisateur consent explicitement avant de continuer.

Aucune donnée n'est conservée entre sessions (pas de base de données utilisateur, pas de compte).

## Usage proxy (v1)

Un utilisateur peut utiliser l'app pour aider quelqu'un d'autre — il uploade les documents de cette personne et pose les questions en son nom. Pas de gestion de compte ou de profil lié : chaque session est indépendante. Le disclaimer confidentialité s'applique de la même façon.

## Ce qu'on ne fait PAS en v1

- Connexion directe à impots.gouv (API non publique)
- Compte utilisateur ou stockage persistant des données
- Déclarations complexes (voir hors scope)
- Garantie de résultat ou prise en charge des erreurs
