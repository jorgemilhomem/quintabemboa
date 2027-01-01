# Positive Visual Archetypes (Routing Lenses — Bootstrap Only)

Read this file **only when bootstrapping or revising a project's `DESIGN.md`**. Every brand blurb below was verified live against `https://raw.githubusercontent.com/VoltAgent/awesome-design-md/main/design-md/<slug>/DESIGN.md` on 2026-12-19.

**Rules:**
- These 6 archetypes are **routing lenses**, not closed hex kits. Inspect `>= 1` live `DESIGN.md` (or approved mockup) once at bootstrap and lock domain-authentic tokens in the repo's `DESIGN.md`.
- **Hybrids allowed:** declare 1 primary archetype + 1 optional secondary material (e.g., `Pro Dark Studio + Hardware Instrument`).
- **General anti-slop ban:** never copy decorative mesh gradients (from Vercel, Stripe, or any other brand) or tracked uppercase pill clutter unless the brief explicitly requests them.

---

## 1. Pro Dark Studio
- **Use for:** Local AI studios, creative editors, developer workspaces, media darkrooms (e.g., `@Local Models`).
- **Live-verified `awesome-design-md` lenses:**
  - `linear.app` — deepest near-black canvas (`#010102`), light gray text (`#f7f8f8`), surface-step depth without drop shadows, signature lavender-blue (`#5e6ad2`) single chromatic accent/CTA (not ivory).
  - `raycast` — pure-near-black canvas, command-palette product UI as hero, Inter (`ss03`), single crisp **white pill CTA (`#ffffff`)**.
  - `warp` — warm near-charcoal canvas, Inter + occasional Instrument Serif italic, dense terminal imagery, understated CTAs.
  - `runwayml` — dark cinematic reel where full-bleed photography and video ARE the primary UI elements.
  - `resend` — near-pure black canvas with off-white text and oversized editorial serif (`Domaine Display`) confidence.
- **Material grammar:** `>= 3` near-black surface planes + `1px` top specular hairline (`inset 0 1px 0 rgba(255,255,255,0.06)`), zero dark-mode drop-shadow mud, `tabular-nums` monospace telemetry, 1 surgical accent for live state.

## 2. Hardware Instrument
- **Use for:** Tactile local control decks, GPU/model tuning panels, audio/video instruments (pairs cleanly as a secondary material with Pro Dark Studio).
- **Live-verified `awesome-design-md` lenses:**
  - `spacex` — pure black mission-oriented aerospace canvas, full-bleed hardware heroes, uppercase `D-DIN` display type, minimal ghost outlined controls.
  - `x.ai` — strict near-black canvas, white pill outlines, geometric sans (`Universal Sans`) + uppercase tracked monospace captions.
  - `nintendo-2001` — literal Y2K hardware console-chrome faceplate (brushed periwinkle beveled metal plates `#7a8aba` + amber nav glow over halftone carbon bar; cite **only** for retro-metal hardware aesthetics, never for warm cream/indigo apps).
- **Primary tactile reference:** Braun / Teenage Engineering physical hardware grammar (recessed meters, detented scrubbers, keycaps). `spacex` and `x.ai` are black marketing canvases and weak sources for recessed meters/scrubbers/keycaps; use them only for type and contrast. Do **not** cite `dji` (white photo showroom, engineering-blue pills) or `ollama` (paper-white README, black pill CTA) here.

## 3. Crisp Editorial Light
- **Use for:** Productivity tools, documentation, SaaS dashboards, personal planning/finance apps.
- **Live-verified `awesome-design-md` lenses:**
  - `cal` — clean white canvas, ink-black primary CTAs, generous whitespace, soft-rounded cards (`~12px`) embedding real product UI fragments.
  - `cursor` — warm-cream editorial canvas (`#f7f7f4`), warm near-black ink (`#26251e`), weight-400 tight-tracked display type, Cursor Orange (`#f54e00`) accent.
  - `vercel` — stark black-and-ink duet on near-white canvas with geometric sans + monospace (do **not** copy its multi-color hero mesh gradient unless requested).
  - `stripe` — deep navy ink + electric indigo primary on clean light surfaces (do **not** copy its upper-third gradient mesh unless requested).
  - `github` — hairline graph-paper grid columns framing dense developer content.

## 4. Warm Tactile Consumer
- **Use for:** Private family/friends apps, photo/video memories, everyday consumer tools (e.g., `@Bot` — `Originals`).
- **Live-verified `awesome-design-md` lenses:**
  - `airbnb` — clean white canvas (not warm cream), generous photo-first framing, modest display weights (`500/600` at `22–28px`), single warm brand voltage (`#ff385c`).
  - `claude` — warm tinted cream canvas, humanist serif display, warm coral CTAs (derive your own project accent in `DESIGN.md` rather than cloning `#faf9f5` + `#cc785c`).
- **Material grammar:** Media-first framing with authentic aspect ratios, opaque high-contrast sheets (`>= 4.5:1`), `>= 44×44px` touch targets on coarse pointers, warm human accent defined in the project's `DESIGN.md`.

## 5. Playful Arcade & Trivia Craft
- **Use for:** Games, trivia, daily challenges, interactive social play (e.g., `@Hmm` — `Numbelievable`).
- **Live-verified `awesome-design-md` lenses:**
  - `posthog` — warm cream canvas, olive-charcoal ink (`#23251d` / `#4d4f46`), IBM Plex Sans, playful sketchbook personality.
  - `playstation` — three-surface alternating chapters (black, white, PlayStation Blue) where each band owns one clear focal job.
  - `sentry` — deep purple-violet midnight canvas with electric lime accents and chunky playful display sans (for bold dark-arcade contrast, not neutral ops).
- *(Do **not** cite `figma` or `miro` marketing systems as arcade hardware; for games like `Numbelievable`, lock the game's own warm cream/indigo tokens in `DESIGN.md` after inspecting `posthog` / `playstation`.)*

## 6. Data-Dense Command Center
- **Use for:** Multi-bot Mission Control, PR/agent observability, telemetry and operational cockpits.
- **Live-verified `awesome-design-md` lenses:**
  - `clickhouse` — near-pure black canvas, confident white sans, high-contrast electric yellow used sparingly for key CTAs and stat numbers, embedded dark UI/code fragments.
  - `palantir` — "unapologetically editorial": `80–180px` manifesto headlines across dual stark-white marketing and near-black Gotham canvases (use for confident typographic hierarchy, not dense-table grammar).
  - `github` — hairline grid columns and dense scannable technical tables.
- *(Do **not** cite `posthog` or `sentry` as neutral enterprise command centers — `posthog` is warm-cream/mascots and `sentry` is purple-violet/lime.)*
