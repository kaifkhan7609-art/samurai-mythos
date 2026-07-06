# 鬼 Mononofu — The Way of the Blade

A production-ready, cinematic 3D samurai landing page built with **React, React Three Fiber, Three.js, GSAP, and Tailwind CSS**. Inspired by AAA game landing pages and structured around **jo-ha-kyū (序破急)** — the classical three-movement pacing of Noh theatre — instead of generic numbered sections.

## Features

- **3D scene** — a stylized, low-poly ink-silhouette samurai (procedural geometry, no external `.glb` dependency), a pulsing glowing katana, a crimson moon, drifting starfield, and layered shader-based ground fog.
- **Sakura petals** — GPU-instanced (140 petals), custom cupped-petal geometry, individually drifting and rotating.
- **Scroll-driven camera** — the Three.js camera rig and the samurai's pose react continuously to scroll progress via a shared ref, orchestrated by GSAP `ScrollTrigger`.
- **Katana-slash dividers** — signature clip-path wipe transitions between chapters.
- **Parallax + reveal system** — declarative `data-reveal`, `data-parallax`, and `data-slash` attributes wired up once in `useScrollAnimations`.
- **Fully responsive** — mobile-first Tailwind layout, reduced-motion support, visible focus states.
- **SEO-complete** — meta description/keywords, Open Graph + Twitter cards, JSON-LD `WebSite` schema, canonical URL, `robots.txt`, `sitemap.xml`, web manifest, and a per-view `<Seo />` component via `react-helmet-async`.
- **Deploy-ready** — `vercel.json` and `netlify.toml` included; builds to a static `dist/` with Vite.

## Tech stack

| Layer | Choice |
|---|---|
| Framework | React 18 + TypeScript + Vite |
| 3D | Three.js r169 + `@react-three/fiber` + `@react-three/drei` |
| Motion | GSAP 3 + ScrollTrigger |
| Styling | Tailwind CSS 3 (custom design tokens) |
| SEO | `react-helmet-async` + static meta/JSON-LD |

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
```

```bash
npm run build      # type-checks with tsc, then builds to dist/
npm run preview    # serve the production build locally
```

## Project structure

```
src/
  components/
    scene/            # everything inside the R3F <Canvas>
      SceneCanvas.tsx  # canvas root, lights, camera rig
      Samurai.tsx      # procedural warrior figure
      Katana.tsx       # glowing blade (the signature element)
      SakuraPetals.tsx # instanced falling petals
      Fog.tsx          # shader-based drifting mist
      Moon.tsx         # crimson moon backdrop
    ui/                # DOM overlay — chapters, nav, dividers
      Navbar.tsx
      Hero.tsx
      ChapterJo.tsx    # 序 — origin / legend
      ChapterHa.tsx    # 破 — conflict
      ChapterKyu.tsx   # 急 — resolution + CTA
      SlashDivider.tsx # katana-wipe transition
      LoadingScreen.tsx
      Footer.tsx
    Seo.tsx
  hooks/
    useScrollAnimations.ts   # GSAP ScrollTrigger: scroll progress, reveals, parallax, slashes
  App.tsx
  main.tsx
  index.css
public/
  favicon.svg, site.webmanifest, robots.txt, sitemap.xml
```

## Design tokens (Tailwind)

Palette, type, and motion are centralized in `tailwind.config.js`:

- **Ink** `#0B0C0E` / **Panel** `#14151B` — near-black backdrop
- **Crimson** `#A81F2D` — the blood-moon accent
- **Gold** `#C9A24B` — lacquer trim / typography accent
- **Steel** `#DCEFFF` — the katana's glow
- **Petal** `#F0B8C9` — sakura
- Display face: **Shippori Mincho** · Body: **Zen Kaku Gothic New** · Utility: **JetBrains Mono**

## Customizing

- **Swap in a real model:** replace the contents of `Samurai.tsx` with a `useGLTF('/model.glb')` call from `@react-three/drei` if you have a licensed rigged asset — the scroll-linked position/rotation logic in `useFrame` will still apply to the returned group.
- **Change the story:** edit `ChapterJo.tsx` / `ChapterHa.tsx` / `ChapterKyu.tsx` directly — copy lives in the components, not in a CMS layer.
- **Tune performance:** `SceneCanvas.tsx` sets `dpr={[1, 1.75]}`; lower the upper bound on low-end targets. `SakuraPetals.tsx`'s `COUNT` (140) and `Fog.tsx`'s layer count are the next levers.
- **Real domain:** update the canonical/OG URLs in `index.html`, `public/robots.txt`, and `public/sitemap.xml` from `mononofu.example.com` to your real domain, and add a real `og-cover.jpg` (1200×630) to `public/`.

## Deployment

**Vercel:** `vercel deploy` — `vercel.json` already handles SPA rewrites and asset caching.

**Netlify:** connect the repo — `netlify.toml` sets the build command (`npm run build`) and publish dir (`dist`).

**Any static host:** run `npm run build` and upload the `dist/` folder.

## Accessibility & performance notes

- `prefers-reduced-motion` disables/shortens all CSS animation and GSAP-driven motion.
- Focus rings are visible (`:focus-visible`) and use the gold accent for contrast against the dark background.
- The 3D canvas is `aria-hidden` and purely decorative; all content and navigation exist in accessible DOM markup layered on top.
