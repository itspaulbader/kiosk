# Bershka Self-Checkout Kiosk — UX Audit Reference

## Context

This is a faithful HTML/CSS/JS prototype replicating an existing **Bershka self-checkout kiosk** flow, built from photos of the real device. The goal of the prototype is to **replicate the current flawed UX exactly**, including its inconsistencies, so that a redesign can be discussed against a precise baseline, not a guess.

This document describes every screen's content, layout, flow dependencies, and notable UX issues. It is written so someone can understand the whole prototype without seeing the visuals.

General visual notes:

- Default background is white; only the Idle screen and some terminal/brand screens differ.
- Idle screen uses brand pink `#BA3955` with white text. The BERSHKA logo and top-right controls are black.
- A `LANGUAGE / HELP` control appears top-right on most screens as a single bordered rectangle split by a divider.
- CAPS usage is inconsistent by design: headings, button labels, tab labels, and field labels are usually ALL CAPS; subtitles, descriptions, item counts, and instructional copy are usually sentence case.
- Numpad and keyboard keys are plain bordered grid cells, with no rounded corners or shadows.
- The original screens are meant to preserve the real kiosk's bad UX. Do not "fix" issues in the replica when discussing the baseline.

---

## Screen-by-Screen Breakdown

### 1. Idle

- Pink full-screen background.
- BERSHKA logo top-left; LANGUAGE / HELP buttons top-right.
- Large hero text: **"CARD ONLY"**
- Supporting text: **"Please place your items on the belt"**
- Benefits row:
  - QR code graphic + **"BERSHKA / MM3RS"**
  - **"2%"** with "2% cashback on every purchase you make"
  - **"20,00DKK"** with "Welcome bonus when you sign up"
- Bottom row:
  - **PAY ONLINE ORDER**
  - **BUY GIFT CARD**
  - **MORE OPTIONS**
- There is **no visible CTA, arrow, or start button**.
- In the real store, users put items into the scanning bin, and the kiosk automatically moves to Screen 2.

Observed problem:

Many people did not know what to do. They tried tapping the screen because they assumed they needed to start the process before putting clothes in the bin.

Redesign opportunity:

This is not necessarily solved by adding a button, because the real interaction is physical item placement. The screen needs to communicate "place your items in the bin to begin" much more clearly, possibly with directional visual cues toward the bin, animation, or hardware-aware status messaging.

---

### 2. Account

- White background.
- Heading: **"DO YOU HAVE A BERSHKA ACCOUNT TO SAVE THIS PURCHASE TO?"**
- Item count: "My items: 1"
- LANGUAGE / HELP top-right.
- Three large option cards:
  - **IDENTIFY** — "Save your receipt and earn cashback on this purchase." → Screen 2.1
  - **CREATE YOUR ACCOUNT** — "Get 20,00 DKK and earn 2% cashback on all your purchases." → Screen 2.2
  - **CONTINUE WITHOUT ACCOUNT** → Screen 2.3
- Promo banner below the cards:
  - **BERSHKA MM3RS**
  - "Don't have an account? Sign up and enjoy the welcome benefits."
  - **2%** — "2% cashback on every purchase you make"
  - **20,00DKK** — "To sign up at BERSHKA"
- BACK → Screen 1.

UX observations:

- This is a heavy decision point very early in the flow.
- The customer has not yet reviewed item details or total, but must choose an account/receipt path.
- The MM3RS promo banner duplicates the Create account card's pitch.
- The three choices are visually similar in weight even though they represent very different levels of commitment.

---

### 2.1 Identify

- White background.
- Heading: **"CHOOSE HOW YOU'D LIKE TO RECEIVE YOUR RECEIPT"**
- Subtitle: "Remember, for exchanges or returns you only need to show your phone number or QR code"
- LANGUAGE / HELP top-right.
- Three tabs:
  - **MY BERSHKA QR**
  - **PHONE**
  - **EMAIL**

QR tab:

- "Scan your MMBRS QR code"
- "You'll find it inside your member area"
- Illustration of scanning a QR code.

Phone tab:

