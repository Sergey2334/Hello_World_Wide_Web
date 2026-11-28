<div align="center">

![Byte waving hello](./public/byte-hello.svg)

# 🌐 Hello_World_Wide_Web

> *"01001000 01101001! (That's 'Hi' in binary - I'm **Byte**.) Welcome to our clean-architecture sandbox, where the state is predictable and the bugs are strictly educational."* 👋⚡

A modular **React Super-App** built as a B.Sc. Computer Science (Year 2) engineering sandbox to practice **real-world software architecture**, **scalable modularity**, **OOP principles**, and **zero-hardcoding conventions** (with Byte supervising from the corner).

[![Live Demo](https://shields.io🚀_Live_Demo-Play_Now-10b981?style=for-the-badge)](https://sergey2334.github.io/Hello_World_Wide_Web/)
[![Live Demo](https://shields.io🕹️_PLAY_LIVE-99%25_Bug_Free_Probably-aa3bff?style=for-the-badge&labelColor=1e2029)](https://sergey2334.github.io/Hello_World_Wide_Web/)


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
  <sub>Built with curiosity, clean architecture, zero spaghetti, and emotional support from <b>Byte</b> ⚡</sub>
</div>