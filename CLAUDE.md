# FiscAmi — Contexte pour Claude Code

## Ce qu'on construit
Une web app chat-first qui aide les particuliers français à remplir leur déclaration d'impôts. L'utilisateur envoie des messages et des documents (PDF, photos, scans), Claude les analyse et guide la déclaration case par case, en sourçant chaque recommandation sur les sources officielles (impots.gouv, BOFiP).

## Stack
- Next.js 14 App Router + Tailwind CSS
- API Anthropic Claude Sonnet avec vision (une seule route `/api/chat`)
- localStorage pour la persistance de session (pas de DB)
- Déployé sur Vercel

## Conventions
- TypeScript strict
- Composants dans `components/`, logique dans `lib/`
- Le prompt système fiscal est dans `lib/prompts.ts` — ne jamais l'inliner dans les routes
- Toutes les clés API dans `.env.local`, jamais dans le code

## État actuel
- [ ] Initialisation du projet Next.js
- [x] Route `/api/chat` avec streaming
- [x] Composant ChatInterface
- [x] Composant FileUpload (drag & drop + base64)
- [x] Prompt système fiscal v1
- [ ] localStorage session store
- [ ] DisclaimerBanner
- [ ] Déploiement Vercel

## Règles importantes
- Ne jamais stocker de données utilisateur côté serveur
- Chaque réponse fiscale doit inclure une source officielle (URL)
- Le disclaimer doit être visible en permanence dans l'UI
- Tester avec de vrais documents fiscaux avant de déclarer une feature terminée
