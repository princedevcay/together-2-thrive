# Together 2 Thrive — Component Inventory

All components consume CSS custom properties mapped directly from `tokens.json` (`--color-bg`, `--color-surface`, `--color-border`, `--color-text`, `--color-muted`, `--color-primary`, `--color-primary-contrast`, `--color-danger`, `--radius-sm`, `--radius-md`, `--radius-lg`, `--font-sans`).

## 1. Navigation Components
- **Announcement Bar** (`PG-020`): Full-width solid dark (`#111111`) slim banner above the header; white text (`13–14px`), underlined link to `get-help.html`, optional dismiss button (`aria-label="Dismiss announcement"`).
- **Sticky Frosted Header** (`PG-008`, `PG-020`): Translucent white backdrop (`backdrop-filter: blur(10px)`), left official Together 2 Thrive transparent logo, centered nav links (`Home`, `About`, `Programme`, `Events`, `Support Us`, `Contact`) with warm cream pill highlight on the active page, right solid black pill **`Get Help`** CTA. Collapses to a hamburger trigger + accessible slide-down drawer below `1024px`.
- **Mobile Sticky Help Bar** (`PG-008`, `PG-009`): Fixed bottom bar on `get-help.html` below `768px` with two equal-width full-pill actions: **WhatsApp** (`--color-primary`) and **Call** (`#111111`), safe-area padded.
- **Solid Black Footer** (`PG-020`, `PG-022`): Full-width `#111111` band with inverted white+gold logo, 3 link columns, mission copy, contact details, circular outlined social icon buttons (44×44px), and legal/partner attribution.

## 2. Character-Carrying Hero & Editorial Components
- **Photo-to-Cream Faded Hero** *(Signature Component — `PG-020`)*: Asymmetric full-bleed band where a warm editorial mother-and-baby photo sits on the right and blends via CSS linear gradient into `--color-bg` on the left so the headline and CTAs remain crisp. Terminates in a gentle curved SVG divider into the white band below.
- **Mixed Sans + Script Headline** *(Signature Component — `PG-020`, `PG-022`)*: `DM Sans` heading with 1–2 key words wrapped in `<span class="script-accent">` rendered in warm brush script (`Satisfy`/`Caveat`) using burnished gold accent styling on large display text.
- **Pill-Tabbed Programme Showcase** *(Signature Component — `PG-020`)*: Horizontal row of full-pill tab buttons (`role="tablist"`, `--radius-lg`, active state `--color-primary` with `--color-primary-contrast`) above a rounded `--color-bg` feature card (`--radius-md`) with 4:3 image, title, plain-language summary, bullet points, and pill CTA.
- **Portrait + Overlapping Pull-Quote Block** (`PG-010`, `PG-020`): Vertical rounded portrait paired with an overlapping warm-cream quote card and adjacent symptom list.

## 3. Buttons & Interactive Controls
- **Pill Button (`btn`)** (`PG-020`): Always `--radius-lg` (`9999px`), minimum height `48px` (`44px+` touch target), bold `DM Sans`, subtle lift on hover, crisp focus ring.
  - **Primary Gold-Ochre (`btn--primary`):** `--color-primary` background, `--color-primary-contrast` text (passes 4.5:1 AA).
  - **Primary Ink (`btn--dark`):** `#111111` background, `#ffffff` text (used for header `Get Help` and high-emphasis section CTAs).
  - **Secondary Outline (`btn--outline`):** Transparent background, `1.5px solid #111111`, `#111111` text.
  - **States:** default, hover, focus-visible (2px offset outline), active.
- **Hairline FAQ Accordion** *(Signature Component — `PG-020`)*: Native `<details>` / `<summary>` (or ARIA-enhanced button+panel) separated by `1px solid #111111` horizontal rules, rotating chevron icon, zero-JS fallback.

## 4. Data & Media Display Components
- **Symptom Pill / Checklist Row** (`PG-010`, `PG-019`): Clean warm icon + plain-language symptom label with generous line height.
- **Recap Event Card & Photo Grid** (`PG-011`, `PG-014`, `PG-016`): `--color-surface` rounded card (`--radius-md`, `1px solid --color-border`) with explicit **"Past Event Recap"** badge, date/location metadata, and lazy-loaded WebP gallery with explicit `width`/`height` attributes to prevent layout shift.
- **Click-to-Load Video Poster Card** (`PG-016`, `PG-017`): Displays a compressed poster frame, play pill button, duration, and short English summary; `<video>` element is only injected/loaded when the user taps play.

## 5. Feedback & Safety Components
- **Emergency Crisis Callout (`alert--crisis`)** (`PG-012`): Prominent card on `get-help.html` with `4px` left border in `--color-danger`, high-contrast text, and direct `tel:112` button for Ghana emergency services.
- **Empty / No-JS Resilience**: No client-side data fetching in v1; all content is statically rendered HTML, so there are no blank loading screens or failed API states (`PG-004`, `PG-016`).
