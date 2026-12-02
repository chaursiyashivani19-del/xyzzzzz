# NOCTIVÈRE — Liquid Architecture in Obsidian & Silver

An experimental luxury 3D fragrance brand and conceptual e-commerce experience crafted in React, TypeScript, Three.js (`@react-three/fiber` & `@react-three/drei`), GSAP ScrollTrigger, Framer Motion, Lenis, and Tailwind CSS.

> **Concept Notice:** NOCTIVÈRE is a fictional luxury haute parfumerie concept created as a digital design and 3D engineering showcase. Checkout flows and dispatch registrations run strictly in demo mode without live payment processing.

## Architecture & Highlights

- **Procedural 3D Perfume Vessels (`src/components/three/PerfumeBottle3D.tsx`)**: Four custom-built 3D bottle architectures (`monolith`, `fluted`, `faceted`, `apothecary`) featuring smoked crystal transmission materials, thick glass base refraction, dark liquid core, internal atomizer dip tube, brushed/mirror metallic caps with lift-to-inspect animation, and dynamically rendered high-DPI `CanvasTexture` front plaques.
- **Studio Atmosphere & Lighting (`src/components/three/StudioAtmosphere.tsx`)**: Procedural studio `Lightformer` environment reflections, drifting metallic micro-particles, volumetric mist planes, and architectural orbital rings.
- **Performance & Accessibility (`src/hooks/useDevicePerformance.ts`)**: Automatic WebGL detection, mobile DPR capping, reduced-motion support, and CSS-3D architectural fallbacks (`BottleFallbackCard`).
- **Editorial Motion System**: GSAP + ScrollTrigger split-character reveals, Lenis smooth scroll integration, magnetic buttons, custom desktop pointer reticle, and Framer Motion route transitions.
- **E-Commerce Frontend (`src/context/StoreContext.tsx`)**: Persistent shopping bag & wishlist (`localStorage`), size/volume selection (`50 ML` / `100 ML`), quantity controls, subtotal calculation, validated newsletter form, and dedicated Product Detail Pages (`/fragrance/:slug`).

## Local Development

```bash
pnpm install
pnpm dev
```

## Production Build & Deployment

```bash
pnpm run lint
pnpm run build
```

Includes `vercel.json` SPA rewrites, `public/robots.txt`, and `public/sitemap.xml` ready for instant deployment on Vercel.
