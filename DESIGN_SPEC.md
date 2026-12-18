# Zoomio — V1 Redesign Blueprint

## 1. Product Summary

Zoomio is a browser-based 360° virtual tour studio. Users capture 360° photos
(phone or 360° camera), connect rooms with arrows/info points/AI tour guide, and
publish a link anyone can explore with zero app installs.

## 2. Tech Stack (100% Free)

- Framework: Next.js (App Router) + TypeScript + Tailwind CSS
- 3D Engine: Three.js + @react-three/fiber + @react-three/drei (Draco GLB
  loader + Poly Haven HDRI `<Environment>`)
- Motion: GSAP + ScrollTrigger + Lenis smooth scroll
- UI Components: React Bits (`SplitText`, `Aurora`, `HoloCard`, `DepthCarousel`)
  via shadcn CLI

## 3. Visual System

- Aesthetic: Spatial Tactile SaaS (Linear/Vercel precision + photorealistic
  floating 3D)
- Colors:
  - Primary Canvas: `#09101D` (Deep Midnight Navy)
  - Elevated Surface / Glass: `#131E32` / `#2E4365` (Cool Steel Blue borders at
    25% opacity)
  - Primary Accent: `#FF4D4D` (Zoomio Map-Pin Coral/Red — used sparingly for
    pins, active states, CTAs)
  - Text: `#F8FAFC` (Primary), `#94A3B8` (Muted)
- Typography: Plus Jakarta Sans (Display/Body) + JetBrains Mono (Step tags,
  coordinates, badges)
- Guardrails: No purple gradients, no bright orange accents, max 2–3 heavy
  motion effects, static image fallback on mobile (`< 768px`).

## 4. Page Structure (5-Beat Story)

### Section 0: Floating Glass Navbar

- Left: Zoomio wordmark
- Center: How it works | Features | Samples | FAQ
- Right: `Sign in` (ghost) + `Start free` (primary)

### Section 1: Hero — The Instant Portal (100vh)

- Layout: 2-column split (Left 50% copy, Right 50% interactive 3D `<Canvas>`)
- Background: Subtle dark `Aurora` shader behind canvas
- Eyebrow: `360° VIRTUAL TOUR STUDIO` (mono badge)
- Headline (`SplitText` rotating word): "Let anyone walk through your [campus /
  hotel / mall / property]."
- Subheadline: "Turn 360° photos into an interactive tour people can explore
  from any phone or computer. No app to install."
- CTAs: `Create a virtual tour` (Primary) + `View a sample tour` (Secondary,
  opens live embed modal)
- Right 3D Stage: `hero-campus.glb` with mouse-follow tilt, orbit drag, and
  floating coral-red 3D hotspot pins. Caption: `DRAG TO ORBIT • NO APP NEEDED`

### Section 2: 4-Step Sticky Scrollytelling ("From photos to a live tour in four steps")

- Layout: Left column scrolling steps (`01`–`04`), Right column sticky 3D stage
  (`step-phone.glb` transitioning camera angles via GSAP ScrollTrigger)
- Steps:
  - 01 Create a project — Sign in and name your tour.
  - 02 Add your 360° photos — Upload them or capture with your phone.
  - 03 Connect the places — Drop arrows and info points in the studio.
  - 04 Publish & share — Send the link or embed it on your site.

### Section 3: Interactive Bento Grid ("Everything a tour needs")

- Layout: Asymmetric 6-card grid using `HoloCard`
- Featured Large Card: **AI tour guide** — Includes `bento-ai-orb.glb` +
  animated mini chat UI ("Where is the main auditorium?" -> instant answer).
- Remaining 5 Cards:
  - Upload or shoot 360° (360° camera or phone panorama)
  - Link places together (Arrows, info points, map, narration)
  - Publish anywhere (Share link, embed, or download offline copy)
  - See who visited (Views, time spent per place, inquiries)
  - Enquiries & bookings ("Book a visit" buttons & visitor messages)

### Section 4: Live Sample Showcase ("Try a sample tour")

- Subtitle: "Open one and look around — drag to turn, click the arrows to move."
- Component: `DepthCarousel` switching between 6 verticals: University, Museum,
  Hospital, Hotel, Mall, Real estate.
- Interaction: Clicking any card opens/embeds the live Zoomio sample URL
  (`https://zoomio.space/sample/<vertical>`).

### Section 5: FAQ & Final CTA

- 2-column clean accordion for the 6 Zoomio FAQs.
- Full-width dark closing banner: "Ready to build your own tour?" + "Sign in and
  publish your first tour today." + `Sign in to get started` button +
  `© 2026 Zoomio`.
