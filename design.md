# Brand Identity

**Product name:** THE NOTORIOUS

THE NOTORIOUS is a small, highly visual interactive web experience inspired by Conor McGregor’s nickname, fighting presence, and championship persona. It is not a website, platform, dashboard, or information product. It is an interactive digital fighter poster — a cinematic mini-experience built around one character, one identity, and one feeling.

The name is always written **THE NOTORIOUS** in full, all caps. Never shorten it to “Notorious” in branding. Never restyle it as a casual wordmark. The article **THE** is part of the name and carries equal visual weight.

The identity is original. It is inspired by Conor McGregor; it does not copy UFC branding, the official UFC logo, octagon geometry as a brand mark, or any existing Conor McGregor commercial logo.

**Personality sources (visual, not narrative):**

- Championship presence — belts, crowns, and winner posture as attitude, not as copied trademarks
- Irish identity — forest and sage as supporting atmosphere, a single geometric shamrock as a whisper, never a theme park
- Confidence and aggression — chin up, scale up, contrast up
- Public persona — extravagant, rebellious, precise, unapologetic
- Fighter/emblem culture — luxury boxing brand × streetwear insignia × fight-poster type

**Primary audience:** UFC and MMA fans, Conor McGregor fans, and young users meeting this as an experimental AI/design project. They should recognize the persona instantly. They should not feel like they opened a corporate site.

**Brand promise in one line:** A premium, aggressive, cinematic encounter with The Notorious — not a page about him.

---

# Design Vision

Treat the viewport as a poster that moves.

The entire experience is a single dramatic composition: a dark cinematic field, a large Conor avatar as the gravitational center, oversized type, and almost no UI. The user should feel they have stepped into a championship walkout, a fight-week billboard, and a fighting-game intro at the same time.

The product must feel:

- **Aggressive** — sharp edges, hard hits, no soft corporate easing
- **Iconic** — instantly readable silhouette, lockup, and type at any size
- **Cinematic** — vignette, grain, scale, light, and timing like a trailer, not a webpage
- **Confident** — large type, large character, empty space used as dominance
- **Playful** — slightly exaggerated physical motion; swagger, not slapstick

This is a **premium MMA/fighter visual experience**. If a design decision would also work on a SaaS landing page, a sports-stats site, or a generic AI app, it is the wrong decision.

Visual hierarchy is always:

1. Character
2. Wordmark / emblem
3. Motion and impact
4. Any remaining UI, kept to the absolute minimum

---

# Core Design Principles

These principles are binding. An implementing agent must satisfy all of them.

1. **Character first.** The stylized Conor avatar is the hero. Layout, type, and motion orbit him. Never bury him in panels, cards, or chrome.

2. **Poster, not page.** Compose like a printed fight poster that became interactive. One dominant image. One dominant title. Strong negative space. Dramatic crop. No information architecture.

3. **High contrast, dark ground.** Dark Teal is the world. Warm Ivory is the light. Burnt Orange is the strike. If contrast is weak, the identity is broken.

4. **Restraint is power.** Few elements, large. Prefer removing UI over adding it. If a control is not required for the interactive moment, it does not exist.

5. **Sharp over soft.** Geometry is angular. Corners are square or slightly clipped, not pill-shaped. Type is condensed and hard. Curves appear only where the character’s anatomy requires them.

6. **Irish as atmosphere, not costume.** Green supports. It never takes over. Shamrocks, if used, are tiny, geometric, and rare.

7. **Original marks only.** Emblem, monogram, crown, and silhouette are original to this project. No UFC logo, no octagon-as-logo, no copied McGregor marks, no generic glove clipart.

8. **Physical motion.** Interaction has weight: anticipation, acceleration, impact, recovery. Time is short. Hits are felt.

9. **Texture with discipline.** Grain, noise, and a few brush-stroke accents give print/poster grit. Texture is a layer, not decoration piled on every element.

10. **Scalable identity.** The same mark, palette, type, and character must work as a favicon, a loading state, an intro, a full-viewport poster, and a presentation still.

