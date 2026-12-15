# Design direction: Ruled Industrial

> A warm off-white drawing sheet divided by hairline rules, holding natural-colour industrial photography (an aged, toned print look is allowed for selected images), a single clean geometric sans (DM Sans) with large sentence-case headings and small uppercase labels. One industrial steel blue marks every action; a tiny spark of signal yellow, taken from the Alte Fabrik logo, marks only the single most important point. Corners are never rounded; when a corner changes, it gets a 45° cut.

**When something isn't covered here:** pick the more engineered option: square over round, a hairline over a shadow, DM Sans over a new typeface. If a choice adds decoration without adding structure, leave it out.

## References
- *GP— Industrial Construction Service Page Company Website Design* by LAIN UI/UX for LAIN, Dribbble: https://dribbble.com/shots/27495149-GP-Industrial-Construction-Service-Page-Company-Website-Design. The source of the whole system: the ruled grid, the 45° chamfers, the B/W photography and the single-accent rule (the original orange is replaced by the Alte Fabrik colors). One 2400×1800 image showing a desktop service page.
- *Alte Fabrik Köthen logo* (client file, `references/alte-fabrik-logo.png`). Source of the color palette: sky blue `#0D81C7` and yellow `#EBE20B`, adapted into a steel-blue scale and a yellow spark.
- *Font reference* (client screenshot, `references/font-reference-dm-sans.png`). Source of the typography: DM Sans for every role, sentence-case headings at regular weight with tight tracking.

Measurement notes: the left frame measures 1246px in the 2400px image, read as a 1440px desktop frame (scale ≈ 0.865). The column split at exactly 720px supports this. Values marked `~` are estimates. **(proposed)** marks anything the reference doesn't show. Screenshots and crops are in `references/`.

## Vibe
- **Is:** engineered, ruled, monochrome, confident, blueprint-precise
- **Is not:** friendly-rounded, glossy, colorful
- **Feels like:** a construction drawing set printed on cream stock, with steel-blue annotations and one yellow highlighter mark per sheet.
- Swiss/International structure (hard grid, flush-left, uppercase labels) crossed with technical-drawing culture: hairline frames, cell-based layout, small uppercase label annotations. Atmosphere is cool and serious. The off-white paper and the rare yellow spark keep it from turning cold.

## Design principles
1. **Rules, not boxes.** Content sits in cells defined by 1px hairlines that run edge to edge. No floating cards, no shadows.
2. **Photos carry the tone, the interface stays neutral.** Photos are shown in natural colour, slightly calmed (`saturate(.92)`), with an optional aged print look (grayscale + light sepia, class `.photo.aged`) for history or mood images. Text never sits directly on a photo: it goes on a solid panel, chip or button, or over a dark gradient scrim. The only colors in the UI are steel blue and, in tiny doses, signal yellow, plus paper, ink and graphite.
3. **Blue means "act", yellow means "look here".** Steel blue is for buttons, links, bullets and the active item. Yellow is a spark: at most one or two tiny marks per viewport, never text, never on paper.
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

- **One family for everything: DM Sans.** No second typeface, not even for numbers, prices, stats or decorative numerals: those are DM Sans 500 with tight tracking. Industrial character comes from rules, chamfers, textures and photos, never from a display or stencil font.
- **About DM Sans:** (Google Fonts, free, variable weight 100–1000 plus an optical-size axis 9–40). It matches the new reference closely: a low-contrast geometric grotesque with a double-story `a`, single-story `g`, round `e` and `o`, short ascenders and a slightly narrow, friendly rhythm. Confidence: high that the reference is DM Sans or a very close sibling.
- **Optical size:** let the browser set it (`font-optical-sizing: auto`). Large headings then get the tighter, more refined display cut and small text gets the sturdier text cut, which keeps 16px labels sturdy.
- **Fallback / alternative:** Plus Jakarta Sans (Google Fonts, 200–800) is a bit wider and rounder. Satoshi (Fontshare, free) is the closest if you want a slightly more premium look, but needs self-hosting. Fallback stack: `"DM Sans", "Plus Jakarta Sans", system-ui, sans-serif`.
- **Weights in use: 400 and 500 only.** Headings stay at 400 like the reference; weight comes from size, not boldness. 600+ is not used.
- **Headings are sentence case with negative tracking**, as in the reference ("We're available across the globe"). Uppercase is kept only for small labels, nav and tags (16px, +0.04em). Buttons are sentence case in semibold (600), e.g. "Probetraining vereinbaren", never all caps, so the industrial, ruled structure still comes through.
- Scale steps: 16 → 17 → 24 → 28 → 56 → 72 (16px is the floor). Headings jump big; there is no 36–48px middle tier. Keep that gap.
- Everything is flush left; headings are never centered. Body paragraphs are capped at **60ch** (~480px) and often sit in narrow columns, as in both references.
- Big meta pairs ("EST" / "1996") sit at the cell baseline in label style. Use them as quiet annotations.

