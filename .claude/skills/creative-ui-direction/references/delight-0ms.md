# Zero-Latency (`0ms`) Craft & Micro-Delight Patterns (On-Demand)

Read this file **only when building custom scrubbers, A/B comparison curtains, or live telemetry/budget bars**. Rendering uses CSS + inline SVG plus **minimal pointer-capture JS** with **zero layout reads inside `pointermove`**; every custom control stays keyboard-accessible.

## 1. Dark-Mode Surface Depth Without Shadows or Blur
`>= 3` surface luminance steps + `1px` top specular hairline; no `backdrop-filter: blur()` cascades and no `0 8px 24px` drop shadows on dark studio panels:
```css
.studio-panel {
  background: var(--bg-panel);
  border: 1px solid var(--border-hairline);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
  border-radius: 12px;
}
```

## 2. Accessible Studio Scrubber (`0ms` Drag, Keyboard, Resize-Safe)
Replaces raw `<input type="range">`. A `28px` visual track sits centred in a hit area of `32px` on `pointer: fine` and `>= 44px` on `pointer: coarse`.
```html
<div class="scrubber" role="slider" tabindex="0" aria-label="Context length"
     aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">
  <div class="scrubber-track"><div class="scrubber-fill"></div></div>
</div>
```
```css
.scrubber { display: flex; align-items: center; min-height: 32px; touch-action: none; cursor: ew-resize; }
@media (pointer: coarse) { .scrubber { min-height: 44px; } }
.scrubber-track { position: relative; width: 100%; height: 28px; border-radius: 6px; overflow: hidden; background: var(--bg-raised); border: 1px solid var(--border-hairline); }
.scrubber-fill { position: absolute; inset: 0; transform-origin: left center; transform: scaleX(0.5); background: var(--accent-fill); }
.metric-num { font-variant-numeric: tabular-nums; }
```
```js
function bindScrubber(el, fillEl, { min = 0, max = 100, step = 1, onChange } = {}) {
  let rect = null;
  let dragging = false;
  let value = Number(el.getAttribute('aria-valuenow')) || min;
  // Resize during a drag re-measures instead of freezing it; idle resize just invalidates.
  const ro = new ResizeObserver(() => {
    if (dragging) { rect = el.getBoundingClientRect(); } else { rect = null; }
  });
  ro.observe(el);
  const commit = (v) => {
    value = Math.min(max, Math.max(min, Math.round(v / step) * step));
    fillEl.style.transform = `scaleX(${(value - min) / (max - min)})`;
    el.setAttribute('aria-valuenow', String(value));
    if (onChange) onChange(value);
  };
  const fromClientX = (x) => {
    const ratio = Math.min(1, Math.max(0, (x - rect.left) / rect.width));
    commit(min + ratio * (max - min));
  };
  const endDrag = () => { dragging = false; rect = null; };
  el.addEventListener('pointerdown', (e) => {
    el.setPointerCapture(e.pointerId);
    dragging = true;
    rect = el.getBoundingClientRect(); // measured once per drag
    fromClientX(e.clientX);
  });
  el.addEventListener('pointermove', (e) => { if (dragging && rect) fromClientX(e.clientX); });
  el.addEventListener('pointerup', endDrag);
  el.addEventListener('pointercancel', endDrag);
  el.addEventListener('keydown', (e) => {
    const delta = e.shiftKey ? step * 10 : step;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); commit(value + delta); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); commit(value - delta); }
    else if (e.key === 'Home') { e.preventDefault(); commit(min); }
    else if (e.key === 'End') { e.preventDefault(); commit(max); }
  });
  return () => ro.disconnect();
}
```

## 3. Segmented Budget / VRAM Bar (`transform: scaleX()` Only)
- Each segment (`Weights`, `KV Cache`, `Free Headroom`) lives in a fixed-height track and updates via `transform: scaleX()`; never animate CSS `width`.
- Pair with a minimal inline `<svg>` sparkline (`<polyline fill="none" stroke-width="1.5" />`) for live `tok/s` or latency.

