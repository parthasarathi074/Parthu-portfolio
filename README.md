# Star Wars Cinematic Portfolio — Nitturi Partha Sarathi Reddy

React + TypeScript + Vite + Tailwind CSS + GSAP ScrollTrigger portfolio featuring living transparent backgrounds behind immediate foreground content.

## Highlights
- **Immediate Foreground Portfolio:** Hero, About, Projects, Skills, and Contact render immediately without a pinned intro gate.
- **Darth Vader Scroll Lightsaber Ignition:** Transparent cleaned Darth Vader sprite (`public/images/vader-inactive-alpha.png`) with an SVG blade locked to the hilt emitter and dynamic red floor reflection.
- **8 Independent Transparent 2D Spacecraft Sprites:** Extracted from the six uploaded reference images into `public/images/sprites/`, animated independently behind content using GSAP + ScrollTrigger (`scrub`) with GPU-accelerated transforms (`SpacecraftBackground.tsx`, `SpacecraftSprite.tsx`, `useSpacecraftScrollAnimation.ts`, `src/data/spacecraft.ts`).
- **Seamless Golden Star Wars Logo:** Transparent RGBA logo (`public/images/star-wars-logo-alpha.png`) subtly glowing behind Skills and Contact.

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
```
