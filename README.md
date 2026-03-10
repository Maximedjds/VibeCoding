# Héritage et Innovation : Paris 2024

> Une exploration interactive de l'héritage olympique et des innovations technologiques des Jeux de Paris 2024.

![Paris 2024](https://img.shields.io/badge/Paris-2024-D7C378?style=for-the-badge&labelColor=1D2228)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&labelColor=1D2228)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&labelColor=1D2228)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38BDF8?style=for-the-badge&logo=tailwindcss&labelColor=1D2228)

---

## ✨ Présentation

Application web single-page interactive, construite dans un style **Art Déco premium** aux couleurs officielles des JO Paris 2024 (Or `#D7C378`, Marine `#1D2228`, Blanc). Elle explore quatre grandes thématiques :

1. **L'Écosystème JO** — carte organisationnelle interactive (CIO, CNOSF, COJO, SOLIDEO, État)
2. **Performance Dashboard** — analyse des 4 médailles d'or de Léon Marchand
3. **Récit Immersif** — impact des JO sur la Seine-Saint-Denis (Karim & son quartier)
4. **Innovation Report** — Blockchain, Hydrogène, 5G et IA au service des Jeux

---

## 🚀 Démarrage rapide

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
# → http://localhost:5173

# Build de production
npm run build
```

---

## 🛠️ Stack technique

| Outil | Usage |
|---|---|
| **React 18** + **Vite 5** | Framework & bundler |
| **Tailwind CSS 3** | Styling utilitaire + tokens Paris 2024 |
| **Framer Motion** | Animations, transitions, flip 3D |
| **Recharts** | BarChart (performances) + RadarChart (innovations) |
| **Lucide React** | Icônes |
| **Radix UI** | Composants accessibles (Dialog) |
| **clsx** + **tailwind-merge** | Utilitaire `cn()` |

---

## 📁 Structure du projet

```
src/
├── components/
│   ├── Navbar.jsx        # Navigation sticky avec indicateur de section active
│   ├── Hero.jsx          # Section d'accueil animée
│   └── Footer.jsx        # Pied de page Art Déco
├── sections/
│   ├── EcosystemeJO.jsx       # Grille hexagonale interactive
│   ├── PerformanceDashboard.jsx # BarChart Léon Marchand + modale détail
│   ├── RecitImmersif.jsx       # Cartes Before/After 3D + timeline
│   └── InnovationReport.jsx    # Tech Badges + RadarChart comparatif
├── lib/
│   ├── data.js           # Toutes les données statiques de l'application
│   └── utils.js          # Utilitaire cn() (clsx + tailwind-merge)
├── App.jsx               # Shell principal, tracking de section active
├── main.jsx              # Point d'entrée React
└── index.css             # Styles globaux, tokens Art Déco, animations
```

---

## 🎨 Système de design

| Token | Valeur | Usage |
|---|---|---|
| `gold` | `#D7C378` | Titres, accents, boutons CTA |
| `navy` | `#1D2228` | Fond principal |
| `cream` | `#F5F0E8` | Texte principal |
| Font display | Cormorant Garamond | Titres (style Art Déco) |
| Font heading | Oswald | Labels, badges, navigation |
| Font body | Inter | Texte courant |

---

## ⚡ Fonctionnalités interactives

- **Navbar** : suivi de section actif via `IntersectionObserver`, menu mobile animé
- **Hexagones** : clic → panneau de détail avec connexions cliquables
- **BarChart** : clic sur une barre → modale animée avec PB / Record du Monde
- **Cartes Before/After** : flip 3D CSS (`perspective` + `rotateY` Framer Motion)
- **Tech Badges** : sélection multiple → RadarChart mis à jour dynamiquement

---

## 📊 Données Léon Marchand (Paris 2024)

| Épreuve | Résultat | Δ vs PB | WR |
|---|---|---|---|
| 400m Quatre Nages | 4:02.95 | +0.45s | — |
| 200m Quatre Nages | 1:54.06 | **-0.76s** | 🌍 |
| 200m Papillon | 1:51.21 | **-1.22s** | 🌍 |
| 200m Brasse | 2:05.85 | **-0.74s** | 🌍 |

---

*Projet réalisé dans le cadre d'un exercice de Vibe Coding — Ynov 2024.*