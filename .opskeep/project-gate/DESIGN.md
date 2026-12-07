# Together 2 Thrive — Design Source of Truth

## 1. Product in One Paragraph
Together 2 Thrive is a static, mobile-first multi-page nonprofit website (`PG-003`, `PG-004`, `PG-007`) for a maternal mental health and postpartum support organisation serving Black mothers in Ghana, hosted on Namecheap static web hosting. Maternal mental health is a primary focus alongside postpartum wellness (`PG-001`, `PG-010`, `PG-019`). Its primary job is to help struggling mothers (and the families around them) recognise postpartum mental health symptoms as common, biological, and treatable, and reach Together 2 Thrive in one tap via WhatsApp or phone (`PG-005`, `PG-008`, `PG-009`), while showing clinics, churches, sponsors, and volunteers credible proof of community work (`PG-006`).

## 2. Direction: Warm Gold & Ink
- **Tagline:** `blackgirlsmhc.org`'s editorial warmth in Together 2 Thrive's exact logo black, burnished gold, and cream.
- **Why it fits:** Adapts the approved style reference (`PG-020`) — slim black announcement bar, frosted top header with a solid black pill CTA, photo-to-cream faded hero, alternating pure white and warm cream bands with curved dividers, pill-tabbed programme showcase, hairline FAQ accordion, and solid black footer — while anchoring the palette directly to Together 2 Thrive's official logo (`PG-022`).
- **What it deliberately is not:** It is not a clinical hospital portal, not a loud neon social campaign, not a dark-mode app (`PG-015`), and not a therapist directory, support-group booking platform, or course catalogue (`PG-021`).

## 3. Foundation Table
| Property | Decision |
| --- | --- |
| Theme | Light only: alternating pure white and warm cream bands, solid black footer (`PG-015`, `PG-022`) |
| Navigation | Slim black announcement bar + sticky frosted top bar with persistent solid black "Get help" pill; drawer on mobile (`PG-008`, `PG-020`) |
| Content width | Full-bleed colour bands; 1200px max content container; 65ch max reading measure (`PG-020`) |
| Density | Airy, editorial (`PG-020`) |
| Corner radius | Full-pill buttons and tabs, soft rounded cards, circular portraits where framed (`PG-020`) |
| Typography | `DM Sans` for headings and body; warm brush script (`Satisfy` or `Caveat`) sparingly on 1–2 emotional words per headline (`PG-020`) |
| Primary interaction | Photo-faded hero + pill-tabbed Postpartum Wellness Education switcher + one-tap WhatsApp / phone call (`PG-009`, `PG-020`) |
| Mobile strategy | Mobile-first from 360px, full content parity, sticky Call/WhatsApp bar on Get Help (`PG-007`, `PG-008`) |
| Animation | Gentle fade/rise on scroll and smooth tab/accordion transitions; disabled under `prefers-reduced-motion` (`PG-017`) |
| Icons | Lucide (clean hairline) |

## 4. Imperative Rules
1. Build a hand-crafted static site (HTML, CSS, minimal vanilla JS) with zero server runtime so it deploys directly to Namecheap shared/static web hosting (`PG-004`).
2. Keep **Get help** permanently visible in the header on every page, and wire primary help CTAs to **WhatsApp first, with phone call (`054 783 5124`) as backup** (`PG-008`, `PG-009`).
3. Alternate pure white and warm cream full-bleed section bands, using subtle curved SVG dividers on the hero bottom and pre-footer boundary (`PG-020`).
4. Use the warm brush script accent on at most 1–2 emotional words per section headline (never for body copy, buttons, or navigation) (`PG-020`, `PG-017`).
5. Keep true burnished logo gold strictly decorative (borders, script highlights, icons); all text and button fills must use the WCAG AA tokens defined in `tokens.json` (`PG-017`, `PG-022`).
6. Place one clear primary pill button per viewport/section; secondary actions use the hairline dark-outlined pill (`PG-020`).
7. Keep maternal mental health front and centre in hero copy, the symptoms strip, and the Get Help page, using warm, non-judgemental second-person language ("you") and repeating: *"It is not a sign of weakness. It is biological, and help is available."* (`PG-010`, `PG-019`).
8. Present the 17 October 2026 Tarkwa Maternal Mental Health Awareness outreach strictly as a **past event recap**, never as an upcoming event (`PG-011`).
9. Include Ghana emergency line **112** crisis guidance clearly on the Get Help page (`PG-012`).
10. Do not add therapist directories, support-group listings, or courses anywhere in v1 (`PG-021`).
11. Include a **Support us** / Partner section and page that invites enquiries via contact details without publishing payment or Mobile Money details in v1 (`PG-013`).
12. Pair bespoke editorial photography of Black mothers and babies (hero, programme tabs, empathy block, pre-footer) with the team's real Tarkwa outreach and radio photos on About and Events (`PG-014`).
13. Compress and serve responsive WebP/AVIF images, lazy-load below-the-fold media, load video clips only on tap with a poster image, and keep the Home page initial transfer under ~1 MB (`PG-016`).
14. Write all v1 copy in plain, warm English (`PG-018`).

## 5. Do / Don't
- **Do** fade the hero and pre-footer editorial photos smoothly into the warm cream left column so headlines sit on high-contrast solid ground (`PG-017`, `PG-020`). **Don't** place text directly over busy photography.
- **Do** use real Tarkwa outreach and radio studio photos to prove community credibility on Events and About (`PG-006`, `PG-014`). **Don't** pass generated editorial mother-and-baby images off as named real attendees or staff.
- **Do** keep navigation lean (Home, About, Programme, Events, Support Us, Contact + Get Help pill) (`PG-003`, `PG-021`). **Don't** copy `blackgirlsmhc.org`'s Therapists, Courses, Store, or Support Groups sections into v1.

## 6. Tokens
All colour, radius, typography, and spacing values live exclusively in [tokens.json](file:///Volumes/Work/Websites/together-2-thrive/.opskeep/project-gate/tokens.json). Do not hardcode alternate hex values or restate token tables in code comments.

## 7. Change Process
Do not edit any sealed file in `.opskeep/project-gate/` by hand. To change a design or scope decision, reopen the affected decision ID with `gate.py reopen --id PG-XXX --reason "<reason>"`, re-approve, update affected docs, and re-seal.
