# Digest Télécoms Canada — Application React

Application React complète de surveillance du secteur des télécommunications canadien.
Bell · Rogers · Telus · CRTC · Opérateurs régionaux

## Démarrage rapide

```bash
npm install
npm run dev
```

## Déploiement Vercel (1 clic)

1. Poussez ce dossier sur GitHub
2. Connectez-vous sur vercel.com
3. "New Project" → importez le repo
4. Vercel détecte automatiquement Vite → Deploy

## Déploiement Netlify

```bash
npm run build
# Glissez le dossier dist/ sur netlify.com/drop
```

## Structure

```
src/
├── components/
│   ├── Masthead.jsx        → Header bilingue + sélecteur de langue
│   ├── Ticker.jsx          → Barre d'alertes animée
│   ├── OperatorCard.jsx    → Carte opérateur (Bell/Rogers/Telus)
│   ├── ReportEngine.jsx    → Moteur de génération IA
│   ├── Footer.jsx          → Pied de page
│   └── BalanceScale.jsx    → SVG balance (identité visuelle)
├── context/
│   └── LangContext.jsx     → Contexte de langue FR/EN
├── hooks/
│   ├── useReport.js        → Hook génération rapport IA
│   └── useAggregator.js    → Hook agrégateur actualités
├── lib/
│   └── translations.js     → Toutes les traductions FR/EN
├── pages/
│   ├── HomePage.jsx        → Page principale (toutes sections)
│   └── HomePage.module.css → Styles CSS modules
└── styles/
    └── globals.css         → Variables CSS globales
```

## Technologies

- React 18 + Vite
- CSS Modules (zéro dépendance CSS externe)
- Claude API (claude-sonnet-4-20250514) avec web_search
- Fonts : Playfair Display + DM Sans + DM Mono

## Contact

Landry — landry@nomadtelecom.ca — 613-978-6889
