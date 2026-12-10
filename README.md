# Althea Tiara Cleofas (Ara) — Personal Professional Portfolio (`thegoated.ara-portfolio`)

A modern, responsive personal portfolio website for **Althea Tiara Cleofas** (**Ara** / `thegoated.ara`), built with React, TypeScript, Tailwind CSS, Motion, and Vite. Designed with a Dark Modern Professional aesthetic (defaulting to dark mode with a persistent dark/light theme toggle).

## Features

- **Animated Intro Screen**: Smooth blur-to-clear text reveal and subtle ambient lighting on every fresh visit, transitioning cleanly to the **About Me** section aligned below the sticky header.
- **Dark Modern Professional Design**: Default dark mode on first visit with a light mode toggle saved in `localStorage` (independent of OS theme preferences), plus full `prefers-reduced-motion` accessibility support.
- **Responsive Navigation**: Smooth-scrolling desktop navigation with active section indicator, `"Portfolio"` header branding, and an accessible animated mobile menu.
- **Complete Portfolio Sections**:
  - **Home / Hero**: Full professional name, four core specialties, introduction, and action buttons (`View My Portfolio`, `Explore My Experience`, `Contact Me`, and `Download Resume`).
  - **About Me**: Includes full name (`Althea Tiara Cleofas`), preferred name (`Ara`), focus areas, and professional background.
  - **Professional Experience**: Vertical timeline featuring WildByte Studios, Lokalidad Studio — Merkado, and GamerzNet Computer Shop.
  - **Core Competencies & Technical Proficiency**: Organized skills and tool categories without artificial ratings.
  - **Education & Professional Development**: Verified academic background and online training details.
  - **Selected Portfolios**: Five direct links to specialized GitHub portfolio folders.
  - **Let's Connect**: Clickable contact cards for Email (with quick-copy), GitHub, Discord, Facebook, and Telegram.
- **Official Resume PDF**: Opens `public/assets/resume.pdf` directly in a new browser tab with built-in preview and download support.
- **Local Hostname & HTTPS GitHub Pages Ready**: Serves from `/` locally at `http://thegoated.ara-portfolio` during development and builds with `base: '/professional-portfolio/'` for secure HTTPS hosting at `https://thegoatedara.github.io/professional-portfolio/`.

## Project Structure

```text
├── .github/workflows/deploy.yml   # GitHub Actions workflow for GitHub Pages (HTTPS)
├── index.html                     # HTML entry point, HTTPS metadata, and theme bootstrap
├── public/
│   └── assets/
│       └── resume.pdf             # Official resume PDF opened by "Download Resume"
├── src/
│   ├── components/                # Modular UI sections (IntroScreen, Navbar, Hero, About, etc.)
│   ├── data/
│   │   └── portfolioData.ts       # Editable portfolio content, links, and experience data
│   ├── App.tsx                    # Main application shell, scroll alignment, and theme state
│   ├── index.css                  # Tailwind CSS v4 styles, dark variant, and reduced-motion rules
│   └── main.tsx                   # React entry point
├── preview-windows.bat            # Windows 11 launcher for http://thegoated.ara-portfolio
├── package.json                   # Project identity, dependencies, and npm scripts
├── package-lock.json              # Locked dependency versions for reproducible installs
├── vite.config.ts                 # Vite config (host allowance and /professional-portfolio/ build base)
├── README.md                      # Project overview
└── WEBSITE-SETUP.md               # Beginner guide: Windows hosts, port 80, editing, & HTTPS deployment
```

## Quick Commands

```bash
# Install dependencies
npm install

# Run local development server at http://thegoated.ara-portfolio (port 80)
npm run dev:local-domain

# Run local development server on port 3000 (http://localhost:3000)
npm run dev

# Type-check with TypeScript
npm run lint

# Build production files into dist/
npm run build

# Preview production build locally
npm run preview
```

For beginner-friendly instructions on Windows 11 hosts setup, checking port 80, editing content, deploying to GitHub Pages, and connecting a future public custom domain, see **`WEBSITE-SETUP.md`**.
