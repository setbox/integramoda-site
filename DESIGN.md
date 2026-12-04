---
name: Integra Moda
description: Integração entre a Coleção Moda e o seu ERP, um produto Setbox.
colors:
  setbox-red: "#AF0914"
  setbox-red-deep: "#8C0710"
  signal-red: "#FB0D1C"
  hero-red: "#E10C19"
  blush-tint: "#FEE7E8"
  blush-line: "#FEC3C6"
  dark-blush: "#FF8A91"
  success-green: "#16794A"
  success-tint: "#E3F4EA"
  graphite: "#111111"
  paper: "#FAFAFA"
  surface: "#FFFFFF"
  quiet-surface: "#F7F7F7"
  ink-secondary: "#555555"
  ink-muted: "#666666"
  ink-on-dark: "#A8A8A8"
  hairline: "#E5E5E5"
  hairline-soft: "#F0F0F0"
  control-border: "#D4D4D4"
typography:
  display:
    fontFamily: "Manrope, system-ui, -apple-system, sans-serif"
    fontSize: "50px"
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Manrope, system-ui, -apple-system, sans-serif"
    fontSize: "38px"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  display-sm:
    fontFamily: "Manrope, system-ui, -apple-system, sans-serif"
    fontSize: "38px"
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  page-title:
    fontFamily: "Manrope, system-ui, -apple-system, sans-serif"
    fontSize: "48px"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  headline-sm:
    fontFamily: "Manrope, system-ui, -apple-system, sans-serif"
    fontSize: "26px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  price:
    fontFamily: "Manrope, system-ui, -apple-system, sans-serif"
    fontSize: "40px"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title-lg:
    fontFamily: "Manrope, system-ui, -apple-system, sans-serif"
    fontSize: "20px"
    fontWeight: 700
    lineHeight: 1.3
  title:
    fontFamily: "Manrope, system-ui, -apple-system, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.4
  body-lg:
    fontFamily: "Manrope, system-ui, -apple-system, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.7
  body:
    fontFamily: "Manrope, system-ui, -apple-system, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.8
  body-sm:
    fontFamily: "Manrope, system-ui, -apple-system, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.6
  caption:
    fontFamily: "Manrope, system-ui, -apple-system, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.6
  meta:
    fontFamily: "Manrope, system-ui, -apple-system, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Manrope, system-ui, -apple-system, sans-serif"
    fontSize: "11px"
    fontWeight: 600
    letterSpacing: "0.025em"
rounded:
  control: "6px"
  card: "12px"
  pill: "9999px"
spacing:
  gutter-mobile: "16px"
  gutter: "32px"
  card-gap: "20px"
  card-padding: "28px"
  section-mobile: "64px"
  section: "96px"
components:
  button-primary:
    backgroundColor: "{colors.setbox-red}"
    textColor: "{colors.surface}"
    rounded: "{rounded.control}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.setbox-red-deep}"
  button-hero:
    backgroundColor: "{colors.hero-red}"
    textColor: "{colors.surface}"
    rounded: "{rounded.control}"
    padding: "12px 24px"
  button-hero-hover:
    backgroundColor: "{colors.setbox-red}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.graphite}"
    rounded: "{rounded.control}"
    padding: "12px 16px"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-padding}"
  badge-success:
    backgroundColor: "{colors.success-tint}"
    textColor: "{colors.success-green}"
    rounded: "{rounded.pill}"
    padding: "2px 8px"
  badge-failure:
    backgroundColor: "{colors.blush-tint}"
    textColor: "{colors.setbox-red}"
    rounded: "{rounded.pill}"
    padding: "2px 8px"
---

# Design System: Integra Moda

## Overview

**Creative North Star: "A Ficha Técnica"**

The site reads like a well-made production document: everything measured, aligned and labeled, with nothing added for decoration. A technical sheet earns trust by being exact, and so does this page. Hierarchy comes from type weight, size and generous space; surfaces are flat, separated by hairlines; the Setbox red marks only what the reader should act on or notice.

The palette is light paper and graphite, with one dark moment at each end of the home: the graphite hero, where the product screenshot sits tilted in perspective, and the graphite footer. Between them the page stays calm and bright, alternating paper (`#FAFAFA`) and quiet surface (`#F7F7F7`) bands so long content keeps its rhythm without heavy dividers.

The visual identity follows the Setbox brand: Integra Moda is an endorsed Setbox product, and "Um produto Setbox" with the Setbox lockup closes the hero and the footer.

**Key Characteristics:**
- Flat surfaces, hairline borders, no shadows anywhere.
- One accent: Setbox red, used on calls to action, list markers, section labels and links.
- Manrope throughout, extra bold and tightly tracked for headlines, regular for reading.
- Real product evidence (screenshots of the app) instead of illustration.
- Wide container, narrow measure: content sits in a 1024px column, running text stays near 62 characters per line.

## Colors

Paper and graphite carry the page; Setbox red carries intent.

