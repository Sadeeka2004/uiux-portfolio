# Pathima Sadeeka — UI/UX Portfolio

A dark, editorial portfolio for UI/UX and web design, built with React and Vite. It presents three honest case studies, one fully designed in Figma and two built as working websites, together with my experience, skills and certifications.

**Live site:** https://sadeeka2004.github.io/uiux-portfolio/

![Portfolio homepage](docs/home.png)

## About

I'm a Bachelor of Information Technology (BIT) undergraduate at the University of Moratuwa, Sri Lanka, focused on UI/UX design and front-end development. This portfolio shows how I work: understanding the problem, designing the interface, and building it.

## Case studies

| Project | Type | What it shows |
|---|---|---|
| **Finora** | Mobile app UI/UX concept (Figma) | 12 high-fidelity screens, wireframes, a clickable prototype and design decisions |
| **DayTrace Kegalle** | Full-stack web application (React, Node.js, Express, MongoDB, Leaflet) | Stakeholder research, user interviews, interface design, implementation and 22 manual test cases |
| **FreshBite Café** | Website design and front-end build (HTML, CSS, JavaScript) | Visual direction, layout, typography and responsive structure |

Each case study states clearly what was researched and tested. Where formal user research or usability testing was not carried out, the case study says so.

![Case study page](docs/case-study.png)

## Features

- Dark theme with consistent colours across the homepage and case study pages
- Hero entrance animation, scroll reveals, an animated keyword strip and a scroll progress bar
- Respects "reduced motion" settings in the visitor's device
- Downloadable CV and icon links to LinkedIn, GitHub and email
- Sections for experience, skills, education and certifications
- Responsive layout for mobile, tablet and desktop
- Case study pages that always open from the top

## Tech stack

- React 19 and React Router (HashRouter, so it works on GitHub Pages)
- Vite
- lucide-react icons
- Plain CSS with design tokens (colours and type set as CSS variables)
- Deployed with `gh-pages`

## Project structure

```
src/
  App.jsx                 Routes and scroll-to-top
  PortfolioHome.jsx       Homepage sections and data
  pages/CaseStudy.jsx     Case study template
  data/caseStudies.js     Case study content
  components/             Case study layout and styles
  App.css                 Homepage styles
public/
  Pathima-Sadeeka-CV.pdf  CV used by the Download CV buttons
```

## Run locally

```bash
git clone https://github.com/Sadeeka2004/uiux-portfolio.git
cd uiux-portfolio
npm install
npm run dev
```

## Build and deploy

```bash
npm run build      # production build in dist/
npm run preview    # preview the build locally
npm run deploy     # publish to GitHub Pages
```

The base path is set to `/uiux-portfolio/` in `vite.config.js`. If you rename the repository, update it there.

## Update the CV

Replace `public/Pathima-Sadeeka-CV.pdf` with the new file (keep the same name), then run `npm run deploy`.

## Connect

- LinkedIn: https://www.linkedin.com/in/pathima-sadeeka
- GitHub: https://github.com/Sadeeka2004
- Email: fathimasadeeka10@gmail.com

---

© Pathima Sadeeka. The designs, text and case study content in this repository are my own work. Please ask before reusing them.
