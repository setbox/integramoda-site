---
name: Integra Moda
description: Integração entre a Coleção Moda e o seu ERP, um produto Setbox.
colors:
  signal-green: "#3FA110"
  signal-green-night: "#6ECB3B"
  button-green: "#2A6E0B"
  button-green-night: "#2E7A0C"
  green-tint: "#EDF1EB"
  ink: "#1F2430"
  ink-secondary: "#5B6472"
  outline: "#87908A"
  divider: "#E2E6E0"
  surface: "#F5F7F4"
  light-grid: "#EEF1EC"
  paper: "#FFFFFF"
  night: "#12161C"
  night-grid: "#1E252E"
  night-surface: "#171C24"
  night-divider: "#2A313B"
  night-outline: "#69737F"
  night-ink: "#E8EBE6"
  night-ink-secondary: "#9BA3AE"
  night-lead: "#B7BEC7"
  footer: "#0E1116"
  success-tint: "#E7F3EC"
  success-ink: "#145F3B"
  success-dot: "#16794A"
  success-tint-night: "#12291F"
  success-ink-night: "#5ED196"
  success-dot-night: "#4FC285"
typography:
  display:
    fontFamily: "'Exo 2', sans-serif"
    fontSize: "72px"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.025em"
  page-title:
    fontFamily: "'Exo 2', sans-serif"
    fontSize: "58px"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "'Exo 2', sans-serif"
    fontSize: "44px"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "'Exo 2', sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  display-min:
    fontFamily: "'Exo 2', sans-serif"
    fontSize: "42px"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.025em"
  page-title-min:
    fontFamily: "'Exo 2', sans-serif"
    fontSize: "36px"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  headline-alt:
    fontFamily: "'Exo 2', sans-serif"
    fontSize: "46px"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  headline-alt-min:
    fontFamily: "'Exo 2', sans-serif"
    fontSize: "32px"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  headline-sm:
    fontFamily: "'Exo 2', sans-serif"
    fontSize: "38px"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  headline-min:
    fontFamily: "'Exo 2', sans-serif"
    fontSize: "30px"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title-lg:
    fontFamily: "'Exo 2', sans-serif"
    fontSize: "28px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title-md:
    fontFamily: "'Exo 2', sans-serif"
    fontSize: "24px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title-sm:
    fontFamily: "'Exo 2', sans-serif"
    fontSize: "20px"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Nunito, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Nunito, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
  body-sm:
    fontFamily: "Nunito, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
  body-lg:
    fontFamily: "Nunito, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.65
  lead-max:
    fontFamily: "Nunito, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: "Nunito, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.55
  meta:
    fontFamily: "Nunito, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.5
  micro:
    fontFamily: "Nunito, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 700
    lineHeight: 1.4
  caption:
    fontFamily: "Nunito, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.5
  code:
    fontFamily: "'IBM Plex Mono', ui-monospace, monospace"
    fontSize: "13px"
    fontWeight: 400
    fontFeature: "'tnum'"
  price:
    fontFamily: "'IBM Plex Mono', ui-monospace, monospace"
    fontSize: "40px"
    fontWeight: 600
    fontFeature: "'tnum'"
rounded:
  tick: "1px"
  bar: "2px"
  chip: "4px"
  control: "6px"
  card: "8px"
  pill: "9999px"
spacing:
  gutter: "24px"
  container: "1200px"
  card-padding: "28px"
  section: "104px"
  nav-height: "72px"
components:
  button-primary:
    backgroundColor: "{colors.button-green}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    padding: "0 22px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
  button-primary-night:
    backgroundColor: "{colors.button-green-night}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    height: "48px"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 22px"
    height: "48px"
  button-secondary-night:
    backgroundColor: "{colors.night}"
    textColor: "{colors.night-ink}"
    rounded: "{rounded.control}"
    height: "48px"
  card:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-padding}"
  card-night:
    backgroundColor: "{colors.night-surface}"
    textColor: "{colors.night-ink}"
    rounded: "{rounded.card}"
  badge-success:
    backgroundColor: "{colors.success-tint}"
    textColor: "{colors.success-ink}"
    rounded: "{rounded.pill}"
    padding: "3px 10px"
  badge-success-night:
    backgroundColor: "{colors.success-tint-night}"
    textColor: "{colors.success-ink-night}"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
---

# Design System: Integra Moda

## Overview

**Creative North Star: "A Ficha Técnica"**

The site is drawn like a production document from a fashion studio, built on the Planta stylebook. Dark covers on a fine 32px grid open every page like the cover of a technical drawing; inside, light paper carries the content, and the technical-sheet vocabulary does the ornament: mono labels that number each section, dimension lines with arrowheads, item codes beside every catalog row, a stamp ("carimbo") that signs the footer. Nothing is decoration for its own sake: each mark says where you are or what an item is.

The home hero shows the product instead of a screenshot: an interactive technical sheet (REF. 1007, vestido midi, with its BOM and the steps Aprovada, Convertida, No ERP, Código de volta) that flips between "Para o ERP" and "Do ERP". Its values are illustrative and say so.

