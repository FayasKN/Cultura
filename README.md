# Cultura – Smart Cultural Guidance System

> 🌍 An AI-powered web application that provides real-time cultural guidance for global travelers.

---
Link- https://cultura-01.vercel.app/

## 📖 Overview

**Cultura** is a smart, client-side web application that helps travelers navigate cultural norms in different countries. Select a **country** and a **place type**, and the AI agent delivers personalized guidance including:

- ✅ **Do's** — Recommended behaviors
- ❌ **Don'ts** — Actions to avoid
- ⚠️ **Common Mistakes** — Frequent traveler errors
- 🔒 **Sensitive Topics** — Subjects to approach with care

---

## 🤖 AI Concepts Demonstrated

### 1. Rule-Based System
The core intelligence uses **IF-THEN rules** to match user input against a structured knowledge base:
```
IF (country = "Japan" AND place = "Temple")
THEN → return Japanese temple etiquette
```
Each rule maps a `(country, placeType)` pair to a set of cultural guidelines stored in `culturalData.js`.

### 2. Heuristic Decision Making
When an **exact match** isn't found, the agent applies a **heuristic fallback strategy**:
1. Try the exact `(country, place)` pair → highest confidence
2. If the place isn't available, pick the **closest available** place type for that country
3. If nothing matches, return a generic fallback message

This mirrors how heuristic search algorithms prioritize the most promising path.

### 3. Goal-Based Agent
The agent operates with a single **goal**: provide the most relevant cultural guidance to the user. Every decision — which data to retrieve, which fallback to apply — is driven by satisfying this goal. The agent's architecture follows the classic AI model:
```
Percepts (user input) → Rules (knowledge base) → Action (display guidance)
```

---

## 📁 Project Structure

```
Cultura/
│
├── index.html              → App shell with component slots
│
├── css/
│   ├── base.css            → Design tokens, reset, typography
│   ├── layout.css          → Page layout & responsive grid
│   ├── components.css      → UI component styles
│   └── animations.css      → Micro-animations & keyframes
│
├── js/
│   ├── main.js             → Entry point & orchestration
│   ├── ui.js               → DOM rendering & visual output
│   ├── agent.js            → Rule-based AI agent logic
│   └── utils.js            → Helper functions & validation
│
├── data/
│   └── culturalData.js     → Structured knowledge base
│
├── components/
│   ├── header.html         → Header (title + tagline)
│   ├── form.html           → Selection form (dropdowns + button)
│   ├── results.html        → Results output container
│   └── footer.html         → Footer (credits + AI tags)
│
└── README.md               → This file
```

---

## 🚀 How to Run

> **No server or build tools required!** However, since the app uses `fetch()` to load HTML components, you need to serve it via a local server (browsers block `fetch` on `file://` protocol).

### Option 1: VS Code Live Server (Recommended)
1. Open the `Cultura/` folder in **VS Code**
2. Install the **Live Server** extension
3. Right-click `index.html` → **Open with Live Server**

### Option 2: Python HTTP Server
```bash
cd Cultura
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

### Option 3: Node.js
```bash
npx serve .
```

---

## 🎨 Design Highlights

| Feature | Implementation |
|---------|---------------|
| **Typography** | Bricolage Grotesque (headings) + Gloock (body) via Google Fonts |
| **Color Palette** | Teal (primary) · Gold (accent) · Deep Blue (background) |
| **Glassmorphism** | `backdrop-filter: blur()` on cards with semi-transparent backgrounds |
| **Animations** | Fade-in, slide-up, float, pulse-glow with staggered delays |
| **Accessibility** | `prefers-reduced-motion` support, ARIA labels, semantic HTML |
| **Responsive** | Mobile-first grid layout with breakpoints at 480px, 640px, 768px |

---

## 🗺️ Supported Destinations

| Country | Place Types |
|---------|------------|
| 🇮🇳 India | Temple · Restaurant · Public Place · Authority Interaction |
| 🇯🇵 Japan | Temple · Restaurant · Public Place · Authority Interaction |
| 🇦🇪 UAE | Temple · Restaurant · Public Place · Authority Interaction |

---

## 📝 License

This project is built for educational purposes.