11. **No extra product.** Do not invent features, screens, navigation, or content modules. Design only the visual system needed to keep the experience consistent.

---

# Visual Language

## Composition

- Full-bleed dark cinematic field. The canvas is the poster.
- Character sits at dramatic scale — typically occupying 50–80% of viewport height, cropped with intent (upper body / bust / profile), never a tiny mascot in a corner.
- Type is oversized and often overlaps the character or sits in the negative space beside/above him, as on a billboard.
- Strong negative space is mandatory. Empty Dark Teal is a design material, not unused area.
- Near-symmetrical or poster-asymmetric compositions are allowed. Grid-of-cards layouts are not.
- Depth is created with scale, overlap, grain, and vignette — not with stacked cards or drop shadows that look like Material Design.

## Geometry

- Sharp polygons, clipped rectangles, thin double-line frames, angular chevrons, and strike slashes.
- Prefer hex/diamond/shield fragments for emblem containers — never rounded superellipses or iOS-style tiles.
- Lines are thin-to-medium (1–3px at 1440px width), high-contrast, often Warm Ivory or Burnt Orange.
- Fighting energy is expressed as geometric slash marks and impact frames, not as illustrated gloves, cages, or blood.

## Texture

- **Film grain / noise** over the full viewport at low opacity (4–10%). Always present. Increases slightly on impact.
- **Vignette** from the edges toward the character. Darker corners. The center holds the light.
- **Brush-stroke accents** in Burnt Orange or Warm Ivory — sparse, energetic, like a single strike or a worn poster edge. Never a full painterly background.
- **Slight distress** on emblem fills (ink-stamp grit). Keep edges clean enough to stay vector-sharp at favicon size.
- No heavy gradient meshes, no neon glow stacks, no frosted-glass panels.

## Irish-inspired cues (subtle)

Allowed, used sparingly:

- Muted Sage and Deep Forest Green as secondary fills, inner rings, and small motifs
- One geometric three-leaf shamrock, small, never cute, never repeated as a pattern
- Championship/crown geometry as three sharp points, not an ornate royal crown

Not allowed:

- Irish tricolor as a layout device
- Celtic knot wallpaper
- Harps, leprechauns, script “Luck of the Irish” ornament
- Green as the dominant background

## Fighter-poster aesthetics

- Huge condensed all-caps type
- Character as the poster figure
- Emblem / crown / monogram as stamp-like marks
- High contrast, limited palette, grain
- Crop, scale, and overlap instead of boxes of content

## UI density

UI is an overlay on a poster, not a product shell.

- No persistent sidebars, tabs, tables, or card grids
- No dense toolbars
- Controls, if they exist at all, are few, large, and typographic or emblem-based
- Cursor and hit-feedback may be more expressive than conventional buttons

## Light and color roles in the scene

- Background: Dark Teal, possibly with a barely visible Deep Forest Green undertone near the character (≤ 8% mix), never a second background color
- Character lighting: stylized, high-key on the ivory planes, deep teal in the shadows of the same figure — poster cut, not photographic lighting
- Impact light: Burnt Orange flash, slash, or rim — brief, local, gone after recovery

---

# Color Palette

Use this palette as the only brand color system. Do not introduce unrelated hues unless a legal contrast failure cannot be solved inside the palette.

| Token | Name | Hex | Role |
| --- | --- | --- | --- |
| `--bg` | Dark Teal | `#0A3038` | Dominant background. Default canvas. Shadow in character art. |
| `--ink` | Warm Ivory | `#C7C9C0` | Primary text, primary logo fill, light contrast, character highlight planes. |
| `--impact` | Burnt Orange | `#C47B1D` | Energy, interaction, highlights, hits, CTAs, crowns, monogram, focus. |
| `--irish` | Muted Sage | `#6C8575` | Secondary accent. Inner rings, quiet rules, supporting motifs. |
| `--irish-deep` | Deep Forest Green | `#365442` | Secondary accent. Depth, inner frames, shamrock, success-adjacent states. |

