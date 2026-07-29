# Handover: Kiosk → Codex

## What this is
A single-file HTML/CSS/JS click-through prototype replicating a real Bershka self-checkout kiosk's UI flow, built from reference photos. The kiosk prototype itself remains `index.html` (~3250 lines: inline `<style>`, all screens as markup, inline `<script>` at the bottom).

The project now also has a minimal OpenAI Sites wrapper for hosting. The wrapper should be treated as deployment infrastructure only: it renders the existing `index.html` inside the hosted root page. Do not move, duplicate, or rewrite the kiosk UI into React unless the user explicitly asks.

**Core rule (read this first): the `orig-*` screens are faithful replicas of the real, flawed kiosk UI. Do NOT improve, simplify, "fix," or normalize anything in them — including inconsistent capitalization, dead buttons, redundant screens, or confusing interactions. Those flaws are intentional and documented. Improvements only ever happen in separate `.imp-*` screens, and only when explicitly requested.** This has been the single most-repeated instruction across the project's history — violating it (e.g. "cleaning up" a screen unprompted) is the most likely way to break trust with the user.

## Files
- `index.html` — the entire kiosk prototype and the source of truth for UI edits.
- `app/page.tsx` — minimal Sites wrapper that displays `index.html`; keep this thin.
- `.openai/hosting.json` — Sites project connection. Reuse the existing `project_id`; never create a second Sites project for this repo.
- `NOTES.md` — build reference: screen numbering scheme, color values, CAPS-lock rules, button/control styling conventions, translation conventions, and the full flow description. **Read this in full before making any changes.**
- `.claude/` — Claude Code project settings (likely irrelevant to Codex, can be ignored or removed).

## How the prototype works
- All screens are `<div class="screen">` elements; only the one with `.visible` added is shown.
- A dev toolbar (`.flow-nav` / `.screen-nav-btn` buttons) at the bottom (or wherever it's rendered) lets you jump directly to any numbered screen for testing — this toolbar is a dev convenience, not part of the simulated kiosk UI.
- Navigation between screens is handled by a single `goTo(screenId)` JS function:
  - Hides all `.screen` elements, shows the target one.
  - Highlights the corresponding toolbar button via a `navMap` object that maps screen IDs → positional index of the toolbar buttons in the DOM. **If you add/remove/reorder toolbar buttons, you must update `navMap` to match the new DOM order**, or the wrong button will highlight.
  - Screens not present in `navMap` simply don't get a toolbar highlight — they're still fully navigable via direct `onclick="goTo(...)"` links. This is used for "reference" screens that intentionally aren't part of the main numbered flow (see below).
  - Tracks `previousScreenId` (a single global, not a full history stack) so the Language selector overlay can return to whichever screen opened it.
- Some screens reuse the same markup/JS with per-instance state, keyed by suffixed variable names (e.g. the "Identify" and "No account" screens both use `.orig-receipt` markup/JS, with state keys suffixed `2` for the second instance, scoped via `.closest('.orig-receipt')`).
- A bag-quantity stepper pattern (`bagQty` object + `renderBagStepper()` + `changeBagQty()`) and a simple modal-overlay pattern (`.hidden` class toggle via `openBagModal()`/`closeBagModal()`) are both used on the "Add bag" overlay — see NOTES.md and the flow summary below for why these are deliberately decoupled (clicking the bag icon ≠ changing quantity, on purpose).

## Full screen list & flow (see NOTES.md for exact copy/labels per screen)
1. **Idle** — pink background, "CARD ONLY" hero. **No CTA/arrow** — on the real kiosk this screen advances automatically once items are placed in the scanning bin; there's deliberately nothing to tap. (The arrow that used to be in the prototype was removed for this reason — don't add it back.)
2. **Account** — three branches: Identify (2.1), Create account (2.2), Continue without account (2.3).
   - 2.2 has two non-toolbar reference screens: a "dummy" pre-filled-with-bad-data variant, and a validation-error screen. No "success" path is modeled for account creation — that's a known gap, not a bug.
3. **Item** — scanned product, with an "Add bag" overlay (not in the toolbar) reachable via ADD BAG. The overlay has a deliberately bad UX pattern: clicking the bag icon opens a non-functional zoom modal; only the +/− stepper changes quantity.
4. **Basket** → 5. **Payment method** → 6. **Processing** → 7. **Printing** → 8. **Vat refund** (YES → 9. **Staff assist** → CLOSE → 10. **Thank you** | NO → 10. **Thank you** directly) → 10 loops back to 1.
- A **Language selector** overlay (not in the toolbar) is reachable from a LANGUAGE button present on most screens; OK returns to the calling screen via `previousScreenId`.

A complete screen-by-screen content/copy breakdown, the full navigation graph, and a list of specific UX issues observed in the real kiosk (deliberately preserved, not fixed) are saved in `UX-AUDIT.md`. Use that file when the user wants to move from replica-building into a higher-level UX redesign conversation.

## Conventions to preserve (from NOTES.md — don't relitigate these)
- Non-idle screens: white background (not the light-blue tint visible in some reference photos — that was a camera artifact).
- Idle/pink screens: `var(--pink)` = `#BA3955`, white text, except logo and LANGUAGE/HELP buttons (always black).
- CAPS usage is **inconsistent on purpose** — headings, button labels, tab labels, field labels = ALL CAPS; subtitles, descriptions, counts, instructional copy = sentence case. Always verify against the reference photo per-string, don't pattern-match from other screens.
- LANGUAGE/HELP top-right rendered as one bordered rectangle with an internal divider, not two separate pill buttons.
- Numpad/keyboard keys: bordered grid cells, no border-radius, no shadow, subtle gray hover.
- Everything is translated to English by default; brand terms (BERSHKA, MM3RS, MMBRS) and language names in the language selector (DANSK, ENGLISH, DEUTSCH, ESPAÑOL, FRANÇAIS, ITALIANO) stay untranslated. Casing conventions apply even when translating — don't "normalize" as part of translating.

## Workflow notes
- UI/prototype edits still happen in `index.html` directly.
- For local quick checks, `index.html` can still be opened directly in a browser.
- For hosted/Sites checks, run the Sites build before publishing.
- GitHub workflow: after each completed, verified change, commit the relevant files and push `main` to `origin` immediately. Do not include temporary backups, `.claude/`, or unrelated workspace files.
- Sites workflow: after a verified deployable change, save and deploy a new Sites version from the pushed commit so the hosted prototype stays current.
- When adding a new screen: give it a number + short name, add a `.screen-nav-btn` calling `goTo('orig-X')`, and update `navMap` inside `goTo()`.
- New screens are built as faithful `.orig-*` replicas first. `.imp-*` (improved) versions only get built when explicitly requested — don't pre-emptively design improvements while building replicas.

## Suggested first steps in Codex
1. Read `NOTES.md` end to end.
2. Open `index.html` in a browser and click through the full flow once, using the toolbar to jump between screens, to build a mental model before editing anything.
3. If picking up new feature/screen work, confirm with the user whether they want `.orig-*` (replica) or `.imp-*` (improved) — default assumption should be replica unless told otherwise.
