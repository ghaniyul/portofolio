# portofolio

Personal portfolio of Ghaniyul Amri Caulava, Informatics Engineering at ITB. One page: hero, about and education, achievements with certificates, skills, services, projects and contact.

## Stack

- React 19 and Vite
- GSAP (ScrollTrigger, SplitText, Flip) for scroll and entrance motion
- Lenis for smooth scrolling
- Canvas 2D for the portrait burn reveal (`src/sections/heroReveal.js`)
- Plain CSS, no UI framework

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
npm run preview  # serve the build
```

## Where things are

- `src/data/content.js`: all text, achievements, skills and projects
- `src/sections/`: one component and stylesheet per section
- `public/img/`: portrait, certificates and project screenshots
- `DESIGN.md`: design decisions and the reasons behind them
