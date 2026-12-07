# Together 2 Thrive — Official Website (v1)

Static, mobile-first website for **Together 2 Thrive** (*"Empowering Black Mothers, Nurturing Futures"*), a maternal mental health and postpartum support organisation in Ghana. Built by **PrinceCaleb.dev** for direct deployment on **Namecheap static web hosting**.

## Governance & Gate Records
- **Project Gate (PASSED & sealed):** `.opskeep/project-gate/gate.json` (`DESIGN.md`, `screens.md`, `components.md`, `responsive.md`, `accessibility.md`, `tokens.json`)
- **Security Baseline (APPROVED `v1.0.0`, `LOW / FAST_TRACK`):** [security-baseline.yaml](security-baseline.yaml) and [SECURITY.md](SECURITY.md)

## Site Structure (`site/`)
- `index.html` — Home (photo-to-cream hero, GHS/partner strip, "You Are Not Alone" maternal mental health symptoms & 1-in-5 stat, pill-tabbed Postpartum Wellness Education showcase, Tarkwa past outreach recap preview, hairline FAQ accordion, pre-footer CTA)
- `get-help.html` — One-tap WhatsApp + phone call (`054 783 5124`), Ghana Emergency `112` crisis notice, signs to watch for, mobile sticky help bar
- `programme.html` — All 4 Postpartum Wellness Education pillars + free health screenings
- `events.html` — 17 Oct 2026 Tarkwa Past Event Recap, filterable demo photo gallery (ready for client photo approval), and click-to-load YouTube (`youtube-nocookie.com`) video highlight cards
- `about.html` — Mission, Embrace/Support/Bond values, team presence, and partners
- `support-us.html` — Ways to support/partner (no MoMo/payment details in v1)
- `contact.html` — Direct phone, WhatsApp, email, and social handles
- `.htaccess` — Hardened Namecheap Apache headers (HTTPS redirect, HSTS, strict CSP allowing `youtube-nocookie.com` frames, `nosniff`, `X-Frame-Options: DENY`, `Options -Indexes`, caching)

## Before Uploading to Namecheap (`GATE-002` Pre-Deploy Checklist)
1. **Confirm contact & TikTok links:** Verify the WhatsApp number (`233547835124`), display phone (`054 783 5124`), and exact TikTok/Instagram/Facebook URLs from Together 2 Thrive's TikTok page.
2. **Swap YouTube video IDs:** In `site/events.html`, replace `data-youtube-id="DEMO"` on each video card with the 11-character YouTube video ID from their YouTube channel.
3. **Swap approved event photos:** Once Together 2 Thrive confirms attendee photo consent, replace the 3 `demo-event-*.webp` gallery slots in `site/events.html` and remove the `.review-notice` banner.
4. **Set live domain for WhatsApp & social previews:** Find and replace `https://together2thrive.org` across `site/*.html` with the exact live HTTPS domain registered on Namecheap so `og:url`, `canonical`, and `og:image` resolve cleanly in WhatsApp, Facebook, LinkedIn, and X.
5. **Upload `site/` contents (including `.htaccess`)** to Namecheap `public_html` via encrypted SFTP or cPanel over HTTPS, then verify headers with `curl -I https://<domain>`.

## Local Preview
```sh
python3 -m http.server 8765 --directory site
```
Then open `http://localhost:8765`.
