# Design direction: Open Industrial

> A cool off-white page with white painted brick showing through here and there, with no visible lines, holding natural-colour industrial photography (an aged, toned print look is allowed for selected images), a single clean geometric sans (DM Sans) with large sentence-case headings and small uppercase labels. The palette is cool throughout: a vivid signal blue (from the Alte Fabrik logo) fills the one primary button, steel blue marks links and bullets, and dark slate carries the dark sections. There is no yellow and no warm accent anywhere. Corners are never rounded; when a corner changes, it gets a 45° cut.

**When something isn't covered here:** pick the more engineered option: square over round, space over a line or a shadow, DM Sans over a new typeface. If a choice adds decoration without adding structure, leave it out.

## References
- *GP— Industrial Construction Service Page Company Website Design* by LAIN UI/UX for LAIN, Dribbble: https://dribbble.com/shots/27495149-GP-Industrial-Construction-Service-Page-Company-Website-Design. Source of the grid proportions, the 45° chamfers, the B/W photography and the single-accent rule (the original orange is replaced by the Alte Fabrik colors). One 2400×1800 image showing a desktop service page.
- *Alte Fabrik Köthen logo* (client file, `references/alte-fabrik-logo.png`). Source of the blue: sky blue `#0D81C7`, adapted into a cool blue scale. The logo's yellow is not used in the interface.
- *Colour reference* (client screenshot, `references/colour-reference-cool-blue.png`). Source of the cool direction: charcoal nav `#24282B`, vivid blue primary button `#0378BB`.
- *Font reference* (client screenshot, `references/font-reference-dm-sans.png`). Source of the typography: DM Sans for every role, sentence-case headings at regular weight with tight tracking.

Measurement notes: the left frame measures 1246px in the 2400px image, read as a 1440px desktop frame (scale ≈ 0.865). The column split at exactly 720px supports this. Values marked `~` are estimates. **(proposed)** marks anything the reference doesn't show. Screenshots and crops are in `references/`.

## Vibe
- **Is:** engineered, open, monochrome, confident, blueprint-precise
- **Is not:** friendly-rounded, glossy, colorful
- **Feels like:** a construction drawing set printed on cream stock, with steel-blue annotations and one bright blue stamp per sheet.
- Swiss/International structure (hard grid, flush-left, uppercase labels) with cell-based layout and small uppercase label annotations. Cells are held together by alignment and space, never by drawn lines. Atmosphere is cool, calm and serious. Natural-colour photos of the studio and the friendly DM Sans keep it from turning cold.

## Design principles
1. **Space, not lines.** Content sits in an invisible grid of cells. There are **no visible lines**: no hairlines, dividers, frames, borders between cells or section rules. Separation comes from spacing, alignment and solid surfaces (paper, graphite, dark slate). No floating cards, no shadows.
2. **Photos carry the tone, the interface stays neutral.** Photos are shown in natural colour, slightly calmed (`saturate(.92)`), with an optional aged print look (grayscale + light sepia, class `.photo.aged`) for history or mood images. Text never sits directly on a photo: it goes on a solid panel, chip or button, or over a dark gradient scrim. The only colors in the UI are blues (signal blue, steel blue, ice blue) plus cool neutrals: paper, ink, slate and graphite.
3. **Blue does every job, in three strengths.** Signal blue fills the primary button. Steel blue is for links, bullets and the active item on light surfaces. Ice blue is for small marks, links and icons on dark surfaces. No yellow, orange or other warm accent.
4. **Cut, don't round.** Radius is 0. Transitions between areas (image to panel, tab to card) use 45° chamfers.
5. **One family, two registers.** DM Sans everywhere: large sentence-case headings with tight tracking for anything a person reads first, small spaced uppercase labels for anything a person scans.

