---
name: "UI PR verification gate"
description: "Use before approving or merging any web UI pull request (own or a coding agent's), and paste its checklist into every brief that asks an agent for UI screenshots or evidence."
---
# UI PR verification gate

Every rule below is a fix for a mistake that has already happened. When a new mistake repeats, add a rule to the Lessons log at the end. Don't correct it again in prose.

## 1. Evidence rules (put these in the agent's brief)
1. **Viewport-only screenshots.** Use `fullPage: false` for every capture. Full-page captures paint `position: fixed` bars in the middle of the image and create invented bugs. Assert that each PNG's height equals the viewport height.
2. **Real mobile emulation.** The 390x844 and 844x390 contexts use `isMobile: true` and `hasTouch: true`. Without them, `(pointer: coarse)` and `(hover: none)` queries never match, and the mobile or landscape layout isn't tested at all.
3. **The usual matrix:**
   - 390x844 phone, 844x390 phone landscape, 768x1024 where relevant, and 1440x900;
   - light and dark;
   - every supported language;
   - every view mode the page has;
   - for long lists, an extra shot scrolled to the middle and one at the end.
4. **Fixtures shaped like production data, not perfect synthetic data:**
   - more than 50 items across several dates and years;
   - real-ish images with mixed portrait and landscape aspect ratios, not flat squares;
   - long titles in each language;
   - media whose thumbnail or poster fails to load;
   - items missing optional fields (no date, no location);
   - metadata in the raw formats the extractor really emits, such as EXIF `YYYY:MM:DD HH:MM:SS` and ISO with Z or an offset.
5. **Capture the state you claim.** If the claim is about the list view, switch to the list view first. Use the real route and component inside the real app shell (header, bottom nav, sidebar), never a stub page with only the new control on a blank background, a review shell or old prototype labels.
8. **Overlays and panels** (dropdowns, sheets, popovers, notification panels): assert that the panel is fully inside the viewport, is anchored to its trigger (on desktop its top sits just below the trigger), shows at least 3 rows in phone landscape, and that text over media meets 4.5:1 contrast. A transparent or washed-out sheet is a failure. Include an item with a very long unbroken name: its label must wrap or clamp inside the panel, and every checkbox or icon in the list keeps the same size.
6. **Wait for fonts** (`document.fonts.ready`) and for images to settle before capturing.
7. **The agent reviews its own screenshots.** Before reporting, it opens every phone and landscape PNG and describes each in one line. It never reports "pass" when a screenshot looks wrong.
9. **Mandatory Anti-Sterility & Creative Craft Gate (Every UI PR)**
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

## 2. Automated asserts the agent must add
- no horizontal overflow (`scrollWidth <= clientWidth`) on the page or any key container;
- headings and labels never intersect tiles or cards (compare bounding boxes);
- headings take at most 2 line boxes and at least about 60% of the container width, so they can't collapse to one word per line;
- grids fill the row: the last tile's right edge sits within ~24px of the container's content edge, except on a final partial row, and no tile is narrower than ~60px;
- no header or label breaks mid-word, with a single line box where intended;
- no visible broken image (`img.naturalWidth === 0`);
- no nested scroll container on mobile unless it's designed that way (the document is the scroller);
- interaction: tapping (touch contexts) and clicking (desktop) a tile, card or row opens what it should, such as the viewer with the right item, and back returns to the same scroll position;
- alignment checks where a design rule requires them (shared left edges);
- every visible string is translated (no stray other-language text);
- items without a value go to their explicit "no value" group, never a silent fallback such as the upload date.

## 3. The reviewer's own pass (never trust "0 issues")
1. Open the screenshots yourself: at least the phone portrait, phone landscape and desktop shots, in both themes, and every view mode the PR touches. Compare each one with the same shot from the last merged evidence to catch regressions.
2. For data-driven views, run a read-only aggregate query on staging to see how much of the real data parses or renders correctly. For example: how many rows have the field, and how many does the parser accept? Synthetic tests can't show a parser that rejects real formats.
3. Compare with any screenshot the owner sent from a real device. If theirs shows something yours doesn't, the fixtures are wrong: fix the fixtures first.
4. **Run the Logo-Swap Anti-Sterility Test & Token Fidelity Check (Every UI PR):** inspect the `1440×900` (and `390×844` when responsive/public) screenshot against Rule 9. If swapping the app name/logo would make the screen indistinguishable from a generic template for its archetype (dark SaaS/studio, hardware instrument, warm consumer gallery, cream/arcade trivia, light editorial, or command center), or if any primary CTA/accent departs from `DESIGN.md`, **FAIL** the PR until elevated.

## 4. Pre-merge checks
1. Get the full list of changed files (`git diff --stat origin/main...HEAD`; the API file list can be truncated). Check that the diff against main contains only the intended change, including any migrations. Stacked branches can carry another PR's commits.
2. Check the PR state. If it's `dirty`, ask for a merge of main with a merge commit: no rebase, no force-push.
3. Run the conflict-marker grep and `git diff --check` before every push.
4. Know the repository's known CI failure signatures, such as a billing block that fails in seconds, so you don't chase them.
5. Apply any database migration to staging only after checking its sha256 and its grants and security-definer settings, and before merging the code that needs it.
6. After the merge, confirm the deploy reaches READY, tell the owner, then do a signed-in pass on staging with real data.

## Lessons log
- Full-page captures created a fake "overlapping tabs" bug, so the rule is viewport-only.
- The landscape shell was untested because the context had no hasTouch or isMobile.
- A "list view" proof was captured in grid view.
- A timeline audit used a stub page and then old prototype labels.
- A column header broke mid-word ("TAMANH/O"), so there's now a header no-wrap assert.
- A date parser rejected every real EXIF date, but synthetic ISO-only fixtures passed. Day headings overlapped tiles with real aspect ratios. Video posters were broken. All of this was found only from the owner's phone, so there are now real-shaped fixtures and a read-only DB aggregate check.
- A follow-up PR looked as if it might carry the previous PR's commits, so the diff against main is now checked before merging.
- A fix PR reported "pass" while its own screenshots showed the strip view collapsed (one word per line) and the list grid filling only about 65% of the width. That's why the agent now reviews its own screenshots and there are heading-width and row-fill asserts.
- Layout-only evidence passed while tapping a photo in the timeline list did nothing; the owner found it on his phone. Interaction asserts (tap or click opens the viewer) are now required.
- Comment notifications evidence used a stub page (a bell on a blank screen), its panel opened detached at the bottom right on desktop and was cut off in landscape, and the comments sheet was see-through over the photo. The agent still reported pass. That's why there's now a real-shell rule and the overlay asserts (rule 8).
- The album filter sheet shipped see-through over the timeline (the owner found it on his phone). The fix's first round then let a long album name overflow and shrink its checkbox, and showed only 1.5 rows in landscape. That's why rule 8 now requires a long-name item and equal control sizes.
- Anti-slop passes without a positive measured anchor still shipped as sterile grey wireframes with raw range sliders, cartoon SVG placeholders, and a bottom table crushing the A/B media stage; Cloud Agents also missed global skills not mirrored in `.cursor/skills/` with `SYNC-MANIFEST.sha256`. Added Rule 9 (Mandatory Anti-Sterility & Creative Craft Gate on every UI PR) and Reviewer Pass #4.
- Rule 9 check 8 failed a latency UI PR because Settings, Back, and magnitude chips stayed 44px on desktop `pointer: fine`. Main had the same sizes; the gate still required 32–36px compact chrome. Measure those controls on the live page at `1440×900` and keep `390×844` coarse targets ≥44px.
