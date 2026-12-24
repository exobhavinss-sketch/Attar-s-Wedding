<p align="center">
  <img src="./favicon-512.png" alt="KM Monogram Logo" width="112" />
</p>

<h1 align="center">Attar's Wedding — Khatija &amp; Md Gaus</h1>

<p align="center">
  Digital wedding invitation and RSVP web application for the wedding of <strong>Khatija &amp; Md Gaus</strong> (monogram: <strong>KM</strong>), scheduled for <strong>Monday, 25 January 2027</strong>.
</p>

![Khatija & Md Gaus Wedding Banner](./banner-1920x640.png)

### Social Share Preview

![Khatija & Md Gaus Wedding Share Preview](./share-image-1200x630.png)

> **Current Status:** This repository is currently a freshly bootstrapped Next.js 16 + Supabase local development starter (`app/page.tsx` and `app/layout.tsx` still contain the default `create-next-app` template). The wedding event details, schedule, dress code, and RSVP flow are documented in the two reference PDFs included in the project root.

---

## Wedding Details

- **Couple:** Khatija & Md Gaus (`KM`)
- **Invitation Line:** *"Together with our families, we invite you to our wedding"*
- **Wedding Date & Time:** Monday, 25 January 2027 at 7:00 pm
- **Venue:** *Not yet specified in the reference PDFs*

### Celebrations Schedule

| Function | Hindi | Day & Date | Time |
| :--- | :--- | :--- | :--- |
| **Haldi** | हल्दी | Saturday, 23 January 2027 | 10:30 am |
| **Mehendi** | मेहंदी | Saturday, 23 January 2027 | 5:00 pm |
| **Sangeet** | संगीत | Sunday, 24 January 2027 | 7:30 pm |
| **Wedding (Vivah)** | विवाह | Monday, 25 January 2027 | 7:00 pm |
| **Reception** | रिसेप्शन | Tuesday, 26 January 2027 | 7:30 pm |

### Dress Code

| Function | Attire & Colour Palette |
| :--- | :--- |
| **Haldi** | Yellow and white, clothes you don't mind staining |
| **Mehendi** | Greens and soft pinks |
| **Sangeet** | Jewel tones and sparkle |
| **Wedding (Vivah)** | Traditional Indian, in any colour you love |
| **Reception** | Evening wear, sherwanis, suits, sarees and gowns |

### RSVP Flow (Planned)

Guests open the online invitation, enter their name, set the number of attendees for each of the five functions (defaulting to `1`), and tap **Send on WhatsApp**. This opens WhatsApp with a pre-filled reply—nothing is sent until the guest presses send.

*Note: The target WhatsApp phone number, venue details, and RSVP deadline are not yet included in the reference PDFs.*

---

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org) `16.5.3` (App Router)
  - `cacheComponents: true` and `partialPrefetching: true` enabled in `next.config.ts`
  - Turbopack CSS loader configured for `@tailwindcss/turbopack`
- **UI & Styling:** React `19.3.1`, Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`), `Geist` & `Geist_Mono` via `next/font/google`
- **Language & Linting:** TypeScript `^5` (`strict: true`, `@/*` path alias), ESLint `^10` with `eslint-config-next` (`core-web-vitals` + `typescript`)
- **Backend / Local Dev:** [Supabase](https://supabase.com) local stack configured via `supabase/config.toml` (PostgreSQL 17, Auth, Storage, Realtime, Edge Runtime on Deno 2, Studio, and local SMTP testing)

---

## Project Structure

```text
.
├── app/
│   ├── favicon.ico
│   ├── globals.css              # Tailwind v4 import & light/dark CSS variables
│   ├── layout.tsx               # Root layout with Geist & Geist Mono fonts
│   └── page.tsx                 # Starter landing page (to be replaced with wedding UI)
├── public/                      # Default Next.js/Vercel SVG assets
├── supabase/
│   ├── .gitignore
│   └── config.toml              # Local Supabase configuration (project_id = "my-app")
├── AGENTS.md                    # Next.js 16 agent rules & upgrade reminders
├── eslint.config.mjs            # ESLint flat config (Next.js core-web-vitals + TS)
├── next.config.ts               # Next.js config (cacheComponents, partialPrefetching, Turbopack)
├── next-env.d.ts
├── package.json                 # Project scripts and dependencies ("my-app" v0.1.0)
├── tsconfig.json                # TypeScript strict configuration
├── Khatija & Md Gaus — Wedding Details.pdf
└── Khatija_Md_Gaus_Wedding_Details.pdf
```

---

## Getting Started

### Prerequisites

- **Node.js** (v20+ recommended, matching `@types/node` `^20`) and `npm`
- **Supabase CLI** & **Docker** (optional, for running the local Supabase stack)

### 1. Install Dependencies

```bash
npm install
```

### 2. Run the Next.js Development Server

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

### 3. Local Supabase (Optional)

If you are using the local Supabase environment configured in `supabase/config.toml`:

```bash
supabase start
```

Default local service ports configured in `supabase/config.toml`:

| Service | Port |
| :--- | :--- |
| API (`[api]`) | `54321` |
| PostgreSQL 17 (`[db]`) | `54322` |
| Shadow DB (`[db]`) | `54320` |
| Supabase Studio (`[studio]`) | `54323` |
| Local SMTP Web UI (`[local_smtp]`) | `54324` |
| Analytics (`[analytics]`) | `54327` |
| Edge Runtime Inspector (`[edge_runtime]`) | `8083` |

---

## Next Steps / TODOs

- Replace the default `create-next-app` UI in `app/page.tsx` and metadata in `app/layout.tsx` with the Khatija & Md Gaus (`KM`) wedding invitation.
- Add venue details, RSVP deadline, and WhatsApp recipient number once finalized.
- Implement the 5-function RSVP form (defaulting each function's guest count to `1`) with WhatsApp pre-filled message generation (and optional Supabase persistence).
