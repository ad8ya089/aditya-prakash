# Aditya Prakash — Portfolio

Interactive 3D (WebGL) personal portfolio built with Next.js 16, React 19, Three.js, and React Three Fiber. A scroll-driven space voyage: rocket flight through Earth, ISS, skill cards, orbiting projects, and a Sun-impact finale.

## Stack

- **Framework:** Next.js 16 (App Router) · React 19 · TypeScript
- **3D:** three.js · @react-three/fiber · @react-three/drei · postprocessing
- **Motion / scroll:** Lenis · motion · zustand
- **Styling:** Tailwind CSS v4

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # serve production build
```

## Content

Edit `src/lib/data.ts` for name, bio, experience, skills, projects, and social links. Resume PDF lives at `public/Resume_AdityaPrakash.pdf`.

## Deploy

Configured for [Vercel](https://vercel.com) (`vercel.json` sets the Next.js framework preset). Connect the GitHub repo and deploy — no env vars required.

## Assets & credits

- **Planet textures** — [Solar System Scope](https://www.solarsystemscope.com/textures/) (CC BY 4.0)
- **HDRI lighting** — "Dikhololo Night" from [Poly Haven](https://polyhaven.com) (CC0)
- **3D models** (astronaut, spaceship) — [Quaternius Ultimate Space Kit](https://quaternius.com) (CC0)
- **ISS model** — [NASA 3D Resources](https://github.com/nasa/NASA-3D-Resources) (public domain, courtesy NASA)
- Everything else (rocket, nebula, rings, HUD artwork) is generated procedurally in code.
