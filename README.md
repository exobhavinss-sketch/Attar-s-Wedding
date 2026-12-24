<p align="center">
  <img src="./public/brand/favicon-512.png" alt="MK Monogram Logo" width="112" />
</p>

<h1 align="center">Attar's Wedding — Md Gaus &amp; Khatija</h1>

<p align="center">
  Luxury, cinematic digital wedding invitation and RSVP web application for <strong>Md Gaus &amp; Khatija</strong> (monogram: <strong>MK</strong>), celebrating <strong>23–26 January 2027</strong>.
</p>

![Md Gaus & Khatija Wedding Banner](./public/brand/banner-1920x640.png)

### Social Share Preview

![Md Gaus & Khatija Wedding Share Preview](./public/brand/share-image-1200x630.png)

---

## Features

- **Cinematic Opening:** Full-screen carved dark Mughal arch with a brass diya on a marble ledge. Tapping ignites a multi-layered SVG teardrop oil-lamp flame, illuminates the arch in warm candlelight, and reveals *"Welcome to the wedding of Khatija & Md Gaus"*.
- **Interactive Scratch-to-Reveal Date:** Three HTML5 `<canvas>` antique-gold foil cards (`DAY` → `25`, `MONTH` → `January`, `YEAR` → `2027`) with tap-to-reveal accessibility and `.ics` calendar export.
- **Mughal-Framed Invitation:** Pointed double-line Mughal arch frame with the circular `KM` monogram seal and formal wedding invitation.
- **Celebrations Timeline:** Alternating 5-event timeline with custom Mughal-arch ceremony illustrations, Hindi subtitles, and individual `.ics` calendar downloads for every function.
- **Live Wedding Countdown:** Animated `Days : Hours : Minutes : Seconds` countdown to `25 January 2027, 7:00 PM IST`.
- **Dress Code Guide:** Editorial guest attire illustration and colour palette swatches for each celebration.
- **Secure RSVP & WhatsApp Integration:** Interactive guest-count steppers for all five functions, validated and persisted server-side to **Supabase PostgreSQL** (`wedding_rsvps`) with RLS, honeypot, interaction-timing, and persistent Postgres IP-hash rate limiting, followed by a pre-filled WhatsApp confirmation message.

---

## Wedding Schedule & Dress Code

| Function | Hindi | Day & Date | Time | Dress Code |
| :--- | :--- | :--- | :--- | :--- |
| **Haldi** | हल्दी | Saturday, 23 January 2027 | 10:30 am | Yellow and white, clothes you don't mind staining |
| **Mehendi** | मेहंदी | Saturday, 23 January 2027 | 5:00 pm | Greens and soft pinks |
| **Sangeet** | संगीत | Sunday, 24 January 2027 | 7:30 pm | Jewel tones and sparkle |
| **Wedding (Vivah)** | विवाह | Monday, 25 January 2027 | 7:00 pm | Traditional Indian, in any colour you love |
| **Reception** | रिसेप्शन | Tuesday, 26 January 2027 | 7:30 pm | Evening wear, sherwanis, suits, sarees and gowns |

---

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org) `16.5.3` (App Router, `cacheComponents: true`, `partialPrefetching: true`, `@tailwindcss/turbopack`)
- **UI & Animations:** React `19.3.1`, Tailwind CSS `4.3.3`, [Framer Motion](https://www.framer.com/motion/), [Lucide React](https://lucide.dev)
- **Typography (`next/font/google`):** `Great Vibes` (calligraphy), `Cormorant Garamond` (editorial serif), `Plus Jakarta Sans` (labels & UI)
- **Database & Security:** Hosted [Supabase](https://supabase.com) PostgreSQL (`@supabase/supabase-js`) with Row Level Security (RLS), `CHECK` constraints, server-only `service_role` inserts, and persistent Postgres RPC rate limiting (`check_rsvp_rate_limit`)
- **Language & Linting:** TypeScript `^5` (`strict: true`), ESLint `^10` (`eslint-config-next`)

---

## Project Structure

```text
.
├── app/
│   ├── api/rsvp/route.ts                # Server-only RSVP validation, rate limiting & Supabase insert
│   ├── apple-icon.png                   # Apple touch icon
│   ├── globals.css                      # Midnight & antique-gold tokens, starry grain texture
│   ├── icon.png                         # Site favicon
│   ├── layout.tsx                       # Google Fonts, metadataBase, Open Graph & Twitter cards
│   └── page.tsx                         # Main wedding invitation page
├── components/
│   ├── ornaments/
│   │   ├── index.ts                     # Barrel exports for ornamental SVG components
│   │   ├── FloralDivider.tsx            # Symmetrical gold lotus & vine divider
│   │   ├── MonogramSeal.tsx             # Circular "MD GAUS & KHATIJA • 25 JAN 2027" seal
│   │   └── MughalArchFrame.tsx          # Pointed double-line Mughal arch frame
│   └── sections/
│       ├── index.ts                     # Barrel exports for page sections
│       ├── CinematicOpening.tsx         # Tap-to-light diya & warm candlelight reveal
│       ├── ScratchDateReveal.tsx        # Canvas gold-foil scratch cards + .ics export
│       ├── WeddingInvitation.tsx        # Framed invitation card
│       ├── CelebrationsTimeline.tsx     # Alternating 5-event timeline + .ics downloads
│       ├── VenuesSection.tsx            # Wedding & Reception Google Maps venue cards
│       ├── CountdownTimer.tsx           # Live Days:Hours:Minutes:Seconds countdown
│       ├── DressCodeSection.tsx         # Attire illustration & colour swatches
│       ├── RsvpForm.tsx                 # Guest name, 5 steppers, Supabase + WhatsApp
│       └── FooterSection.tsx            # Ornamental footer with MK seal
├── lib/
│   ├── calendar.ts                      # .ics calendar event generator
│   ├── supabase-admin.ts                # Server-only Supabase client (service_role)
│   ├── wedding-data.ts                  # Couple details, 5 functions, venues & swatches
│   └── whatsapp.ts                      # Pre-filled WhatsApp confirmation URL builder
├── public/
│   ├── brand/                           # Logo, banner, touch icon & OG share image
│   └── images/                          # Optimized Mughal arch & ceremony illustrations
├── references/                          # Reference video & wedding detail PDFs
└── supabase/
    ├── config.toml                      # Supabase CLI configuration
    └── migrations/
        ├── 20261224100000_create_wedding_rsvps.sql
        └── 20261224120000_add_rsvp_rate_limits.sql
```

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create `.env.local` (already gitignored) using `.env.example` as a template:

```env
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
WHATSAPP_RECEIVING_NUMBER=919XXXXXXXXX
# Optional for custom domain Open Graph resolution:
# NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

### 3. Apply Supabase Migrations

Run both SQL migrations in your hosted Supabase project's **SQL Editor** (in order):

1. `supabase/migrations/20261224100000_create_wedding_rsvps.sql`
2. `supabase/migrations/20261224120000_add_rsvp_rate_limits.sql`

### 4. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Next.js development server |
| `npm run build` | Creates an optimized production build |
| `npm run start` | Serves the production build |
| `npm run lint` | Runs ESLint across the project |

---

## Deploying to Vercel

1. Import this repository in [Vercel](https://vercel.com/new).
2. Add `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and `WHATSAPP_RECEIVING_NUMBER` in **Project Settings → Environment Variables**.
3. Ensure both Supabase migrations have been executed on your hosted Supabase project, then deploy.