### Primary
- **Setbox Red** (setbox-red): calls to action, list markers (check and arrow icons), section labels, inline links and the active nav item. The only color that means "act here".
- **Setbox Red Deep** (setbox-red-deep): hover state of red buttons.
- **Hero Red** (hero-red): the call to action on the graphite hero and on dark blocks, where Setbox Red reads too dim; its hover drops to Setbox Red.
- **Signal Red** (signal-red): the logo, small icons and the hover border of cards. Bright enough to signal, too bright for text or button fills.

### Secondary
- **Blush Tint** (blush-tint) and **Blush Line** (blush-line): the background and border of red badges ("Falha", "Base") and of rare callout rules.
- **Dark Blush** (dark-blush): section label and icon color on graphite blocks, where Setbox Red would fail contrast.
- **Success Green** on **Success Tint**: the "Disponível" and "Sucesso" badges.

### Neutral
- **Graphite** (graphite): primary text, the home hero, the footer, the "Recomendado" plan border and the Sob Medida block.
- **Paper** (paper): page background.
- **Surface** (surface): cards and plan cards, sitting on paper or quiet surface.
- **Quiet Surface** (quiet-surface): alternating section bands ("Como funciona", contact).
- **Ink Secondary** (ink-secondary): body copy and supporting paragraphs.
- **Ink Muted** (ink-muted): captions, table headers, small notes. The lightest text allowed on a light background.
- **Ink on Dark** (ink-on-dark): body copy on the graphite hero and footer links.
- **Hairline** (hairline) and **Hairline Soft** (hairline-soft): section dividers, card borders, rows inside cards.
- **Control Border** (control-border): outline of secondary buttons.

### Named Rules
**The One Voice Rule.** Setbox red is the only accent. Never introduce a second hue for emphasis; status colors appear only inside badges.

**The Muted Floor Rule.** On paper or white, no text lighter than Ink Muted (`#666666`). `#888888` fails AA there and is allowed only on the graphite footer.

## Typography

**Display Font:** Manrope (with system-ui, -apple-system, sans-serif)
**Body Font:** Manrope (same stack)

**Character:** A single geometric sans doing every job. Extra bold with negative tracking it feels assertive and modern at headline size; at regular weight it stays open and easy for long Portuguese paragraphs. Weights 400 to 800 are loaded.

### Hierarchy
Sizes step up at breakpoints in pairs (mobile, then `sm`/`md`). The frontmatter holds the anchor of each role; the ranges below are the responsive steps in use.

- **Display** (800, 38px mobile, 44px `sm`, 50px `md`, line-height 1.08, tracking -0.03em): the home hero headline only.
- **Page title** (800, 32px, 40px, 48px): the h1 of inner pages.
- **Headline** (700, 28/30px mobile to 38/42px desktop, line-height 1.15, tight tracking): full-width section headings, centered.
- **Headline small** (700, 22px to 32px, line-height 1.2 to 1.25): two-column section headings and inner-page h2.
- **Price** (800, 40px, tight tracking): plan prices, followed by a muted "/mês".
- **Title large** (700, 20px to 28px): plan names and the Sob Medida heading.
- **Title** (600, 15px): card and block headings.
- **Body large** (400, 16px to 17px, line-height 1.7): intro paragraphs under a heading.
- **Body** (400, 15px, line-height 1.8): paragraphs, capped near 62ch.
- **Body small** (400, 14px, line-height 1.5 to 1.6): lists, cards, conditions.
- **Caption** (400, 13px): figure captions, notes, table cells.
- **Meta** (400 to 600, 12px): footer, catalog cross-references.
- **Label** (600, 11px, uppercase, slight tracking): section labels above headings, in Setbox red on light backgrounds and Dark Blush on graphite.

Headings use balanced wrapping and paragraphs use `text-wrap: pretty`, so no line ends with a lone word.

### Named Rules
**The Measure Rule.** Running text never spans the full container: keep it near 62ch even when the column is wider.

## Layout

A single centered column of 1024px (`max-w-5xl`) with a 16px gutter on mobile and 32px from tablet up. Sections stack vertically with 64px of padding on mobile and 96px on desktop, separated by a hairline and sometimes by alternating Quiet Surface bands.

Feature sections use two columns with a 64px gap from 768px up (text beside a screenshot) and stack below it. Card groups use a three-column grid with a 20px gap from 640px or 1024px up. Pricing uses three equal columns from 1024px, with the recommended plan last.

The home hero fills the first screen on desktop (`100svh`): text on the left, the app screenshot on the right in 3D perspective (`rotateY(-16deg) rotateX(6deg) rotateZ(-2deg)`), 230% of its column wide and bleeding off the right and bottom edges. Below 1024px the screenshot stacks under the text, flat.

Inner pages open with a centered intro band on Quiet Surface, followed by an in-page index: sticky under the main nav on integracoes.html (one horizontally scrolling row on mobile, with the current section marked in Setbox red), static on faq.html.

