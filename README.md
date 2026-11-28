<div align="center">

<!-- Animated SVG Cyber-Sprite ("Byte") Saying Hello! -->
<svg width="130" height="130" viewBox="0 0 130 130" fill="none" xmlns="http://w3.org">
  <defs>
    <linearGradient id="spriteGrad" x1="23" y1="28" x2="107" y2="106" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#7e22ce" />
      <stop offset="100%" stop-color="#3b0764" />
    </linearGradient>
    <radialGradient id="auraGrad" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#aa3bff" stop-opacity="0.45" />
      <stop offset="100%" stop-color="#aa3bff" stop-opacity="0" />
    </radialGradient>
  </defs>

  <!-- Ambient Glow -->
  <circle cx="65" cy="68" r="55" fill="url(#auraGrad)" />

  <!-- Glowing Antenna -->
  <line x1="65" y1="26" x2="65" y2="12" stroke="#c084fc" stroke-width="4" stroke-linecap="round" />
  <circle cx="65" cy="10" r="6" fill="#34d399">
    <animate attributeName="r" values="5.5;7.5;5.5" dur="1.8s" repeatCount="indefinite" />
  </circle>

  <!-- Cute Ears -->
  <circle cx="26" cy="52" r="12" fill="#aa3bff" />
  <circle cx="104" cy="52" r="12" fill="#aa3bff" />

  <!-- Rounded Body -->
  <rect x="23" y="28" width="84" height="78" rx="38" fill="url(#spriteGrad)" stroke="#c084fc" stroke-width="2.5" />

  <!-- Glossy Dark Visor -->
  <rect x="33" y="44" width="64" height="40" rx="20" fill="#0f1117" stroke="rgba(255,255,255,0.18)" stroke-width="1.5" />

  <!-- Rosy Cheeks -->
  <ellipse cx="42" cy="73" rx="5" ry="3" fill="#f472b6" opacity="0.85" />
  <ellipse cx="88" cy="73" rx="5" ry="3" fill="#f472b6" opacity="0.85" />

  <!-- Happy Curved Eyes (^ ^) -->
  <path d="M45 62 Q50 54 55 62" stroke="#34d399" stroke-width="3.5" stroke-linecap="round" fill="none" />
  <path d="M75 62 Q80 54 85 62" stroke="#34d399" stroke-width="3.5" stroke-linecap="round" fill="none" />

  <!-- Happy Smile -->
  <path d="M58 72 Q65 81 72 72" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" fill="none" />

  <!-- Floating Paws (Right Paw Waving!) -->
  <ellipse cx="36" cy="110" rx="10" ry="6" fill="#c084fc" opacity="0.9" />
  <ellipse cx="98" cy="102" rx="10" ry="6" fill="#c084fc" opacity="0.95" transform="rotate(-25 98 102)">
    <animateTransform attributeName="transform" type="rotate" values="-15 98 102;-38 98 102;-15 98 102" dur="1.2s" repeatCount="indefinite" />
  </ellipse>
</svg>

# 🌐 Hello_World_Wide_Web

> *"Hi! I'm **Byte** - welcome to our Web Programming lab!"* 👋⚡

A modular **React Super-App** built as a B.Sc. Computer Science (Year 2) engineering sandbox to practice **real-world software architecture**, **scalable modularity**, **OOP principles**, and **zero-hardcoding conventions**.

</div>

---

## 🎯 Project Vision


Let’s be honest: it is way too easy for a React project to slowly mutate into a 900-line `App.jsx` held together by `console.log("why is this running twice")`, magic numbers, and pure hope.

**`Hello_World_Wide_Web`** is our playground for building things the clean, scalable way right from the start.

Instead of wiring everything into one giant tangle, this repo operates as an **Arcade-Style Super-App** a modular sandbox where independent micro-apps live inside a plug-and-play shell, guarded by strict real-world engineering habits:

- **Zero Hardcoding (No Magic Numbers Allowed):** Strings, limits, messages, and theme colors live in dedicated config files and CSS tokens never hidden inside JSX like secret Easter eggs.
- **Strict Feature Isolation:** Mini-apps inside `src/apps/` are polite neighbors—they never reach over the fence to import directly from one another.
- **OOP & Separation of Concerns:** Business logic and domain models live inside clean JavaScript classes/services, leaving React components free to do what they do best: render pixels.
- **Event-Driven Mascot Architecture:** Shared Context (`CelebrationContext`) lets any mini-app summon **Byte** to celebrate your milestones without tightly coupling your UI to a cyber-sprite.

---

## 🏗️ Project Architecture

Every folder here has a strict job description, no mystery drawers allowed:

```text
src/
├── apps/                       # Self-contained micro-applications (each guarded by an index.jsx barrel!)
│   ├── home/                   # Landing dashboard & interactive Byte playground
│   │   └── index.jsx           # Public entry point for Home
│   └── todo-list/              # Focus Tasks app (drag-to-reorder, progress tracking)
│       ├── components/         # Private feature UI (TodoItem)
│       ├── config/             # Feature constants & Byte celebration messages
│       ├── DoToList.jsx        # Core feature component
│       └── index.jsx           # Barrel export (the ONLY door into todo-list)
├── registry/                   # Single source of truth for registered mini-apps
│   └── appsRegistry.js         # Lazy-loaded app manifest (plug-and-play tabs)
├── shells/                     # Application layout & window management
│   └── arcade-shell/
│       └── components/
│           ├── ArcadeShell.jsx         # Main viewport wrapper
│           ├── TopSwitcherBar.jsx      # Animated tab switcher & theme toggle
│           └── ByteCornerOverlay.jsx   # Global celebration mascot overlay
├── shared/                     # Cross-app reusable building blocks
│   ├── config/                 # Global configuration tokens
│   ├── context/                # Global state providers (CelebrationContext)
│   ├── hooks/                  # Reusable custom hooks (useTheme)
│   └── ui/                     # Dumb, reusable UI components (CuteCreature, AppLoader)
├── App.jsx                     # Root orchestrator with Suspense & Framer Motion
└── index.css                   # CSS Custom Properties (Dark & Vite-inspired Light themes)
```

> **The Barrel Rule (`index.jsx`):** Every mini-app inside `src/apps/` exposes a single `index.jsx` barrel file. The registry and shell only knock on the front door-they never rummage through a feature's internal `components/` or `config/` folders.
> 
---

## 🚀 Getting Started

This project uses **[pnpm](https://pnpm.io)** because life is too short to download the same `node_modules` folder seventeen times.

```bash
# 1. Clone the repository
git clone https://github.com/Sergey2334

# 2. Navigate into the project directory
cd Hello_World_Wide_Web

# 3. Install dependencies
pnpm install

# 4. Fire up the dev server
pnpm dev
```

*(Don't have `pnpm` yet? Install it globally with `npm install -g pnpm` and enjoy reclaiming gigabytes of SSD space.)*

---

<div align="center">
  <sub>Built with curiosity, clean architecture, and a little help from <b>Byte</b> ⚡</sub>
</div>