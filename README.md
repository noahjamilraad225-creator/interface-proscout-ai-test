# ProScout AI

Site vitrine de **ProScout AI** — plateforme de détection, d'analyse vidéo et d'évaluation de talents par intelligence artificielle.

## Stack technique

- **React 19** & **TypeScript**
- **Vite 8**
- **Tailwind CSS v4**
- **Framer Motion**
- **React Router v7**
- **Lucide React**

## Démarrage rapide

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer le serveur de développement
npm run dev
```

Ouvrez ensuite l'URL affichée dans le terminal (par défaut `http://localhost:5173/`).

## Scripts disponibles

| Commande | Description |
| --- | --- |
| `npm run dev` | Lance le serveur de développement Vite |
| `npm run build` | Vérifie les types TypeScript (`tsc -b`) et génère le build de production dans `dist/` |
| `npm run lint` | Analyse le code avec `oxlint` |
| `npm run preview` | Prévisualise le build de production en local |

## Structure du projet

```text
├── public/
│   ├── favicon.svg
│   └── images/           # Visuels et maquettes SVG
├── src/
│   ├── components/       # Composants réutilisables (Navbar, Footer, UI, FaqAccordion…)
│   ├── data/             # Données éditoriales et structurées (siteData.ts)
│   ├── pages/            # Pages de l'application
│   ├── App.tsx           # Routeur et chargement paresseux des pages
│   ├── index.css         # Configuration Tailwind CSS et variables de thème
│   └── main.tsx          # Point d'entrée React
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Routes principales

- `/` — Page d'accueil
- `/services` — Fonctionnalités
- `/events` — Événements & Webinaires
- `/community` — Réseau de Scouts
- `/coach` — Équipe
- `/join` — Tarifs
- `/court` — Demande de démo IA
- `/blog` — Playbook / Articles
- `/about` — À propos
- `/contact` — Contact
- `/privacy-policy` & `/terms` — Pages légales