## Typography
| Role | Typeface | Fallback | Weight | Size (desktop / mobile) | Line height | Letter spacing | Case |
|---|---|---|---|---|---|---|---|
| Display XL (CTA) | DM Sans | Plus Jakarta Sans | 500 | 72 / 40px | 1.05 | -0.03em | Sentence |
| H1 / H2 section | DM Sans | Plus Jakarta Sans | 400 | 56 / 34px | 1.15 (64px) | -0.025em | Sentence |
| H3 accordion / list title | DM Sans | Plus Jakarta Sans | 400 | 28 / 22px | 1.25 | -0.015em | Sentence |
| H4 panel heading | DM Sans | Plus Jakarta Sans | 500 | 24 / 20px | 1.25 | -0.01em | Sentence |
| Label / nav / tag | DM Sans | Plus Jakarta Sans | 500 | 16 / 16px | 1.2 | 0.04em | UPPER |
| Button | DM Sans | Plus Jakarta Sans | 600 | 16 / 16px | 1.2 | 0 | Sentence case |
| Body | DM Sans | Plus Jakarta Sans | 400 | 17 / 16px | 1.5 (26px) | 0 | Sentence |
| Small body / caption | DM Sans | Plus Jakarta Sans | 400 | 16 / 16px | 1.45 (23px) | 0 | Sentence |
| Numbers in tables / prices / big stats | DM Sans, `font-variant-numeric: tabular-nums` | — | 500 | as context | 1.0 | -0.035em | — |

> **Requirement: the smallest font size anywhere on the site is 16px.** This covers every element on every breakpoint: body, captions, labels, nav, buttons, tags, form labels, error messages, legal notes, footer, calendar cells and table text. Nothing is set below 16px, not even with `em`, `rem` or `clamp()` minimums. If a label does not fit at 16px, shorten the text; do not shrink the type.

- **One family for everything: DM Sans.** No second typeface, not even for numbers, prices, stats or decorative numerals: those are DM Sans 500 with tight tracking. Industrial character comes from chamfers, the brick texture and photos, never from a display or stencil font.
- **About DM Sans:** (Google Fonts, free, variable weight 100–1000 plus an optical-size axis 9–40). It matches the new reference closely: a low-contrast geometric grotesque with a double-story `a`, single-story `g`, round `e` and `o`, short ascenders and a slightly narrow, friendly rhythm. Confidence: high that the reference is DM Sans or a very close sibling.
- **Optical size:** let the browser set it (`font-optical-sizing: auto`). Large headings then get the tighter, more refined display cut and small text gets the sturdier text cut, which keeps 16px labels sturdy.
- **Fallback / alternative:** Plus Jakarta Sans (Google Fonts, 200–800) is a bit wider and rounder. Satoshi (Fontshare, free) is the closest if you want a slightly more premium look, but needs self-hosting. Fallback stack: `"DM Sans", "Plus Jakarta Sans", system-ui, sans-serif`.
- **Weights in use: 400 and 500 only.** Headings stay at 400 like the reference; weight comes from size, not boldness. 600+ is not used.
- **Headings are sentence case with negative tracking**, as in the reference ("We're available across the globe"). Uppercase is kept only for small labels, nav and tags (16px, +0.04em). Buttons are sentence case in semibold (600), e.g. "Probetraining vereinbaren", never all caps, so the industrial structure still comes through.
- Scale steps: 16 → 17 → 24 → 28 → 56 → 72 (16px is the floor). Headings jump big; there is no 36–48px middle tier. Keep that gap.
- Everything is flush left; headings are never centered. Body paragraphs are capped at **60ch** (~480px) and often sit in narrow columns, as in both references.
- Big meta pairs ("EST" / "1996") sit at the cell baseline in label style. Use them as quiet annotations.

