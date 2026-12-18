# Design direction: Open Industrial, hand-painted

> A cool off-white page with white painted brick showing through here and there, with no visible lines, holding natural-colour industrial photography (an aged, toned print look is allowed for selected images), a single clean geometric sans (DM Sans) with large sentence-case headings and small uppercase labels. The palette is cool throughout: a vivid signal blue (from the Alte Fabrik logo) fills the one primary button, steel blue marks links and bullets, and dark slate carries the dark sections. There is no yellow and no warm accent anywhere. Corners are never rounded; when a corner changes, it gets a 45° cut.
>
> Over this hard, serious structure sit a few **hand-painted brush marks** in blue: a thick stroke behind a key word, a dry stroke under a word, loose strokes in a corner. They look as if someone took a paint brush to the old factory wall. Brick and steel bring the weight, the brush brings the play. Both belong to one picture: the paint is always blue, always on top of the grid, never replacing it.

**When something isn't covered here:** pick the more engineered option: square over round, space over a line or a shadow, DM Sans over a new typeface. If a choice adds decoration without adding structure, leave it out. **The one exception is the brush mark** (see "Brush marks"): it is the only decoration allowed, and it follows its own rules.

## References
- *GP— Industrial Construction Service Page Company Website Design* by LAIN UI/UX for LAIN, Dribbble: https://dribbble.com/shots/27495149-GP-Industrial-Construction-Service-Page-Company-Website-Design. Source of the grid proportions, the 45° chamfers, the B/W photography and the single-accent rule (the original orange is replaced by the Alte Fabrik colors). One 2400×1800 image showing a desktop service page.
- *Alte Fabrik Köthen logo* (client file, `references/alte-fabrik-logo.png`). Its original sky blue `#0D81C7` is retired: the logo is recoloured to **Fabrik blue `#1A659A`** (see "One blue"); the original file stays as `assets/img/logo-original.png`. The logo's yellow is not used in the interface.
- *Colour reference* (client screenshot, `references/colour-reference-cool-blue.png`). Source of the cool direction: charcoal nav `#24282B`. Its vivid button blue `#0378BB` is replaced by Fabrik blue.
- *Font reference* (client screenshot, `references/font-reference-dm-sans.png`). Source of the typography: DM Sans for every role, sentence-case headings at regular weight with tight tracking.
- *Kursplan poster* (client file, `references/kursplan-poster.png`). The studio's own printed course plan: a painted white-grey brick wall at the top, a wide blue and a yellow brush stroke behind the word "PLAN", loose brush swipes along the bottom edge and a brush-script slogan. **Source of the overall vibe**: brick wall plus brush paint, industrial and playful at once. Taken over: the brick wall, the thick stroke behind a key word, swipes at the edges. Left out: the yellow (blue only), the script font, the drop shadows and the busy collage.
- *Blue brush paintings* (`references/brush-blue-scribble.png`, `references/brush-blue-cross.png`). Abstract paintings in vivid blue on off-white: broad, flat strokes stacked and crossed at different angles, with visible bristle texture and dry edges. Source of how strokes **stack and rotate** and of the "paint on a pale wall" contrast.
- *Scribble free pack* by Salt&Bold Design Studio (`references/brush-scribble-pack.png`). A heavy black grotesque word set on a lime brush highlight, with marker scribbles around it. Source of the **highlight technique**: a solid word sitting on a rough paint stroke that is a bit wider than the word. The lime becomes blue; the marker doodles (curls, heart) are not used.
- *"Writers first" page* (Dribbble, `references/brush-photo-mask.png`). A photo cut into a ragged brush shape, with a few painted dots. Source of the **brush photo mask** (optional, see "Brush marks").
- *TLB 825 product page* (Behance, `references/industrial-product-page.png`). Grey and white industrial layout: huge pale outline type behind the product, flat cells numbered 01 to 03 with one cell in dark blue, small blue labels. Confirms the **serious industrial base** the brush marks sit on: flat cells, one blue cell, strict grid.
- *"Burnout Ink" brush pack* by abr (Pinterest: https://ru.pinterest.com/pin/686728643236095301/, `references/brush-burnout-ink.png`). White dry-brush strokes on flat orange: fast, bold, angular swipes, crossed and broken, cut off by the edge of the frame, every stroke full of **noise**: speckled holes where the brush ran dry, a dusty spray along the edges and grain inside the paint. **Only the brushes are the reference, not the typography or the orange.** Source of the **grit** (see "Brush marks → Grit") and of the bold, energetic loose strokes. A second pin was named as a reference (https://ru.pinterest.com/pin/764274999312112255/) but could not be opened; add its image here once it is saved.
- *Brush stroke library* (Figma, "Alte Fabrik" file, page "Brush Strokes": https://www.figma.com/design/w1GygwOAsxZHNAmCjcip9E/Alte-Fabrik?node-id=38-2). 93 hand-drawn ink strokes. **Every brush mark on the site is taken from this page**; never draw or generate new ones. The ten in use are exported to `assets/img/brush/`.

Measurement notes: the left frame measures 1246px in the 2400px image, read as a 1440px desktop frame (scale ≈ 0.865). The column split at exactly 720px supports this. Values marked `~` are estimates. **(proposed)** marks anything the reference doesn't show. Screenshots and crops are in `references/`.

## Vibe
- **Is:** engineered, open, confident, blueprint-precise, with a hand-made, playful streak
- **Is not:** friendly-rounded, glossy, colorful, childish, grungy. The only grit lives **inside the brush paint** (dry, noisy, bold strokes); surfaces, photos, type and buttons stay clean.
- **Feels like:** an old factory hall: whitewashed brick, steel beams and a clean signage system, where someone has painted a few bold blue strokes on the wall to mark what matters.
- Swiss/International structure (hard grid, flush-left, uppercase labels) with cell-based layout and small uppercase label annotations. Cells are held together by alignment and space, never by drawn lines. Atmosphere is cool, calm and serious. Natural-colour photos of the studio and the friendly DM Sans keep it from turning cold; the brush marks add movement and a human hand.
- **The balance:** about 95% hard (grid, brick, photos, steel colours) and 5% soft (brush paint). The paint is loud in colour but rare. If a page starts to feel like a poster collage, remove brush marks until it feels like a building again.

## Design principles
1. **Space, not lines.** Content sits in an invisible grid of cells. There are **no visible lines**: no hairlines, dividers, frames, borders between cells or section rules. Separation comes from spacing, alignment and solid surfaces (paper, graphite, dark slate). No floating cards, no shadows.
2. **Photos carry the tone, the interface stays neutral.** Photos are shown in natural colour, slightly calmed (`saturate(.92)`), with an optional aged print look (grayscale + light sepia, class `.photo.aged`) for history or mood images. Text never sits directly on a photo: it goes on a solid panel, chip or button, or over a dark gradient scrim. The only colors in the UI are blues (signal blue, steel blue, ice blue) plus cool neutrals: paper, ink, slate and graphite.
3. **One blue does every job.** Fabrik blue `#1A659A` is the only blue: logo, Kursplan, primary button, links, bullets, active items, brush paint. Its lighter tints (Ice blue, Blue light, Blue tint) are the same hue, used only where the blue itself would be too dark to read (on dark surfaces) or as a pale panel. No yellow, orange or other warm accent in the interface.
4. **Cut, don't round.** Radius is 0. Transitions between areas (image to panel, tab to card) use 45° chamfers.
5. **Block headings, DM Sans for the rest.** The main headings (H1, H2) are set in a heavy condensed block face, uppercase, for the industrial look. Everything else is DM Sans: small spaced uppercase labels for anything a person scans, body text for anything a person reads.
6. **Hard structure, soft paint.** The grid, brick, chamfers and photos are the building; blue brush strokes are paint on it. Paint marks what matters (one key word, one number, one band) and never carries information on its own.

## Typography
| Role | Typeface | Fallback | Weight | Size (desktop / mobile) | Line height | Letter spacing | Case |
|---|---|---|---|---|---|---|---|
| Display XL (CTA, an H2) | Anton (`--font-heading`) | Arial Narrow, system sans | one weight (heavy) | 72 / 40px | 1.1 | +0.02em | UPPER |
| H1 / H2 section | Anton (`--font-heading`) | Arial Narrow, system sans | one weight (heavy) | 56 / 34px | 1.1 | +0.02em | UPPER |
| H3 accordion / list title | DM Sans | Plus Jakarta Sans | 400 | 28 / 22px | 1.25 | -0.015em | Sentence |
| H4 panel heading | DM Sans | Plus Jakarta Sans | 500 | 24 / 20px | 1.25 | -0.01em | Sentence |
| Label / nav / tag | DM Sans | Plus Jakarta Sans | 500 | 16 / 16px | 1.2 | 0.04em | UPPER |
| Button | DM Sans | Plus Jakarta Sans | 600 | 16 / 16px | 1.2 | 0 | Sentence case |
| Body | DM Sans | Plus Jakarta Sans | 400 | 17 / 16px | 1.5 (26px) | 0 | Sentence |
| Small body / caption | DM Sans | Plus Jakarta Sans | 400 | 16 / 16px | 1.45 (23px) | 0 | Sentence |
| Numbers in tables / prices / big stats | DM Sans, `font-variant-numeric: tabular-nums` | — | 500 | as context | 1.0 | -0.035em | — |

> **Requirement: the smallest font size anywhere on the site is 16px.** This covers every element on every breakpoint: body, captions, labels, nav, buttons, tags, form labels, error messages, legal notes, footer, calendar cells and table text. Nothing is set below 16px, not even with `em`, `rem` or `clamp()` minimums. If a label does not fit at 16px, shorten the text; do not shrink the type.

> **Requirement: every heading is at least semibold (600).** All headings (h1 to h6, and text styled as a heading such as card titles, names and `.h1` to `.h4`) use 600 or 700, never 400 or 500, so each heading clearly stands above the body text (400). Headings that are bold (700) stay bold. Anton has one weight, so the condensed display headings are unaffected.

> **Requirement: words are never split.** No hyphenation and no soft hyphens (`&shy;`) anywhere, at any screen size. A word that does not fit on a line moves whole onto the next line. If a long compound word (e.g. "Ernährungsberatung", "Gesundheitsmanagement") does not fit its column on a small phone, give it room (one column instead of two, stack photo and text, less card padding); never split it and never go below 16px. Only e-mail addresses may break.

- **Main headings: block typeface (Anton).** Every h1 and h2 (for example "Das sagen unsere Mitglieder", "Alpha Cooling in Köthen", "Unser komplettes Angebot im Detail") uses the token `--font-heading`, in uppercase, with slightly open tracking (+0.02em) and tight leading (1.1). It is applied once to h1 and h2 site-wide, never per element. Sizes stay the fluid heading sizes (`clamp()`). An h2 styled as `.h3` and every h3 or smaller stay DM Sans. Uppercase turns ß into SS ("BGM-MASSNAHMEN"), which is correct German. Width caps of these headings are set in `em`, not `ch`, because the condensed face has a narrower `ch`. Lines are balanced (`text-wrap: balance`) so no single word sits alone.
- **The font is self-hosted** (`assets/fonts/anton-latin-400.woff2`, SIL Open Font License in `Anton-OFL.txt`), with `font-display: swap` and a preload in each page head. It is never loaded from Google's servers (data protection). To switch to another block face (Archivo ExtraBold Condensed, Oswald 700, Bebas Neue), add its WOFF2 and change the first name in `--font-heading`. **Not signed off yet:** Anton is the developer's pick; the UX designer confirms the face with Felix.
- **Everything else is DM Sans:** body, card titles, H3 and smaller, labels, buttons, numbers, prices and stats (DM Sans 500 with tight tracking).
- **About DM Sans:** (Google Fonts, free, variable weight 100–1000 plus an optical-size axis 9–40). It matches the new reference closely: a low-contrast geometric grotesque with a double-story `a`, single-story `g`, round `e` and `o`, short ascenders and a slightly narrow, friendly rhythm. Confidence: high that the reference is DM Sans or a very close sibling.
- **Optical size:** let the browser set it (`font-optical-sizing: auto`). Large headings then get the tighter, more refined display cut and small text gets the sturdier text cut, which keeps 16px labels sturdy.
- **Fallback / alternative:** Plus Jakarta Sans (Google Fonts, 200–800) is a bit wider and rounder. Satoshi (Fontshare, free) is the closest if you want a slightly more premium look, but needs self-hosting. Fallback stack: `"DM Sans", "Plus Jakarta Sans", system-ui, sans-serif`.
- **Weights in use (DM Sans): 400 and 500,** 600 for buttons. The block face has one heavy weight; no fake bold is drawn.
- **H1 and H2 are uppercase in the block face; H3 and smaller are sentence case in DM Sans with negative tracking.** Small labels, nav and tags are uppercase DM Sans (16px, +0.04em). Buttons are sentence case in semibold (600), e.g. "Probetraining vereinbaren", never all caps, so the industrial structure still comes through.
- Scale steps: 16 → 17 → 24 → 28 → 56 → 72 (16px is the floor). Headings jump big; there is no 36–48px middle tier. Keep that gap.
- Everything is flush left; headings are never centered. Body paragraphs are capped at **60ch** (~480px) and often sit in narrow columns, as in both references.
- Big meta pairs ("EST" / "1996") sit at the cell baseline in label style. Use them as quiet annotations.

## Color
| Name | Hex | Role | Share of the design |
|---|---|---|---|
| Paper | `#F5F7F8` | page background under the white brick wall, light cells (cool off-white) | ~45% |
| Ink | `#14181B` | text on paper, secondary button outline and hover | ~5% |
| Dark slate | `#2A3035` | dark sections (offers, CTA, footer). Cool charcoal like the reference nav (`#24282B`); no pure black anywhere | ~11% |
| Blue grey | `#9EACB7` | **header surface** (from the Figma "Header", node 43:322) | ~3% |
| Ink soft | `#16181A` | text and icons on Blue grey (7.6:1) | tiny |
| Graphite | `#3A4248` | raised dark panel (highlight cards), second dark layer | ~12% |
| Track | `#CDD3D8` | inactive part of gauges and progress bars (never a line or border) | tiny |
| Muted | `#56606A` | secondary text on paper, 6.0:1 | small |
| Secondary on dark | `#C3CBD2` | sub-labels and notes on Dark slate / Graphite | small |
| Tag gray | `#E3E8EC` | tag chips, disabled fills, skeletons | small |
| **Fabrik blue** | `#1A659A` | **the one blue**: logo, Kursplan day headers, primary button fill, links, diamonds, active item, selected states, closing band, brush paint (CSS `--color-fabrik-blue`; `--color-signal-blue`, `--color-steel-blue` and `--color-blue-mid` all point to it) | ~6% |
| Fabrik blue hover | `#165683` | primary hover (same hue, darker) | small |
| Fabrik blue pressed | `#134A71` | primary pressed (same hue, darker) | small |
| Ice blue | `#83BAE2` | Fabrik-blue tint for small marks on dark: diamonds, active bar, "+", badges (Ink text) | <1% |
| Blue light | `#ACC8DD` | Fabrik-blue tint for links, icons and focus ring on Dark slate / Graphite | small |
| Blue tint | `#E3ECF2` | Fabrik-blue tint for selected rows, info and warning background | small |

**No yellow, orange, rust or terracotta anywhere.** Every accent is a blue. Numerals, stamps, quote marks, FAQ numbers, tags and highlights use Fabrik blue on Paper and Ice blue or Blue light on dark surfaces.

### One blue

**What changed:** the studio used several blues side by side: the dark navy of the logo on the printed Kursplan (`#034893`), the light turquoise of the Kursplan (`#1F98BA`, the "swimming-pool" tone), the bright sky blue of the logo file (`#0D81C7`) and on the website a vivid button blue (`#0378BB`) plus a steel blue (`#1F4F73`). They are replaced by **one blue, used everywhere**.

**Fabrik blue `#1A659A`** (RGB 26 101 154, hue 205°):
- **Sits between the two client blues:** its hue (205°) lies between the dark logo navy (211°) and the light Kursplan turquoise (193°), and its lightness between them too.
- **Less childlike than the swimming-pool tone:** saturation 0.71 instead of 0.97, so it reads calm, grown-up and industrial rather than bright and playful.
- **Works with the grey:** on Paper 5.8:1 and white on it 6.2:1 (AA for every text size); next to the Blue-grey header it is clearly darker (2.7:1).
- **Works with the logo yellow:** logo yellow `#EBE20B` on Fabrik blue is 4.6:1, so "Alte" in the logo triangle stays readable and yellow-on-blue print (Kursplan) keeps its punch.

**Where it is used (one value everywhere):**
1. **Logo:** the blue triangle and "Fabrik" are recoloured to Fabrik blue (`assets/img/logo.png`; original kept as `assets/img/logo-original.png`). The yellow stays.
2. **Kursplan:** the day headers on the website's Kursplan are Fabrik blue with white text; the printed Kursplan uses the same blue for its headers and blue paint instead of the turquoise.
3. **Website:** primary buttons, links, bullets, active and selected states, the closing band and all brush paint. Darker shades only for hover and pressed; lighter tints of the same hue only on dark surfaces and for pale panels.

Never bring back the turquoise, the sky blue `#0D81C7` or the old button blue `#0378BB` as a second blue.

**Fabrik blue rules (primary button):**
- It is the **fill of the primary button** and nothing else at small sizes. One primary per section.
- **Brush marks** may also use it (behind a key word of a heading at 24px and up, with white text, or as loose strokes). A brush mark never touches or overlaps a button, so the button stays the only flat Signal-blue shape with a straight edge.
- Labels on it are **pure white `#FFFFFF`** (6.2:1); Paper on it reaches 5.8:1 and is allowed too.
- As text on Paper it reaches 5.8:1, so it is also the colour for links and small labels on light surfaces.

- **Header:** a Blue grey bar with Ink-soft nav text and the Signal-blue Probetraining button. Every colour in it is a header token (CSS `--header-*`, Figma collection "Tokens", group `header/`), which points to a raw colour (CSS `--color-*`, Figma collection "Primitives", group `color/`). Change a header colour by pointing the token at another primitive, never by writing a hex value into a rule. Light-blue marks (Ice blue, Blue light) are not used in the header: they fail on Blue grey. The current page gets a 3px Steel-blue bar under the link (45% opacity on hover); the Training dropdown is Paper with Ink text.
- **Homepage hero (desktop, 1024px and up):** the title sits on the left, the two actions are stacked on the right (primary button, its note, then the outline link), all the same width and aligned with the title's last line. Below 1024px they stack under the title. The photo overlay is dark on both sides and open in the middle, so the actions on the right stay readable.
- **Aktionen band (Studiowechsel, Mitglieder werben):** two equal columns on Dark slate. Each column: label (Ice blue, uppercase), big figure, subline as one group; then space (no line) before the heading, text and conditions; the button at the bottom, aligned across both columns. Conditions sit flush left on the grid line with a bold "Voraussetzung:", never indented. One brush mark: an underline under "6 Monate" (the primary offer, Signal-to-Ice paint), placed just under the figure with its own room before the subline. Loose strokes in the background, each painted in from a corner and cut off by the edges, behind the text and never under a figure or button: a fan in the top-right corner of the Studiowechsel card (next to the figure), three bars in the bottom-right corner of the Mitglieder card (next to the button), which run on into a second three-bar stroke in the band's bottom-right corner, so they read as one diagonal gesture. On phones only a small fan in the first card stays.
- **Sauna hours (homepage and Preise):** on desktop the week reads **left to right**: from 1280px all six days sit in one row of columns, from 1024 to 1279px in 3 × 2. Each column: day at the top, the "Frauensauna" badge on Tuesday, the time slots at the bottom, one slot per line, without "Uhr" (kept for screen readers). Open days are filled with a coloured top edge (Ice blue, rose for the women's day); closed days are empty outlines. Below 1024px the days stack top to bottom, one row per day, day left and times right.
- **Footer:** one piece on Dark slate from top to bottom (no second, darker band): first "30 Jahre / Training in Köthen." with one sentence and the opening hours, then logo, page links, training links and contact, then the legal row. The parts are joined by space, not by a colour change. **No text twice:** the name appears once (next to the logo), the years once ("30 Jahre"), the description once (under the heading); no kicker above the heading, no tagline under the logo, no "seit 1996" in the copyright. One faint stroke (35%) comes in from the left edge at the bottom left, in the empty space under the logo and social icons and above the legal row (desktop only). **Opening hours:** no visible "Öffnungszeiten" heading (kept for screen readers only); the two groups read **left to right** on desktop, "Betreut für alle" (title in Ice blue) next to "Training nur Mitglieder" (title in white), each with its two rows. From 1280px the hours sit next to the heading; from 1024 to 1279px they move under it at full width; below 1024px the groups stack, and each group title then reads left to right: the title ("Betreut" in Ice blue, "Training" in white) on the left, its grey subline ("für alle", "nur Mitglieder") on the right, on the same edge as the times.
- **Location "Damit du uns gut findest" (homepage, Kontakt, Über uns):** compact, two columns. Left, about 2/5: the map, a static self-hosted OpenStreetMap image that links to Google Maps; it is decoration and may be cropped. Right, about 3/5: **one Blue tint box holding everything else**, the heading inside it on top, then the address (pin tile) with two buttons right next to it, "03496 212811" (primary, a `tel:+493496212811` link) and "WhatsApp 0152 25368808" (secondary), then the two opening-hours tables (Betreut "Für alle", Training "Nur Mitglieder") side by side. Tight spacing, so the section is short on desktop. **No brush strokes in this section.** Tablets (768 to 1023px): map and box stay side by side. Phones: the box first (heading, address, the two buttons full width, the hours still left and right with the badges under their titles), then a short map strip (180px). Below 360px the hours stack.
- **Hero highlight ("Betreuung"):** the stroke runs clearly past the last letter, about one letter width of paint on the right, so the word sits inside the stroke and the brush tail is visible.
- **Hero photo light (desktop):** the photo is lighter overall. A **warm, deep espresso-brown** overlay (`--color-scrim-warm-*`, 96% at the edges) sits on the left side (behind the title) and on the right side (behind the buttons), and the center of the photo stays open and bright. This warm dark is the one exception to the cool palette and is used only here. The bottom stays dark for the numbers row. On phones the whole photo stays darkened so the text is readable.
- **Hero title line breaks:** "Fitnessstudio und" and "Rehasport mit" are joined with a non-breaking space, so a short word ("und", "mit") never stands alone on a line, at any width (checked down to 310px).
- **Tariff cards (Mitgliedschaft, homepage and Preise):** no paint behind any price. Each of the three cards carries one loose stroke as background decoration (a fan, Signal-to-Ice paint, Ice paint on the dark "Günstigster Monatsbeitrag" card). The stroke has **its own space** in the card: between the label row and the price, running out past the right edge where it is cut off. It is never placed on top of a label, tag, price or "im Monat", at any width; when the card is a row (below 1024px) it sits between label and price, and on phones it takes its own line with space above and below. Checked by measuring at 1440, 1280, 1100, 1024, 900, 768, 600, 375 and 310px.
- **Dark points boxes on the homepage ("Das Studio, das zu dir passt", Alpha Cooling, Rehasport):** two vertical brush strokes (Steel-blue to Fabrik-blue paint, grit) in a **reserved strip on the right edge** of the box, one from the top, one from the bottom (turned 180°), with a gap between them. The text gets padding of strip width plus a gap, so no text ever sits on paint (checked from 1440 down to 320px).
- **Sauna panel ("Erst trainieren, dann entspannen in unserer Sauna"):** from 1024px the panel is up to 1080px wide, heading left and intro right. One loose stroke (fan, 80%) is painted in over the panel's right edge and cut off there by the panel: one end disappears at the edge, nothing of it shows on the photo, and it never sits under text. Desktop and tablet: top-right corner. **Phones (below 768px):** the panel moves up over the bottom 20% of the photo, the photo fades down into the exact panel colour (no visible edge), the title sits on that fade; the stroke moves to its own free strip under the opening hours, in the bottom-right corner, running off the right edge. Checked from 1440 down to 320px.
- **One content width per page (Alpha Cooling):** every section sits in the shared container `.wrap--content` (token `--content-max: 1200px` plus the side padding `--pad`), so all headings, paragraphs and boxes start and end on the same left and right edge from the hero to the booking band. Backgrounds and photos may still run edge to edge. On phones every section has the same side padding.
- **Effect points (Alpha Cooling, "Was während der Anwendung im Körper geschieht"):** one white box per effect on the paper background, 8px apart, no lines. Heading left (5/12, uppercase DM Sans 24px), two to three short sentences right (7/12). On phones heading above text, boxes stacked. The shortened texts still need sign-off from Felix.
- **Title underline (`.bs-title`, e.g. "Probetraining vereinbaren"):** the stroke under the heading runs from the first letter to the last letter of the longest line, never shorter. A wrapped heading is measured by its longest line (site.js sets `--bs-w`), so the stroke never sticks out into empty space either. The stroke is straight (0°), never tilted.
- **Footer link lists, stacked layout (under 600px):** the empty right side next to "Seiten" and "Training" gets one loose stroke each, painted in from the right edge and cut off there. The two are different marks: a fan next to "Seiten", a long dry bar next to "Training", mostly horizontal but rising slightly (about 8°), never a flat straight line. Never under a link, heading or icon (measured from 310 to 599px). The vertical stroke used with several columns is hidden here, and these two strokes are hidden from 600px.
- **Vorteile für Unternehmen (homepage, Kurse):** no repeated facts: Präventionskurse appear only once (in "Krankenkassen fördern mit"), the tax card names the 50 € once in its text plus the example. The example prices (9 €, 19 €) have a brush line. The dark "Krankenkassen fördern mit" box has one loose stroke in its own strip at the bottom, in from the bottom-right corner, never under text or a list item (measured 320 to 1920px).
- **Alpha Cooling effect cards (01 to 04):** the staggered card layout stays; the cards are dark slate with white headings, light body text, the number in Blue light with an Ice brush line under it.
- **Ernährungsberatung "Körperanalyse":** the dark "Beratung buchen" panel is a plain rectangle, no cut corner. One long dry stroke (Signal blue) sits in the free space above the panel, running out at the right edge; it is in the layout flow between the text and the panel, so it never covers either.
- **Instagram section:** only the title and the handle button, no body text.
- **One steps component everywhere:** Alpha Cooling ("So läuft deine Anwendung ab"), Rehasport and BGM use the same arrow steps: big number with a short brush line under it, outline icon on the right, title below, text under it; on phones the icon sits under the number. A note under the steps is the note bar (big figure + short label + one sentence), e.g. "3 Monate Frist" on Rehasport and "30 Minuten insgesamt" on Alpha Cooling. The old Alpha Cooling version (dark box, icon on top, "1." before the title) is gone.
- **Extras cards (Alpha Cooling, Wellpass oder Epassi):** dark slate cards with light text, rows on a faint white tint, price lines in Ice paint. Each card carries one loose stroke (a fan in Alpha Cooling, a scribble in Wellpass), painted in from the bottom-right corner and cut off by the card. From 1280px it sits in the free space beside the button; below 1280px the card gets an extra strip under the button and the stroke lives only there. Never under text, a price row or the button (measured 320 to 1920px).
- **BGM "So startet ihr" steps:** the title has the standard brush underline. Each step has an outline icon from the pillar set (24 grid, 1.5 stroke): 1 speech bubbles, 2 contract, 3 dumbbell, 4 bar chart, in the free space right of the number (Steel blue on the light steps, white on the blue ones). On phones the icon sits under the number, beside the text. Each number has a short brush line under it (Signal paint on light steps, Ice on blue). From 1024 to 1199px the last step is a little wider so "Teilnahmebescheinigungen" fits without being split.
- **BGM house ("Die Säulen des BGM"):** the roof title "Betriebliches Gesundheitsmanagement" is a bold label (700, 18–26px, wide tracking), clearly larger than the card titles. Card titles are bold (700). Two dry brush strokes in Ice paint fill the empty dark space left and right of the title, sloping slightly like the roof; they sit beside the text as flex items, so they never reach a letter, and are hidden below 768px where the title wraps. From 1024 to 1199px the cards get a little less padding and 18px titles, so "Eingliederungsmanagement" fits without being split. Below 600px the roof title is 16px with tight tracking (0.02em) and the roof panel has 12px side padding, so "Gesundheitsmanagement" fits whole on its own line down to 310px.
- **Über uns history band ("30 Jahre Alte Fabrik Köthen"):** one stroke only, the curved scribble, large, in the free space right of the intro text and above the timeline (it never crosses the timeline's top line). No fan and no small stack beside it. From 1024 to 1439px it runs off the right edge; between 600 and 1023px the text fills the width, so there is no stroke; on phones it sits small in the top-right corner next to the 30-Jahre logo, above the heading. Measured clear of all text from 320 to 2560px.
- **Footer stroke under the opening hours:** the slim stroke from the right edge has its own strip below the last hours row. Nothing (text, divider line) sits on or touches it; at least about 16px of free space above it at every width (measured 320 to 1920px).
- **Footer heading hierarchy:** three clear levels. "30 Jahre" is the big line with the brush line close under it (about 0.06em below the letters); "Training in Köthen" is a second, clearly smaller line (about half the size, a little larger on phones); the sentence "Fitness, Kurse und Rehasport unter einem Dach." is body text. Never set the two heading lines at the same size.
- **Über uns hero:** the 30-Jahre badge stays top left at every size. From 1024px the title and text sit bottom left and the two buttons bottom right, on the same bottom line. The team photo is framed so that every face is visible and no face is cut or covered by text, the badge or a button (`object-position: 50% 45%`).
- **Every price has a brush line under it:** tariff prices (homepage, Preise, Rehasport), Alpha Cooling prices (table and hero fact) and the "bis 49 €" voucher. One clean straight stroke (0°), Signal blue on light surfaces and Ice blue on dark ones, only as wide as the price and sitting just under it with room before the next line. Prices use `.price-under`; tariff cards keep their own per-card stroke under `b.num`. These lines are an exception to the one-mark-per-section rule and must not be removed. Tax and savings figures on the BGM page (600 €, 50 €, 2,70 €) are not prices you can book and get no line.
- **Photo tiles (Training areas, Kursarten):** the whole tile is the link; there is no "Mehr erfahren" text link. A small arrow sits right after the last word of the tile title. On desktop it slides in on hover, together with one short line of description (no long text sliding up the tile). On touch screens and phones there is no hover, so the arrow and the line are always visible. A tile without its own page (e.g. Zirkeltraining) gets no arrow.
- **Closing band:** a full Fabrik blue band (`#1A659A`, Paper text) closes the page. That is the only large colored surface allowed per page.
- **Status (proposed):** error `#B3261E` (6.1:1) plus an icon and text; success `#2F7D4F` (4.7:1) plus a check icon; warning and info = Steel blue on Blue tint (7.3:1) with a warning or info icon, so the icon shape carries the difference. Status colors never appear as large fills. Red is the only non-blue color in the interface, used only for errors.
- **Dark version (proposed):** the dark sections already define it. Dark slate `#2A3035` background, Paper text, no lines, Blue light `#ACC8DD` for links and icons, Ice blue `#83BAE2` for small marks, Fabrik blue for the primary button. Photos stay in colour; text on them follows the scrim/panel rule.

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
- **Lines: none.** No visible borders, dividers, hairlines, section frames or row separators anywhere, on light or dark surfaces. List rows are separated by padding (~40px rows). The only outlines allowed are functional: form inputs (accessibility), the secondary button outline, focus rings and checkbox/step boxes. **Two exceptions:** the footer has a single 1px `#56606A` horizontal line above its bottom row, which holds "Rechtliches" (Impressum, Datenschutz, AGB) and the copyright. No brush stroke in that bottom row. Real data tables (such as the history timeline on Über uns) keep 1px row and column lines, `rgba(255,255,255,.18)` on dark surfaces.
- **Brush marks:** the one hand-made element, see the section "Brush marks" below. They are not lines in the sense of the rule above: they never separate, frame or divide anything.
- **Texture and effects:** one texture only: **white painted brick showing through in a few soft, irregular patches** behind open page areas (`assets/img/brick.svg`, running bond, 1440×1152 tile, 1080×864 on phones). Most of the page stays plain paper; patches fade out with ragged brick edges, like plaster worn off a wall. Bricks `#F8F9FA` with faint off-white variations, mortar `#E4E8EB`, every brick at 60% opacity or less. Text must always stay easy to read: if a patch ever competes with text, make the patch weaker, never the text. It is drawn on `body` only: dark bands, the header, cards, forms and modals keep their solid fills and cover it. Never a photo or raster image, never on dark surfaces, never stronger. **One exception: the Instagram section** shows the full brick wall (`assets/img/brick-wall.svg`, 240×64 tile, fading into paper at the top and bottom), with the photos hanging on it with gaps and a soft shadow. A soft-gradient variant can be shown with `?ig=verlauf` for comparison. Otherwise no blur, no gradient, no grain. A flat 40% black overlay is allowed under white line-art on photos.
- **Glass effect: never.** No glassmorphism, no frosted panels, no `backdrop-filter`, no `filter: blur()` on photos or surfaces, no semi-transparent "frosted" chips or buttons. This applies everywhere, including the hero. Text and buttons on a photo get readability only from an opacity overlay that runs from dark to clear (for example a black linear gradient from about 85% to 0%) or from a solid fill.

## Brush marks
Hand-painted strokes, as if made with a wide brush on the factory wall. They bring the playful side; the brick, grid and photos stay the serious side. Think of the studio's Kursplan poster, cleaned up and in blue only.

### Brush thread (current rules, they take precedence over older lines below)
Brush strokes are one recurring element that runs through every page like a thread, not a repeated sticker.
- **The set (three strokes, nothing else for new work):** `taper` (title stroke), `bar-dry` (long horizontal: section-title underline and long margin stroke), `fan` (curved sweep: margin stroke). Clean paint (`--brush-paint-signal`, `--brush-paint-ice` on dark), no grit and no grain.
- **Never under or behind text,** buttons, labels or form fields. A title stroke sits fully below the letters, descenders included, with clear space; a margin stroke lives in the free gap between sections and runs out past the screen edge.
- **At most one stroke per section.** Vary side and angle from section to section (left, right, curve, long). **Exception, the footer** (asked for by the client side, 2026-12-17): several loose strokes with grit, in brighter blue, each in a spot that never holds text: a long stroke from the right edge under the opening hours, a curved stroke under the social icons, a vertical stroke beside the "Seiten" links, a wavy stroke under the shorter "Training" list (desktop only).
- **No strokes** in sections with photos, the brick wall, or a dark or textured background (hero, sauna, photo tiles, Instagram, offers band, closing band). Strokes inside text cards (BGM tiles, tariff prices) are not used.
- **Classes:** `.bs-title` on a heading (stroke under the heading, from first to last letter, straight); `.brush--under` on one word (underline, now 0.36em below the word); a section with `data-bs="long-r | long-l | curve-r | curve-l"` gets one margin stroke in the gap above it (`.bs-rail` + `.bs.bs--long|curve.bs--margin-left|right`, added by site.js; skipped when the gap is under 40px); **never on phones**: below 768px these margin strokes are hidden on every page, the gaps are too small for them to breathe).
- **Responsive:** margin strokes scale with the section gap (48px phone, up to 144px desktop) and stay in it, so they can never reach text.
- **Yellow:** a `.bs--yellow` variant exists for the logo yellow but is not used; it needs sign-off, because this file has no yellow.
- **Check:** every page at 1440, 768 and 375px with the overlap probe (strokes measured against glyph boxes and controls): 0 overlaps, max one stroke per section.

**Where the shapes come from:** only from the Figma page "Brush Strokes" (link under References). Never draw, trace, generate or warp new strokes, and never use a font, emoji or CSS gradient to fake one. The strokes in use are exported as SVG to `assets/img/brush/`, cropped to the stroke, black fill, `preserveAspectRatio="none"`, so they can stretch to any word. To add another stroke: export it from Figma as SVG, crop the viewBox to the stroke, add it to that folder and to the tokens.

**How they are built:** each SVG is used as a CSS **mask** on a coloured box (`mask: var(--brush-bar-rough) center / 100% 100% no-repeat; background: var(--color-signal-blue)`). The shape comes from the file, the colour always from a colour token. Brush marks are pseudo-elements or empty `aria-hidden="true"` elements: screen readers never see them, and the text stays real, selectable text.

| Stroke (file) | Figma no. | Look | Used for |
|---|---|---|---|
| `bar-rough.svg` | 77 | wide bar, dry ragged ends | **highlight** behind a word (default) |
| `bar-smooth.svg` | 62 | full, even lozenge | the lower layer of a stacked highlight |
| `bar-dry.svg` | 73 | heavy stroke with a dry tail | **underline** under section titles (stretched thin), highlight variant for short words or numbers |
| `streak.svg` | 75 | thin, dry, streaky swipe | not used for underlines any more (too thin, read as a plain line) |
| `taper.svg` | 85 | stroke that thins out to one side | underline variant, swipe at an edge |
| `fan.svg` | 76 | several bristle lines fanning out | **loose stroke** in a band corner |
| `stack.svg` | 61 | three short bars stacked | loose stroke, next to a list or a number |
| `scribble.svg` | 74 | one looping scribble | loose stroke, at most once on the site |
| `zigzag.svg` | 40 | wavy zigzag line | loose stroke under a stat or a short label row |
| `vertical.svg` | 81 | tall vertical bar | loose stroke at the side of a tall photo |

**The three uses:**
1. **Highlight** (`<span class="brush">Wort</span>`): a thick stroke painted behind 1 to 3 words of a heading. Only on headings of 24px and larger, never on body text, labels, buttons or links. **A painted word gets room of its own:** padding inside the paint (about 0.1em top, 0.12em bottom, 0.22em left, 0.36em right, so the dry end runs out past the last letter) and about 0.14em of extra space above and below its line, so the stroke never touches the line above, the line below or a button. The stroke is tilted about -1.5°. On Paper and on photos: Signal-blue paint with **white** text (4.8:1, allowed because it is large text). On Dark slate, Graphite and Steel blue: `brush--ice`, Ice-blue paint with **Ink** text (9.3:1). Stacked (`brush--stack`): a second, lighter stroke (Ice blue, or white on Steel blue) peeks out below the first and is turned the other way (+1.5°), like two layers of paint. Use the stack for one-word headings such as "Kursplan", the plain highlight for a key word inside a longer heading. The stack is painted **bigger** than the word (about 1em of paint past the last letter), so every letter sits on the dense part of the stroke and never on its dry, light end; the top layer turns -3°, the lower one +2.5°.
2. **Underline** (`<span class="brush brush--under">Wort</span>`): **the standard mark for section titles** (h2: "Trainieren", "Kurse", "Kursplan", "30 Jahre", footer). A brush line under the key word, never paint behind it: the `bar-dry` stroke, medium weight (0.2em high, clearly a brush with dry, ragged ends, neither a thick bar nor a hairline), reaching a little past the word on both sides (about 0.12em left, 0.2em right), sitting just below the baseline (-0.14em) and turned -1°, with about 0.16em of space under the line so it never touches the next line. The text keeps its colour. Signal-blue fade on Paper, a brighter blue fade on dark surfaces and photos. The full highlight (use 1) is kept for the hero only.
3. **Loose strokes** (`<span class="brush-deco brush-deco--fan" aria-hidden="true">`): one to three strokes placed in the corner of a band, partly cut off by the band's edge, behind the content (`z-index` below the text). Tone on tone is preferred: Signal blue on Steel blue, Steel blue on Paper. They may be rotated freely, mirrored and stacked (two strokes crossing, as in the blue paintings), but never cover text, buttons, form fields or faces in photos. **Placement must look intended, never random:** each stroke is painted in from a **corner** (bottom right, top left), is cut off by both edges of that corner, and points into the band. With two strokes, they sit on **one diagonal** (bottom right large, top left smaller and lighter at 75% opacity), never in the middle of an edge. On the closing band: bottom right 500px at -20°, top left 320px at 160°; below 1024px only the bottom right one at 300px.
   The closing band ("1 Tag kostenlos und unverbindlich testen") has two buttons: "Probetraining vereinbaren" (primary, white on blue) and "Anrufen: 03496 212811" with a phone icon (secondary, outlined white, a `tel:` link). No WhatsApp button here; WhatsApp stays in the floating button. On phones both buttons stack at full width, Probetraining on top.
   The closing band has **no highlight** in its heading: only the loose strokes in the background carry the paint there.

**Rules:**
- **Colour:** only Fabrik blue, its tints and white. Never yellow, never the old sky or turquoise blues. No drop shadows, no blur: the texture comes from the stroke's own dry edges and from the grit below.
- **Grit (bold, noisy brushes, from the "Burnout Ink" reference):** every brush mark is a dry, bold stroke with noise in it, never a clean vector shape. Two layers of noise, both tokens, both generated in CSS (SVG `feTurbulence`), so no extra image files:
  - **Holes** (`--brush-grit`, `--brush-grit-strong`): a noise mask laid over the stroke shape (`mask-composite: intersect`) punches fine speckled holes into it, as where a dry brush skips. **Highlights and underlines use the fine grit** (about 2% of the paint missing, mostly near the edges), so the word on top stays fully readable. **Loose strokes use the strong grit** (about a quarter missing): sprayed, dusty, broken edges like the reference.
  - **Grain** (`--brush-noise`): a soft grey grain blended over the colour (`background-blend-mode: overlay`), so the paint itself looks sprayed and dusty, not printed flat.
  - Scale stays fine: grain and holes are pixel-sized specks (noise tiles 160 to 220px), never blotches. If the text on a highlight looks speckled or harder to read, the grit is too strong: lower it, never the contrast.
  - The grit never moves (no animated noise), and buttons, photos and surfaces get none.
- **Paint fade (gives the stroke body):** every brush mark is painted with a fade token, never with a flat colour. Two layers: a fade **along** the stroke (dark where the brush lands, lighter where it lifts) and a soft **sheen** across it (a little white at the top edge, a little shade at the bottom), so it reads as wet paint with depth. This is the one place a gradient is allowed; buttons stay flat.
  - `--brush-paint-signal` (highlight on Paper and photos): Fabrik blue pressed `#134A71` → Fabrik blue `#1A659A` → Fabrik blue light `#2C7FBA`. White text stays at 4.3:1 or more, so only on large text (24px+).
  - `--brush-paint-ice` (highlight on dark and Steel blue): Ice blue `#83BAE2` → Ice pale `#CDE1EE` → white. Ink text 8.6:1 and more.
  - `--brush-paint-under` (underline on dark surfaces, lower layer of an Ice stack): Blue light `#ACC8DD` → white.
  - `--brush-paint-deco` (loose strokes): Fabrik blue pressed → Fabrik blue → Ice blue.
- **How many:** at most **one highlight or underline per section** and about **three brush marks per page**, plus the loose strokes of the closing band. One word per heading, never two marks in one heading.
- **Where they work best:** the first heading a person reads in a section (hero, Kursplan, Kurse), big numbers (30 Jahre), and the closing band. Not in forms, tables, the Kursplan grid itself, the footer, navigation or legal pages.
- **Readability first:** text on a highlight must pass contrast (white on Signal blue at 24px+, Ink on Ice blue). If a highlight ever makes a word harder to read, use an underline instead.
- **Grid stays in charge:** headings stay flush left. When a highlight starts a line, the paint starts on the grid line and the word sits inside it, indented by the padding. Keep at least 24px between a highlight and the next button or text block.
- **No motion by default.** A paint "wipe" from left to right (clip-path, 400ms, `cubic-bezier(0.2, 0, 0, 1)`) is allowed for the hero highlight only, and is dropped with `prefers-reduced-motion`. **(proposed, not built)**
- **Brush photo mask (optional, proposed):** one portrait or team photo per page may be cut into a brush shape (`mask: var(--brush-bar-rough)`) instead of a chamfer, as in the "Writers first" reference. Never on the hero, never on more than one photo per page.

**Brick and brush together:** the white brick wall behind the page is the "wall", the brush marks are "paint on the wall". Keep the brick soft so the blue paint is the thing that stands out. A brush mark sits on Paper, a photo or a dark band; it is never placed on a brick patch that is stronger than the paper around it.

| Do | Don't |
|---|---|
| Paint behind one key word of a big heading | Highlight whole sentences, body text or buttons |
| Let the dry end of the stroke run out past the word | Squeeze the stroke into the exact word box like a background colour |
| Turn strokes slightly (-3° to +3° for highlights, any angle for loose strokes) | Turn a highlight so much that the text looks crooked |
| Stack two strokes in two blues | Stack three or more, or mix in yellow |
| Use the Figma strokes, stretched to fit | Draw new strokes, use a brush font or fake paint with CSS |
| Give every stroke fine grit and grain, so it looks dry and bold | Leave strokes as clean, flat vector shapes, or let the grit eat into the letters |
| Let loose strokes be bold and fast, cut off by the frame, like "Burnout Ink" | Copy the reference's orange, white paint on colour surfaces or its typefaces |

## Components
- **Buttons: only two.** Do not add more button styles.
  - **Primary:** Fabrik blue `#1A659A` fill, white `#FFFFFF` label 16px semibold, sentence case + 16px arrow, 45° cut bottom-right corner, height **48px** (large: 60px in heroes and the form's next step). White on Fabrik blue 6.2:1 (AA). **One primary per section**, the action that section exists for (Probetraining, Termin anfragen, Weiter). Same blue on every surface, light or dark.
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
| Primary button | Fabrik blue fill, white label, arrow | fill → `#165683`, arrow slides 4px right | fill `#134A71` | 2px outline 2px offset: Ink on light, Blue light on dark | Tag gray `#E3E8EC` fill, Muted text (5.2:1) | label "Wird gesendet …" | — |
| Secondary button | 2px outline, no fill | fill → outline colour, label inverts | — | 2px inner ring | as above | — | — |
| Accordion row | plus icon | light row tint (Ink 4%, on dark Paper 5%); title keeps its colour and position | — | 2px Steel-blue outline inset | — | open: title weight 500, plus turns into minus | — |
| Card | colour photo | photo scales 1.03 inside its frame, "+" → Ink | — | 2px Steel-blue outline around card | — | skeleton (below) | — |
| List row | diamond Steel blue | label → Steel blue | — | 2px Steel-blue outline | label Muted `#5C5B58`, `cursor:not-allowed` | — | — |
| Text input **(proposed)** | 1px `#8A8985` bottom border, DM Sans 16px | border → Ink | — | 2px Steel-blue bottom border + 2px Steel-blue left tick | dashed border, muted text | — | 2px `#B3261E` bottom border + icon + 16px message |
| Arrow pair | Dark slate squares | square → Fabrik blue | `#0E2D44` | 2px Blue light outline | 30% opacity, `cursor:not-allowed` | — | — |

All states are **(proposed)** except the defaults.

- **Empty state (proposed):** a cell with a 16px uppercase label ("NOCH KEINE KURSE"), one body sentence and one secondary button. No illustration.
- **Loading (proposed):** flat `#E6E5E1` skeleton blocks in the exact cell geometry, no shimmer gradient, a 1.2s opacity pulse 1 → 0.6. Images fade in at 250ms.

### Reviews section and live values

- **Layout:** heading row on top, **not sticky**, it scrolls with the page. Left: the title "Das sagen unsere Mitglieder" and one short lead sentence in muted body text. Right: the rating "4,7" large, stars, "160+ Google-Bewertungen", right aligned. Below it the review cards in **two rows of four**, all the same width. Card style: white, stars in Fabrik blue, quote, name and "Google-Bewertung · vor X Jahren", no avatar. Under the cards, centered, **two buttons**: "Alle Bewertungen auf Google" (secondary) and "Probetraining vereinbaren" (primary). Tablet: cards two per row. Phone: title, lead and rating stack left aligned, the cards become one swipe row, the two buttons stack full width.
- **Live values (for developers):** the rating and the review count are **not fixed text**. Every element marked `data-live="google-rating"` (shows "4,7") or `data-live="google-review-count"` (shows "160+" in the reviews block, "160" in the homepage hero) must be filled from the Google Places API (`rating`, `user_ratings_total`). Show the rating with one decimal and a German comma; show the count rounded down to the nearest ten, with "+" in the reviews block. The values in the HTML are only fallbacks for when the API is unavailable.

## Accessibility
- **Contrast (WCAG 2.2 AA, checked by calculation):** every text pair below passes; most pass AAA.

| Foreground | Background | Ratio | Allowed for |
|---|---|---|---|
| Ink `#14181B` | Paper `#F5F7F8` | 16.6:1 | all text |
| Muted `#56606A` | Paper | 6.0:1 | all secondary text |
| White `#FFFFFF` | Fabrik blue `#1A659A` | 6.2:1 | primary button labels, Kursplan day headers |
| White | Fabrik blue hover `#165683` / pressed `#134A71` | 7.8 / 9.4:1 | button states |
| Fabrik blue | Paper | 5.8:1 | links, small labels, diamonds, icons |
| White / Paper | Fabrik blue | 6.2 / 5.8:1 | closing band text |
| Fabrik blue | Blue tint `#E3ECF2` | 5.2:1 | selected rows, info / warning notes |
| Fabrik blue | Tag gray `#E3E8EC` | 5.0:1 | tags |
| Logo yellow `#EBE20B` | Fabrik blue | 4.6:1 | logo "Alte", printed Kursplan |
| Muted | Tag gray | 5.2:1 | disabled labels |
| Paper | Dark slate `#2A3035` | 12.4:1 | all text |
| Paper | Graphite `#3A4248` | 9.5:1 | all text |
| Secondary on dark `#C3CBD2` | Dark slate / Graphite | 8.1 / 6.2:1 | sub-labels and notes on dark |
| Blue light `#ACC8DD` | Dark slate / Graphite | 7.7 / 5.9:1 | links and icons on dark |
| Ice blue `#83BAE2` | Dark slate / Graphite | 6.4 / 4.9:1 | small marks, key figures on dark |
| Ink | Ice blue | 8.6:1 | text on an Ice-blue badge |
| Error `#B3261E` | Paper | 6.1:1 | error messages |
| Success `#2F7D4F` | Paper | 4.7:1 | success messages (with icon) |
| Fabrik blue | Dark slate | 2.1:1 ✗ | never as text on dark: use Ice blue or Blue light |
| Old sky blue `#0D81C7`, turquoise `#1F98BA`, old button blue `#0378BB` | any | — | retired: never use |

- **Text visibility rules:** no text smaller than 16px (body, labels, captions and legal notes alike), and never set on a photo without a solid chip or panel behind it. Inputs always keep a visible border (1px `#7D8790` at minimum, 3.4:1), the one place where a line is required.
- **Focus style:** 2px solid outline, 2px offset, square. Ink on Paper, Blue light `#ACC8DD` on Dark slate / Graphite / Fabrik blue. Never remove it.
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
| Use Fabrik blue as the one blue: button fill, links, bullets, active and selected states, closing band, brush marks, logo and Kursplan | Use blue for body text, geometric decorative shapes or any second filled button |
| Mark one key word per section with a blue brush stroke from the Figma library | Add brush marks to every heading, or use strokes that are not from the library |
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
- **Purple/blue gradients, glows and blobs** → flat paper, slate, graphite and the blue scale. No gradient on buttons either (the reference button's slight gradient is flattened to Fabrik blue). Never use the old sky blue `#0D81C7` or the turquoise anywhere.
- **Stock 3D or isometric illustrations** → real site photography or your own white line-art glyphs.
- **Emoji or filled icon sets** → Lucide at 1.5px stroke and Steel-blue diamonds.
- **Fade-up-on-scroll for every block** → grid-aligned wipes, used sparingly.
- **Gray body text on a gray background** → Ink or Muted on Paper only.
- **Handwritten or brush-script fonts for "playfulness"** → DM Sans stays the only typeface; the play comes from real brush strokes behind the type.
- **Neat CSS highlighter bars (`background: linear-gradient(...)` under text)** → a real dry-edged brush stroke used as a mask.

## Starter tokens
- `color.paper.50` `#F5F7F8` · `color.neutral.200` `#E3E8EC` · `color.neutral.300` `#CDD3D8` · `color.neutral.500` `#7D8790` · `color.neutral.600` `#56606A` · `color.neutral.800` `#3A4248` (Graphite) · `color.neutral.900` `#2A3035` (Dark slate) · `color.neutral.950` `#14181B` (Ink)
- `color.blue.100` `#E3ECF2` · `color.blue.200` `#ACC8DD` · `color.blue.300` `#83BAE2` (Ice) · `color.blue.600` `#1A659A` (**Fabrik blue**, the one blue; Signal, Steel and Mid are aliases of it) · `color.blue.650` `#165683` · `color.blue.750` `#134A71` · `color.blue.800` `#113F5F` · `color.blue.900` `#0E2D44`
- `color.brand.logo-blue` = `color.blue.600` `#1A659A` (logo recoloured to the one blue) · `color.brand.logo-yellow` `#EBE20B` (logo artwork and print only, never UI)
- `color.status.error` `#B3261E` · `color.status.success` `#2F7D4F` · warning/info use `color.blue.700` on `color.blue.100`
- `space.4` `space.8` `space.12` `space.16` `space.24` `space.32` `space.48` `space.64` `space.80` `space.96` `space.120`
- `font.family.sans`: "DM Sans", "Plus Jakarta Sans", system-ui, sans-serif (one family for all roles)
- `font.size.16` (minimum) `17` `20` `22` `24` `28` `34` `40` `56` `72` · `font.weight.400` `500`
- `display.xl` 72/76 500 -0.03em · `heading.1` 56/64 400 -0.025em · `heading.2` 56/64 400 -0.025em · `heading.3` 28/35 400 -0.015em · `heading.4` 24/30 500 -0.01em
- `body.17` 17/26 400 · `body.16` 16/23 400 · `label.16` 16/19 500 upper +0.04em
- `radius.0` = 0 (only value) · `border.line` = none (no visible lines) · `chamfer.sm` 32 · `chamfer.md` 64 · `chamfer.lg` 120
- `elevation.*`: none, intentionally
- `color.blue-grey` `#9EACB7` · `color.ink-soft` `#16181A` (primitives, Figma "Primitives / color/*")
- Header tokens (CSS `--header-*` = Figma "Tokens / header/*"): `bg` → blue-grey · `text` → ink-soft · `text-muted` → dark-slate · `text-hover` → ink · `indicator` → steel-blue · `focus` → ink · `cta-bg` → signal-blue · `cta-bg-hover` → signal-blue-hover · `cta-text` → white · `drop-bg` → paper · `drop-text` → ink · `drop-hover-bg` → tag-gray · `drop-current` → steel-blue
- `brush.bar-dry` `brush.bar-rough` `brush.bar-smooth` `brush.streak` `brush.taper` `brush.fan` `brush.scribble` `brush.stack` `brush.vertical` `brush.zigzag` (CSS: `--brush-*`, SVG masks in `assets/img/brush/`) · brush colours reuse `color.blue.600` (Signal), `color.blue.700` (Steel), `color.blue.300` (Ice)
- Brush paint: `brush.paint-signal` `brush.paint-ice` `brush.paint-under` `brush.paint-deco` (fades) · `brush.sheen` · grit: `brush.grit` (fine holes, highlights) `brush.grit-strong` (loose strokes) `brush.noise` (grain over the colour) · CSS: `--brush-paint-*`, `--brush-sheen`, `--brush-grit*`, `--brush-noise`

## Open questions
1. **Heading case:** the new font reference uses sentence-case headings, so headings switched from UPPERCASE to sentence case. Keep that, or go back to uppercase headings in DM Sans for a harder industrial look? *Suggested: sentence case (better readability for a 50+ audience), uppercase only for labels.*
2. **Warm neutrals:** paper and dark surfaces moved from warm grays to cool blue-grays. Keep the paper this cool (`#F5F7F8`), or allow a hint of warmth (`#F7F7F5`) so photos of the wooden studio interior feel less clinical? *Suggested: keep it cool, as asked; revisit after seeing real photos on it.*
3. **Line-art overlay glyph:** is there a brand mark to build it from? *Suggested: derive it from your own logo's geometry, using right angles only.*
4. **Dark mode:** only dark sections, or a full site-wide theme? *Suggested: dark sections only for the first release.*
5. **Brick strength:** the Kursplan poster shows a clearly visible grey-white brick wall; the site keeps it very soft. Make the brick stronger in one place (for example a brick band behind the Kursplan heading), or keep it soft everywhere so the blue paint stands out? *Suggested: keep it soft for now and judge after living with the brush marks.*
6. **Brush photo mask:** use it on one portrait (for example the Ernährungsberatung contact or the team photo on Über uns)? *Suggested: try it on the team photo only.*

- **Kurse, Krankenkassen-Zuschuss box (`.kk-box`):** from 1024px the dark box carries two brush strokes in its empty areas: a small Ice scribble in the top corner of the left cell, above "80 %" and right of the badge, and a Signal fan in the bottom-right corner, below the text. Both are measured clear of all text at 1024, 1280, 1440 and 1920. Below 1024px the strokes are hidden, because the stacked box has no free space.

- **Page heroes below 1024px (all `.hero` except Über uns):** the photo sits on top (4:3 on phones, 16:9 on tablets, focus at 50% 35% so faces stay in frame), with no dark wash over the people. Its lower 60% fades into solid dark slate (`--color-dark-slate`) through many eased steps, so no edge is visible; the photo grain fades out with it. Title, text and button sit on that solid dark slate block, which starts slightly inside the fade, like the "Offene Kurse" card. The Über uns hero keeps its own fade.

- **Alpha Cooling effect cards 01–04 on phones:** always two columns and two rows (01 left, 02 right, then 03 left, 04 right; the right column is offset downwards). Below 360px the cards make room for "Körpertemperatur" and "Heilungsprozesse" at 16px: the grid reaches to 6px from the screen edges, the gap is 6px and the inner padding is 8px. Words are never split. Only below 320px does the layout fall back to one column.

- **Alpha Cooling hero below 1024px:** same build as the page heroes. The photo sits on top (4:3 on phones, 16:9 from 600px), clear, with a long eased fade into dark slate and the grain fading out with it. Title, text and button sit on the dark slate. The key figures follow as their own black block (`--color-ink`) with room to breathe: the figure (36px) above its label. Up to 767px they form 2×2: 5 × 2 | 139 €, then 1. | "Für Mitglieder und Nicht-Mitglieder", with a hairline between the rows. From 768 to 1023px all four sit in one row.

- **Home hero from 1024px:** the title and the actions always sit at the bottom of the hero, 24px above the stats row, whatever the screen height (no empty gap above the stats). Action order on the right: the white outlined link "Mitgliedschaften und Preise ansehen" on top, then the blue "Kostenloses Probetraining vereinbaren" button with its note "* 1 Tag kostenlos …" below it.

- **Photo tiles (`.tiles`), desktop with hover (768px and up):** the "Mehr erfahren" button takes no space until hover, so every title sits at the same height at the bottom of its tile, with no empty gap where the button will appear. On hover the text and button open together and the title moves up. Touch screens and phones keep the button always visible. Every tile on the home page is a link with a button. The first tile is "Zirkeltraining & Gerätetraining" (no clipped hyphen) and links to the Kurse page.

- **Location map ("Damit du uns gut findest"):** a close-up image of the streets around the studio, not a zoomed-out district map. It is about 300 m across (Wilhelmstraße, Friedrichsplatz, Dessauer Straße, Friedrichstraße), made from OpenStreetMap street-level tiles and recoloured to the site palette: dark slate, blue grey and Blue tint, roads in Paper. The Fabrik blue pin sits on the studio, with a soft blue glow, above the OSM label "Gesundheitsstudio Alte Fabrik". It is self-hosted, with no map request on page load, and the OSM credit stays visible. On hover the image zooms to 108% and "In Google Maps öffnen" appears; a click opens Google Maps. Files: `map-koethen.jpg/.webp` (1000 × 640) and `@2x` (1700 × 1088).

- **Home hero button order on every screen size:** the white outlined "Mitgliedschaften und Preise ansehen" comes first and the blue "Kostenloses Probetraining vereinbaren" with its note "* 1 Tag kostenlos …" second. Phones stack them (white on top, blue below). Tablets put them side by side (white left, blue right). Desktop stacks them on the right.
