# Nails 88 — Full Website Build Plan
**Site:** nails88.fi | **Studio:** Säterinrinne 8 B 25, 02600 Espoo, Finland
**Stack:** React 19 · TypeScript · Tailwind CSS · Vite

---

## 1. Project Overview

A professional, SEO-optimised single-page website for **Nails 88**, a nail & beauty studio in Leppävaara, Espoo, Finland. The site must:

- Convert local search traffic into phone calls / bookings
- Present services and pricing clearly in Finnish
- Showcase work through a gallery
- Rank on Google for local beauty-service keywords
- Comply with Finnish/EU law (GDPR, cookie consent)

---

## 2. Current State Audit

| Component | Status | Notes |
|---|---|---|
| `Navbar` | ✅ Done | Responsive, scroll-aware, "Varaa Aika" CTA |
| `Hero` | ✅ Done | Full-screen image, dual CTA buttons |
| `Features` | ✅ Done | 4-card "Why Nails 88" dark section |
| `Services` (hinnasto) | ✅ Done | 5 categories, full price list |
| `Gallery` | ✅ Done | 6-item grid + before/after slider |
| `FAQ` | ✅ Done | 5 accordion items, SEO-rich Finnish copy |
| `Footer` | ✅ Done | Address, hours, social icons, embedded map |
| Schema.org JSON-LD | ✅ Done | BeautySalon structured data in `App.tsx` |
| Online Booking | ❌ Missing | Phone-only CTA — needs real booking link |
| Testimonials / Reviews | ❌ Missing | Social proof section |
| Contact Form | ❌ Missing | Direct message channel |
| Cookie Banner | ❌ Missing | Required by GDPR / Finnish law |
| Privacy Policy page | ❌ Missing | Required by GDPR |
| 404 page | ❌ Missing | Needed once routing is introduced |
| Image lazy-loading | ⚠️ Partial | `loading="lazy"` only on map iframe |
| Accessibility (a11y) | ⚠️ Partial | Focus states, ARIA labels need audit |
| Social media real links | ⚠️ Placeholder | Instagram / Facebook `href="#"` |

---

## 3. Design System

### Colour Palette
| Token | Hex | Usage |
|---|---|---|
| `primary` | `#d4afb9` | Dusty Rose — CTAs, accents, brand colour |
| `secondary` | `#9cadce` | Soft Blue-Grey — supporting accents |
| `accent` | `#d1cfe2` | Pale Purple — decorative elements |
| `dark` | `#2f3e46` | Charcoal — headings, body text, navbar |
| `light` | `#fdf2f8` | Near-white pink — page background, cards |

### Typography
| Role | Font | Weight |
|---|---|---|
| Headings | Playfair Display (serif) | 400 / 600 / 700 italic |
| Body / UI | Lato (sans-serif) | 300 / 400 / 700 |

### Design Principles
- Feminine, elegant, minimal
- Generous whitespace — let the work breathe
- Rounded cards (`rounded-2xl` / `rounded-3xl`)
- Soft shadows, no harsh borders
- Primary pink as the single action colour

---

## 4. Site Architecture

```
nails88.fi/
├── #etusivu      → Hero (landing)
├── #galleria     → Gallery + before/after
├── #hinnasto     → Services & pricing
│   ├── #rakennekynnet
│   ├── #ripsienpidennykset
│   ├── #geelilakkaus
│   ├── #jalkahoidot
│   └── #lisapalvelut
├── #palvelut     → Features (Why Nails 88)
├── #arvostelut   → Testimonials (NEW)
├── #ukk          → FAQ
└── #yhteystiedot → Footer + contact form (NEW)
```