**Usage ratio (approximate, full experience):**

- Dark Teal ~70–80%
- Warm Ivory ~10–15%
- Burnt Orange ~5–10%
- Sage + Forest Green together ~5%

Burnt Orange must feel scarce and expensive. If orange is everywhere, it stops being a punch.

## Roles in detail

**Dark Teal `#0A3038`**
- Page/canvas background
- Character shadow masses
- Inverse fills inside ivory shapes when a knockout (reversed) treatment is needed
- Never replace with pure black `#000` as the main ground. Near-black teal is the brand night.

**Warm Ivory `#C7C9C0`**
- All primary type
- Primary emblem silhouette
- Hair/beard/highlight masses on the avatar
- Thin frames and poster rules
- Not a pastel cream. It is a cool, slightly dusty ivory — keep it exactly this hex.

**Burnt Orange `#C47B1D`**
- Interactive affordance (hover, press, hit)
- Crown, MC monogram, strike slashes
- Impact flashes and recovery sparks
- The only “loud” color
- Do not use as large background fills except for a few frames of hit flash (then return to Dark Teal)

**Muted Sage `#6C8575`**
- Secondary rules, inner rings, quiet labels if a label is unavoidable
- Hover-off / resting ornamental lines
- Never for primary text on Dark Teal (contrast is insufficient for body-sized type)

**Deep Forest Green `#365442`**
- Inner emblem borders, shamrock, depth in tattoos/motifs
- Confirming / settled states if a functional state is required
- Never a full-screen background

## Opacity and overlays

- Grain overlay: `#C7C9C0` or `#0A3038` noise at 4–10% opacity, multiply or overlay
- Vignette: `#0A3038` at 40–70% toward corners
- Dimmed type behind character: ivory at 40–70% if overlapping
- Disabled / inert: sage at 50% or ivory at 35%
- Impact flash: burnt orange full, 1–3 frames / 60–120ms, then gone

## Functional states (stay in palette)

| State | Treatment |
| --- | --- |
| Rest | Ivory type/mark on Dark Teal |
| Hover / focus | Burnt Orange; optional 1px orange rule or slash |
| Press / hit | Orange flash + short scale/shake; grain up |
| Active / selected | Orange persistent accent, still small |
| Disabled | Ivory 35% or Sage 50%; no motion |
| Success / settled | Deep Forest Green accent, not a green screen |
| Error / fail | Burnt Orange, harder impact motion — do not introduce a separate red unless legally required for a11y and orange cannot be distinguished |

## Accessibility

- Primary text is Warm Ivory on Dark Teal. Do not set primary text in Sage or Forest Green.
- Interactive orange on Dark Teal is for marks and large type, not for long reading text.
- Focus must be visible: 2px Burnt Orange offset ring, square, not a soft glow.
- Do not fix contrast by adding blue, cyan, magenta, or neon.

## Forbidden color moves

- Pastels
- Neon cyberpunk (hot pink, electric blue, acid green, pure cyan)
- Gold gradients, rainbow, tricolor fills
- Pure white `#FFFFFF` as a replacement for ivory (ivory is the light)
- Pure black `#000000` as a replacement for Dark Teal (except true vignette core if needed at very low mix)

---

# Typography

Type is a primary brand material, equal to the character. This experience should be readable as a fight poster even with the character removed.

## Font stack

Use these exact families (Google Fonts or equivalent licensed files). Do not substitute a rounded geometric sans, a serif editorial face, or a sci-fi display font.

**Display (hero, wordmark, poster lines)**  
`Bebas Neue`  
- All caps always  
- Weight: 400 (family is single-weight; create hierarchy with size and tracking, not fake bold)  
- Use for: **THE NOTORIOUS**, giant overlapping statements, intro titles

**Secondary condensed (sublines, supporting poster type)**  
`Oswald`  
- Weights: 500, 600, 700  
- All caps for display-adjacent lines; sentence case only if a short instructional fragment is unavoidable  
- Use for: secondary lines, loading fragments, small lockup text

