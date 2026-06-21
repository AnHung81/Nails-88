# CLAUDE.md — Nails 88 Lohja

## Project Overview

Premium nail salon & beauty studio website for **Nails 88** in Lohja, Finland (Laurinkatu 48, 08100 Lohja). Single-page React application optimized for local SEO to convert search traffic into phone bookings at nails88.fi.

## Tech Stack

- **Framework:** React 19 with TypeScript 5.8
- **Build Tool:** Vite 6.2 (dev server on port 3000, host 0.0.0.0)
- **Styling:** Tailwind CSS via CDN with custom design tokens
- **Icons:** Lucide React
- **Package Manager:** npm

## Commands

```bash
npm run dev      # Start dev server (port 3000)
npm run build    # Production build
npm run preview  # Preview production build
```

## Project Structure

```
/
├── App.tsx              # Root component, assembles sections, injects JSON-LD schema
├── index.tsx            # React entry point (StrictMode wrapper)
├── index.html           # HTML shell: Tailwind CDN, Google Fonts, SEO meta, import maps
├── constants.ts         # Business data: services, FAQs, contact info
├── types.ts             # TypeScript interfaces (PriceItem, ServiceCategory, FAQItem, BusinessInfo)
├── vite.config.ts       # Vite config with path aliases
├── tsconfig.json        # TypeScript config (ES2022, react-jsx)
├── components/
│   ├── Navbar.tsx       # Fixed navbar, scroll-aware, mobile hamburger menu
│   ├── Hero.tsx         # Full-viewport landing with CTA buttons
│   ├── Features.tsx     # 4-card "Why Choose Us" dark section
│   ├── Services.tsx     # 2-column pricing grid (5 categories)
│   ├── Gallery.tsx      # Portfolio grid + before/after slider (most complex)
│   ├── FAQ.tsx          # Accordion with expand/collapse
│   └── Footer.tsx       # Contact info, hours, Google Maps embed, social links
└── PLAN.md              # Detailed 6-phase build roadmap
```

## Design System

| Token     | Hex       | Usage                        |
|-----------|-----------|------------------------------|
| primary   | #d4afb9   | Dusty Rose — CTAs, accents   |
| secondary | #9cadce   | Soft Blue-Grey — supporting  |
| accent    | #d1cfe2   | Pale Purple — decorative     |
| dark      | #2f3e46   | Charcoal — headings, text    |
| light     | #fdf2f8   | Light pink — backgrounds     |

**Typography:**
- Headings: Playfair Display (serif)
- Body/UI: Lato (sans-serif)

## Code Conventions

- **Components:** Functional with `React.FC`, PascalCase filenames
- **State:** `useState` for local state, no external state management
- **Styling:** Tailwind utility classes exclusively — no CSS files or CSS-in-JS
- **Constants:** UPPER_SNAKE_CASE in `constants.ts`
- **Interfaces:** PascalCase in `types.ts`
- **Responsive:** Mobile-first with `md:` and `lg:` breakpoints
- **Language:** All user-facing content in Finnish
- **Images:** Unsplash URLs with format/quality params (placeholders for real photos)
- **SEO:** Schema.org JSON-LD (BeautySalon) injected in App.tsx, semantic HTML

## Architecture Notes

- Flat structure (no `src/` directory) — components in `/components`, data at root
- Hash-based navigation for single-page sections (`#palvelut`, `#galleria`, etc.)
- No routing library — single page with scroll-to-section navigation
- No API calls — all data is static in `constants.ts`
- No backend — phone-first booking model via `tel:` links
- Path alias: `@/*` resolves to project root

## Not Yet Implemented (per PLAN.md)

- Testimonials section (`Testimonials.tsx`)
- Contact form (`ContactForm.tsx`)
- Cookie/GDPR banner (`CookieBanner.tsx`)
- Floating booking CTA (`BookingCTA.tsx`)
- Online booking integration
- Real studio photography
- Privacy Policy / Terms pages
- Google Analytics
- Automated tests
- CI/CD pipeline

## When Making Changes

1. Business data (services, prices, contact info) lives in `constants.ts`
2. Type definitions are in `types.ts` — update when changing data shape
3. The design uses feminine/elegant aesthetic — generous whitespace, rounded cards, soft shadows
4. All components are independent sections — add new ones in `App.tsx` assembly
5. SEO schema in `App.tsx` must stay in sync with `constants.ts` service data
6. Tailwind config is inline in `index.html` `<script>` tag (not tailwind.config.js)
