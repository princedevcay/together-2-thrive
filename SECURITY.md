# Security Baseline — Together 2 Thrive Website

- **Canonical record:** [security-baseline.yaml](file:///Volumes/Work/Websites/together-2-thrive/security-baseline.yaml)
- **Baseline version:** `1.0.0` (Schema `2.3`)
- **Lifecycle state:** `REVIEW_REQUIRED` (`development_lock: LOCKED`, `deployment_lock: LOCKED`)
- **Risk tier & mode:** `LOW / FAST_TRACK` (ASVS L1, SLSA Build 1, SLSA Source 1 — skill policy targets, not a conformance claim)
- **Proposed approval scope:** `development`, `production:namecheap-static`
- **Owner:** PrinceCaleb.dev (Caleb)

## Constraint & Why This Is LOW / FAST_TRACK
Mothers struggling after birth currently have no website naming postpartum symptoms or offering one-tap help. Version 1 is a **pure static HTML/CSS/minimal vanilla JS website** hosted on **Namecheap static web hosting** with zero backend server, zero database, zero user accounts, zero contact forms, zero payment details, and zero AI/agent runtime.

## Essential Controls (7 Required LOW Domains)
| ID | Domain | Requirement | Status |
| --- | --- | --- | --- |
| `CTL-GOV-001` | `GOVERNANCE` | Explicit owner approval of this baseline before implementation or deployment | `PLANNED` |
| `CTL-CFG-001` | `CONFIG` | Hardened Namecheap `.htaccess` (HTTPS redirect, HSTS, strict CSP allowing `self` + Google Fonts + `frame-src https://www.youtube-nocookie.com`, `nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Options -Indexes`) | `PLANNED` |
| `CTL-SEC-001` | `SECRETS` | Zero credentials in git/client code; MFA on Namecheap cPanel/SFTP; pre-deploy secret scan | `PLANNED` |
| `CTL-INP-001` | `INPUT` | No server-side input handlers; safe DOM APIs only (no `innerHTML`/`eval`); `rel="noopener noreferrer"` on external links | `PLANNED` |
| `CTL-SC-001` | `SUPPLY_CHAIN` | Zero third-party JS libraries/trackers; inline Lucide SVGs; Google Fonts CSS only | `PLANNED` |
| `CTL-DEP-001` | `DEPLOY` | Encrypted SFTP/FTPS or cPanel HTTPS upload from tagged git commit; post-deploy verification of `054 783 5124`, WhatsApp, and `112` links | `PLANNED` |
| `CTL-LOG-001` | `LOGGING` | Zero visitor tracking cookies or PII logging; standard Namecheap HTTPS access/error logs | `PLANNED` |

## Gates
- **`GATE-001` (`PRE_IMPLEMENTATION`, blocking):** Owner security baseline approval (`EVD-001`: `NOT_YET_BUILT`).
- **`GATE-002` (`PRE_DEPLOY`, blocking):** Pre-launch check of `.htaccess` headers, zero secrets, verified phone/WhatsApp/`112` links, and client confirmation of attendee photo consent (`EVD-002`: `NOT_YET_BUILT`).

## Recovery and Rollback
- **Backup / Restore / Rollback:** Full source and assets are versioned in git; keep prior release archive for immediate restore into Namecheap `public_html`.
- **Incident response:** On suspected defacement or tampering, immediately rotate Namecheap cPanel/SFTP passwords, verify MFA, wipe `public_html`, and redeploy the last known-good git tag.

## Limitations & Disclosure
Standards mappings (`OWASP-T10-2025`, `SSDF-1.1`) indicate topics addressed by this baseline and are not conformance claims. Report security issues to `together2thrive2@gmail.com` or PrinceCaleb.dev.