Since 2026-12-04 this system replaced the previous Setbox-red look (Manrope, red accent, grafite hero with a 3D screenshot). Integra Moda stays an endorsed Setbox product: "Um produto Setbox" keeps the red Setbox lockup.

**Key Characteristics:**
- Dark grid covers, light paper content, one dark block per page at most besides the cover and footer.
- Green as signal, never as decoration: the dashed strip, progress bars, the recommended plan's top border, the current nav item.
- Exo 2 for headings, Nunito for reading, IBM Plex Mono for every code, number and label.
- Technical-sheet marks: section labels, dimension lines, item codes, the footer stamp.
- Flat: hairlines and tonal surfaces, no shadows.

## Colors

Graphite ink on white paper, a night palette for covers, and a green that marks only what matters.

### Primary
- **Signal Green** (signal-green): the dashed strip, progress bars, the recommended plan's top border, the current-page underline in the nav, highlight rules. At most one strong green per screen; never body text on white.
- **Signal Green Night** (signal-green-night): the same role on dark backgrounds, where Signal Green is too dim.
- **Button Green** (button-green): primary buttons and inline links on light backgrounds; hover goes to Ink.
- **Button Green Night** (button-green-night): primary buttons on dark backgrounds.
- **Green Tint** (green-tint): the recommended column in the comparison grid.

### Neutral
- **Ink** (ink): primary text, the graphite logo, button hover.
- **Ink Secondary** (ink-secondary): supporting text, table headers, ficha labels. The lightest text allowed on white.
- **Outline** (outline): secondary button border and the 40px rule after ficha labels. Never text.
- **Divider** (divider) and **Surface** (surface): card borders, table rows, light bands. **Light Grid** (light-grid) draws the optional 16px grid on light bands.
- **Paper** (paper): page and card background.
- **Night** (night), **Night Grid** (night-grid), **Night Surface** (night-surface), **Night Divider** (night-divider), **Night Outline** (night-outline): covers, dark blocks and their cards, dividers and outlines.
- **Night Ink**, **Night Ink Secondary**, **Night Lead**: text on dark, secondary text on dark, lead paragraphs on covers.
- **Footer** (footer): the footer background, one step darker than Night.

### Status
- **Success** badges: Success Ink on Success Tint with a Success Dot on light; Success Ink Night on Success Tint Night with Success Dot Night on dark. Used for "Disponível" and "Sucesso".

### Named Rules
**The One Green Rule.** One strong green per screen. If two green elements compete, one of them becomes Ink.

**The Night Floor Rule.** Text on Night never goes below Night Ink Secondary; text on white never below Ink Secondary.

## Typography

**Display Font:** Exo 2, weight 600 (with sans-serif)
**Body Font:** Nunito (with system-ui, sans-serif)
**Label/Mono Font:** IBM Plex Mono 400 and 600, tabular numbers

**Character:** Exo 2 brings a technical, slightly engineered voice to headings; Nunito keeps long Portuguese text soft and readable; Plex Mono is the drafting hand that writes codes, measures and prices. All three are self-hosted (`assets/fonts/`).

### Hierarchy
- **Display** (600, clamp 42px to 72px, line-height 1.02, -0.025em): the home hero headline.
- **Page title** (600, clamp 36px to 58px): the h1 of inner pages.
- **Headline** (600, clamp 30px to 44px, -0.02em, balanced): section headings.
- **Title** (600, 18px to 24px): card, plan and block headings.
- **Lead** (400, clamp 15px to 20px): cover subtitles, in Night Lead on dark.
- **Body** (400, 16px, line-height 1.65): paragraphs, filling the whole width of their column, with no cap (owner decision of 2026-12-11). Lists and table cells at 15px.
- **Caption** (400, 12px to 13px): figure captions, notes, footer text.
- **Code / label** (Plex Mono 400, 13px): ficha labels, item codes, dimension-line text, numbers in tables.
- **Price** (Plex Mono 600, 40px, tabular): plan prices.

### Named Rules
**The Mono Means Data Rule.** Plex Mono is for codes, numbers, measures and the ficha labels. Never for prose or buttons.

## Layout

A 1200px container with 24px side padding. Sections breathe at about 104px vertical padding on desktop and 64px on mobile. Every page opens with a dark grid cover under a 72px fixed header (the cover pads its top by the header height); the home cover holds text on the left and the interactive sheet on the right, inner covers hold the h1 with the page index (or the document stamp, on Privacidade) on the right.

Two-column layouts stack below 768px. The FAQ groups use a sticky group title on the left and questions on the right; Privacidade uses a sticky side index. Long catalog tables collapse into stacked rows on mobile. Every anchor target has `scroll-margin-top: 88px` so it lands under the header.

Every tappable element is at least 44px tall on mobile, buttons 48px.

## Elevation & Depth

Flat. Depth comes from the jump between night covers and white paper, from Surface bands and from 1px dividers. No shadows anywhere.

