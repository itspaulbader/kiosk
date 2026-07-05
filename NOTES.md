# Bershka Kiosk Prototype — Build Notes

Reference notes for building out the remaining "original" replica screens consistently.
**Goal of the original replicas: faithfully reproduce the real (bad) UX — do NOT improve, simplify, or "fix" anything here.** Improvements only happen in the separate `.imp-*` screens, and only once explicitly requested.

## Screen numbering / reference scheme
Each original screen gets a number + short name, shown as a quick-jump button in the dev toolbar (`.screen-nav`):
- **1. Idle** — `orig-idle` (pink bg, "CARD ONLY")
- **2. Account** — `orig-account` (white bg, "DO YOU HAVE A BERSHKA ACCOUNT...")
- **2.1 Identify** — `orig-receipt` (white bg, QR/Phone/Email tabs) — branch from 2
- **2.2 Create account** — `orig-create-account` (white bg, "CREATE YOUR ACCOUNT" form: prefix/telephone/e-mail fields, empty by default + full keyboard + legal disclaimer) — branch from 2
- **2.3 No account** — `orig-receipt-noacc` (white bg, "SELECT HOW YOU WANT RECEIVE YOUR RECEIPT" — PHONE/EMAIL tabs only, no QR tab, plus a "PRINT RECEIPT" link next to CONTINUE) — branch from 2

Two extra screens exist in the prototype but are **not** in the toolbar/flow nav (no `.screen-nav-btn`, not in `navMap`) — still reachable via Create account's own CONTINUE/OK links:
- `orig-create-account-dummy` — same form as 2.2, pre-filled with faulty dummy data "855266666" / "ghoghj", kept as a reference for the error state
- `orig-create-error` — plain white bg, no kiosk chrome — "Some entered values are not valid." + OK button
- **3. Item** — `orig-item` (white bg, scanned item detail: "SKIRT" / "199,00KR", MORE OPTIONS / ADD BAG / GIFT RECEIPT)
- **4. Basket** — `orig-basket` (white bg, "CHECK YOUR BASKET" + total row)
- **5. Payment** — `orig-payment-method` (white bg, "CHOOSE PAYMENT METHOD" — CARD PAYMENT / GIFT CARD/VOUCHER)
- **6. Processing** — `orig-processing` (plain white bg, no kiosk chrome — "Transaction iCT250" payment-terminal handoff; clicking it advances to 7)
- **7. Printing** — `orig-printing` (plain white bg, no kiosk chrome — "Printing..."; clicking advances to 8)
- **8. Vat refund** — `orig-vat-refund` (plain white bg, no kiosk chrome — "Do you want to receive a Vat Refund?" + NO/YES buttons)
- **9. Staff assist** — `orig-vat-staff` (white bg, BERSHKA logo + "STORE STAFF WILL BE APPROACHING YOU SHORTLY..." + small "VAT REFUND CONTROL REQUIRED" line + EMPLOYEE ACCESS button + CLOSE link) — YES branch from 8, CLOSE → Thank you
- **10. Thank you** — `orig-tak` (full-bleed blue "photo" screen — BERSHKA logo top-left, "THANK YOU" bottom-left; original photo shows Danish "TAK") — terminal, click anywhere → Idle

### Add bag (overlay, reached via ADD BAG on Item)
`orig-bag` — white screen, BERSHKA logo + "DO YOU NEED A BAG?" heading + HELP button, two options side by side (BAG M / 4,00KR and ENVELOPE M / 3,00KR), each with a bag icon and a quantity control that starts as a lone "+" and becomes "− N +" once N > 0 (min 0). BACK / ADD at the bottom both return to Item (3) — quantities reset to 0 each time the screen is entered.
**Deliberately bad UX, replicated on purpose**: clicking the bag icon/image does NOT change the quantity — it opens a modal overlay showing a larger version of the icon with a CLOSE link. Only the +/− stepper controls change quantity. Not in the toolbar/flow nav (reached only via ADD BAG).

### Language selector (overlay)
`orig-language` — full white screen, BERSHKA logo top-left + "SELECT YOUR LANGUAGE" centered heading (translated from "VÆLG DIT SPROG"), list of language options (DANSK / ENGLISH / DEUTSCH / ESPAÑOL / FRANÇAIS / ITALIANO — kept untranslated, these are language names in their own language), ENGLISH selected by default (bordered highlight), OK button bottom-right (translated from "ACCEPTERE"). Reached via the LANGUAGE button in the top-right of any screen that has one; OK returns to whichever screen it was opened from (`previousScreenId` tracked in `goTo()`). Not in the toolbar/flow nav — it's an overlay reachable from multiple screens, not part of the linear flow.

