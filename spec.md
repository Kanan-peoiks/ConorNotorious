# Product Overview

**Product name:** THE NOTORIOUS

THE NOTORIOUS is a single-screen, frontend-only interactive web experience. It is a cinematic digital fighter poster built around one stylized Conor McGregor avatar and one interaction.

The product is **not** a career site, biography, statistics platform, blog, dashboard, archive, or informational website. There is no multi-page navigation and no content architecture.

**Core loop:**

The user sees Conor → interacts with Conor → Conor reacts with a kick animation → an impact effect appears → the kick counter increases.

Visual identity is defined exclusively by `design.md`. This specification does not alter palette, typography, logo language, motion character, or layout philosophy. Implementation must follow `design.md` exactly.

**What the user encounters:**

1. A dark cinematic environment (Dark Teal field, grain, vignette).
2. THE NOTORIOUS branding/logo, presented subtly — never competing with the avatar.
3. A large, central, stylized Conor McGregor avatar in a living idle.
4. Direct interaction with the avatar (hover/tap affordance, then click/tap).
5. A kick, impact, **BOOM**, screen shake, and a poster-integrated **KICKS** counter.

The experience is intentionally tiny. If a proposed element is not required for this loop, it is out of scope.

---

# Target Users

Primary users:

- UFC and MMA fans
- Conor McGregor fans
- Young users who enjoy short interactive digital experiments
- People encountering the project as an experimental AI/design piece

They should recognize The Notorious / Conor McGregor within seconds, understand that the figure is interactive without instructions, and find the kick satisfying to repeat.

They are not looking up fight records, reading a biography, or logging in.

---

# Main User Flow

This is the entire product flow. There are no other paths.

1. **Open.** The user loads the experience in a browser (desktop, tablet, or mobile).
2. **Brand.** THE NOTORIOUS logo/wordmark is visible and subtle, following `design.md` lockup rules. No separate splash screen is required. A short stamp-like intro of the emblem/wordmark is allowed only if it does not block or delay the avatar.
3. **Avatar.** The stylized Conor avatar is visible and dominant in the center (or visually centered as the poster figure).
4. **Idle.** Conor stays in idle: small breathing or subtle weight shift. No looping large animations.
5. **Hover (desktop only).** When the cursor moves over the avatar:
   - A small **READY?** cue appears.
   - The avatar plays a very subtle anticipation / hover pose.
   - Large kick/impact animations must **not** fire from hover alone, and must not retrigger in a loop while the cursor remains over the avatar.
6. **Click / tap.** When the user clicks or taps the avatar, the kick sequence runs (see timing below).
7. **Repeat.** After recovery, the avatar returns to idle. The user may click/tap again indefinitely.

There is no onboarding carousel, no tutorial overlay, no skip/next, and no secondary destination.

## Kick sequence (required timing)

Total interaction ~800ms before idle is ready again. Input must feel immediate (first visual change within ~50ms of pointer down / tap, per `design.md` motion principles).

### 0–200 ms — Anticipation

- Conor pulls his body slightly backward.
- Small preparation movement (coil / weight load).
- Must feel responsive, not delayed.

### 200–500 ms — Kick

- Conor rapidly raises and extends his leg.
- Fast, energetic, physical — not a mechanical tween.
- Follow `design.md`: acceleration, hard ease-out, slight exaggeration.

### Around 500 ms — Impact

Simultaneously:

- Trigger the impact visual effect (slash/flash/grain spike as specified in `design.md`).
- Display the large impact word **BOOM**.
- Apply a short, subtle screen shake.
- Optionally play a very short impact sound **only if** an appropriate audio asset is already available in the project. Do not add a soundtrack, voice lines, or extra SFX pack. Audio is optional and must never block interaction. Respect user mute / `prefers-reduced-motion` (no sound required when motion is reduced).

### Around 800 ms — Recovery

- Conor returns to idle.
- Remove the impact effect and the **BOOM** treatment.
- The interaction is complete; a new click/tap may start a new sequence.

If the user clicks/taps again during an in-progress sequence, the counter must **not** increment again until the current interaction has completed (see Functional Requirements).

---

# Core Features (MVP)

MVP is exactly these features. Do not add more.

## 1. Cinematic single canvas

One full-viewport poster environment. Dark Teal ground, grain, vignette, restrained decorative marks (slash, grain, optional tiny shamrock/crown from `design.md`). No cards, panels, or page chrome.

## 2. Branding

