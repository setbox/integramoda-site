# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development

No build step. Open `index.html` directly in a browser or serve with any static server:

```bash
npx serve .
# or
python3 -m http.server 8080
```

Each page is self-contained: plain HTML with its CSS in one inline `<style>` and its script inline at the end. No CSS framework, no npm install. Fonts are self-hosted in `assets/fonts/` (Exo 2, Nunito, IBM Plex Mono, woff2) and declared with `@font-face` on every page.

Since the 2026-12-04 redesign the pages no longer use Tailwind. Before it, the owner decided (also 2026-12-04) to keep Tailwind on the CDN rather than compile it, because a build step means any class added without a rebuild ships unstyled. The same reasoning still holds: do not introduce a build step unless asked.

## Architecture

Single-page static marketing site for **Integra Moda** (PLM↔ERP integration platform by Setbox).

- `index.html` — home, structured as sequential sections; `integracoes.html`, `faq.html` and `privacidade.html` (privacy policy, LGPD) are the other pages
- `integracao-colecao-moda.html` - hub page for people looking for the Coleção Moda integration, linking the 12 ERP pages
- `integracao-<erp>.html` - one page per ERP in the home table (owner decision of 2026-12-11: all 12, each with its own content, never the same text with the name swapped)
- `colecao-de-moda.html` - organic guide on "coleção de moda"
- `home/index.html` - redirect from the old site's `/home`
- `sitemap.xml`, `robots.txt`, `llms.txt`, `llms-full.txt` - search engine and AI files. A new page goes into `sitemap.xml` and `llms.txt`; any change to public text, prices or the ERP list is repeated in `llms.txt` and `llms-full.txt`
- `assets/` — brand assets, partner and product logos (PNG/SVG)
- `assets/brand/` — brand source and generators (`gen_svg.py`, `gen_icons.py`), see `assets/brand/README.md`
- `PRODUCT.md` — product truth for design work (users, purpose, positioning, constraints). Public repo: only facts already published on the site go there
- `DESIGN.md` — the site's design system ("Planta + ficha técnica"), with tokens in the frontmatter; `.impeccable/design.json` is its sidecar (tonal ramps, component snippets). Regenerate both with `/impeccable document` when the visual system changes
- `assets/fonts/` — self-hosted woff2 (`exo2.woff2`, `nunito.woff2`, `plex-mono-400.woff2`, `plex-mono-600.woff2`), same files as the Planta stylebook
- `assets/screenshots/` — product screenshots, served as WebP
- `.impeccable/config.json` — design detector ignores, each with its reason

Home section order: hero (with the interactive technical sheet), Como funciona (with "o que vai e o que volta" and the implantação steps), Depois de pronta (`#operacao`), ERPs (`#erps`), Preços (`#precos`), Contato (`#contato`). The order sells the business outcome before observability: monitoring answers an objection the buyer only has after understanding what is integrated.

## Asset Placement Rules

Where a file lives is decided by **who asks for it**, not by what it is.

**Root is reserved** for files a browser or OS fetches at a fixed path without reading the HTML:

| File | Who asks for it |
|---|---|
| `favicon.ico` | Browser requests `/favicon.ico` blindly — feeds, error pages, tab before HTML parses |
| `apple-touch-icon.png` | iOS probes `/apple-touch-icon.png` at root when it finds no `<link>` |
| `browserconfig.xml` | Legacy Edge/IE requests `/browserconfig.xml` at root by default |
| `site.webmanifest` | Must be same-origin; root by convention |
| `og-image.png` | Stays at root because the URL is already in shared links — moving it breaks the preview on re-scrape. Generated from `assets/brand/og-image.html` by `python3 assets/brand/gen_og.py`; never edit the PNG by hand |

**Everything else goes under `assets/`**, because it is reached through a declared path:

- `assets/favicon/` — PNG favicons, android-chrome icons, maskable icon, mstile
- `assets/` — brand SVG/PNG (`icon.svg`, `logo-simbolo*`, `logo-horizontal*`, `safari-pinned-tab.svg`, `setbox-lockup-escuro.svg`), partner logos
- `assets/brand/` — brand source and generators, not served
- `assets/screenshots/` — product screenshots
- `assets/fonts/` — self-hosted woff2 fonts

Rules to keep:

- Never duplicate an icon in two places. One file, one path, referenced from wherever it is needed. This repo already shipped a broken manifest once by keeping copies in both root and `assets/favicon/`.
- Icons are **generated, never hand-edited**: run `python3 assets/brand/gen_icons.py`. Editing a PNG by hand is lost on the next run.
- Moving an icon means updating three places: the `<head>` of every page, `site.webmanifest` and `browserconfig.xml`.
- Adding a page means copying the full `<head>` icon block from an existing page — the block is identical across every page.
- After touching any path, serve locally and confirm every reference returns 200.

## Design System

Since 2026-12-04 the site follows the redesign **"Planta + ficha técnica"**, approved by the owner: the visual base of the Planta stylebook (`~/workspace/setbox/produtos/planta/planta-stylebook/`) plus technical-sheet details. It replaced the previous Setbox-red system (Manrope, red `#AF0914`/`#FB0D1C` accent, grafite hero with a 3D screenshot). Full system in `DESIGN.md`; the rules below are the ones most often broken.

**Color tokens in use:**

| Token | Value | Use |
|---|---|---|
| green | `#3FA110` | Detail only: dashed strip, progress bars, highlight border, current nav item underline. At most one strong green per screen. Never text on white |
| button | `#2A6E0B` | Primary button and links (`#2E7A0C` on dark); hover `#1F2430` |
| text | `#1F2430` | Primary text, graphite logo |
| secondary | `#5B6472` | Secondary text, ficha labels |
| outline | `#87908A` | Secondary button outline, ficha label rule. Not for text |
| surface / divider | `#F5F7F4` / `#E2E6E0` | Light bands, card borders |
| night | `#12161C` (grid `#1E252E`), `#171C24`, `#2A313B`, `#69737F` | Dark covers and blocks, their surface, divider and outline |
| night text | `#E8EBE6`, `#9BA3AE`, lead `#B7BEC7` | Text on dark |
| footer | `#0E1116` | Footer background |
| success | `#E7F3EC`/`#145F3B` dot `#16794A`; dark `#12291F`/`#5ED196` dot `#4FC285` | "Disponível"/"Sucesso" badges |

**Typography:** Exo 2 600 for headings (letter-spacing -0.02em, balanced wrapping), Nunito for text, IBM Plex Mono with tabular numbers for codes, numbers and ficha labels. Running text capped at about 62ch.

**Form:** card radius 8, button radius 6, no shadows, no uppercase kicker above headings. Dark covers use the 32px night grid (`.grade-noite`); light bands may use the 16px light grid. The dashed green strip (168px) appears once per page.

**Ficha técnica details:** a mono label with a 40px rule before each section heading (`.fl2`, `aria-hidden`, outside the `h2`): home "Ficha 02 · Como funciona", Integrações A.00-A.08, FAQ B.00-B.06, Privacidade C.00-C.08, Guia D.00-D.10, Integração com a Coleção Moda G.00-G.07; the ERP pages use the connector code instead (C01-C12) (the two numbering styles are as approved; do not unify without asking). Dimension lines (`.cota`), item codes and the footer carimbo with 4 cells (Projeto, Documento, Integra, Responsável).

**Codes: one prefix per kind of object, the same on every page** (owner decision of 2026-12-04, after the critique found E1 meaning a step and E01 an item, C1 a condition and C01 a connector): E01-E16 items from the ERP to the PLM, S01-S13 items from the PLM to the ERP, T01-T03 third-party integrations, R01-R05 routines, M1-M6 moments, N1-N3 notes, C01-C12 ERP connectors, F1-F3 the steps of "Como funciona". The four pricing conditions carry no code, only their titles (owner decision of 2026-12-07). Ficha labels (A./B./C.) number page sections, not objects. A new kind of object gets its own prefix; never reuse one.

**Logo:** neutral, one color. `assets/logo-horizontal-branco.svg` on dark (nav over the cover, footer), `assets/logo-horizontal-grafite.svg` on light. Both are generated by `assets/brand/gen_svg.py`. Icons (favicons, android, apple-touch, mstile) are the white symbol on night `#12161C`, also the theme color in the manifest, `browserconfig.xml` and the `<head>` metas. The red lockup remains for material outside the site; "Um produto Setbox" keeps the red Setbox lockup.

