# Together 2 Thrive — Screen Inventory

## Navigation Map (`PG-003`, `PG-008`, `PG-013`, `PG-021`)
- **Top Announcement Bar:** Slim solid black bar with a warm maternal mental health reassurance line and direct link to Get Help (`PG-020`).
- **Primary Header Links:** `Home`, `About`, `Programme`, `Events`, `Support Us`, `Contact` + persistent solid black pill CTA **`Get Help`** (`PG-008`).
- **Excluded in v1:** No Therapists, Support Groups, Courses, Blog, or Store pages (`PG-021`).
- **Footer (Solid Black):** Inverted light/gold Together 2 Thrive logo, 3 link columns (`Who We Are`, `What We Do`, `Get Support`), Tarkwa/Ghana mission line, `054 783 5124`, `together2thrive2@gmail.com`, circular outlined social links (Facebook, Instagram, TikTok), and PrinceCaleb.dev partner credit (`PG-020`).

---

## 1. Home (`index.html`) — `PG-010`, `PG-020`
- **Purpose:** Reassure struggling mothers within seconds, name postpartum depression symptoms, introduce the Postpartum Wellness Education programme, show credible community proof, and offer one-tap help.
- **Primary user job:** Recognise "what I'm feeling has a name and is treatable" and tap **Get Help** (WhatsApp or Call) (`PG-005`, `PG-009`).
- **Layout & Section Flow (alternating white and warm cream bands):**
  1. **Hero (Cream-to-photo fade + curved bottom divider):** Editorial mother-and-baby photo on right, warm cream left column with mixed sans+script H1 focused on maternal mental health & empowering Black mothers, reassuring subcopy, primary WhatsApp/Get Help pill + secondary "Explore our programme" outline pill.
  2. **Partners & Credibility Strip (White):** Recognising Tarkwa Municipal Hospital Wellwoman Clinic (Ghana Health Service) and PrinceCaleb.dev (`PG-006`).
  3. **"You Are Not Alone" — Symptoms & Reassurance Band (Warm Cream):** Asymmetric 2-column editorial layout: left vertical mother-by-window portrait with overlapping warm sand pull-quote (*"Asking for help is an act of strength"*); right column names the 5 symptoms from the flyer (excessive crying, irritability, trouble sleeping, persistent anxiety, feeling empty), states *"It is not a sign of weakness. It is biological, and help is available,"* cites the 2024 Ghanaian studies review (~1 in 5 mothers), and offers a solid black **Get Help** pill (`PG-010`, `PG-019`).
  4. **Postpartum Wellness Education — Pill-Tabbed Showcase (White):** 4 horizontal pill tabs (`Mental Health Support`, `Breastfeeding Guidance`, `Community & Connection`, `Nutrition & Self-Care`) switching a rounded warm-cream feature panel with photo, plain-language overview, key takeaways, and CTA (`PG-020`).
  5. **Recent Outreach Recap Preview (Warm Cream):** Feature card for the **17 October 2026 Tarkwa Maternal Mental Health Awareness** outreach at Gaddiel Acquaah Methodist Church + radio appearance, clearly marked as a past recap with real event photos and link to the full Events recap page (`PG-011`, `PG-014`).
  6. **Frequently Asked Questions (White + curved bottom divider):** 1px black hairline accordion answering 5–6 gentle, common questions (Is this normal? Is it confidential? Does it cost anything? How do I reach you? Can family members call?) (`PG-019`, `PG-020`).
  7. **Pre-Footer CTA (Warm Cream photo fade):** Hopeful mother-and-baby photo fading into warm cream with *"Because no mother should walk this journey alone"* + WhatsApp and Call pill buttons (`PG-009`).
- **States:** Static populated; JS-enhanced tabs and accordion degrade cleanly to stacked visible content if JS fails; images show warm cream aspect-ratio placeholders while loading (`PG-016`).
- **Entry / Exit:** Entry from social links, QR codes, banners, radio search; exits to Get Help (WhatsApp/tel), Programme, Events, About, Support Us.

