# REALTEJ — Developer Portfolio

Personal developer portfolio of **Sarthak Bhujbal (`@realtej`)**, an aspiring Full Stack Developer and Computer Engineering student in Pune, India. Built with React and Vite, translating the visual identity of [github.com/realtej/realtej](https://github.com/realtej/realtej) into a modular, responsive web application.

---

## Overview

Rather than a generic template, this portfolio is structured as a clean, editorial developer environment with a dark charcoal foundation (`#09090b`), deep burgundy accents (`#8b1e24`), off-white and muted grey typography, and clear separation between UI components, section views, structured data files, and stylesheets.

---

## Features

- **01 // Home:** Developer identity, `REALTEJ` wordmark and banner, active build status, quick section navigation, and social links.
- **02 // About:** Personal background, academic context, engineering philosophy, and creative interests.
- **03 // Projects:** Expandable project cards (`CartVia`, `T.H.E.I.A`, `Snake Species Identifier`) plus a live **Open Source & Public GitHub** panel powered by the public GitHub REST API (`api.github.com/users/realtej`).
- **04 // Stack:** Organized across Programming Languages, Frontend, Backend, Databases, Development Tools, and Creative & Development Exploration, with honest proficiency indicators (`Actively Using`, `Learning`, `Experimenting With`).
- **05 // Journey:** Chronological timeline covering education at JSPM's Jayawantrao Sawant Polytechnic (2024–2027), engineering milestones, and reserved slots for upcoming certifications.
- **06 // WorkLog:** Filterable development journal backed by `src/data/worklog.js` for straightforward updates.
- **07 // Contact:** Direct email, social channels, resume PDF download slot (`public/resume/`), and a `mailto:` draft composer without fake form submissions.
- **Responsive Design:** Tested across desktop, laptop, tablet, and mobile viewports with a dedicated mobile navigation drawer.

---

## Tech Stack

- **Framework:** React 19
- **Build Tool:** Vite 8
- **Language:** JavaScript (ES Modules)
- **Styling:** Vanilla CSS (`variables.css`, `global.css`, `responsive.css`)
- **Linting:** `oxlint`
- **Deployment Target:** Vercel (`vercel.json` included)

---

## Project Structure

```text
realtej-portfolio/
├── public/
│   ├── assets/              # web-banner.png, realtej-jagged.png, spider-motif.svg
│   ├── images/              # Project images & media
│   ├── resume/              # Place Sarthak-Bhujbal-Resume.pdf here
│   └── stickers/            # sticker-deck.svg
├── src/
│   ├── components/          # Navbar, Footer, SectionHeading, ProjectCard, SocialLinks, Icons
│   ├── data/                # projects.js, stack.js, journey.js, worklog.js
│   ├── sections/            # Home, About, Projects, Stack, Journey, WorkLog, Contact
│   ├── styles/              # variables.css, global.css, responsive.css
│   ├── App.jsx
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```

---

## Installation & Development

```bash
# Clone the repository
git clone https://github.com/realtej/portfolio.git
cd portfolio

# Install dependencies
npm install

# Start the development server
npm run dev
```

### Available Scripts

- `npm run dev` — Start Vite development server
- `npm run lint` — Run `oxlint` static checks
- `npm run build` — Create production bundle in `dist/`
- `npm run preview` — Preview the production build locally

---

## Deployment (Vercel)

1. Import `https://github.com/realtej/portfolio` into Vercel.
2. Keep the default Vite preset:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. `vercel.json` is included for SPA fallback routing.
4. Before publishing, place your exported resume PDF at `public/resume/Sarthak-Bhujbal-Resume.pdf`.

---

## Credits

Designed and maintained by **Sarthak Bhujbal (`@realtej`)**.
Visual identity assets adapted from [realtej/realtej](https://github.com/realtej/realtej).
