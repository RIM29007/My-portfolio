# Rim Benaich — Portfolio

> Modern, professional portfolio built with **Astro** and deployed on **Vercel**.

**Live site:** [https://portfolio-rim-benaich.vercel.app](https://portfolio-rim-benaich.vercel.app)

---

## Project Structure

```text
/
├── public/                  # Static assets (favicon)
├── src/
│   ├── components/          # Reusable Astro components
│   │   ├── Header.astro     # Sticky nav + mobile drawer + theme toggle
│   │   ├── Hero.astro       # Full-height hero section
│   │   ├── About.astro      # Numbered about cards
│   │   ├── Skills.astro     # Technical & soft skills grid
│   │   ├── Education.astro  # Timeline with connected dots
│   │   ├── Projects.astro   # Project cards with tech tags
│   │   ├── Contact.astro    # Contact form (formsubmit.co)
│   │   ├── Footer.astro     # Three-column footer
│   │   ├── BackToTop.astro  # Floating back-to-top button
│   │   ├── AiAssistant.astro # AI chatbot (client-side)
│   │   └── ResumeExport.astro # PDF/DOCX resume generator
│   ├── data/
│   │   └── portfolio.ts     # ← SINGLE DATA FILE to edit
│   ├── layouts/
│   │   └── BaseLayout.astro # HTML wrapper + global styles
│   └── pages/
│       └── index.astro      # Main page assembly
├── vercel.json              # Vercel alias config
├── astro.config.mjs         # Astro + Vercel adapter config
└── package.json
```

## Features

- **Glassmorphism design** with dark/light theme toggle
- **Dynamic navigation** — sections auto-hide when no data exists
- **AI Chatbot** — client-side assistant answering questions about the portfolio
- **Resume Export** — generate ATS-compatible PDF or DOCX from portfolio data
- **Scroll animations** — reveal-on-scroll with stagger effects
- **Responsive** — mobile-first, works on all devices
- **Contact form** — AJAX submission via formsubmit.co
- **Vercel Analytics** integration

## How to Update Content

Edit **one file only**: `src/data/portfolio.ts`

This central TypeScript file contains all personal info, skills, education, projects, social links, and more. Sections with empty arrays are automatically hidden.

## Commands

| Command           | Action                                    |
| :---------------- | :---------------------------------------- |
| `npm install`     | Install dependencies                      |
| `npm run dev`     | Start dev server at `localhost:4321`      |
| `npm run build`   | Build for production                      |
| `npm run preview` | Preview production build locally          |
| `vercel --prod`   | Deploy to Vercel production               |

## Tech Stack

- [Astro](https://astro.build) — Static site generator
- [TypeScript](https://www.typescriptlang.org) — Type-safe data layer
- [Vercel](https://vercel.com) — Hosting & deployment
- [jsPDF](https://github.com/parallax/jsPDF) — PDF resume generation
- [docx](https://github.com/dolanmiu/docx) — Word document generation
- [Lucide Icons](https://lucide.dev) — SVG icon system