THE NOTORIOUS wordmark and/or original emblem, subtle, on-canvas. Suitable as header lockup. Favicon uses the head-icon / emblem crop per `design.md`.

## 3. Conor avatar

Central interactive figure, reused consistently from the project’s Conor asset. States:

- Idle
- Hover / subtle anticipation (desktop)
- Kick anticipation (on click/tap)
- Kick
- Impact / recovery

Supports mouse and touch.

## 4. READY? cue

Desktop hover only. Small, poster-typographic, not a tooltip or toast. Hidden on touch devices where hover is unavailable; mobile relies on tap.

## 5. Kick interaction

Click/tap the avatar to run the timed sequence: pull-back → kick → impact → **BOOM** → shake → recover to idle.

## 6. Impact layer

A dedicated overlay layer for:

- Impact visual effect
- **BOOM** word/effect
- Screen shake (applied to the experience stage, not the browser window chrome)

## 7. Kick counter

Minimal poster-integrated counter:

```
KICKS
007
```

- Starts at **007**.
- Increments by 1 on each **completed** successful interaction: 007 → 008 → 009 → 010 → …
- Always displayed with at least three digits (zero-padded) until the value exceeds 999; then allow additional digits without breaking the poster layout.
- Not a generic HTML form counter, badge, or analytics widget.

## Out of scope (explicit)

- Career timeline, biography, fight archive, stats dashboard
- Login, registration, accounts, backend, database
- Multi-page navigation, menus, settings screens
- Extra moves, combos, health bars, scoreboards, share sheets, leaderboards
- Chat, AI prompts, generated copy, or any second character

---

# Screens

This product has **one screen**. There is no traditional navigation.

## Main Experience Screen

The only view. It contains:

| Element | Role |
| --- | --- |
| THE NOTORIOUS logo / brand | Subtle identity; does not dominate the avatar |
| Central Conor avatar | Primary visual and the only primary control |
| READY? interaction cue | Desktop hover affordance; absent/hidden on touch |
| Kick counter (`KICKS` / `007`) | Persistent, integrated into the poster |
| Subtle decorative visual elements | Grain, vignette, restrained geometry per `design.md` |
| Impact animation layer | Transient: effects, **BOOM**, shake |

**Must not appear:**

- Career timeline
- Biography section
- Fight archive
- Statistics dashboard
- Login or registration
- Nav bar, footer site map, or additional pages

Layout must keep the avatar visually dominant on desktop, tablet, and mobile. Type, brand, and counter orbit the figure. Compose as a poster (`design.md`), not as a webpage of regions.

---

# Functional Requirements

## Avatar

- The avatar is the central interactive element and the primary hit target.
- Must support **pointer** (mouse) and **touch**.
- Must implement four behavioral states: **idle**, **anticipation**, **kick**, **impact/recovery**.
- Hover uses a *small* anticipation only; click/tap uses the full kick sequence.
- The same Conor asset is used in all states. Do not swap in a different character, photo, or generic fighter.

## Hover (desktop)

When the pointer enters the avatar hit target:

- Show a subtle **READY?** cue.
- Trigger a small anticipation/hover animation.
- Do **not** play the kick, impact, **BOOM**, shake, or counter increment on hover.
- While the pointer remains inside the hit target, do **not** retrigger the hover animation in a loop. Play it once on enter (or hold a static ready pose). On pointer leave, hide **READY?** and return to idle if a kick is not in progress.

## Hover (mobile / touch)

- Hover does not exist. Do not require hover to discover the interaction.
- The avatar itself must read as tappable (scale, composition, cursor is N/A).
- First tap runs the full kick sequence (not a separate “arming” tap).
- Do not leave a stuck **READY?** label on touch devices.

## Click / tap

On a valid activation of the avatar (click or tap) while **not** already in a kick sequence:

1. Trigger the kick animation (anticipation then kick, per timing).
2. Trigger the impact visual effect at ~500ms.
3. Trigger screen shake at ~500ms.
4. Display **BOOM** at ~500ms.
5. Increment the counter **exactly once** for this interaction (at impact / on successful commit of the sequence — once per activation, never twice).
6. Return to idle by ~800ms (recovery).

Pointer/touch coordinates should hit a comfortable target around the figure, not a tiny pixel-perfect silhouette only.

## Input locking

- Ignore additional clicks/taps until recovery completes (no double increment, no stacked kicks).
- After recovery, accept the next interaction immediately.
- Keyboard is not required. If focus exists, do not invent a full keyboard game.