- **COUNTRY CODE** field, prefilled `+45`
- **PHONE NUMBER** field
- Numeric keypad

Email tab:

- **EMAIL** field
- Full on-screen keyboard
- Includes `@gmail.com` and `@hotmail.com` quick-fill buttons

Footer:

- Dense legal/privacy disclaimer from INDITEX DENMARK A/S
- **MORE INFO** link
- BACK → Screen 2
- CONTINUE → Screen 3

UX observations:

- QR, phone, and email are presented without guidance on which is fastest or recommended.
- Dense legal copy sits directly under data-entry controls.
- The user is asked for receipt/account identification before seeing the product-detail and basket-review sequence.

---

### 2.2 Create Account

- White background.
- Heading: **"CREATE YOUR ACCOUNT"**
- LANGUAGE / HELP top-right.
- Fields:
  - **PREFIX** prefilled `+45`
  - **TELEPHONE** empty by default
  - **E-MAIL** empty by default
- Full keyboard.
- Legal/privacy disclaimer.
- BACK → Screen 2.
- CONTINUE → Create-account validation error.

Extra non-flow reference screens:

- **Create account dummy**: same form, prefilled with invalid sample values `855266666` and `ghoghj`. This is kept as a reference for the faulty state, but it is not part of the visible flow navigation.
- **Create account error**: plain white screen with "Some entered values are not valid." and an OK button returning to the Create account form.

UX observations:

- The prototype only has an error path for account creation, no successful account-created state.
- The error state is abrupt and visually disconnected from the form.
- Account creation is one of the main choices on Screen 2, but the outcome is unclear.

---

### 2.3 Continue Without Account

- White background.
- Heading: **"SELECT HOW YOU WANT RECEIVE YOUR RECEIPT"**
- Note: the grammar is awkward/missing "to"; this is preserved from the original.
- Subtitle mentions exchanges/returns and showing phone number or QR.
- LANGUAGE / HELP top-right.
- Tabs:
  - **PHONE**
  - **EMAIL**
- No QR tab, because the user chose not to use an account.

Phone tab:

- **PREFIX** field
- **TELEPHONE** field
- Numeric keypad

Email tab:

- **E-MAIL** field
- Full keyboard

Footer:

- Legal/privacy disclaimer
- BACK → Screen 2
- **PRINT RECEIPT** link
- CONTINUE → Screen 3

UX observations:

- This screen duplicates much of Screen 2.1's phone/email entry UI.
- A user who explicitly chose not to use an account is still asked to provide contact information.
- "PRINT RECEIPT" is present but sits next to "CONTINUE", making it unclear whether printing is an alternative or an additional action.

---

### 3. Item

- White background.
- Header: "1 ITEM" and "199,00kr"
- HELP top-right.
- Close X icon in the main content area.
- Product illustration.
- Product label: **SKIRT**
- Price: **199,00KR**
- Bottom actions:
  - **BACK TO START** → Screen 1
  - **MORE OPTIONS** — no modeled behavior
  - **ADD BAG** → Add-bag overlay
  - **GIFT RECEIPT** — no modeled behavior
  - **CONTINUE** → Screen 4

UX observations:

- There are two ways to abandon the transaction: close X and BACK TO START.
- Both exit routes go directly to Idle without a confirmation.
- MORE OPTIONS and GIFT RECEIPT appear interactive but are not modeled.

---

### Add-Bag Overlay

Reached from **ADD BAG** on Screen 3.

- White background.
- Heading: **"DO YOU NEED A BAG?"**
- HELP top-right.
- Two bag options:
  - **BAG M** — **4,00KR**
  - **ENVELOPE M** — **3,00KR**
- Each option includes:
  - A bag/envelope icon
  - A quantity stepper
- Stepper behavior:
  - At 0 quantity, it shows a lone **+**
  - After adding, it becomes **− N +**
  - Only the plus/minus controls change quantity
- BACK and ADD both return to Screen 3.
- Quantities reset every time this overlay is opened.

Deliberate bad UX:

The bag/envelope icon itself is clickable, but it does **not** add a bag. Instead, it opens a popup with a larger version of the same icon and a CLOSE link. This means a visually prominent, tappable-looking object performs a low-value zoom action, while the actual add/remove behavior is confined to the smaller plus/minus controls.

---

### 4. Basket

- White background.
- Heading: **"CHECK YOUR BASKET"**
- Subtitle: **"IF AN ITEM IS MISSING, PRESS \"BACK\""**
- HELP top-right.
- Summary row:
  - **YOUR TOTAL AMOUNT**
  - **1 ITEM**
  - **199,00KR**
- BACK → Screen 3
- CONTINUE → Screen 5

UX observations:

- This screen repeats information already shown on Screen 3.
- It adds a confirmation step, but for the one-item flow it does not add much new value.

---

### 5. Payment Method

- White background.
- Heading: **"CHOOSE PAYMENT METHOD · 199,00KR"**
- Item count: **1 ITEM**
- HELP top-right.
- Two payment options:
  - **CARD PAYMENT**
  - **GIFT CARD/VOUCHER**
- Both options route to Screen 6.
- BACK → Screen 4.

UX observations:

- The two payment methods lead to the same next state in this prototype.
- Gift card/voucher has no modeled code entry or validation flow.

---

### 6. Processing

- Plain white screen.
- No logo, no controls, no chrome.
- Text:
  - "Transaction iCT250"
  - "Starting transaction via Ingenico iCT250"
- Screen advances to Screen 7.

UX observations:

- Internal hardware/integration language is exposed to customers.
- This is implementation detail, not user-centered language.
- Processing-style screens feel disconnected from the rest of the kiosk UI.

---

### 7. Printing

- Plain white screen.
- No logo, controls, or chrome.
- Text: **"Printing..."**
- Screen advances to Screen 8.

UX observations:

- Another system-state screen with minimal customer explanation.
- It functions as a transition state before the VAT refund prompt.

---

### 8. VAT Refund

- Plain white screen.
- No kiosk chrome.
- Question: **"Do you want to receive a Vat Refund?"**
- Supporting text: "The Vat Refund check will be issued at the end of the sale"
- Buttons:
  - **NO** → Screen 10
  - **YES** → Screen 9

UX observations:

- The VAT refund question appears late in the flow.
- It lacks context about eligibility, consequences, or what a "Vat Refund check" means.
- It presents a legal/tax concept as a simple yes/no without explanation.

---

### 9. Staff Assist

Reached if the user selects YES on the VAT refund screen.

- White background.
- BERSHKA logo.
- Message:
  - **"STORE STAFF WILL BE APPROACHING YOU SHORTLY TO ASSIST YOU WITH YOUR PURCHASE, PLEASE WAIT."**
- Smaller text:
  - **"VAT REFUND CONTROL REQUIRED"**
- Button:
  - **EMPLOYEE ACCESS**
- Bottom/low-position link:
  - **CLOSE** → Screen 10

UX observations:

- The customer is told to wait for staff but also given a CLOSE link that skips to Thank you.
- The EMPLOYEE ACCESS button is visible to the customer even though it is not a customer action.
- Staff-assist state lacks a timer, queue indication, or clear "what happens next" guidance.

---

### 10. Thank You

- Full-bleed brand/lifestyle-style background placeholder.
- BERSHKA logo top-left.
- Large text: **THANK YOU**
- Tap returns to Screen 1.

UX observations:

- This is the terminal screen for every path.
- No order summary is shown.
- No receipt confirmation is shown, despite the user potentially entering phone/email earlier.
- No reminder to take items, receipt, card, or bags.

---

## Language Selector Overlay

Reachable from LANGUAGE buttons on many screens.

- White background.
- BERSHKA logo.
- Heading: **"SELECT YOUR LANGUAGE"**
- Options:
  - DANSK
  - ENGLISH
  - DEUTSCH
  - ESPAÑOL
  - FRANÇAIS
  - ITALIANO
- ENGLISH is selected by default.
- OK returns to the previous screen.

UX observations:

- Language names are shown in their own language.
- Selecting a language only visually changes the selected state in the prototype.
- There is no clear confirmation or preview of what changes.

