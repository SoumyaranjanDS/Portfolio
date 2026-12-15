# Soumyaranjan Sahoo — Developer Portfolio

An editorial, animation-driven developer portfolio built with **React 19**, **Vite 8**, **Tailwind CSS v4**, and **GSAP ScrollTrigger**, integrated with **Pyro** — a live RAG AI portfolio assistant.

Live Site: [soumya.site](https://soumya.site) · Pyro API Repo: [SoumyaranjanDS/Pyro](https://github.com/SoumyaranjanDS/Pyro)

---

## Key Features

- **Hero (`Hero.jsx`)**: Full-bleed parallax silhouette backdrop with `SOUMYA VERSE` split typography — alternating white and glowing-orange scratch fill/unfill on `SOUMYA`, ink-writing reveal + calligraphic swash on `VERSE`, and mouse-proximity color blending.
- **Kinetic About & Live GitHub Graph (`About.jsx`)**: Scroll-scrubbed GSAP statement, concise engineering bio, dynamic GitHub profile avatar/stats (`@SoumyaranjanDS`), and an interactive 52-week orange contribution heatmap.
- **3D Folder & Project Carousel (`Projects.jsx`)**: Scroll-driven 3D orange folder that opens to reveal an infinite-spin **3D cylindrical project carousel** (supporting both scroll and horizontal drag/button rotation), plus a studio browser-frame details modal with keyboard navigation and **`Ask Pyro`** integration.
- **Interactive Education Book (`Education.jsx`)**: Scroll-driven **3D open hardcover book** with stacked paper edges, curved spine shading, and bookmark ribbon on desktop, paired with a **top-flip desk calendar** (rapid `2023 → 2026` intro flip) on mobile.
- **Documentary Crime Wall (`Services.jsx`)**: Framed corkboard showcasing core skills (*Full Stack & Backend*, *Languages & Databases*, *DevOps & Cloud*, *AI / ML & Agents*) with ruled archival paper cards, masking tape, 3D push-pins, and shadowed connecting wires.
- **Unified Morphing Navbar (`Navbar.jsx`)**: Frosted-obsidian floating pill with scroll-direction hide/reveal, active section spy, and a fluid Dynamic-Island-style expanding mobile menu.
- **Pyro AI Chatbot (`PortfolioChat.jsx`)**: Frosted orange glass assistant with a custom fluffy Pyro mascot, rotating teaser bubble, quick-question chips, Web Audio sound effects, click-outside dismissal, and offline fallback answers.
- **Aurora Contact & Footer (`Contact.jsx`)**: Warm orange/amber aurora CTA with an inline EmailJS contact form and unified footer navigation.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite 8, Tailwind CSS v4 |
| **Animations** | GSAP + ScrollTrigger, Anime.js, CSS 3D Transforms |
| **Icons & UI** | `lucide-react`, Web Audio API |
| **Contact** | `@emailjs/browser` |
| **AI Assistant** | Pyro RAG API (`Express` + `LangChain` + `Pinecone` + `Groq`) |

---

## Project Structure

```text
newportfolio/
├── public/                     # Project previews, resume PDF, profile & hero images
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   └── Navbar.jsx      # Frosted-obsidian pill & morphing mobile menu
│   │   ├── sections/
│   │   │   ├── Hero.jsx        # Parallax hero & scratch/ink typography
│   │   │   ├── RoleMarquee.jsx # Role ticker
│   │   │   ├── About.jsx       # Scroll manifesto & live GitHub heatmap
│   │   │   ├── Skills.jsx      # Interactive OS-style skill folders
│   │   │   ├── Projects.jsx    # 3D folder -> 3D carousel & browser-frame modal
│   │   │   ├── Education.jsx   # 3D hardcover book (desktop) & flip calendar (mobile)
│   │   │   ├── Services.jsx    # Documentary crime wall capabilities board
│   │   │   └── Contact.jsx     # Aurora EmailJS form & unified footer
│   │   └── ui/
│   │       ├── Loader.jsx      # Initial page preloader
│   │       └── PortfolioChat.jsx # Pyro AI chat widget
│   ├── hooks/
│   │   └── useParallax.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js              # Local /api proxy to 127.0.0.1:3001
```

---

## Local Development

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment variables
Create a `.env` file in the root:
- For **local dev** with the Pyro backend running on port `3001`, you can omit `VITE_CHAT_API_URL` (Vite's `/api` proxy in `vite.config.js` forwards `/api/chat` to `http://127.0.0.1:3001`).
- For **production**, set:
  ```env
  VITE_CHAT_API_URL=https://pyro-idki.onrender.com/api/chat
  ```

### 3. Run dev server or production build
```bash
# Development
npm run dev

# Production build
npm run build
```