## Counter

- Initial value: `7`, displayed as **007**.
- Label: **KICKS** (uppercase, poster type per `design.md`).
- Increment exactly once per completed interaction.
- Prevent accidental multiple increments from a single click (debounce via the in-progress lock above).
- Support continuous repeated interactions after each recovery.
- Persist only in the current page session (in-memory). No database. Refresh may reset to 007.

## BOOM

- The word is **BOOM**, uppercase, display type, large, Burnt Orange / impact treatment per `design.md`.
- It appears at impact and is removed during recovery.
- It is an effect, not a button and not a second page title.

## Screen shake

- Short and subtle.
- Apply to the experience stage via CSS transform.
- Do not shake the entire OS window.
- Do not use long or violent shake that harms readability or accessibility.

## Audio (optional)

- Only if a suitable short impact asset is already present.
- Must not be required for success.
- Must not autoplay music.
- Honor browser autoplay rules; failure to play must be silent and ignored.

## Responsive behavior

Must work on **desktop**, **tablet**, and **mobile**.

- Avatar remains visually dominant (large, central).
- Touch targets are comfortable (avatar hit area at least ~44×44px in practice; in this product the figure should be much larger).
- Animations stay performant (prefer transform/opacity; follow `design.md` performance notes).
- Brand and counter remain readable and do not collide with the avatar or system UI (safe areas).
- No horizontal page scroll. One screen, full viewport.

## Reduced motion

Respect `prefers-reduced-motion: reduce`:

- Still allow click/tap to increment the counter and show a brief **BOOM** (static or minimal opacity).
- Do not play large kick travel, heavy shake, or intense grain spikes.
- Idle breathing may be removed.
- Hover **READY?** may still appear on desktop.
- The product remains usable and understandable.

## Accessibility (minimum for this MVP)

- Document title communicates THE NOTORIOUS.
- Avatar control is operable and has an accessible name that describes the action (e.g. activate to trigger a kick).
- Visible focus treatment if the control is focused, per `design.md` (square Burnt Orange ring).
- **READY?** and **BOOM** are visual cues; do not rely on color alone for the increment (the numeric counter changes).

## Technical behavior

- Frontend only: HTML, CSS, vanilla JavaScript.
- No React, no backend, no login, no database.
- Easy to run locally (static files).
- Lightweight; no unnecessary frameworks.

---

# Constraints

## Product constraints

- Do not change the product concept.
- Do not add unrelated features, pages, or content modules.
- Do not turn the counter into a stats dashboard.
- Do not copy UFC branding or existing Conor McGregor commercial logos.
- Visual language is owned by `design.md` — do not restyle the palette, typefaces, or component feel here.

## Technical constraints

- HTML, CSS, and vanilla JavaScript only.
- No React.
- No backend, no database, no authentication.
- No unnecessary external frameworks or UI libraries.
- Keep the implementation lightweight.
- Reuse the uploaded / project Conor asset consistently.
- Easy local run (open `index.html` or a trivial static server).
- Animations via performant CSS/JavaScript (transform, opacity; avoid layout-thrashing per-frame work).
- Respect `prefers-reduced-motion`.

## Design constraints

- Follow `design.md` exactly: Dark Teal world, Warm Ivory type, Burnt Orange for impact, restrained Irish greens, Bebas Neue / Oswald / Barlow Condensed roles, sharp geometry, grain, poster composition, fighting-game motion.
- UI density: brand, avatar, cue, counter, impact layer — nothing else persistent.
- Square corners, no SaaS cards, no glassmorphism, no neon, no generic MMA clipart.

---

# Success Criteria

The product is successful if and only if all of the following are true:

1. The experience immediately communicates **The Notorious / Conor McGregor**.
2. The user immediately understands that the avatar is interactive.
3. Clicking/tapping Conor feels satisfying and responsive.
4. The kick animation feels physical and energetic.
5. The **BOOM** impact effect feels visually connected to the kick.
6. The counter starts at **007** and increments correctly once per completed interaction, including rapid repeat attempts without double-counting a single click.
7. The experience works on mobile and desktop (and remains usable on tablet).
8. The design feels like a polished interactive experiment rather than a generic website.
9. The visual identity consistently follows `design.md`.
10. The experience is simple enough to understand within a few seconds.

If any extra page, biography, dashboard, or major feature is present, the MVP has failed this specification.
