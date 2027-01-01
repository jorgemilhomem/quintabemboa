---
name: "creative-ui-direction"
description: "Positive art direction, measured domain anchors, and anti-sterility gating at 0ms latency. Complements emil-design-eng and frontend-unslop via clean domain ownership without duplicating them. Use before mocking up, building, or refactoring any UI."
---
# Creative UI Direction (0ms Craft)

Anti-slop cleanup alone yields a **sterile grey wireframe**. This skill adds positive art direction, everyday compositional discipline, a domain-native centerpiece, and enforceable anti-sterility gates at `0ms` latency.

## Domain Ownership (Zero-Conflict Boundary)
- **Project `DESIGN.md`** owns product identity: surface temperature, measured tokens, typography, CTA polarity, and signature component (resolving `frontend-unslop`'s neutral-surface default when `DESIGN.md` specifies warm surfaces).
- **`emil-design-eng`** owns motion physics, latency (`0ms` for 100+/day frequent controls, `100–160ms` tactile button press, `transform`/`opacity` only), and `prefers-reduced-motion: reduce` (remove movement, keep opacity/color).
- **`frontend-unslop`** owns 9-layer slop cleanup, dark-mode surface-step/hairline discipline, and desktop sizing (`32–36px` nav rows/compact buttons, `44–48px` hero/primary CTAs on `pointer: fine`).
- **`creative-ui-direction`** owns positive art direction and domain character **only where `DESIGN.md` is silent**, never contradicting Emil or Unslop.

## On-Demand References
- Everyday UI tasks need **only this file + the project's `DESIGN.md`**.
- Read `references/archetypes.md` **ONLY** when bootstrapping or revising `DESIGN.md`.
- Read `references/delight-0ms.md` **ONLY** when building custom scrubbers, A/B curtains, or live telemetry/budget bars.

## 1. Everyday Art-Direction Rules
- **Spend boldness in one place per screen:** concentrate visual voltage into one focal hero or signature component.
- **One primary idea per screen:** one unmistakable job per view; never split focus.
- **Quiet chrome:** navigation, toolbars, and inspectors recede so content and live data lead.
- **Chanel cut:** before shipping, remove one decorative box, border, divider, or accent.

## 2. Positive Anchor & Fixed 10-Line `DESIGN.md` Schema
Once per repo at bootstrap, inspect `>= 1` live measured reference (approved mockup or a real `DESIGN.md` in `VoltAgent/awesome-design-md`) and commit a root `DESIGN.md` with these 10 fields:
1. **Archetype / Hybrid:** 1 primary lens (+ optional secondary material, e.g., `Pro Dark Studio + Hardware Instrument`).
2. **Measured Reference:** exact brand/mockup inspected and structural traits adopted.
3. **Surface Planes (`:root`):** `>= 3` luminance steps + `1px` specular/hairline edge (dark studio panels: `inset 0 1px 0 rgba(255,255,255,0.06)`, no `0 8px 24px` drop shadows).
4. **CTA Polarity & Accent:** measured CTA tokens + **1 surgical functional accent**.
5. **Typography:** 1–2 families, scale, `tabular-nums` on live metrics/counters.
6. **1 Signature Component:** one unmistakable domain centerpiece above the fold.
7. **Delight Thesis (1 sentence):** earned feeling at first use, completion, mastery, or recovery — never on routine clicks, never delaying the user (occasional `<= 180ms` completion/answer reveal allowed, never on frequent controls).
8. **Target Viewports:** desktop (`1440×900` @ `2x`) and/or mobile (`390×844` touch).
9. **Realistic Assets:** real domain media and edge-case strings (zero cartoon SVGs / Lorem Ipsum).
10. **Do / Don't:** 3 domain anti-template guardrails (ban unrequested mesh gradients and tracked uppercase pill clutter).

## 3. Hard 0ms Interaction & Accessibility Floor
- **Frequent controls = `0ms`:** state/toggle commits, sliders, scrubbers, tabs, command palettes, hover rows.
- **Tactile press = `100–160ms`:** optional `transform: scale(0.97)` on non-repeating buttons (aligned with Emil).
- **Pointer-capture drags:** `setPointerCapture` + `ResizeObserver`-invalidated `rect` cached on `pointerdown` (zero layout reads in `pointermove`), `pointerup` + `pointercancel` cleanup, keyboard `role="slider"` (Arrow/Home/End), and GPU-friendly updates (`scaleX()` / direct `clip-path` or compositor-only counter-`translateX()`).
- **Pointer-aware target sizing:** follow Gate check 8 (desktop `32–36px` compact / `44–48px` hero & primary CTA; coarse/mobile `>= 44×44px`).

## 4. Mandatory Anti-Sterility & Creative Craft Gate (Every UI PR)
Applies to **every** UI PR. Capture `1440×900` (`2x`) — plus `390×844` (`isMobile: true, hasTouch: true`) when responsive/public — and require **ALL 9 checks to PASS**:
1. **Token Fidelity to `DESIGN.md`:** rendered screenshot visibly matches committed `DESIGN.md` tokens (**FAIL** if any primary CTA or accent color departs from `DESIGN.md`).
2. **Logo-Swap Anti-Sterility Test (Reviewer Hard Gate):** *If you swapped the app name/logo, could this screenshot belong to any generic template for its archetype (dark SaaS/studio, hardware instrument, warm consumer gallery, cream/arcade trivia, light editorial, or command center)? If yes → **FAIL**.*
3. **Zero raw `<input type="range">`** on **all** UI surfaces (studio, control, consumer, and game).
4. **Zero cartoonish placeholder SVGs** in mockups or product screens.
5. **Primary canvas/hero unobstructed:** hero/workspace owns viewport proportion (never crushed by a wide bottom table or fat chrome).
6. **Domain centerpiece above the fold:** `>= 1` domain-native signature component clearly legible above the fold.
7. **Surface elevation & hairlines:** `>= 3` luminance tiers with `1px` hairline separation (dark studio/hardware panels add `1px` top specular highlight instead of drop-shadow mud; light archetypes use crisp `1px` borders/surface steps without dark-studio specular recipes).
8. **Responsive target sizing & keyboard focusability:** on `pointer: fine` (desktop), nav rows and compact toolbar/inline controls keep Unslop's `32–36px` density, while hero and primary CTA buttons may follow Unslop's `44–48px`; on `pointer: coarse` / mobile `390×844`, all interactive tap targets are `>= 44×44px`; visible `:focus-visible` ring; `prefers-reduced-motion: reduce` verified (movement removed, opacity/color feedback kept).
9. **Repo Sync & Manifest:** committed root `DESIGN.md` + `.cursor/skills/` mirroring every file in each of the 5 skills' canonical trees (including `creative-ui-direction/references/*` and any helper/reference files present in each skill's source), verified via `cd .cursor/skills && sha256sum -c SYNC-MANIFEST.sha256` against paths relative to `.cursor/skills/`.

## 5. Verifiable Cloud Agent Sync (`.cursor/skills/` + SHA256 Manifest)
Cloud Agents run on isolated VMs without global box paths. Mirror all 5 skills into `.cursor/skills/<slug>/`: every file in each mirrored skill's canonical tree (including `creative-ui-direction/references/*` and any `references/` or helper files shipped by `frontend-unslop`), plus `emil-design-eng`, `engineering-lessons-learned`, `ui-pr-verification-gate`. Generate `SYNC-MANIFEST.sha256` in the canonical skills directory before copying, so it records each file's canonical source SHA256 with paths relative to `.cursor/skills/` (`find creative-ui-direction emil-design-eng frontend-unslop engineering-lessons-learned ui-pr-verification-gate -type f | sort | xargs sha256sum > SYNC-MANIFEST.sha256`), copy it to `.cursor/skills/`, and verify with `cd .cursor/skills && sha256sum -c SYNC-MANIFEST.sha256`. Never embed `/home/box/...` paths inside repo files.