## Color
| Name | Hex | Role | Share of the design |
|---|---|---|---|
| Paper | `#F5F7F8` | page background under the white brick wall, light cells (cool off-white) | ~45% |
| Ink | `#14181B` | text on paper, secondary button outline and hover | ~5% |
| Dark slate | `#2A3035` | dark sections (offers, CTA, footer, top bar, nav). Cool charcoal like the reference nav (`#24282B`); no pure black anywhere | ~11% |
| Graphite | `#3A4248` | raised dark panel (highlight cards), second dark layer | ~12% |
| Track | `#CDD3D8` | inactive part of gauges and progress bars (never a line or border) | tiny |
| Muted | `#56606A` | secondary text on paper, 6.0:1 | small |
| Secondary on dark | `#C3CBD2` | sub-labels and notes on Dark slate / Graphite | small |
| Tag gray | `#E3E8EC` | tag chips, disabled fills, skeletons | small |
| **Signal blue** | `#0378BB` | **primary button fill** (white label), key figures on dark at large sizes | ~2% |
| Signal blue hover | `#05669F` | primary hover | small |
| Signal blue pressed | `#045486` | primary pressed | small |
| Steel blue | `#1F4F73` | links, diamonds, active item, selected states, closing band | ~4% |
| Blue mid | `#2D6A94` | icons and large text on paper | small |
| Ice blue | `#7CC4EE` | small marks on dark: diamonds, active bar, "+", badges (Ink text) | <1% |
| Blue light | `#A9C6DC` | links, icons and focus ring on Dark slate / Graphite | small |
| Blue tint | `#E4ECF2` | selected row, info and warning background | small |

**No yellow, orange, rust or terracotta anywhere.** Every accent is a blue. Numerals, stamps, quote marks, FAQ numbers, tags and highlights use Steel blue on Paper and Ice blue or Blue light on dark surfaces.

**Where the colors come from:** the Alte Fabrik logo uses a bright sky blue `#0D81C7` (and a yellow that is now deliberately left out of the interface). The reference screenshot uses a cool charcoal nav `#24282B` and a vivid blue button `#0378BB`. Signal blue `#0378BB` is the logo blue taken one step darker, so white button labels pass AA (4.8:1; the logo blue itself only reaches 4.2:1). Steel blue `#1F4F73` is the quiet, industrial version for everything that isn't the main action. The logo keeps its original colors; only the interface uses the blue scale.

**Signal blue rules:**
- It is the **fill of the primary button** and nothing else at small sizes. One primary per section.
- Labels on it are **pure white `#FFFFFF`** (4.8:1). Paper `#F5F7F8` on it is only 4.4:1 and is not allowed.
- As text on Paper it reaches only 4.4:1, so never use it for small text on light surfaces; use Steel blue instead.

- **Closing band:** a full Steel blue band (`#1F4F73`, Paper text) closes the page. That is the only large colored surface allowed per page.
- **Status (proposed):** error `#B3261E` (6.1:1) plus an icon and text; success `#2F7D4F` (4.7:1) plus a check icon; warning and info = Steel blue on Blue tint (7.3:1) with a warning or info icon, so the icon shape carries the difference. Status colors never appear as large fills. Red is the only non-blue color in the interface, used only for errors.
- **Dark version (proposed):** the dark sections already define it. Dark slate `#2A3035` background, Paper text, no lines, Blue light `#A9C6DC` for links and icons, Ice blue `#7CC4EE` for small marks, Signal blue for the primary button. Photos stay in colour; text on them follows the scrim/panel rule.

## Spacing and layout
- **Base unit:** 8px (4px allowed inside labels and buttons)
- **Spacing scale:** 4, 8, 12, 16, 24, 32, 48, 64, 80, 96, 120
- **Grid:** 8 columns × 180px at 1440, no drawn separators: cells are separated only by their 32px padding. Content max width is 1440px; beyond that the paper continues.
- **Common splits:** 4/4 (720 | 720) for content sections; 5/3 (900 | 540) for the header; 4/4 for the hero (dark text panel | photo).
- **Density:** ~55–60% empty. Text clusters at the top or bottom of tall cells, never in the middle. ("END-TO-END…" sits at the top, its paragraph at the bottom of the same cell.)
- **Rhythm:** within a cell, gaps are 8–24px (label→H1 ~8px, heading→body ~24px, body→button ~32px). Top-level sections are separated by space (64px on phones up to 144px on wide desktop) or by a change of surface (paper to dark slate). Never by a line.
- **Fixed heights:** header ~200px, hero text band ~240px, accordion rows ~112px collapsed.
- **Hierarchy:** 56px headline first, then the photo, then the Signal-blue primary button. It is the most saturated thing on the page, so there is only one per section.