The header is the only layered element: a dark glass layer (Night at 35% with a 12px blur) and a white layer (white at 92%) cross-fade as the cover scrolls away. The layers skip the mid-grey band at the moment the text flips from Night Ink to Ink, so the links keep AA contrast during the whole transition.

### Named Rules
**The No-Shadow Rule.** No `box-shadow`. Emphasis is a border, a tint or a green rule, never a lift.

## Shapes

Two radii carry the system: 6px for controls (buttons, tabs), 8px for containers (cards, tables, stamps, the hero sheet). Badges are pills. Small marks use their own micro radii: 1px on the dashes of the green strip, 2px on progress bars, 4px on small code chips. Borders are 1px Divider (Night Divider on dark). Accent borders are 4px Signal Green: on top of the recommended plan card and on the left of the single highlight note per page.

## Components

### Buttons
- **Shape:** 6px radius, 48px tall (40px in the header).
- **Primary:** Button Green, white bold 16px text; hover Ink.
- **Primary on dark:** Button Green Night; hover Button Green.
- **Secondary:** white with an Outline border and Ink text; on dark, transparent with a Night Outline border and Night Ink text. Hover darkens the border to the text color.
- **Labels:** one label per behavior. "Falar com a equipe" goes to the contact section; a button that opens the mail client says "por e-mail"; plan buttons say "Quero o Essencial/Padrão/Avançado".

### Ficha label
A mono line (13px, Ink Secondary) followed by a 40px Outline rule, placed before a section heading and outside the `h2`, `aria-hidden`. Home: "Ficha 02 · Como funciona"; Integrações A.00 to A.08; FAQ B.00 to B.06; Privacidade C.00 to C.08.

### Item codes
One prefix per kind of object, identical on every page: E01-E16 (ERP to PLM items), S01-S13 (PLM to ERP items), T01-T03 (third parties), R01-R05 (routines), M1-M6 (moments), N1-N3 (notes), C01-C12 (ERP connectors), F1-F3 (steps of "Como funciona"). The pricing conditions carry no code, only their titles. Codes sit in Plex Mono, Button Green on light, and are `aria-hidden` when they only decorate a heading.

### Dimension line (cota)
A thin line with arrowhead terminals and mono text in the middle ("Coleção Moda → ERP"), used above sheets and tables to say what is being measured. Decorative and `aria-hidden`.

### Hero technical sheet
A Night Surface card with an 8px radius: header with REF and a success badge, three fact cells, a BOM table with mono quantities, and four step bars that turn Signal Green Night. Two tabs (`role="tab"`, arrow keys, Home/End) switch between "Para o ERP" and "Do ERP". Legend "Dados ilustrativos" underneath.

### Pricing
- **Plan cards:** "Tamanho P/M/G", Plex Mono prices, users and requests in a small definition grid, one button each. The recommended plan (Avançado, last) has the 4px green top border and the "Recomendado" seal.
- **Comparison grid:** every plan item in rows, P/M/G in columns with a check icon or a dash plus visually hidden "Incluído"/"Não incluído", grouped by direction, the G column tinted. The header row sticks under the nav while scrolling; on mobile the columns shrink and a legend "P = Essencial · M = Padrão · G = Avançado" sits above the table.
- **Condições:** four titled conditions in a card right after the grid, never small centered print.
- **Sob Medida:** a dark grid block with a secondary button.

### Catalog tables
Code (Plex Mono, Button Green), item (bold) and description columns, grouped by section with a Surface group row. On mobile each row stacks.

### Navigation
- **Header:** fixed, 72px, white logo on the dark glass over the cover, graphite logo on white after it; the logos cross-fade. A page whose first section is dark marks the nav with `data-nav-sobre-hero` and the cover with `data-nav-hero`; a page without it starts white.
- **Links:** 15px semibold Nunito; current page marked with a 2px Signal Green underline.
- **Mobile:** a 44px toggle opens a white panel with 48px rows and the CTA as a full-width button; it closes on link tap, Esc and click outside, and forces the white header while open.

### Footer and carimbo
Footer background, white logo, three link columns, and a four-cell stamp (Projeto, Documento, Integra, Responsável) in mono labels with Night Divider hairlines, then "Um produto Setbox" and the legal line.

## Do's and Don'ts

### Do:
- **Do** open every page with the dark grid cover and close it with the carimbo.
- **Do** number sections with ficha labels and give catalog items their codes.
- **Do** keep one strong green per screen and use it to point, not to decorate.
- **Do** write codes, numbers and prices in Plex Mono with tabular figures.
- **Do** keep AA contrast in every header state and 44px touch targets on mobile.

### Don't:
- **Don't** add shadows or lifted hover states.
- **Don't** put an uppercase kicker above a heading; the ficha label is the only line above it.
- **Don't** use Signal Green or Outline for text on white.
- **Don't** reintroduce the red accent or Manrope; red belongs only to the Setbox lockup and the icons.
- **Don't** use Unicode glyphs (→, ✓) as icons; draw them as inline SVG.