**Header:** same behavior as the Planta site. Fixed, with a dark glass layer and a white layer driven by `--nav-p`, `--nav-t`, `--nav-fg`. A page whose first section is a dark cover marks the nav with `data-nav-sobre-hero` and the cover with `data-nav-hero`: the header starts as dark glass with the white logo and fades to white with the graphite logo over the last 160px of the cover. A page without the attribute starts white. The text flips color in one step at the middle of the fade, and the layers jump across the mid-grey band at that moment, so the links keep AA contrast during the whole transition (the Planta original drops to about 1.2:1 there). Only the logos cross-fade; text color and the two layers have no CSS transition, because animating them reopened a 150ms dip below AA at the flip. Opening the mobile menu forces white. The menu panel is light, closes on link tap, Esc and click outside; the toggle is 44x44 and below 768px the "Falar com a equipe" CTA moves into the panel. Nav markup, footer markup and the nav script are identical on every page; change them on all pages together. The same goes for the floating WhatsApp button (`.wpp`, bottom right, chosen by the owner on 2026-12-07: a 56px white circle (52px on mobile) with a `#E2E6E0` border and the WhatsApp glyph in button green `#2A6E0B`, no text, `aria-label="Falar pelo WhatsApp"`; `wa.me` with a pre-filled "Vim pelo site da Integra Moda" message), placed right after the footer.

Nav links: Como funciona, Integrações, Preços, FAQ, then Entrar and the CTA. ERPs is not in the nav: it is a section of the home, reached from the footer. Footer columns: Produto, Clientes (Entrar na plataforma, Suporte), Empresa (Setbox, Contato, Política de privacidade). No link to a page that does not exist (no `href="#"`).

**Accessibility floor:** a "Pular para o conteúdo" link first in `<body>` pointing at `<main id="conteudo">` on every page; on the long pages (Integrações, FAQ) a floating "Índice" link below 768px, bottom left, returns to `#indice`. WCAG AA contrast for every text, tap targets of at least 44px on mobile (inline text links exempt), visible focus (`2px solid #3FA110`), every `<img>` with `width`/`height`, `loading="lazy"` below the fold. Icons, arrows and checks are inline SVG, never `→`/`✓` glyphs; marks in tables carry visually hidden text ("Incluído"/"Não incluído").

## Content Conventions

- Language: Brazilian Portuguese
- Public text says "atendemos o ERP X", never "conector": customers do not know the word (owner decision of 2026-12-11)
- Before changing any public text, read `~/obsidian/setbox/produtos/integramoda/decisoes-de-discurso-comercial.md`, `glossario-e-fronteiras.md` and `modelo-de-precos-por-plano.md`.
- Plan prices may be published (owner decision of 2026-12-03): the three plans (Essencial, Padrão, Avançado) appear side by side in `index.html#precos`, because the decoy effect only works with all three visible, and the setup the old rule protected no longer exists. Keep the values in sync between `index.html#precos` and the Comercial section of `faq.html`. Since 2026-12-11 the prices also appear in the JSON-LD of `index.html`, in `integracao-colecao-moda.html`, in the data box of every `integracao-<erp>.html` (starting price), in the home meta description and in `llms.txt`/`llms-full.txt`.
- Still never publish hours, hourly rate, hour-based quotes or field-level mapping detail. Sob Medida goes out as scope and value, never as hours times rate.
- Never use em dash (—). Use hyphen (-) or comma instead.
- The PLM is feminine: "a Coleção Moda", "à/da/na Coleção Moda", as in the home hero. Never "o Coleção Moda"
- One CTA label per behavior: "Falar com a equipe" leads to `#contato` (inner pages: `index.html#contato`), where e-mail and WhatsApp are both visible; a button that opens the mail client says "por e-mail" in its label. Contract conditions (24 months, separate Coleção Moda token, request rule) live in the "Condições" block right under the plans, never in small centered print. Plan and Sob Medida buttons stay `mailto:contato@setbox.com.br` with a subject, and the WhatsApp line under the plans is the fallback for visitors without a mail client
- Pricing on the home: three "Tamanho P/M/G" cards (Avançado last, green top border, "Recomendado"), then the grid "O que cada tamanho inclui" with every plan item and, as its last group, users and requests per plan (included, monthly limit, the 20% notice-only ceiling and the overage rule), then the line "Nos três planos: contrato mínimo de 24 meses e token da Coleção Moda contratado à parte", the "Condições" block with four titled conditions, the WhatsApp line and the dark Sob Medida block. Never drop a plan item or a capability promise
- The hero technical sheet uses "Dados ilustrativos": its values are examples, not client data
