# Sarkari Selection Portal

India's Government Jobs, Exam Results & Multilingual Typing Exam Platform built with **Next.js 14**, **React 18**, **TypeScript**, **Tailwind CSS**, and **MongoDB (Mongoose)**.

---

## Key Features

- **Government Jobs & Updates Portal (`/`)**: Live categorized updates for **Results**, **Admit Cards**, **Latest Jobs**, **Answer Keys**, **Syllabus**, **Admissions**, **Important**, **Outsourcing / Offline Jobs**, and **Certificates**, with search filtering and **Quick Links**.
- **Notification Detail Pages (`/post/[slug]`)**: Detailed post views parsed and cached via `/api/post-detail` with print-friendly formatting.
- **Typing Hub (`/typing`)**: Central dashboard connecting all typing practice modes and tools.
- **Typing Speed Tests (`/typing-test`)**: Timed typing practice in **English**, **Hindi**, **Punjabi**, and **Marathi** with live WPM/accuracy metrics and fullscreen exam view.
- **Exam Mode (`/exam-mode`)**: Recruitment exam pattern simulations (SSC, High Court, Banking, State Govt) and full government update browsing.
- **Typing Tutor (`/typing-tutor`)**: Step-by-step guided lessons for **English**, **KrutiDev Hindi**, and **Mangal Inscript** layouts.
- **Typing Tools (`/tools`)**: **KrutiDev-to-Unicode converter**, **Virtual Keyboard**, and **Language Translator**.
- **Word Blaster (`/word-blaster`)**: Arcade-style typing game to improve keyboard speed and reflexes.
- **Guides & FAQ (`/blog`)**: Typing instructions, exam tips, and frequently asked questions.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 14 (`^14.2.15`, App Router) |
| Language | TypeScript (`^5.4.5`) |
| UI & Styling | React 18, Tailwind CSS (`^3.4.4`), Font Awesome 6 |
| Database & ODM | MongoDB + Mongoose (`^9.12.3`) with in-memory fallback |
| HTML Parsing | Cheerio (`^1.2.0`) |
| Package Manager | `pnpm` |

---

## Getting Started

### Prerequisites

- **Node.js** `>= 20.19.0`
- **pnpm**
- **MongoDB** (optional for local development; falls back to in-memory/live snapshot mode if offline)

### Installation

```bash
pnpm install
```

### Environment Variables

Create a `.env.local` file in the project root:

```env
# MongoDB connection string (defaults to mongodb://127.0.0.1:27017/sarkari_typing locally)
MONGODB_URI=mongodb://127.0.0.1:27017/sarkari_typing

# Bearer token required in production for /api/sync-sarkari and /api/sync
CRON_SECRET=your-private-random-secret
```

### Running Locally

```bash
# Start development server (http://localhost:3000)
pnpm dev

# Type-check & create production build
pnpm build

# Start production server
pnpm start

# Run ESLint
pnpm lint
```

---

## Application Routes

| Route | Description |
| --- | --- |
| `/` | Homepage (Jobs Portal, Hero, Quick Links, Categorized Updates) |
| `/home` | Typing Suite Overview & Testimonials |
| `/typing` | Typing Hub |
| `/typing-test` | Multilingual Typing Speed Test |
| `/exam-mode` | Government Exam Simulation & Updates Browser |
| `/typing-tutor` | Guided Typing Lessons (English, KrutiDev, Mangal Inscript) |
| `/tools` | KrutiDev Converter, Virtual Keyboard & Translator |
| `/word-blaster` | Word Blaster Typing Game |
| `/blog` | Guides & FAQ |
| `/post/[slug]` | Individual Job / Exam Notification Detail Page |

---

## API Endpoints

| Endpoint | Methods | Purpose |
| --- | --- | --- |
| `/api/sarkari-updates` | `GET` | Fetch active snapshot and version metadata for portal categories |
| `/api/portal-data` | `GET` | Alias returning `/api/sarkari-updates` response |
| `/api/post-detail` | `GET`, `POST` | Fetch or scrape detailed notification data for a post `slug` |
| `/api/sync-sarkari` | `GET`, `POST` | Trigger rolling snapshot sync (keeps latest 3 versions in MongoDB) |
| `/api/sync` | `GET`, `POST` | Alias for `/api/sync-sarkari` |

---

## Project Structure

```text
├── app/
│   ├── api/                 # Route handlers (updates, post-detail, sync)
│   ├── blog/                # Guides & FAQ page
│   ├── exam-mode/           # Exam simulation & updates page
│   ├── home/                # Typing suite overview page
│   ├── post/[slug]/         # Dynamic notification detail page
│   ├── tools/               # Converter, virtual keyboard & translator
│   ├── typing/              # Typing Hub landing page
│   ├── typing-test/         # Timed multilingual typing test
│   ├── typing-tutor/        # Guided typing tutor
│   ├── word-blaster/        # Arcade typing game
│   ├── globals.css          # Global & fullscreen test styles
│   ├── layout.tsx           # Root layout & metadata
│   └── page.tsx             # Root homepage entry (PortalLanding)
├── components/              # Shared UI (AppShell, PortalLanding, SiteNavbar, SiteFooter)
├── lib/
│   ├── mongodb.ts           # Cached Mongoose connection helper
│   ├── typingData.ts        # Types, exam patterns & typing sample data
│   └── scraper/             # Crawler & sync route handler
├── models/                  # Mongoose schemas (PostDetail, SarkariSnapshot)
├── next.config.mjs          # Next.js configuration
├── tailwind.config.ts       # Tailwind CSS theme configuration
└── vercel.json              # Vercel daily cron configuration
```

---

## Vacancy Update Schedule & Deployment

Configured in [vercel.json](vercel.json), Vercel runs `/api/sync-sarkari` once per day at `00:00 UTC` (around 5:30 AM IST) on production deployments.

Before deploying to Vercel, set these environment variables:

- `MONGODB_URI`: Persistent MongoDB connection string for vacancy snapshots and cached post details.
- `CRON_SECRET`: Private bearer token sent by Vercel when calling `/api/sync-sarkari`.

In production (`NODE_ENV === "production"`), `/api/sync-sarkari` and `/api/sync` require `Authorization: Bearer <CRON_SECRET>` and persistent MongoDB storage. Without a persistent database, the sync fails safely and preserves the existing live snapshot instead of storing temporary in-memory updates.