## Responsive behavior
| | Mobile 390 | Mobile L 640 | Tablet 810 | Desktop 1280 | Desktop 1440 |
|---|---|---|---|---|---|
| Width range | ≤599 | 600–767 | 768–1023 | 1024–1359 | ≥1360 |
| Columns / margins | 1 col, 20px padding | 2 col, 24px | 4 col, 24px | 8 col, 32px | 8 col, 32px |
| Splits | everything stacks | 5/3 → stack, 4/4 → stack | 4/4 kept for accordions; hero stacks | as desktop | 5/3 and 4/4 |
| Type | H1 34, H3 22, body 15 | H1 40 | H1 44, H3 24 | H1 52 | H1 56, display 72 |
| Navigation | logo + Steel-blue MENU button only; menu opens full-screen Dark slate sheet **(proposed)** | same | MENU + CONTACT | MENU + CONTACT | MENU + CONTACT |
| Images | 4:3, full-bleed; chamfer reduced to 32px | 4:3 | 3:2 | 3:2 | 3:2 / cell-filling |
| Card carousel | 1 card + 24px peek | 1.5 cards | 2 cards + peek | 3 cards + peek | 3 cards + peek |

Chamfer size scales: 120px+ at desktop, 64px at tablet, 32px at mobile. Logo height: 128px at desktop, 64px at mobile.

## Imagery and icons
- **Photography:** real photos of the studio, equipment, courses and people training, plus industrial details of the old factory building. Natural colour, slightly calmed (`saturate(.92)`) and leaning cool in grading (a touch less warmth than the camera gives), so they sit well next to the blue-gray palette. The aged print look stays allowed for history or mood images.
- **Placement:** images fill cells edge to edge (no inset, no frame) and meet text cells with a **45° diagonal cut**. The hero is a straight 50/50 split: a solid graphite text panel on the left meets the photo on the right at a straight vertical edge (no diagonal cut).
- **Ratios:** card images ~3:2 (measured ~1.48). Detail images ~1:1 with one chamfered corner (bottom-left in the reference).
- **Overlays:** optional white 2px **outline line-art glyph** (abstract, geometric, built from right angles) over a darkened photo. Draw your own; never reuse the reference mark.
- **Text on images:** only in tags (small chip) and in title strips that sit on a Paper or Dark slate tab cut at 45°.
- **Icons:** Lucide at stroke 1.5, square caps. Sizes 16px (in buttons) and 24px (accordion plus/minus). Arrows are `arrow-right` / `arrow-left`. Bullets are a solid Steel-blue **diamond** (Ice blue in dark sections) (8×8 rotated square), not an icon font.