**Micro UI (only if a control label is unavoidable)**  
`Barlow Condensed`  
- Weights: 500, 600  
- Uppercase, wide tracking  
- Never as hero type  
- Never as paragraph body — this product does not have paragraphs

**Fallback:** `Impact, Haettenschweiler, "Arial Narrow", sans-serif` for display; `system-ui` only as last resort for micro labels.

## Wordmark

```
THE NOTORIOUS
```

- Face: Bebas Neue
- All caps, single line preferred
- Tracking: `-0.02em` to `0.02em` at huge sizes; `0.08em` to `0.14em` when the wordmark is small (header/favicon-adjacent lockup)
- Color: Warm Ivory default; Burnt Orange only for impact frames or hover on the mark
- Optional: a hairline Burnt Orange underscore or slash that does not look like a hyperlink
- Do not stack as a cute two-line logo unless the viewport is extremely narrow; if stacked, keep **THE** above **NOTORIOUS** with tighter leading (`0.8–0.9`)
- Do not add taglines, domain names, or “AI Project” into the wordmark

## Scale

Use a poster scale, not a UI type scale. Values are guidance at a 1440×900 reference; implement with `clamp()` so type stays huge.

| Role | Size | Line-height | Tracking |
| --- | --- | --- | --- |
| Hero wordmark | `clamp(72px, 14vw, 220px)` | 0.82–0.9 | -0.02em to 0.02em |
| Poster secondary | `clamp(20px, 3vw, 42px)` | 1.0 | 0.12em–0.22em |
| Emblem caption / loading | `clamp(12px, 1.2vw, 16px)` | 1.1 | 0.18em–0.28em |
| Micro control | 12–14px | 1.1 | 0.16em–0.24em |

If type does not feel slightly too large, it is too small.

## Case, alignment, and overflow

- Default case: uppercase
- Alignment: left-locked like a poster, or centered like a championship seal — pick one per composition and commit. Do not mix alignments inside one view.
- Overlap the character. Type may run behind or across the avatar at reduced opacity.
- Avoid wrapping. Prefer scale-down or intentional crop of a single word over multi-line paragraphs.
- No justified text. No body copy blocks. No markdown-article typography.

## Numerals and monogram

- **MC** monogram: custom/geometric, not a typed font if it sits inside the emblem. If type is used, Oswald 700, tight tracking, Burnt Orange.
- Any numerals (only if already required by the experience, not invented stats): Oswald or Bebas Neue, lining figures, high contrast.

## Type don’ts

- No script, graffiti, Celtic uncial, or comic lettering
- No Inter / Roboto / Open Sans as the visible brand face
- No letter-spacing so wide the word falls apart
- No outlined neon type
- No drop shadows that simulate 3D plastic type; a 1–2px Dark Teal halo is allowed only to keep ivory type readable on the character

---

# Components Guidelines

These are visual treatments for the few interface atoms that may appear. They are not a product component library and not a screen spec. Do not build a design-system storybook of unused widgets.

## General rules

- Components are typographic or emblematic, not “cards”
- Corner radius: `0px` default. Maximum `2px` if a raster clip requires it. Never `8px+` pills
- Fill: Dark Teal or transparent. Stroke: Ivory or Orange, 1–2px
- Shadow: none, or a tight dark teal contact shadow. No floating Material shadows
- Blur / glass: none
- Padding is generous; labels are short (1–3 words)

## Hit target / interactive zone

The primary interaction is the character and the poster field, not a toolbar.

- Large, physical hit area around the avatar
- Feedback is motion + orange, not a tooltip
- Hover cursor may become a sharp crosshair, bracket, or strike mark in Burnt Orange — never a playful cartoon glove

## Buttons (if unavoidable)

