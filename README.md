# Bhrugu Bhatt — Portfolio

Immersive personal portfolio. Obsidian black, metallic gold, and sapphire accents — built with the same stack behind award-winning sites: **React + Vite + GSAP (ScrollTrigger) + Lenis**.

## Features

- Cinematic preloader with metallic name reveal and progress counter
- Interactive gold-particle constellation hero (reacts to your mouse)
- Lenis buttery smooth scrolling synced to the GSAP ticker
- Scroll-driven storytelling: word-by-word statement illumination, animated stat counters, a gold timeline that draws itself through your experience
- Scroll-velocity-reactive marquee, 3D tilt project cards with gold sheen sweep, magnetic buttons, custom gold cursor
- Film grain + parallaxing ambient gold/sapphire orbs
- Fully responsive, `prefers-reduced-motion` respected

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build   # outputs to dist/
```

## Deploy (GitHub → Vercel)

```bash
git init
git add .
git commit -m "Initial portfolio"
git remote add origin https://github.com/bbhatt03/personal-portfolio.git
git push -u origin main
```

Then in [Vercel](https://vercel.com/new): **Import** the repo — Vite is auto-detected (build `npm run build`, output `dist`). No configuration needed.