## Shape and effects
- **Radius:** 0 everywhere: buttons, inputs, images, tags, modals.
- **Chamfers:** 45° only. Use them on image–panel joins, card title tabs, one corner of detail images and the top edge of the closing blue band. One chamfer per element maximum.
- **Shadows:** none. Depth comes from paper → graphite → dark slate layering only.
- **Lines: none.** No visible borders, dividers, hairlines, section frames or row separators anywhere, on light or dark surfaces. List rows are separated by padding (~40px rows). The only outlines allowed are functional: form inputs (accessibility), the secondary button outline, focus rings and checkbox/step boxes. **Two exceptions:** the footer has a single 1px `#56606A` horizontal line above its bottom row, which holds "Rechtliches" (Impressum, Datenschutz, AGB) and the copyright. Real data tables (such as the history timeline on Über uns) keep 1px row and column lines, `rgba(255,255,255,.18)` on dark surfaces.
- **Texture and effects:** one texture only: **white painted brick showing through in a few soft, irregular patches** behind open page areas (`assets/img/brick.svg`, running bond, 1440×1152 tile, 1080×864 on phones). Most of the page stays plain paper; patches fade out with ragged brick edges, like plaster worn off a wall. Bricks `#F8F9FA` with faint off-white variations, mortar `#E4E8EB`, every brick at 60% opacity or less. Text must always stay easy to read: if a patch ever competes with text, make the patch weaker, never the text. It is drawn on `body` only: dark bands, the header, cards, forms and modals keep their solid fills and cover it. Never a photo or raster image, never on dark surfaces, never stronger. Otherwise no blur, no gradient, no grain. A flat 40% black overlay is allowed under white line-art on photos.
- **Glass effect: never.** No glassmorphism, no frosted panels, no `backdrop-filter`, no `filter: blur()` on photos or surfaces, no semi-transparent "frosted" chips or buttons. This applies everywhere, including the hero. Text and buttons on a photo get readability only from an opacity overlay that runs from dark to clear (for example a black linear gradient from about 85% to 0%) or from a solid fill.