### File Structure
```
/
├── index.html          # HTML shell, Tailwind config, font imports, SEO meta
├── index.tsx           # React entry point
├── App.tsx             # Root — assembles sections, injects JSON-LD
├── constants.ts        # Business data, services, FAQs, testimonials
├── types.ts            # TypeScript interfaces
├── vite.config.ts      # Build config
├── package.json
├── tsconfig.json
└── components/
    ├── Navbar.tsx       ✅ existing
    ├── Hero.tsx         ✅ existing
    ├── Features.tsx     ✅ existing
    ├── Services.tsx     ✅ existing
    ├── Gallery.tsx      ✅ existing
    ├── FAQ.tsx          ✅ existing
    ├── Footer.tsx       ✅ existing
    ├── Testimonials.tsx ❌ to build
    ├── ContactForm.tsx  ❌ to build
    ├── CookieBanner.tsx ❌ to build
    └── BookingCTA.tsx   ❌ to build (sticky floating button)
```

---

## 5. Build Phases

### Phase 1 — Foundation (DONE)
- [x] Project scaffold with Vite + React + TypeScript
- [x] Tailwind CSS with custom design tokens
- [x] Google Fonts integration (Playfair Display + Lato)
- [x] Business data in `constants.ts` (address, phone, services, prices, FAQs)
- [x] TypeScript interfaces in `types.ts`
- [x] Schema.org `BeautySalon` JSON-LD structured data
- [x] SEO meta: `<title>`, `<meta description>`, `<meta keywords>`, `lang="fi"`
- [x] All core sections: Navbar, Hero, Features, Services, Gallery, FAQ, Footer

---

### Phase 2 — Missing Sections (Next to Build)

#### 2A. Testimonials / Arvostelut
**Goal:** Social proof — 3–5 real customer reviews
**Component:** `components/Testimonials.tsx`
**Data:** Add `Testimonial[]` to `constants.ts` and `types.ts`

```typescript
// types.ts addition
export interface Testimonial {
  name: string;
  service: string;     // e.g. "Rakennekynnet"
  rating: number;      // 1–5
  text: string;
  date?: string;
}
```

**Layout:**
- Section header: "Mitä asiakkaamme sanovat"
- 3-column card grid (desktop) / horizontal scroll carousel (mobile)
- Star rating display (filled pink stars)
- Service tag badge on each card
- Google Reviews badge / link at bottom

**Sample copy (Finnish):**
```
"Olen käynyt Nails 88:ssa nyt vuoden. Rakennekynnet ovat aina täydelliset
ja kestävät hyvin. Mahtava ammattitaito!" — Emilia K., Rakennekynnet
```

---

#### 2B. Floating Booking CTA
**Goal:** Persistent "Varaa Aika" button visible at all scroll positions
**Component:** `components/BookingCTA.tsx`
**Behaviour:** Fixed bottom-right, phone icon, pulse animation, hides when footer visible

```tsx
// Fixed floating button
<a href="tel:0401818888"
   className="fixed bottom-6 right-6 z-50 bg-primary text-white
              rounded-full px-6 py-4 shadow-2xl flex items-center gap-2
              hover:bg-dark transition-all duration-300 animate-pulse-slow">
  <Phone size={20} />
  Varaa Aika
</a>
```

---

#### 2C. Contact Form
**Goal:** Let customers send a message without making a call
**Component:** `components/ContactForm.tsx`
**Location:** Inside `Footer.tsx` or as a section above the footer

**Fields:**
- Nimi (Name) — text input
- Puhelinnumero (Phone) — tel input
- Palvelu (Service) — select dropdown (from `SERVICES`)
- Viesti (Message) — textarea
- Submit button: "Lähetä viesti"

