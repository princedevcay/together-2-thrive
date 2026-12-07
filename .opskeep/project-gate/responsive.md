# Together 2 Thrive — Responsive & Low-Bandwidth Specification

## Mobile-First Baseline (`PG-007`)
All layouts are authored mobile-first starting at `360px` viewport width and progressively enhanced upward. Mobile receives **full content parity** — no essential symptom guidance, programme details, or event proof is hidden on phones.

## Breakpoints
| Token | Min-width | Layout Behaviour |
| --- | --- | --- |
| `base` | `360px` | Single-column flow, `16px–20px` side padding, stacked buttons (`width: 100%` for primary CTAs on narrow screens), hamburger nav drawer. |
| `sm` | `640px` | Side-by-side hero CTAs, 2-column photo gallery grid, horizontal scrollable pill tabs. |
| `md` | `768px` | 2-column asymmetric content grids (Symptoms/Empathy block, Programme tab panel, Footer columns); sticky mobile help bar hides since header CTA is prominent. |
| `lg` | `1024px` | Full inline desktop navigation bar (`Home`, `About`, `Programme`, `Events`, `Support Us`, `Contact` + `Get Help` pill); photo-to-cream horizontal hero fade; 3-column gallery and card grids. |
| `xl` | `1200px` | Content container caps at `1200px` centred; colour bands remain full-bleed. |

## Navigation Adaptation (`PG-008`, `PG-020`)
- **`< 1024px`:** Sticky header displays the Together 2 Thrive logo on the left, a compact **`Get Help`** solid black pill in the right cluster, and a `44×44px` menu toggle button. Opening the menu reveals a full-width warm-cream drawer with `48px`-tall links and prominent WhatsApp/Call actions.
- **`>= 1024px`:** Single-row sticky frosted header with logo left, links centred, and **`Get Help`** black pill right.
- **Get Help Page (`< 768px`):** Fixed bottom action bar provides one-tap **WhatsApp** and **Call 054 783 5124** buttons at all scroll positions (`PG-008`, `PG-009`).

## Screen Adaptations on Small Screens
- **Hero (`< 1024px`):** Stacks cleanly — warm editorial photo on top (`4:3` or `16:10` crop with soft bottom fade into `--color-bg`) followed immediately by headline, 2-line reassurance, and full-width WhatsApp + Explore pills so the core message and CTA remain visible above the fold.
- **Pill-Tabbed Programme Showcase:** Pill tabs wrap cleanly or scroll horizontally with visible edge peek and `scroll-snap-type: x proximity`; panel stacks image above copy.
- **FAQ Accordion:** Full-width rows with `16px` vertical padding and generous chevron tap area.
- **Events Gallery:** 2-column masonry/grid on phones (`>= 480px`), 1-column on `360px`, with click-to-load video posters.

## Touch Targets (`PG-007`, `PG-017`)
- Every interactive control (pill buttons, nav links in mobile drawer, tabs, accordion headers, social icons, close buttons) is at least `44×44px` (`48px` height for primary CTAs) with at least `8px` spacing between adjacent targets.

## Low-Bandwidth & Namecheap Static Hosting Rules (`PG-004`, `PG-016`)
- **Total Home page budget:** Under `~1 MB` initial transfer (HTML + CSS + JS + above-the-fold hero image + fonts).
- **Images:** Convert all photos to compressed WebP (with JPEG fallback or responsive `srcset` at `480w`, `960w`, `1440w`); set `loading="lazy"` and `decoding="async"` on all below-the-fold images; set `fetchpriority="high"` only on the hero image; include explicit `width` and `height` attributes to prevent CLS.
- **Video clips:** Never autoplay or preload `<video>` (`preload="none"` or inject `<video>` only on tap over a lightweight WebP poster image).
- **Fonts:** Subset Google Fonts (`DM Sans` 400/500/700 + `Satisfy` 400) with `font-display: swap` and system-ui fallback so text renders immediately on 3G connections.
- **Zero-framework static output:** Pure HTML/CSS and tiny vanilla JS (`< 5 KB` uncompressed) ready for direct upload to Namecheap `public_html` with clean relative paths and optional `.htaccess` gzip/cache headers.