## Components
- **Buttons: only two.** Do not add more button styles.
  - **Primary:** Signal blue `#0378BB` fill, white `#FFFFFF` label 16px semibold, sentence case + 16px arrow, 45° cut bottom-right corner, height **48px** (large: 60px in heroes and the form's next step). White on Signal blue 4.8:1 (AA). **One primary per section**, the action that section exists for (Probetraining, Termin anfragen, Weiter). Same blue on every surface, light or dark.
  - **Secondary:** no fill, 2px outline in the surface's text colour (Ink on Paper, Paper on Dark slate, Steel blue or photos), same label and arrow, square corners. Every other action: details, alternatives, back, WhatsApp, Maps.
  - **Text link:** Steel-blue underlined text inside running text. Not a button.
  - No other filled buttons (no Steel-blue, black, white or yellow fills) and no blue-outline buttons.
- **Small nav button (MENU / CONTACT):** height ~24px visible, width 115–135px; MENU is Steel blue with a three-line "hamburger" glyph, CONTACT is Dark slate with an arrow. Hit area padded to 44px.
- **Arrow pair (carousel):** two 32×32 Dark slate squares, 4px apart, white 16px arrows.
- **Accordion row:** full cell width, H3 left, 24px plus/minus right, separated by space (no line). Open row shows body text (max 60ch) left and a chamfered ~1:1 image right; row grows to ~370px.
- **Diamond list:** no lines between items, 10px gap. The Steel-blue diamond (Ice blue in dark sections, 8×8 rotated square) sits on the content edge, aligned with the heading above; the item text is indented 22px after it. Same on all screen sizes; the diamond never hangs in the gutter.
- **Project card:** 3:2 colour photo, tag chip top-left (Tag gray, 16px uppercase label, 4×8px padding), bottom title strip on a Paper tab with a 45° right end, Dark slate 24px square with an Ice-blue "+" at bottom-right.
- **Dark panel:** Graphite, H4 + body in Paper, one primary or secondary button, 45° diagonal right edge revealing a photo.

| Component | Default | Hover | Pressed | Focus | Disabled | Loading | Error |
|---|---|---|---|---|---|---|---|
| Primary button | Signal blue fill, white label, arrow | fill → `#05669F`, arrow slides 4px right | fill `#045486` | 2px outline 2px offset: Ink on light, Blue light on dark | Tag gray `#E3E8EC` fill, Muted text (5.2:1) | label "Wird gesendet …" | — |
| Secondary button | 2px outline, no fill | fill → outline colour, label inverts | — | 2px inner ring | as above | — | — |
| Accordion row | plus icon | light row tint (Ink 4%, on dark Paper 5%); title keeps its colour and position | — | 2px Steel-blue outline inset | — | open: title weight 500, plus turns into minus | — |
| Card | colour photo | photo scales 1.03 inside its frame, "+" → Ink | — | 2px Steel-blue outline around card | — | skeleton (below) | — |
| List row | diamond Steel blue | label → Steel blue | — | 2px Steel-blue outline | label Muted `#5C5B58`, `cursor:not-allowed` | — | — |
| Text input **(proposed)** | 1px `#8A8985` bottom border, DM Sans 16px | border → Ink | — | 2px Steel-blue bottom border + 2px Steel-blue left tick | dashed border, muted text | — | 2px `#B3261E` bottom border + icon + 16px message |
| Arrow pair | Dark slate squares | square → Steel blue | `#102C42` | 2px Blue light outline | 30% opacity, `cursor:not-allowed` | — | — |

All states are **(proposed)** except the defaults.

- **Empty state (proposed):** a cell with a 16px uppercase label ("NOCH KEINE KURSE"), one body sentence and one secondary button. No illustration.
- **Loading (proposed):** flat `#E6E5E1` skeleton blocks in the exact cell geometry, no shimmer gradient, a 1.2s opacity pulse 1 → 0.6. Images fade in at 250ms.

## Accessibility
- **Contrast (WCAG 2.2 AA, checked by calculation):** every text pair below passes; most pass AAA.

| Foreground | Background | Ratio | Allowed for |
|---|---|---|---|
| Ink `#14181B` | Paper `#F5F7F8` | 16.6:1 | all text |
| Muted `#56606A` | Paper | 6.0:1 | all secondary text |
| White `#FFFFFF` | Signal blue `#0378BB` | 4.8:1 | primary button labels (16px semibold) |
| White | Signal blue hover `#05669F` / pressed `#045486` | 6.2 / 8.0:1 | button states |
| Steel blue `#1F4F73` | Paper | 8.1:1 | links, small labels, diamonds |
| White / Paper | Steel blue | 8.7 / 8.1:1 | closing band text |
| Blue mid `#2D6A94` | Paper | 5.4:1 | icons and text |
| Steel blue | Blue tint `#E4ECF2` | 7.3:1 | selected rows, info / warning notes |
| Steel blue | Tag gray `#E3E8EC` | 7.0:1 | tags |
| Muted | Tag gray | 5.2:1 | disabled labels |
| Paper | Dark slate `#2A3035` | 12.4:1 | all text |
| Paper | Graphite `#3A4248` | 9.5:1 | all text |
| Secondary on dark `#C3CBD2` | Dark slate / Graphite | 8.1 / 6.2:1 | sub-labels and notes on dark |
| Blue light `#A9C6DC` | Dark slate / Graphite | 7.5 / 5.8:1 | links and icons on dark |
| Ice blue `#7CC4EE` | Dark slate / Graphite | 7.0 / 5.4:1 | small marks, key figures on dark |
| Ink | Ice blue | 9.3:1 | text on an Ice-blue badge |
| Error `#B3261E` | Paper | 6.1:1 | error messages |
| Success `#2F7D4F` | Paper | 4.7:1 | success messages (with icon) |
| **Paper `#F5F7F8`** | **Signal blue** | **4.4:1 ✗** | **never: use pure white labels** |
| **Signal blue** | **Paper** | **4.4:1 ✗ for 16px text** | **only for large text (24px+) or the button fill** |
| Logo blue `#0D81C7` | Paper / white label | 4.0 / 4.2:1 ✗ | logo only, never UI |

- **Text visibility rules:** no text smaller than 16px (body, labels, captions and legal notes alike), and never set on a photo without a solid chip or panel behind it. Inputs always keep a visible border (1px `#7D8790` at minimum, 3.4:1), the one place where a line is required.
- **Focus style:** 2px solid outline, 2px offset, square. Ink on Paper, Blue light `#A9C6DC` on Dark slate / Graphite / Steel blue / Signal blue. Never remove it.
- **Touch targets:** at least 44×44px. The 24px nav buttons and 24px "+" icons get padded hit areas.
- **Color and meaning:** active and error states always add a shape change (icon, bar or text). The diamond is decorative; the label carries the meaning.
- **Uppercase:** uppercase is for short labels, nav and tags only (≤ 4 words); buttons are sentence case. Body copy is always sentence case. Uppercase content still uses real-case source text with `text-transform` so screen readers read words, not letters.
- **Reduced motion:** with `prefers-reduced-motion`, drop the slides and scales, keep opacity fades ≤150ms.

## Voice and microcopy
The full voice guide is `.agents/brand-voice.md` (German). It wins over this section if they ever differ. The essentials for design work:
- **Voice:** familiär · kompetent · bodenständig. German, **du** (Firmenfitness: **ihr**), neutral forms (Mitarbeitende, Teilnehmende).
- **Short copy:** one core message per block. Paragraphs are at most 2 sentences (~35 words); anything longer becomes a short list or moves into an accordion. Lead with the benefit, cut the explanation.
- **No hype, no pressure:** no superlatives, no exclamation marks in headings or buttons, no health promises without proof (Heilmittelwerbegesetz).
- **Capitalization:** headings and body follow normal German capitalization. Labels, buttons, tags and nav are UPPERCASE at 16px with +0.04em tracking via `text-transform`; the source text stays in normal case. All in DM Sans.
- **Buttons:** German infinitive, verb last, 1–4 words, plus a right arrow: „Probetraining vereinbaren →“, „Termin buchen →“, „Kursplan ansehen →“. Keep labels short enough for uppercase at 16px.
- **Errors and empty states:** what is missing, then what to do: „Bitte gib deine Telefonnummer an, damit wir dich erreichen.“ / „Heute keine Kurse. Der nächste Kurs: Montag, 9.15 Uhr Rückenschule.“
- **Formats (Germany, DIN 5008):** prices `44,90 €` (non-breaking space), ranges `8–20 Uhr`, `10–20 €`, times `17:15 Uhr`, dates `15.12.2026` or `15. Dezember 2026`, area `900 m²`, thousands with a dot `1.234`.

## Motion
- 150ms ease-out for color and outline changes. 250ms `cubic-bezier(0.2, 0, 0, 1)` for arrow slides and accordion height. 400ms same curve for image scale on hover and section reveals.
- Reveals are wipes along the grid (clip-path from left, or 45° along a chamfer), never bounces or fades from below.
- The logo and the grid never animate. Nothing loops except the loading pulse. **(proposed)** throughout; the reference is static.

## Do and don't
| Do | Don't |
|---|---|
| Separate bands and cells with space and surface changes | Draw any line, divider, frame or border between content |
| Keep `border-radius: 0` on every element | Round any corner, even 2px |
| Use 45° cuts where an image meets a panel | Use curves, waves or angles other than 45° |
| Show photos in natural colour; use the aged print look only on selected images | Put text straight onto a busy photo without a panel, chip or scrim |
| Use Signal blue only as the primary button fill; Steel blue for links, bullets, active and selected states and the closing band | Use blue for body text, decorative shapes or any second filled button |
| Keep every accent blue and every neutral cool (blue-gray) | Use yellow, orange, beige or warm grays anywhere in the interface |
| Set everything in DM Sans; headings sentence case, labels uppercase | Introduce a second typeface, a serif or a mono |
| Anchor text to the top or bottom of tall cells | Vertically center text blocks in hero cells |
| Cap paragraphs at 60ch | Run body text across a full 720px cell |
| Give every button a right arrow; use only Primary (Signal blue) and Secondary (outline) | Use icon-less, centered "pill" buttons or invent a third button style |
| Darken photos with an opacity overlay, dark to clear | Use any glass, frosted or blur effect (`backdrop-filter`, `blur()`) |
| Pad small controls to 44×44px hit areas | Ship 24px tap targets on mobile |

## Avoid these generic defaults
- **Inter (or system font) for everything** → DM Sans with optical sizing, tight negative tracking on headings, spaced uppercase labels. One family is fine; a generic one is not.
- **Bold 700 headings** → 400 weight at large size, as in the reference.
- **Cards with 12px radius and soft shadows** → flat cells separated by space.
- **Centered hero with headline, subline and two buttons** → flush-left headline in a 5/3 split, one Signal-blue primary button, optionally one outline secondary.
- **Glassmorphism, frosted panels and blurred photo areas** → a plain opacity overlay (dark to clear) or a solid fill. Never blur.
- **Purple/blue gradients, glows and blobs** → flat paper, slate, graphite and the blue scale. No gradient on buttons either (the reference button's slight gradient is flattened to Signal blue). Never use the bright logo blue `#0D81C7` as a UI color.
- **Stock 3D or isometric illustrations** → real site photography or your own white line-art glyphs.
- **Emoji or filled icon sets** → Lucide at 1.5px stroke and Steel-blue diamonds.
- **Fade-up-on-scroll for every block** → grid-aligned wipes, used sparingly.
- **Gray body text on a gray background** → Ink or Muted on Paper only.

## Starter tokens
- `color.paper.50` `#F5F7F8` · `color.neutral.200` `#E3E8EC` · `color.neutral.300` `#CDD3D8` · `color.neutral.500` `#7D8790` · `color.neutral.600` `#56606A` · `color.neutral.800` `#3A4248` (Graphite) · `color.neutral.900` `#2A3035` (Dark slate) · `color.neutral.950` `#14181B` (Ink)
- `color.blue.100` `#E4ECF2` · `color.blue.200` `#A9C6DC` · `color.blue.300` `#7CC4EE` (Ice) · `color.blue.500` `#2D6A94` · `color.blue.600` `#0378BB` (Signal) · `color.blue.650` `#05669F` · `color.blue.700` `#1F4F73` (Steel) · `color.blue.750` `#045486` · `color.blue.800` `#173C59` · `color.blue.900` `#102C42`
- `color.brand.logo-blue` `#0D81C7` · `color.brand.logo-yellow` `#EBE20B` (logo artwork only, never UI)
- `color.status.error` `#B3261E` · `color.status.success` `#2F7D4F` · warning/info use `color.blue.700` on `color.blue.100`
- `space.4` `space.8` `space.12` `space.16` `space.24` `space.32` `space.48` `space.64` `space.80` `space.96` `space.120`
- `font.family.sans`: "DM Sans", "Plus Jakarta Sans", system-ui, sans-serif (one family for all roles)
- `font.size.16` (minimum) `17` `20` `22` `24` `28` `34` `40` `56` `72` · `font.weight.400` `500`
- `display.xl` 72/76 500 -0.03em · `heading.1` 56/64 400 -0.025em · `heading.2` 56/64 400 -0.025em · `heading.3` 28/35 400 -0.015em · `heading.4` 24/30 500 -0.01em
- `body.17` 17/26 400 · `body.16` 16/23 400 · `label.16` 16/19 500 upper +0.04em
- `radius.0` = 0 (only value) · `border.line` = none (no visible lines) · `chamfer.sm` 32 · `chamfer.md` 64 · `chamfer.lg` 120
- `elevation.*`: none, intentionally

## Open questions
1. **Heading case:** the new font reference uses sentence-case headings, so headings switched from UPPERCASE to sentence case. Keep that, or go back to uppercase headings in DM Sans for a harder industrial look? *Suggested: sentence case (better readability for a 50+ audience), uppercase only for labels.*
2. **Warm neutrals:** paper and dark surfaces moved from warm grays to cool blue-grays. Keep the paper this cool (`#F5F7F8`), or allow a hint of warmth (`#F7F7F5`) so photos of the wooden studio interior feel less clinical? *Suggested: keep it cool, as asked; revisit after seeing real photos on it.*
3. **Line-art overlay glyph:** is there a brand mark to build it from? *Suggested: derive it from your own logo's geometry, using right angles only.*
4. **Dark mode:** only dark sections, or a full site-wide theme? *Suggested: dark sections only for the first release.*