- Shape: rectangular, possibly with a clipped corner (8–16px chamfer on one corner)
- Rest: 1–2px Warm Ivory outline, transparent fill, uppercase Oswald/Barlow, tracking 0.18em
- Hover: Burnt Orange outline and type; optional inner 1px Forest Green echo
- Press: fill flashes Burnt Orange, type Dark Teal, 80–120ms, then recover
- No icons from generic MMA clipart. If a mark is needed, use the project crown, slash, or MC monogram at 16–24px

## Frames and rules

- Thin ivory or sage horizontal rules as poster cuts
- Double-line rings only for emblem/seal contexts
- A single orange slash may underline a title on intro
- Do not wrap the character in a card, modal, or rounded container

## Emblem lockup (header / intro / loading)

- Emblem + wordmark: emblem left or above, wordmark right or below
- Clear space around the emblem: at least 20% of the emblem’s width on all sides
- On dark teal only
- Favicon: head-icon or circular-profile crop of the emblem, no wordmark
- Loading: emblem with a short orange tick/slash orbit or a single pulse — not a circular SaaS spinner

## Intro / loading mark

- Centered emblem or wordmark
- Grain already on
- Motion: snap in (not fade-from-blur over 1.5s). Optional one impact tick.
- Duration feels like a fight intro bumper, not a progress bar

## Focus, selection, and overlays

- Focus ring: 2px square Burnt Orange, offset 3px, no radius
- If a full-screen overlay is needed (intro): Dark Teal at 90–100%, not grey dim
- No toast stacks, no badge counts, no avatars-in-circles for UI chrome

## Texture layers (implementation order, back to front)

1. Dark Teal fill
2. Optional Forest Green atmospheric wash (very low)
3. Character
4. Brush-stroke accents
5. Type
6. Emblem
7. Grain / noise (full viewport, pointer-events none)
8. Vignette
9. Impact flashes (transient)

## Density

If more than two persistent controls are on screen, the design has failed the poster brief. Remove until the character and the name dominate.

---

# Core Assets

All visual assets must stay consistent with this system. Do not redraw the character as a different person. Do not replace the emblem with generic sports clipart.

## 1. Character / avatar (primary asset)

**Source of truth:** the project’s Conor McGregor championship reference image (upper-body championship presence). That image is the basis of the avatar. Stylize it; do not replace it with a different face, body, or era of look.

**Likeness rules:**

- Distinctive beard mass and jaw
- Short faded sides, styled top
- Confident, slightly upward chin / championship posture
- Upper-body / bust / profile — not full-body as the default, not a chibi, not a robot
- Recognizable as Conor McGregor; stylized for animation (clear silhouette, reduced interior detail, poster shading)
- Tattoos only as simplified graphic masses if they exist in the reference — never copied licensed UFC marks

**Stylization:**

- High-contrast planes: Warm Ivory highlights, Dark Teal shadows, limited Forest Green in deep forms
- Vector-like or poster-cut, not photoreal, not anime, not cartoon
- Edges sharp enough to animate as a fighting-game character
- Same costume/state of dress as the reference treatment across the experience (do not change outfits between views)

**Consistency:**

- One avatar. Same face, same hair, same beard, same proportions everywhere
- Do not age, gender-swap, armor-up, or “AI-fy” the figure
- Do not add a second mascot

**Animation readiness:**

- Read as a silhouette at 64px and at full viewport
- Head, torso, and arms (if present) should be separable for anticipation/strike/recovery if the interaction requires it
- Idle is alive: micro-breath, tiny weight shift — not a GIF bounce

## 2. Logo system (original)

Original marks inspired by Conor’s fighting identity, championship persona, THE NOTORIOUS, Irish identity, and emblem culture. Not UFC. Not an existing McGregor commercial logo.

**Preferred primary mark — Circular Profile Badge**

- Ivory profile of the fighter (right-facing, chin up) inside a double ring
- Outer ring Burnt Orange (slight distress allowed); inner ring Muted Sage
- Minimal three-point crown at 12 o’clock in Burnt Orange
- Small geometric shamrock at 6 o’clock
- Optional tiny **MC** in the beard/neck negative space
- Background: Dark Teal or transparent