## Color
| Name | Hex | Role | Share of the design |
|---|---|---|---|
| Paper | `#FAF9F5` | page background, light cells | ~45% |
| Ink | `#141414` | text on paper, secondary button outline and hover | ~5% |
| Dark steel | `#45433F` | dark sections (offers, CTA, footer, top bar), secondary buttons, dark UI fills. **No black and no near-black anywhere**: every dark surface is this dark grey, so the dark areas stay in the same family as paper | ~11% |
| Graphite | `#4F4D48` | raised dark panel (highlight cards), second dark layer, slightly lighter than Dark steel | ~12% |
| Photo grays | `#595757` / `#878787` / `#A8A6A5` | aged-print imagery only (not UI tokens) | ~25% |
| Rule | `#CFCEC9` | 1px hairlines on paper | lines only |
| Rule dark | `#6B6862` | lines on Dark steel / Graphite | lines only |
| Muted | `#5C5B58` | secondary text on paper **(proposed)**, 6.4:1 | small |
| Tag gray | `#E6E5E1` | tag chip on photos | small |
| Steel blue | `#1F4F73` | primary buttons, links, diamonds, active item, closing band | ~4% |
| Steel blue deep | `#173C59` | hover / pressed of blue elements | small |
| Steel blue night | `#102C42` | pressed, and dark-blue surfaces | small |
| Blue mid | `#2D6A94` | icons and large text on paper only | small |
| Blue light | `#A9C6DC` | links, icons, focus ring and primary button fill on Dark steel / Graphite | small |
| Blue tint | `#E4ECF2` | selected row, info background | small |
| Signal yellow | `#EBE20B` | tiny spark only (see the rules below) | <1% |

**No orange, rust or terracotta anywhere.** Steel blue is the only accent colour: numerals, stamps, quote marks, FAQ numbers, tags and highlights all use Steel blue on Paper and Blue light on dark surfaces. Signal yellow stays the small spark on dark surfaces.

**Where the colors come from:** the Alte Fabrik logo uses a bright sky blue `#0D81C7` and a strong yellow `#EBE20B` (both measured from the logo file). The logo blue is too bright and too weak in contrast for an industrial interface (4.0:1 on Paper, 4.2:1 behind white text). It is darkened and desaturated into **Steel blue `#1F4F73`**, which reads like painted steel and passes AAA behind text (8.2:1). The logo itself keeps its original colors; only the interface uses the steel scale.

**Signal yellow rules (strict):**
- Allowed only on **Dark steel, Graphite or Steel blue** surfaces, or as a fill **behind Ink text**. On Paper it has 1.3:1 and is invisible, so never put yellow on Paper.
- Never use it for text, body copy, headings, borders of form fields or large areas.
- Maximum **1–2 yellow marks per viewport**. Typical uses: the diamond bullet in a dark section, a 4px active bar in the dark menu, the "+" on a photo card, a small "NEU" badge (yellow fill, Ink text), the primary button (the only filled button).
- If you are unsure, use Steel blue instead.

- **Closing band:** a full Steel blue band (`#1F4F73`, Paper text) closes the page. That is the only large colored surface allowed per page.
- **Status (proposed):** error `#B3261E` (6.2:1) plus an icon and text; success `#2F7D4F` (4.8:1); warning text `#7A5C00` (5.9:1) with a yellow icon that has an Ink glyph; info = Steel blue on Blue tint (7.3:1). Status colors never appear as large fills. Red is used only for errors, because blue and yellow already have jobs.
- **Dark version (proposed):** the dark sections already define it. Dark steel `#45433F` background, Paper text, `#6B6862` rules, Blue light `#A9C6DC` for links and icons, Signal yellow for the one spark. Photos stay in colour; text on them follows the scrim/panel rule.