**Submission:** Use [Formspree](https://formspree.io) or [EmailJS](https://emailjs.com) for no-backend form handling. Configure endpoint in `constants.ts`.

**Validation:** Required fields, Finnish error messages, success state.

---

#### 2D. Cookie Consent Banner
**Goal:** GDPR compliance — required by Finnish law (Tietosuojalaki 1050/2018)
**Component:** `components/CookieBanner.tsx`
**Logic:** Show on first visit, persist consent in `localStorage`

**Buttons:**
- "Hyväksy kaikki" (Accept all) — primary pink
- "Vain välttämättömät" (Essential only) — outline

**Triggers:** Google Analytics / Meta Pixel only load after "accept all"

---

### Phase 3 — SEO & Performance

#### 3A. Meta Tags & Open Graph
Update `index.html`:
```html
<!-- Open Graph (Facebook / WhatsApp previews) -->
<meta property="og:title" content="Nails 88 Espoo | Rakennekynnet & Kauneuspalvelut" />
<meta property="og:description" content="Ammattitaitoiset rakennekynnet, ripsienpidennykset ja jalkahoidot Espoon Leppävaarassa." />
<meta property="og:image" content="https://nails88.fi/og-image.jpg" />
<meta property="og:url" content="https://nails88.fi" />
<meta property="og:type" content="business.business" />

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image" />

<!-- Canonical -->
<link rel="canonical" href="https://nails88.fi" />

<!-- Favicon -->
<link rel="icon" type="image/png" href="/favicon.png" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
```

#### 3B. Local SEO Keywords (Finnish)
Primary: `kynnet lohja`, `rakennekynnet lohja`, `kauneushoitola lohja`
Secondary: `ripsienpidennykset lohja`, `geelilakkaus lohja`, `jalkahoito lohja`, `manikyyri lohja`
Long-tail: `parhaat rakennekynnet lohja`, `nails 88 lohja`, `kynsihoitola laurinkatu`

#### 3C. Image Optimisation
- Add `loading="lazy"` and `width`/`height` attributes to all `<img>` tags
- Add descriptive Finnish `alt` text to every image (already present in Gallery — verify all)
- Replace Unsplash placeholders with real studio photos (WebP format, max 200KB each)

#### 3D. Performance
- Move Tailwind CDN script to production build (current CDN approach is dev-only)
- Add `<link rel="preload">` for hero image
- Ensure Lighthouse score: Performance ≥ 90, SEO 100, Accessibility ≥ 95, Best Practices 100

---

### Phase 4 — Content Updates (Real Data Required)

| Item | Current | Action Needed |
|---|---|---|
| Hero image | Unsplash stock photo | Replace with real studio / hands photo |
| Gallery images (6) | Unsplash stock | Replace with real work photos |
| Before/After images | Unsplash stock | Replace with real client before/after |
| Instagram link | `href="https://instagram.com"` | Update to actual `@nails88lohja` handle |
| Facebook link | `href="#"` | Update to actual Facebook page URL |
| Privacy policy | Placeholder `href="#"` | Create actual policy page |
| Terms of use | Placeholder `href="#"` | Create actual terms page |
| Email address | Not present | Add to `BUSINESS_INFO` and display in footer |
| Google Maps embed | Generic embed URL | Verify URL shows correct location pin |

---

### Phase 5 — Legal Pages

#### 5A. Privacy Policy (Tietosuojaseloste)
**Route:** `/tietosuoja`
**Required content:**
- Data controller: Nails 88, Säterinrinne 8 B 25, 02600 Espoo
- What data is collected (contact form, cookies, analytics)
- Purpose of processing
- Data retention period
- User rights (access, deletion, objection)
- Cookie policy
- Contact for data requests

#### 5B. Terms of Use (Käyttöehdot)
**Route:** `/kayttoehdot`
**Required content:**
- Cancellation policy (24h notice, 50% charge — already in Services section)
- Quality guarantee terms (1 week on nails)
- Booking and payment terms

*Note: For a single-page app, these can be modal dialogs or simple rendered sections, avoiding full router setup.*

---

### Phase 6 — Online Booking Integration (Optional Upgrade)

**Option A: Phone only (current)** — Simple `tel:` link, no backend needed.

**Option B: Timma / Fresha / Treatwell**
- These are Finnish/European beauty booking SaaS platforms
- Embed their booking widget via `<iframe>` or JavaScript snippet
- Update all "Varaa Aika" buttons to open the booking widget

**Option C: Custom booking form**
- Add date/time picker, service selector
- Requires backend (e.g. Supabase + Email notification) or third-party calendar (Google Calendar API)

**Recommendation:** Start with **Option B (Timma)** — it's widely used by Finnish beauty salons, handles scheduling, reminders, and payments.

---

## 6. Accessibility Checklist

- [ ] All interactive elements have visible focus rings (`focus:ring-2 focus:ring-primary`)
- [ ] Colour contrast ratio ≥ 4.5:1 for body text (verify `text-gray-400` on dark backgrounds)
- [ ] All images have descriptive `alt` text
- [ ] Navigation landmark roles (`<nav>`, `<main>`, `<footer>`, `<section>`)
- [ ] FAQ buttons are properly labeled (`aria-expanded`, `aria-controls`)
- [ ] Before/After slider keyboard accessible (arrow keys)
- [ ] Cookie banner keyboard accessible and focus-trapped
- [ ] `lang="fi"` on `<html>` — already set
- [ ] Form inputs have associated `<label>` elements

---

## 7. Analytics & Tracking

1. **Google Analytics 4** — Add GA4 tag to `index.html` (only after cookie consent)
2. **Google Search Console** — Submit sitemap, verify site ownership
3. **Google Business Profile** — Claim/update listing for `Nails 88, Espoo` (critical for local SEO)
4. **Meta Pixel** — Optional, for Facebook/Instagram ad tracking

---

## 8. Deployment Checklist

- [ ] Custom domain `nails88.fi` purchased and DNS configured
- [ ] HTTPS enabled (SSL certificate — free via Let's Encrypt / Netlify / Vercel)
- [ ] `www.nails88.fi` → redirects to `nails88.fi`
- [ ] `sitemap.xml` generated and submitted to Google Search Console
- [ ] `robots.txt` present
- [ ] Favicon and Apple touch icon added
- [ ] Open Graph image (`og-image.jpg`, 1200×630px) uploaded
- [ ] All Unsplash images replaced with real photos
- [ ] All placeholder links (`href="#"`) resolved
- [ ] Contact form endpoint configured and tested
- [ ] Cookie banner tested on fresh browser (incognito)
- [ ] Lighthouse audit run — all scores ≥ 90
- [ ] Mobile tested on real iOS and Android devices
- [ ] Cross-browser test: Chrome, Firefox, Safari, Edge

**Recommended hosting:** Netlify or Vercel (free tier, automatic deploys from GitHub, instant HTTPS)

---

## 9. Recommended Build Order

```
Week 1:  Phase 2 — Add Testimonials, Floating CTA
Week 1:  Phase 2 — Cookie Banner
Week 2:  Phase 2 — Contact Form + EmailJS integration
Week 2:  Phase 3 — SEO meta tags, Open Graph, image lazy-loading
Week 3:  Phase 4 — Replace all stock images with real photos
Week 3:  Phase 5 — Privacy policy & terms (modal or page)
Week 4:  Phase 6 — Booking widget integration (Timma/Fresha)
Week 4:  Phase 7 — GA4, Search Console, Google Business Profile
Week 5:  Phase 8 — Final QA, accessibility audit, Lighthouse, deploy
```

---

## 10. Quick Reference — Key Constants

```typescript
// constants.ts — BUSINESS_INFO
name:       "Nails 88"
address:    "Säterinrinne 8 B 25"
postalCode: "02600"
city:       "Espoo"
phone:      "040 181 8888"
website:    "https://nails88.fi"

// Hours
Mon–Fri: 10:00–18:00
Sat:     10:00–15:00
Sun:     Closed

// Schema.org coordinates (Leppävaara, Espoo)
latitude:   60.2186
longitude:  24.8126
```

---

*Last updated: 2026-03-13 | Branch: claude/nails-studio-website-plan-yjUo2*