---

## Full Navigation Graph

```text
1. Idle
  → automatic transition after items placed in scanning bin
  → 2. Account

2. Account
  → IDENTIFY → 2.1 Identify
  → CREATE YOUR ACCOUNT → 2.2 Create account
  → CONTINUE WITHOUT ACCOUNT → 2.3 No account
  → BACK → 1. Idle

2.1 Identify
  → CONTINUE → 3. Item
  → BACK → 2. Account

2.2 Create account
  → CONTINUE → Create-account error
  → OK → 2.2 Create account
  → BACK → 2. Account
  → no modeled success path yet

2.3 No account
  → CONTINUE → 3. Item
  → PRINT RECEIPT → no further modeled flow
  → BACK → 2. Account

3. Item
  → CONTINUE → 4. Basket
  → ADD BAG → Add-bag overlay
  → BACK TO START → 1. Idle
  → X close icon → 1. Idle
  → MORE OPTIONS → no-op
  → GIFT RECEIPT → no-op

Add-bag overlay
  → icon click → zoom modal only
  → plus/minus controls → change bag quantity
  → BACK → 3. Item
  → ADD → 3. Item

4. Basket
  → CONTINUE → 5. Payment method
  → BACK → 3. Item

5. Payment method
  → CARD PAYMENT → 6. Processing
  → GIFT CARD/VOUCHER → 6. Processing
  → BACK → 4. Basket

6. Processing
  → 7. Printing

7. Printing
  → 8. VAT Refund

8. VAT Refund
  → NO → 10. Thank You
  → YES → 9. Staff Assist

9. Staff Assist
  → CLOSE → 10. Thank You

10. Thank You
  → tap → 1. Idle

Language selector overlay
  → reachable from screens with LANGUAGE
  → OK → returns to calling screen
```

---

## Main UX Issues to Discuss

1. **The start screen has no clear affordance.** It relies on users understanding that placing items in the bin starts the flow automatically. Many users try tapping first.
2. **Account choice comes very early.** Users must decide identify/create/no-account before reviewing the scanned product and basket.
3. **Account promo messaging is duplicated.** The Create account option and MM3RS banner repeat similar benefits.
4. **The receipt/identity branch is complex.** Identify has QR/phone/email; No account has phone/email; Create account has a full form.
5. **Create account has no visible success path.** The modeled flow only shows empty form and error state.
6. **No-account users are still pushed into contact-entry/receipt capture.**
7. **Item and Basket screens are redundant for the one-item case.**
8. **There are multiple abrupt exit points.** X and BACK TO START both reset to Idle.
9. **Several controls appear live but do nothing.** MORE OPTIONS, GIFT RECEIPT, EMPLOYEE ACCESS.
10. **Add-bag interaction is misleading.** Clicking the bag icon opens a zoom popup instead of adding a bag; only plus/minus works.
11. **Payment method choice lacks visible downstream differences.** Card and Gift Card/Voucher route to the same processing state.
12. **Technical language is exposed.** "Ingenico iCT250" is shown to customers.
13. **System states feel disconnected.** Processing and Printing have no brand chrome and little explanation.
14. **VAT refund prompt lacks context.** It asks a late legal/tax question with minimal guidance.
15. **Staff-assist state is contradictory.** It asks the customer to wait, but has a CLOSE link to exit.
16. **Thank-you screen lacks closure.** No receipt confirmation, no summary, no reminder to take items/bags/card.
17. **Inconsistent capitalization and grammar reduce polish.** Example: "SELECT HOW YOU WANT RECEIVE YOUR RECEIPT."

---

## Redesign Discussion Starting Point

The redesign should focus less on making screens prettier and more on clarifying the mental model:

- How does the customer know to place items in the bin first?
- Does account/receipt collection need to happen before item review?
- Can Identify / Create account / Continue without account be reframed as a lighter receipt/member step?
- Can bag selection be made obvious and direct?
- Can Processing/Printing/VAT states use user-centered language rather than internal system language?
- Can the final Thank You screen confirm what happened: payment done, receipt sent/printed, items/bags/card reminder?