## 4. A/B Comparison Curtain
Full-height darkroom stage; parameter diffs go in a compact side inspector, never a wide bottom table. The divider is positioned at `left: 0` of the stage, so it moves by stage pixels (`rect` is the stage rect cached on `pointerdown`).
- **Option A — direct-element `clip-path`:** avoids layout and ancestor style recalc, but triggers a localized **paint** of the clipped image.
```js
function setSplitClipPath(topImg, divider, rect, pct) {
  const px = (pct / 100) * rect.width;
  topImg.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
  divider.style.transform = `translateX(${px}px)`;
}

// Curtain handle markup: <div class="ab-divider" role="slider" tabindex="0" aria-label="Before/after split" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"></div>
function bindCurtain(stage, handle, applySplit) {
  let pct = 50, rect = null, dragging = false;
  const clamp = (v) => Math.max(0, Math.min(100, v));
  const paint = (next) => {
    pct = clamp(next);
    const r = rect ?? stage.getBoundingClientRect();
    applySplit(r, pct); // Matches (rect, pct) order of both split helpers
    handle.setAttribute("aria-valuenow", String(Math.round(pct)));
  };
  new ResizeObserver(() => {
    if (dragging) { rect = stage.getBoundingClientRect(); paint(pct); }
    else { rect = null; }
  }).observe(stage);
  const onMove = (e) => { if (!dragging) return; paint(((e.clientX - rect.left) / rect.width) * 100); };
  const onEnd = (e) => { dragging = false; rect = null; handle.releasePointerCapture?.(e.pointerId); };
  handle.addEventListener("pointerdown", (e) => {
    dragging = true; rect = stage.getBoundingClientRect();
    handle.setPointerCapture(e.pointerId); onMove(e);
  });
  handle.addEventListener("pointermove", onMove);
  handle.addEventListener("pointerup", onEnd);
  handle.addEventListener("pointercancel", onEnd);
  handle.addEventListener("keydown", (e) => {
    const step = e.shiftKey ? 10 : 2;
    if (e.key === "ArrowLeft") paint(pct - step);
    else if (e.key === "ArrowRight") paint(pct + step);
    else if (e.key === "Home") paint(0);
    else if (e.key === "End") paint(100);
    else return;
    e.preventDefault();
  });
  paint(pct); // Initial 50% split on bind
}
// Wire directly with either helper:
// bindCurtain(stage, divider, (rect, pct) => setSplitClipPath(topImg, divider, rect, pct));
// bindCurtain(stage, divider, (rect, pct) => setSplitCompositorOnly(clipWrap, innerImg, divider, rect, pct));
```
- **Option B — zero-paint, compositor-only:** an `overflow: hidden` wrapper translated by the split offset, with the inner image counter-translated, so only transforms change.
```js
function setSplitCompositorOnly(clipWrap, innerImg, divider, rect, pct) {
  const px = (pct / 100) * rect.width;
  const shift = px - rect.width;
  clipWrap.style.transform = `translateX(${shift}px)`;
  innerImg.style.transform = `translateX(${-shift}px)`;
  divider.style.transform = `translateX(${px}px)`;
}
```

## 5. Press, Density & Reduced Motion (Aligned with Emil & Unslop)
- CTA polarity always comes from the project `DESIGN.md`.
- Frequent state/toggle commits = `0ms`; optional tactile press on non-repeating buttons = `100–160ms`; `<= 180ms` only for occasional completion moments (e.g. trivia answer reveal).
- Reserve `min-width` on stateful labels (`Save` → `Saving…` → `Saved`) so neighbours never shift.
```css
:focus-visible { outline: 2px solid var(--accent-focus); outline-offset: 2px; }
@media (pointer: fine) {
  .nav-row, .btn-compact { min-height: 32px; }   /* Unslop 32–36px */
  .btn-hero, .btn-primary { min-height: 44px; }  /* Unslop 44–48px */
}
@media (pointer: coarse) {
  .nav-row, .btn-compact, .btn-hero, .btn-primary, [role="slider"] { min-width: 44px; min-height: 44px; }
}
/* Emil: remove movement/position animations, keep gentle opacity & color feedback.
   NEVER set `transform: none` on `*` — scrubbers, VRAM bars, and A/B dividers store live state in `transform`. */
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after {
    transition-property: opacity, color, background-color, border-color;
  }
  /* Stop movement/position keyframes & press scale on motion elements without touching stateful controls */
  .btn:active, .btn-hero:active, .reveal-card, .sheet, .popover, .toast, [data-motion="move"], [class*="animate-"] {
    animation: none;
    transform: none;
  }
  /* Opacity-only reveal still works cleanly under reduced motion */
  .reveal-card { transition: opacity 120ms ease-out; }
}
```

## 6. Banned 0ms Traps
- Stacked `backdrop-filter: blur()` on cards, tables or scrolling containers
- Dark-mode `0 8px 24px` drop shadows on studio panels
- `transition: all`; animating `width`/`height`/`top`/`left`
- Mutating a parent CSS variable on every drag frame
- `getBoundingClientRect()` inside `pointermove`
- Nulling the cached rect mid-drag (freezes the drag)
- Easing or delaying frequent controls (anything above `0ms` on sliders, tabs, toggles)
- WebGL/Three.js backgrounds, scroll-jacking, fake `setTimeout` loading flourishes
- Raw `<input type="range">` on any surface; cartoon inline SVGs as media placeholders