## 2. Get Help (`get-help.html`) — `PG-008`, `PG-009`, `PG-012`
- **Purpose:** Safe, calm, immediate action page for a mother or loved one seeking support right now.
- **Primary user job:** Start a WhatsApp chat or call `054 783 5124` in one tap, or reach emergency services if in crisis.
- **Layout & Key Components:**
  - Calm header band reassuring confidentiality and zero judgement (`PG-019`).
  - **Primary Contact Cards:** Large one-tap **Chat on WhatsApp** pill (`https://wa.me/233547835124`) + **Call 054 783 5124** (`tel:+233547835124`) + **Email** (`together2thrive2@gmail.com`).
  - **Emergency Crisis Notice Box (High-contrast danger-bordered callout):** Prominent plain-language notice: *"If you or someone you know is in immediate danger of harming themselves or their baby, please call Ghana Emergency Services on **112** or go to the nearest hospital immediately."* (`PG-012`).
  - **Signs to Watch For & What to Do Today:** Warm checklist of symptoms and gentle first steps (talk to someone you trust, speak with a midwife/nurse at your clinic, message Together 2 Thrive).
  - **Mobile Sticky Bar:** Fixed bottom Call + WhatsApp action bar on viewports `< 768px` (`PG-008`).
- **States:** Populated static; zero network-dependent forms required to reach help (`PG-004`, `PG-016`).

## 3. Postpartum Wellness Education (`programme.html`) — `PG-003`, `PG-010`
- **Purpose:** Detail Together 2 Thrive's four core education pillars and community outreach activities.
- **Primary user job:** Understand what Together 2 Thrive teaches and offers at outreach sessions.
- **Layout & Key Components:** Alternating editorial bands for the 4 pillars (`Mental Health Support`, `Breastfeeding Guidance`, `Community & Connection`, `Nutrition & Self-Care`), plus the clinical screening services offered alongside health partners (postpartum depression talks, free breast cancer screening, free BP check, RBS sugar check).

## 4. Events & Outreach Recap (`events.html`) — `PG-011`, `PG-014`
- **Purpose:** Showcase real proof of community impact for mothers, clinics, churches, and funders (`PG-006`).
- **Primary user job:** See what Together 2 Thrive has done on the ground in Tarkwa and on radio.
- **Layout & Key Components:**
  - **Past Event Recap Hero:** *Maternal Mental Health Awareness Outreach — Saturday, 17 October 2026, Gaddiel Acquaah Methodist Church, Tarkwa*, in partnership with Tarkwa Municipal Hospital Wellwoman Clinic (GHS), explicitly labelled **Past Event Recap** (`PG-011`).
  - **Activities Covered:** Extensive talk on postpartum depression, free breast cancer screening, free BP check, RBS sugar check.
  - **Real Photo Gallery:** Curated compressed WebP gallery from the Tarkwa outreach and radio studio appearance with nurses, lazy-loaded (`PG-014`, `PG-016`).
  - **Radio & Event Clips (Click-to-load):** Poster-framed short clips with English summaries that only load video data on tap (`PG-016`, `PG-017`).

## 5. About (`about.html`) — `PG-003`, `PG-006`, `PG-014`
- **Purpose:** Share Together 2 Thrive's mission, values, real team presence, and partnerships.
- **Primary user job:** Trust the people behind the organisation.
- **Layout & Key Components:** Mission story ("Empowering Black mothers, nurturing futures"), core values (*Embrace, Support, Bond*), real group photos of the Together 2 Thrive team in Tarkwa and at the radio studio, and Partner highlights (Tarkwa Municipal Hospital Wellwoman Clinic & PrinceCaleb.dev).

## 6. Support Us / Partner & Contact (`support-us.html` and `contact.html`, or combined `partner.html`) — `PG-003`, `PG-013`
- **Purpose:** Give churches, clinics, sponsors, volunteers, and donors a clear way to collaborate without exposing payment/Mobile Money details in v1 (`PG-013`).
- **Primary user job:** Reach out to partner, volunteer, host an outreach, or ask how to support the work.
- **Layout & Key Components:** Clear "Ways to Support Us" cards (Host an outreach, Clinic/Health partnership, Volunteer, Donate/Sponsor — each directing to contact via WhatsApp, phone `054 783 5124`, or email `together2thrive2@gmail.com` with no MoMo/bank numbers listed in v1), plus social media links (`PG-013`).
