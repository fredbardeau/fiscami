# Architecture — FiscAmi v0.2

## Principe architectural

Deux couches indépendantes :
- **Couche 1 — le cœur** : web app chat-first, mobile responsive, déployable seule
- **Couche 2 — connecteur optionnel** : skill OpenClaw pour accès via WhatsApp

Le cœur fonctionne sans la couche 2. La couche 2 ne fait qu'appeler la couche 1.

---

## Couche 1 — Web app

### Stack

- **Frontend** : Next.js 14 (App Router) + Tailwind CSS
  - Interface chat-first, mobile responsive
  - Un seul écran principal : la conversation

- **Backend** : Next.js API Routes (même repo)
  - Une seule route centrale : `/api/chat`
  - Gère texte, images et PDF en entrée

- **LLM** : API Anthropic Claude Sonnet (vision activée)
  - Traitement texte ET images/PDF scannés directement
  - Pas de pré-traitement : les documents arrivent tels quels en base64
  - Historique de conversation transmis à chaque appel (mémoire de session)

- **Persistance** : localStorage (côté client uniquement)
  - Historique de messages sauvegardé dans le navigateur
  - Reprise de session au rechargement de la page
  - Reset manuel possible ("nouvelle déclaration")
  - Aucun serveur impliqué dans la persistance

- **Hébergement** : Vercel

### Ce qui N'est PAS dans la stack
- Pas de base de données
- Pas d'authentification
- Pas de stockage fichiers côté serveur
- Pas de pdf-parse (Claude Vision remplace tout)

### Flux principal

```
Utilisateur (web ou mobile)
    │
    ├── Envoie un message texte
    │       └──→ /api/chat → Claude → réponse affichée
    │
    └── Envoie un document (PDF, photo, scan)
            └──→ encodage base64 côté client
                    └──→ /api/chat (image + historique) → Claude Vision
                            └──→ extraction cases + montants → réponse affichée
```

### API

| Route | Méthode | Description |
|---|---|---|
| `/api/chat` | POST | Reçoit `{ messages: Message[], file?: base64 }` → stream de réponse |

C'est tout. Une seule route.

### Structure des messages (format Anthropic)

```typescript
// Stocké dans localStorage et envoyé à chaque appel
interface Message {
  role: "user" | "assistant"
  content: string | ContentBlock[]  // string pour texte, array si document joint
}
```

### Prompt système (principes)

Claude joue le rôle d'un assistant fiscal pédagogique français. Il :
- Identifie le type de document uploadé et extrait les cases DGFIP avec numéros exacts
- Répond aux questions en langage naturel, sans jargon inutile
- Source chaque recommandation (impots.gouv, BOFiP, guide officiel)
- Signale quand une situation dépasse son périmètre
- Maintient le contexte de la session (situation familiale, documents déjà analysés)
- Propose un contrôle de cohérence quand l'utilisateur semble avoir terminé

### Structure du repo

```
fiscami/
├── CLAUDE.md
├── PRD.md
├── ARCHITECTURE.md
├── app/
│   ├── page.tsx              ← chat interface (écran unique)
│   └── api/
│       └── chat/route.ts     ← route unique
├── lib/
│   ├── prompts.ts            ← prompt système fiscal
│   └── storage.ts            ← helpers localStorage
├── components/
│   ├── ChatInterface.tsx
│   ├── MessageBubble.tsx
│   ├── FileUpload.tsx
│   └── DisclaimerBanner.tsx
└── openclaw-skill/           ← couche 2, optionnelle
    ├── SKILL.md
    ├── index.js
    └── README.md
```

---

## Couche 2 — Skill OpenClaw (optionnelle)

Un skill OpenClaw dans `openclaw-skill/`. Il appelle `/api/chat` de la couche 1. C'est un connecteur, pas une logique métier.

1. Reçoit message ou photo via WhatsApp
2. Encode en base64 si document
3. Appelle `POST fiscami.vercel.app/api/chat` avec historique
4. Retourne la réponse dans WhatsApp

Dépendances : instance OpenClaw configurée + numéro WhatsApp Business (Meta approval). Si OpenClaw change, la couche 1 n'est pas affectée.

---

## Décisions clés et trade-offs

| Décision | Raison | Trade-off |
|---|---|---|
| Claude Vision (pas pdf-parse) | Gère PDF, scans, photos sans pré-traitement | Coût tokens plus élevé sur les gros documents |
| localStorage (pas DB) | Persistance sans serveur, confidentialité | Données perdues si changement de navigateur |
| Une seule route API | Simplicité maximale pour le POC | À découper en v2 si besoin de logging/rate limiting |
| Deux couches séparées | Le cœur ne dépend pas d'OpenClaw | Légère duplication de la gestion du contexte |
| Vercel | Déploiement en 5 minutes, gratuit POC | À réévaluer si volume |
