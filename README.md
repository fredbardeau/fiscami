# FiscAmi 🇫🇷

Assistant IA pour aider les particuliers français à remplir leur déclaration d'impôts.

👉 **[fiscami-gamma.vercel.app](https://fiscami-gamma.vercel.app)**

## Ce que ça fait

- Upload de documents fiscaux (PDF, photos, scans) → extraction automatique des cases DGFIP
- Chat en langage naturel pour répondre à vos questions fiscales
- Vérification en temps réel sur impots.gouv.fr et le BOFiP
- Contrôle de cohérence avant soumission
- 100% local côté persistance — aucune donnée stockée sur un serveur

## Cas couverts (v1)

Salaires • Enfants à charge et garde alternée • Pension alimentaire • PER et épargne retraite • Compte-titres et assurance-vie • Dons avec reçus fiscaux • Emploi à domicile • Frais de garde

## Stack

- Next.js 14 + Tailwind CSS
- API Anthropic Claude Sonnet (vision + web search)
- localStorage pour la session (pas de base de données)
- Déployé sur Vercel

## Déployer votre propre instance

```bash
git clone https://github.com/fredbardeau/fiscami.git
cd fiscami
npm install
cp .env.example .env.local
# Ajoutez votre ANTHROPIC_API_KEY dans .env.local
npm run dev
```

## Disclaimer

FiscAmi est un outil pédagogique. Il ne fournit pas de conseil fiscal au sens légal.
Vérifiez toujours les recommandations sur [impots.gouv.fr](https://impots.gouv.fr).

## Contribuer

Les contributions sont bienvenues — notamment pour étendre les cas couverts,
améliorer le prompt système, ou ajouter le connecteur WhatsApp via OpenClaw.

## Licence

MIT