## Spacing and layout
- **Base unit:** 8px (4px allowed inside labels and buttons)
- **Spacing scale:** 4, 8, 12, 16, 24, 32, 48, 64, 80, 96, 120
- **Grid:** 8 columns × 180px at 1440, **no gutters**: cells are separated by 1px rules. Cell padding is 32px. Content max width is 1440px; beyond that the rules stop and the paper continues.
- **Common splits:** 4/4 (720 | 720) for content sections; 5/3 (900 | 540) for the header; 4/4 for the hero (dark text panel | photo).
- **Density:** ~55–60% empty. Text clusters at the top or bottom of tall cells, never in the middle. ("END-TO-END…" sits at the top, its paragraph at the bottom of the same cell.)
- **Rhythm:** within a cell, gaps are 8–24px (label→H1 ~8px, heading→body ~24px, body→button ~32px). Top-level sections stack directly on each other with no gap and share a single 1px rule: each band draws only its bottom line, never a second line on top. There is never a double line with empty paper between it.
- **Fixed heights:** header ~200px, hero text band ~240px, accordion rows ~112px collapsed.
- **Hierarchy:** 56px headline first, then the photo, then the yellow primary button. A yellow spark, when present, outranks everything except the headline, so use it only on the one thing that must be seen.

## Responsive behavior
| | Mobile 390 | Mobile L 640 | Tablet 810 | Desktop 1280 | Desktop 1440 |
|---|---|---|---|---|---|
| Width range | ≤599 | 600–767 | 768–1023 | 1024–1359 | ≥1360 |
| Columns / margins | 1 col, 20px padding | 2 col, 24px | 4 col, 24px | 8 col, 32px | 8 col, 32px |
| Splits | everything stacks; rules become full-width horizontals | 5/3 → stack, 4/4 → stack | 4/4 kept for accordions; hero stacks | as desktop | 5/3 and 4/4 |
| Type | H1 34, H3 22, body 15 | H1 40 | H1 44, H3 24 | H1 52 | H1 56, display 72 |
| Navigation | logo + Steel-blue MENU button only; menu opens full-screen dark steel sheet **(proposed)** | same | MENU + CONTACT | MENU + CONTACT | MENU + CONTACT |
| Images | 4:3, full-bleed; chamfer reduced to 32px | 4:3 | 3:2 | 3:2 | 3:2 / cell-filling |
| Card carousel | 1 card + 24px peek | 1.5 cards | 2 cards + peek | 3 cards + peek | 3 cards + peek |

Chamfer size scales: 120px+ at desktop, 64px at tablet, 32px at mobile. Logo height: 128px at desktop, 64px at mobile.

## Imagery and icons
- **Photography:** real industrial sites (ports, cranes, warehouses, plants, construction, hands working on drawings). Fully desaturated, high contrast, deep blacks, mid-gray skies, overcast or flat daylight. No people as the main subject; people appear only as hands or small figures.
- **Placement:** images fill cells edge to edge (no inset, no frame) and meet text cells with a **45° diagonal cut**. The hero is a straight 50/50 split: a solid graphite text panel on the left meets the photo on the right at a straight vertical edge (no diagonal cut).
- **Ratios:** card images ~3:2 (measured ~1.48). Detail images ~1:1 with one chamfered corner (bottom-left in the reference).
- **Overlays:** optional white 2px **outline line-art glyph** (abstract, geometric, built from right angles) over a darkened photo. Draw your own; never reuse the reference mark.
- **Text on images:** only in tags (small chip) and in title strips that sit on a paper or black tab cut at 45°.
- **Icons:** Lucide at stroke 1.5, square caps. Sizes 16px (in buttons) and 24px (accordion plus/minus). Arrows are `arrow-right` / `arrow-left`. Bullets are a solid Steel-blue **diamond** (yellow only in dark sections) (8×8 rotated square), not an icon font.