### Flow
Idle (1) → next-arrow → Account (2) → Identify/Create/Continue without account → one of the 2.x branches → Continue → Item (3) → Continue → Basket (4) → Continue → Payment method (5) → select method → Processing (6) → Printing (7) → Vat refund (8).
- Vat refund NO → Thank you (10, terminal)
- Vat refund YES → Staff assist (9) → CLOSE → Thank you (10, terminal)

Account screen (2) has 3 branches, all of which lead onward to Item (3):
- "IDENTIFY" → Identify (2.1, with MY BERSHKA QR / PHONE / EMAIL tabs) → Continue → Item (3)
- "CREATE YOUR ACCOUNT" → Create account form (2.2, empty fields by default) → Continue → Create account error (`orig-create-error`, shown when fields are invalid, not in toolbar) → OK → back to form (2.2). The `orig-create-account-dummy` screen keeps the original faulty pre-filled values ("855266666" / "ghoghj") for reference — still need to see what a *valid* submit leads to.
- "CONTINUE WITHOUT ACCOUNT" → No account (2.3, PHONE/EMAIL tabs only + PRINT RECEIPT) → Continue → Item (3)

Screen 2.3 reuses the same `.orig-receipt` markup/JS as Screen 2.1 (setReceiptTabIn/kbType/etc.), scoped per-instance via `.closest('.orig-receipt')` and field-key suffix "2" (phone2/email2) so both screens' state and tab-switching stay independent.

When adding a new screen: give it the next number, a short name, and add a `.screen-nav-btn` entry that calls `goTo('orig-X')`. Update the `navMap` object inside `goTo()` so the nav highlight tracks it.

## Colors
- Background for non-idle screens: **white** (`#ffffff`), NOT the tinted light blue (`#cfe6ee`) that showed up in photos — that tint was a camera/photo artifact.
- Idle/account-prompt-style screens with the pink brand color use `var(--pink)` (`#BA3955`), all text white except the BERSHKA logo and LANGUAGE/HJÆLP buttons (always black).
- Numpad/keyboard keys: plain bordered grid cells (light gray hover `rgba(26,26,26,0.05)`), no rounded corners, no drop shadows — see "Buttons" below.

## CAPS LOCK rules — easy to get wrong, double check against the photo every time
The real kiosk UI is INCONSISTENT about caps — that inconsistency IS the bad UX, so replicate it exactly:
- **ALL CAPS**: main screen headings/questions (e.g. "DO YOU HAVE A BERSHKA ACCOUNT..."), option/button titles (IDENTIFY, CREATE YOUR ACCOUNT, CONTINUE WITHOUT ACCOUNT, BACK, CONTINUE), bottom tab labels (MY BERSHKA QR / PHONE / EMAIL), field labels (COUNTRY CODE, PHONE NUMBER, EMAIL, LANGUAGE, HELP), and the small-print legal/privacy disclaimer text.
- **Sentence case (NOT caps)**: subtitles/instructions under the main heading (e.g. "Remember, for exchanges or returns..."), item-count text ("My items: 1"), option descriptions ("Save your receipt and earn cashback..."), banner prompt text ("Don't have an account?..."), banner stat descriptions ("2% cashback on every purchase you make", "To sign up at BERSHKA"), and screen-specific instructional copy (e.g. "Scan your / MMBRS QR code", "You'll find it inside your member area").
- When in doubt: **zoom into the actual photo** for that exact string before deciding — don't pattern-match from other screens.

## Buttons / controls
- **LANGUAGE / HJÆLP (top-right)**: rendered as ONE bordered rectangle (`.orig-topbar-right`) with a vertical divider between the two buttons — NOT two separate pill buttons with a gap. `.orig-pill-btn` has no border/radius of its own; `border-right` creates the divider, removed on `:last-child`.
- **Numpad / keyboard keys**: bordered grid/table cells (shared 1px borders via `border-top`/`border-left` on container + `border-right`/`border-bottom` on each `.key`), square-ish, no border-radius, no box-shadow. Hover = subtle `rgba(26,26,26,0.05)` fill. "Empty" placeholder cells have no border.
- **MM3RS promo banner order** (Screen 2): BRAND ("BERSHKA MM3RS") → divider → PROMPT text → divider → STAT 1 (2%) → divider → STAT 2 (20,00DKK), each section separated by a vertical divider.

## Translation
Everything is translated to English by default (`<html lang="en">`), including JS-generated strings (product names, sizes, cart text). Brand terms (BERSHKA, MM3RS, MMBRS) stay as-is. Keep the casing convention above when translating — don't "normalize" casing as part of translation.

## Workflow
- No build tooling — single file `index.html`, edit directly.
- Verify changes via `open index.html` (macOS) to refresh in the default browser — no dev server needed.
- New screens get built as faithful `.orig-*` replicas first; `.imp-*` (improved) versions come later, only when requested.