**Favicon / app / loading — Head Icon**

- Head-and-neck silhouette only
- Ivory fill, orange crown, optional shamrock cut or inset in the beard
- No outer badge required
- Must read at 16×16 and 32×32

**Alternate lockups (same identity, do not mix in one view):**

- **Shield + Monogram** — hexagonal/pointed shield, profile bust, crown breaking the top, **MC** at the point; presentation and apparel-style frames
- **Double Crest** — mirrored outward profiles, crown on the center axis, shamrock at the base; ceremonial/intro stills
- **Champion Seal** — circular stamp, 3/4 bust, orange strike slashes, **MC** at the bottom; bumper/seal moments

**Logo colorways:**

- Default: Ivory + Orange on Dark Teal
- Inverse (rare): Dark Teal silhouette in an Ivory shield — only if the surrounding field is not Dark Teal (avoid; this experience is almost always on Dark Teal)
- Never recolor the mark in neon, gold-gradient, or full Irish tricolor

**Logo clear space and minimum size:**

- Clear space: 20% of mark width
- Minimum digital: 32px for badge; 16px for head-icon favicon
- Do not add drop shadows, slogans, or UFC-style wordmarks around it

## 3. Symbolic motifs (use sparingly)

- **Crown:** three sharp geometric points. Championship, not royalty cosplay
- **Shamrock:** one, geometric, small, Sage or Forest Green
- **MC:** only inside emblem geometry, never as a typed footer
- **Slash / strike:** Burnt Orange, 1–3 marks max per composition
- **Grain:** global texture asset, tiling noise

Do not use: boxing gloves, octagon cage, belt photos as logos, copied gorilla-crown trademark art as a logo (chest tattoos on the character may be simplified from the reference; they are not the brand mark).

## 4. Texture assets

- Seamless grain/noise PNG or shader, low contrast
- 1–2 orange or ivory brush-stroke PNGs with transparent ground, used as accents
- Vignette can be CSS radial gradient; keep it Dark Teal, not black-rgb unless mixed

## 5. File discipline

- Emblem as SVG (preferred) plus PNG fallback
- Character as a high-resolution PNG/WebP with transparent background, plus any animation atlas required
- Do not flatten grain into the character file in a way that prevents swapping intensity on impact
- Transparent-background marks for favicon and header; Dark Teal only when showing a poster still

---

# Motion Principles

Motion is brand. Timing should feel like a strike, not like a product tutorial.

## Qualities

Animations are:

- **Fast** — most UI and hit motions complete under 400ms; hits under 200ms
- **Physical** — mass, direction, and recoil exist
- **Impactful** — the hit is the point; sell it with scale, flash, and grain
- **Slightly exaggerated** — fighting-game juice, not realistic physics documentary
- **Responsive** — input maps to motion immediately (≤ 50ms to first visual change)
- **Cinematic** — intro and recovery can be a beat longer than hits, still never languid

## Fighting-game interaction loop

The main character interaction must read as a mini fighting-game moment:

1. **Anticipation** — 80–160ms. Character loads weight (pull-back, crouch, chin dip, fist/shoulder coil). Type or emblem may tighten.
2. **Acceleration** — 60–120ms. Explosive forward motion. Ease: hard out. `cubic-bezier(0.2, 0, 0, 1)` or a custom punch curve with overshoot.
3. **Impact** — 40–120ms. Hit stop (1–3 frames of freeze allowed). Burnt Orange flash. Grain spikes (up to ~14% opacity). Optional 2–6px viewport shake. Ivory type may flicker to orange and back.
4. **Recovery** — 200–400ms. Settle to idle. Flash gone. Grain returns to baseline. Character returns to championship posture.

Do not skip anticipation. Do not linger in recovery. Do not loop the hit.

## Easing

| Moment | Curve |
| --- | --- |
| Idle drift | very small sine / low-frequency |
| Anticipation | ease-in, short |
| Strike | ease-out, aggressive; slight overshoot allowed |
| Impact shake | linear ticks, not smooth interpolation |
| Recovery | short ease-out, no long ease-in-out |
| Intro snap | ease-out, 200–350ms |