Every tappable element is at least 44px tall on mobile, including footer links, in-page index links and the contact strip.

## Elevation & Depth

Flat by doctrine. Depth comes from tonal bands (paper, quiet surface, white cards, graphite blocks) and 1px hairlines, never from shadows. The only dimensional moment is the hero screenshot's perspective tilt, which reads as an object, not as elevation.

### Named Rules
**The No-Shadow Rule.** No `box-shadow` anywhere. Hover on cards changes the border to Signal Red; it never lifts the card.

## Shapes

Two radii only: 6px for every control (buttons, the "Recomendado" tag) and 12px for every container (cards, plan cards, screenshot frames, dark blocks). Badges are full pills. Borders are 1px hairlines; the recommended plan alone gets a 2px graphite border.

## Components

### Buttons
- **Shape:** gently rounded (6px).
- **Primary:** Setbox Red fill, white semibold 14px text, 12px by 24px padding. Hover deepens to Setbox Red Deep.
- **Hero / dark block:** Hero Red fill on graphite; hover drops to Setbox Red. On the Sob Medida block the button is an outline (white at 40%) so it does not compete with the recommended plan.
- **Secondary:** white fill, Control Border outline, graphite text; hover turns the border graphite.
- **Text link CTA:** "Ver como funciona" style, no fill, medium weight, at least 44px tall.

### Cards / Containers
- **Corner Style:** 12px.
- **Background:** white on paper or quiet surface.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** 1px Hairline. The Signal Red hover border belongs only to cards that hold an action (plan cards); informational cards stay still.
- **Internal Padding:** 24px mobile, 28px desktop. Rows inside a card are divided by Hairline Soft.
- **Step icon tile:** a 28px tile with 6px radius leads each "Como funciona" step: the Coleção Moda logo, the Integra Moda icon, and a graphite tile with "ERP" in white for the third actor.

### Pricing
- **Plan cards:** three equal columns from 1024px, the recommended plan last with a 2px graphite border and a "Recomendado" tag.
- **Mobile summary:** below 1024px a compact table above the cards compares the three plans side by side (monthly price, users, requests, direction), so the comparison survives the stacked layout.
- **Conditions block:** a white card right under the plans, left-aligned 14px text in two columns, listing the contract term, the separate Coleção Moda token, the request limit with a worked example, and additional users. Commitments are never left in small centered print.

### Calls to action
- One label per behavior. "Falar com a equipe" leads to the home contact section (`#contato`). A button that opens the mail client says so: "Falar com a equipe por e-mail", "Avaliar o meu cenário por e-mail". Plan buttons stay "Quero o [plano]".
- Arrows inside buttons and links are inline SVG, never the "→" character.

### Badges
- **Style:** full pill, 11px semibold, 2px by 8px padding.
- **Variants:** Success Green on Success Tint ("Disponível", "Sucesso"), Setbox Red on Blush Tint ("Falha"), blue on light blue ("Em breve"), muted on light gray ("Fluxo").

### Lists
- **Markers:** inline 16px SVG icons in Setbox red, 2px stroke: a check for included items, an arrow for steps and options, a plus for Sob Medida extras. Never Unicode glyphs.

### Navigation
- **Inner pages:** sticky light bar (56px), logo left, links at 14px, "Entrar" muted, red CTA right; active page link in Setbox red.
- **Home:** fixed bar, glass over the graphite hero (graphite at 35% with backdrop blur, white text), fading to solid Paper with graphite text as the hero scrolls out.
- **Mobile:** links collapse into a 44px hamburger that opens a stacked menu; tapping a link or pressing Esc closes it. On the home, an open menu forces the solid bar.

### Product Screenshot Frame
The signature component: a 12px-radius frame with a light browser chrome strip (three gray dots and the app address), holding a real app screenshot. On the hero it tilts in perspective; elsewhere it sits flat beside text, with a short caption below.

On the desktop hero a second, flat frame sits in front of the tilted workflow list: the execution of a real piece (REF-1007, vestido midi em viscose, Alto Verão 2027), framed by a 6px graphite border that separates it from the white screenshot behind without a shadow. It puts the fashion piece, not the log list, at the front of the first screen.

## Do's and Don'ts

### Do:
- **Do** keep Setbox red as the single accent, on actions, markers, labels and links.
- **Do** separate surfaces with 1px hairlines and tonal bands instead of shadows.
- **Do** use 6px radius on controls and 12px on containers, nothing in between.
- **Do** cap running text near 62ch and keep secondary text at `#666666` or darker on light backgrounds.
- **Do** show the real product (app screenshots) rather than illustrations or stock imagery.
- **Do** give every image explicit width and height, and lazy-load anything below the fold.

### Don't:
- **Don't** add shadows, glows or lifted hover states.
- **Don't** use Signal Red for small text or as a button fill.
- **Don't** use Unicode glyphs (→, ✓) as list markers or icons.
- **Don't** use `#888888` or lighter for text on paper or white.
- **Don't** introduce a second typeface or a second accent color.