## Shape and effects
- **Radius:** 0 everywhere: buttons, inputs, images, tags, modals.
- **Chamfers:** 45° only. Use them on image–panel joins, card title tabs, one corner of detail images and the top edge of the closing blue band. One chamfer per element maximum.
- **Shadows:** none. Depth comes from paper → graphite → dark steel layering only.
- **Borders:** 1px `#CFCEC9` on paper, 1px `#6B6862` on Dark steel. Rules run to the frame edge and connect into a continuous grid. **Horizontal section lines (the top and bottom line of a framed section) always run the full screen width, edge to edge.** Only the content and the vertical lines keep the content width and its side padding. List rows use the same 1px rule between items (~40px row height).
- **Texture and effects:** none. No blur, no gradient, no grain. A flat 40% black overlay is allowed under white line-art on photos.
- **Glass effect: never.** No glassmorphism, no frosted panels, no `backdrop-filter`, no `filter: blur()` on photos or surfaces, no semi-transparent "frosted" chips or buttons. This applies everywhere, including the hero. Text and buttons on a photo get readability only from an opacity overlay that runs from dark to clear (for example a black linear gradient from about 85% to 0%) or from a solid fill.

## Components
- **Buttons: only two.** Do not add more button styles.
  - **Primary:** Signal yellow `#EBE20B` fill, Ink label 16px semibold, sentence case + 16px arrow, 45° cut bottom-right corner, height **48px** (large: 60px in heroes and the form's next step). Ink on yellow 13:1. **One primary per section**, the action that section exists for (Probetraining, Termin anfragen, Weiter). Same yellow on every surface.
  - **Secondary:** no fill, 2px outline in the surface's text colour (Ink on Paper, Paper on Dark steel, Steel blue or photos), same label and arrow, square corners. Every other action: details, alternatives, back, WhatsApp, Maps.
  - **Text link:** Steel-blue underlined text inside running text. Not a button.
  - No blue-filled, black-filled, white-filled or blue-outline buttons.
- **Small nav button (MENU / CONTACT):** height ~24px visible, width 115–135px; MENU is Steel blue with a three-line "hamburger" glyph, CONTACT is black with an arrow. Hit area padded to 44px.
- **Arrow pair (carousel):** two 32×32 black squares, 4px apart, white 16px arrows.
- **Accordion row:** full cell width, H3 left, 24px plus/minus right, 1px rule below. Open row shows body text (max 60ch) left and a chamfered ~1:1 image right; row grows to ~370px.
- **Diamond list:** no rules between items, 10px gap. The Steel-blue diamond (yellow only in dark sections, 8×8 rotated square) sits on the content edge, aligned with the heading above; the item text is indented 22px after it. Same on all screen sizes; the diamond never hangs in the gutter.
- **Project card:** 3:2 colour photo, tag chip top-left (Tag gray, 16px uppercase label, 4×8px padding), bottom title strip on a Paper tab with a 45° right end, Ink 24px square with a yellow "+" at bottom-right (the card's one spark).
- **Dark panel:** Graphite, H4 + body in Paper, one primary or secondary button, 45° diagonal right edge revealing a photo.

| Component | Default | Hover | Pressed | Focus | Disabled | Loading | Error |
|---|---|---|---|---|---|---|---|
| Primary button | Yellow fill, Ink label, arrow | fill → Ink, label → yellow (on dark: fill → Paper), arrow slides 4px right | — | 2px inner ring in label colour | Tag `#E3DED3` fill, Muted text | label "Wird gesendet …" | — |
| Secondary button | 2px outline, no fill | fill → outline colour, label inverts | — | 2px inner ring | as above | — | — |
| Accordion row | plus icon | light row tint (Ink 4%, on dark Paper 5%); title keeps its colour and position | — | 2px Steel-blue outline inset | — | open: title weight 500, plus turns into minus | — |
| Card | colour photo | photo scales 1.03 inside its frame, "+" → Ink | — | 2px Steel-blue outline around card | — | skeleton (below) | — |
| List row | diamond Steel blue | label → Steel blue, rule → Ink | — | 2px Steel-blue outline | label Muted `#5C5B58`, `cursor:not-allowed` | — | — |
| Text input **(proposed)** | 1px `#8A8985` bottom border, DM Sans 16px | border → Ink | — | 2px Steel-blue bottom border + 2px Steel-blue left tick | dashed border, muted text | — | 2px `#B3261E` bottom border + icon + 16px message |
| Arrow pair | black squares | square → Steel blue | `#102C42` | 2px Blue light outline | 30% opacity, `cursor:not-allowed` | — | — |

All states are **(proposed)** except the defaults.

- **Empty state (proposed):** a ruled cell with a 16px uppercase label ("NOCH KEINE KURSE"), one body sentence and one secondary button. No illustration.
- **Loading (proposed):** flat `#E6E5E1` skeleton blocks in the exact cell geometry, no shimmer gradient, a 1.2s opacity pulse 1 → 0.6. Images fade in at 250ms.

## Accessibility
- **Contrast (WCAG 2.2 AA, checked by calculation):** every text pair below passes; most pass AAA.

| Foreground | Background | Ratio | Allowed for |
|---|---|---|---|
| Ink `#141414` | Paper `#FAF9F5` | 17.5:1 | all text |
| Muted `#5C5B58` | Paper | 6.4:1 | all secondary text |
| Paper | Steel blue `#1F4F73` | 8.2:1 | button labels, band text, any size |
| Paper | Steel blue deep `#173C59` | 10.9:1 | hover / pressed labels |
| Steel blue `#1F4F73` | Paper | 8.2:1 | links, small labels, diamonds |
| Blue mid `#2D6A94` | Paper | 5.5:1 | icons and text (all sizes) |
| Steel blue | Blue tint `#E4ECF2` | 7.3:1 | selected rows, info notes |
| Steel blue | Tag gray `#E6E5E1` | 6.9:1 | tags |
| Paper | Graphite `#4F4D48` | 7.2:1 | all text |
| Signal yellow | Dark steel `#45433F` / Graphite | 7.3 / 6.2:1 | labels, key figures |
| Secondary text `#CFC9BD` | Dark steel / Graphite | 6.0 / 5.1:1 | sub-labels and notes on dark (replaces `#A7A196`, which failed AA) |
| Paper | Dark steel `#45433F` | 8.5:1 | all text |
| Blue light `#A9C6DC` | Dark steel / Graphite | 5.5 / 4.7:1 | links and icons in dark sections |
| Signal yellow `#EBE20B` | Dark steel / Graphite / Steel blue | 10.8 / 9.4 / 6.4:1 | sparks, focus ring, tiny marks (not body text) |
| Ink | Signal yellow | 13.5:1 | text on a yellow badge |
| Error `#B3261E` | Paper | 6.2:1 | error messages |
| **Signal yellow** | **Paper** | **1.3:1 ✗** | **never** |
| Logo blue `#0D81C7` | Paper | 4.0:1 ✗ for small text | logo only, never UI text |

- **Text visibility rules:** no text smaller than 16px (body, labels, captions and legal notes alike), and never set on a photo without a solid chip or panel behind it. Rules (1.4:1) are decorative; never use them as the only boundary of an input (inputs get a 1px Ink-60% `#8A8985` border at minimum, 3.4:1).
- **Focus style:** 2px solid outline, 2px offset, square. Ink on Paper, Blue light `#A9C6DC` or Signal yellow on Dark steel / Graphite / Steel blue. Never remove it.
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
- Rules, the logo and the grid never animate. Nothing loops except the loading pulse. **(proposed)** throughout; the reference is static.

## Do and don't
| Do | Don't |
|---|---|
| Separate every band and cell with a 1px rule that reaches the frame edge | Float content in cards with gaps around them |
| Keep `border-radius: 0` on every element | Round any corner, even 2px |
| Use 45° cuts where an image meets a panel | Use curves, waves or angles other than 45° |
| Show photos in natural colour; use the aged print look only on selected images | Put text straight onto a busy photo without a panel, chip or scrim |
| Limit Steel blue to links, bullets, the active item, selected states and one closing band | Use blue for body text, decorative shapes or button fills |
| Use yellow for the primary button and for small marks on dark or blue surfaces | Use yellow as text on Paper or fill a whole area with it |
| Set everything in DM Sans; headings sentence case, labels uppercase | Introduce a second typeface, a serif or a mono |
| Anchor text to the top or bottom of tall cells | Vertically center text blocks in hero cells |
| Cap paragraphs at 60ch | Run body text across a full 720px cell |
| Give every button a right arrow; use only Primary (yellow) and Secondary (outline) | Use icon-less, centered "pill" buttons or invent a third button style |
| Darken photos with an opacity overlay, dark to clear | Use any glass, frosted or blur effect (`backdrop-filter`, `blur()`) |
| Pad small controls to 44×44px hit areas | Ship 24px tap targets on mobile |

## Avoid these generic defaults
- **Inter (or system font) for everything** → DM Sans with optical sizing, tight negative tracking on headings, spaced uppercase labels. One family is fine; a generic one is not.
- **Bold 700 headings** → 400 weight at large size, as in the reference.
- **Cards with 12px radius and soft shadows** → flat cells divided by hairlines.
- **Centered hero with headline, subline and two buttons** → flush-left headline in a 5/3 split, one yellow primary button, optionally one outline secondary.
- **Glassmorphism, frosted panels and blurred photo areas** → a plain opacity overlay (dark to clear) or a solid fill. Never blur.
- **Purple/blue gradients, glows and blobs** → flat paper, graphite, black, steel blue and a yellow spark. Never use the bright logo blue `#0D81C7` as a UI color.
- **Stock 3D or isometric illustrations** → real site photography or your own white line-art glyphs.
- **Emoji or filled icon sets** → Lucide at 1.5px stroke and Steel-blue diamonds.
- **Fade-up-on-scroll for every block** → grid-aligned wipes, used sparingly.
- **Gray body text on a gray background** → Ink or Muted on Paper only.

## Starter tokens
- `color.paper.50` `#FAF9F5` · `color.neutral.200` `#E6E5E1` · `color.neutral.300` `#CFCEC9` · `color.neutral.600` `#5C5B58` · `color.neutral.850` `#4D4A45` · `color.neutral.900` `#34322E` · `color.neutral.950` `#2A2826` (Dark steel) · `color.neutral.950` `#141414` · `color.neutral.1000` `#080808`
- `color.blue.100` `#E4ECF2` · `color.blue.300` `#7FA8C6` · `color.blue.500` `#2D6A94` · `color.blue.700` `#1F4F73` · `color.blue.800` `#173C59` · `color.blue.900` `#102C42`
- `color.yellow.400` `#EBE20B` (spark only)
- `color.brand.logo-blue` `#0D81C7` · `color.brand.logo-yellow` `#EBE20B` (logo only, not UI)
- `color.status.error` `#B3261E` · `color.status.success` `#2F7D4F` · `color.status.warning` `#7A5C00`
- `space.4` `space.8` `space.12` `space.16` `space.24` `space.32` `space.48` `space.64` `space.80` `space.96` `space.120`
- `font.family.sans`: "DM Sans", "Plus Jakarta Sans", system-ui, sans-serif (one family for all roles)
- `font.size.16` (minimum) `17` `20` `22` `24` `28` `34` `40` `56` `72` · `font.weight.400` `500`
- `display.xl` 72/76 500 -0.03em · `heading.1` 56/64 400 -0.025em · `heading.2` 56/64 400 -0.025em · `heading.3` 28/35 400 -0.015em · `heading.4` 24/30 500 -0.01em
- `body.17` 17/26 400 · `body.16` 16/23 400 · `label.16` 16/19 500 upper +0.04em
- `radius.0` = 0 (only value) · `border.hairline` = 1px · `chamfer.sm` 32 · `chamfer.md` 64 · `chamfer.lg` 120
- `elevation.*`: none, intentionally

## Open questions
1. **Heading case:** the new font reference uses sentence-case headings, so headings switched from UPPERCASE to sentence case. Keep that, or go back to uppercase headings in DM Sans for a harder industrial look? *Suggested: sentence case (better readability for a 50+ audience), uppercase only for labels.*
2. **Yellow spark:** which single element per page deserves the yellow (e.g. the free-trial button's focus ring or a "1 TAG KOSTENLOS" badge)? *Suggested: a yellow badge with Ink text on the trial offer, nowhere else on that screen.*
3. **Line-art overlay glyph:** is there a brand mark to build it from? *Suggested: derive it from your own logo's geometry, using right angles only.*
4. **Dark mode:** only dark sections, or a full site-wide theme? *Suggested: dark sections only for the first release.*
