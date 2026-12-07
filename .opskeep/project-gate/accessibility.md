# Together 2 Thrive — Accessibility Specification (WCAG 2.2 AA)

Every page and component must meet **WCAG 2.2 Level AA** (`PG-017`).

## 1. Colour Contrast (`PG-017`, `PG-022`)
- Body text (`--color-text` `#111111` on `--color-surface` `#ffffff` and `--color-bg` `#faf6ef`) exceeds `16:1` (AAA).
- Muted secondary text (`--color-muted` `#594f43` on `#ffffff` and `#faf6ef`) exceeds `7:1` (AAA).
- Primary gold-ochre button (`--color-primary` `#7d5817` with `--color-primary-contrast` `#ffffff`) achieves `6.4:1` (AA+).
- Dark pill buttons (`#111111` with `#ffffff`) achieve `18.8:1` (AAA).
- **Strict gold rule:** Decorative logo gold (`#B68635`) must **never** be used for small text or button backgrounds with white text; use it only for non-text decorative borders, rules, or large display script flourishes where contrast is verified or paired with dark ink.
- Never convey meaning by colour alone (e.g., active nav/tab states combine fill colour + bold weight + `aria-current`/`aria-selected`; crisis callout combines border + warning icon + bold "Emergency" heading).

## 2. Keyboard Navigation & Focus Management (`PG-017`)
- Include a visible-on-focus **"Skip to main content"** link as the first focusable element on every page (`#main`).
- Full keyboard operability across all controls:
  - Mobile nav drawer: opens with `Enter`/`Space`, closes with `Escape`, returns focus to the menu toggle button.
  - Programme pill tabs: follow the WAI-ARIA Tabs pattern (`role="tablist"`, `role="tab"`, `role="tabpanel"`, `ArrowLeft`/`ArrowRight` + `Home`/`End` navigation, `aria-selected`).
  - FAQ accordion: native `<details>`/`<summary>` or ARIA-expanded buttons navigable via `Tab`, `Enter`, and `Space`.
- **Visible focus indicator:** Apply `:focus-visible { outline: 3px solid var(--color-primary); outline-offset: 3px; }` across all links, buttons, tabs, and summaries. Never remove default focus outlines without this replacement.

## 3. Semantics, Landmarks & Headings
- Exactly one `<h1>` per page; no skipped heading levels (`h1` → `h2` → `h3`).
- Use semantic HTML5 landmarks on every page: `<header>`, `<nav aria-label="Primary">`, `<main id="main">`, `<footer>`.
- Every link and button has an unambiguous accessible name (e.g., `"Chat with Together 2 Thrive on WhatsApp"`, `"Call Together 2 Thrive on 054 783 5124"`, `"Call Ghana Emergency Services 112"`). External links opening in a new tab include `rel="noopener noreferrer"` and clear intent.

## 4. Images, Video & Alternative Text (`PG-014`, `PG-017`)
- Every informative photo (team, Tarkwa outreach, radio studio, editorial motherhood photos) carries concise, warm, accurate `alt` text.
- Purely decorative motifs (curved SVG section dividers, subtle background lines) carry `aria-hidden="true"` and `alt=""`.
- Video clips (mostly in Fante/Twi without full transcripts yet) must provide a visible English text summary beside or beneath the player and clear controls (`controls`, no autoplay).

## 5. Motion, Zoom & Reading Comfort (`PG-017`, `PG-019`)
- Wrap all scroll-reveal animations and transitions in `@media (prefers-reduced-motion: reduce)` that disables movement and renders elements immediately visible.
- Support `200%` text zoom and `320px` reflow without horizontal scrolling or clipped text.
- Keep body copy at least `16px` (`1rem`) with `1.6` line height and max measure `65ch`, written in plain, warm English (`PG-018`, `PG-019`).

## 6. Pre-Release Verification Checklist
1. Keyboard-only walkthrough of every page (skip link, nav drawer, programme tabs, FAQ accordion, WhatsApp/Call/112 links).
2. Automated contrast and landmark audit (Lighthouse Accessibility >= 95, zero critical axe violations).
3. Test at `360px` width and `200%` zoom with `prefers-reduced-motion: reduce` enabled.
4. Confirm every `<img>` has meaningful `alt` text (or `alt=""` if decorative) and every video clip has an English summary.