Forbidden as default: slow `ease-in-out` 600ms+ fades, floating yoyo, Ken Burns on the character, spinner rotates, bounce-in that feels like a children’s app.

## Idle

- Barely-there breathing and weight shift
- Eyes/chin stay proud
- No looping wink, no idle dance, no floating

## Intro / loading

- Emblem or wordmark hits the screen like a stamp
- Optional single orange slash
- Cut to the poster; do not crossfade through white
- Total bumper feel: short and confident

## Type in motion

- Type may slam, crop-reveal, or tracking-expand on intro
- Do not letter-by-letter typewriter the wordmark
- On hit, type can flash orange or jitter 1–2px

## What not to animate

- Constant parallax that never rests
- Auto-playing long cinematic that blocks interaction
- Gradient animations, pulsing neon, orbiting particles as decoration
- Smooth scrolling between “pages” — this is not a multi-page site metaphor

## Performance

- Prefer transform and opacity
- Grain via overlay or shader, not per-element filters on every layer
- 60fps target on the character hit

---

# Tone & Personality

THE NOTORIOUS should feel like Conor’s public energy translated into a visual system: loud confidence, precision, Irish steel, championship swagger, and a wink of play.

**Voice of the visuals:** arrogant in scale, disciplined in craft. Expensive and dirty at once — like a tailored walkout under arena lights with poster grain on top.

**If the experience speaks (copy is minimal):**

- Short. Uppercase when it is poster type.
- First-person swagger or nickname address is allowed; corporate we/our is not.
- Irish flavor is cadence and confidence, not caricature and cliché.
- No feature lists, no lorem, no “Welcome to our platform.”

**Emotional register:**

- Aggressive, not cruel-gore
- Playful, not silly
- Cinematic, not melodramatic
- Iconic, not nostalgic-scrapbook

**Audience read:** a fan should smirk. A designer should see control. A casual visitor should get the persona in one second without reading.

---

# Do's

- Keep Dark Teal as the world and Warm Ivory as the light
- Spend Burnt Orange like ammunition — on hits, crowns, focus, and marks
- Lead every composition with the Conor avatar and/or THE NOTORIOUS wordmark
- Use Bebas Neue huge, condensed, all caps
- Keep the avatar on-model from the championship reference
- Use original emblem language: profile silhouette, three-point crown, tiny shamrock, MC, slash
- Apply global grain and vignette
- Animate with anticipation → acceleration → impact → recovery
- Use sharp geometry, square corners, thin rules, and strong negative space
- Design for favicon, loading, intro, header, and full-bleed poster from the same system
- Crop dramatically; let type overlap the figure
- Leave Irish identity in the supporting greens and one small shamrock
- Prefer removing UI to adding it
- Maintain high contrast and a poster silhouette that reads at small sizes

---

# Don'ts

- Do not design a SaaS dashboard, sports stats site, CMS, or generic AI app shell
- Do not use excessive rounded cards, pill buttons, or floating panels
- Do not use pastels or neon cyberpunk colors
- Do not use childish cartoon or anime aesthetics
- Do not use generic AI robot imagery
- Do not use excessive gradients or glassmorphism
- Do not add unnecessary UI panels, navigation, or information architecture
- Do not fill the experience with text
- Do not use stock-photo collage or unprocessed photography as the look (the reference informs a stylized avatar)
- Do not use generic boxing gloves, cage, or MMA clipart
- Do not copy UFC branding, the UFC logo, octagon-as-logo, or existing Conor McGregor commercial logos
- Do not redesign the character into a different person
- Do not make Irish identity loud (no tricolor themes, no cliché ornament)
- Do not use slow, soft, corporate motion
- Do not build screens, user flows, or features this document does not describe
- Do not introduce a second mascot, a new palette, or a second display typeface
- Do not treat this as a traditional website
