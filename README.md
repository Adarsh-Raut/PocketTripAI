# 🧭 PocketTripAI

> Pick a destination, dates, and a budget. Get a day-by-day itinerary with itemized activity costs and a trip estimate.

PocketTripAI is an AI travel planner built with **Next.js 16**, **Drizzle + Postgres**, and **Supabase Auth**. An LLM drafts an itinerary from your preferences, and the budget engine checks fixed-budget plans against your spending limit. You can edit, save, and export your trips.

**Live app** · [pockettripai.vercel.app](https://pockettripai.vercel.app/)

![PocketTripAI’s Postcard homepage with an illustration of Lisbon](docs/screenshots/landing.webp)

## Guest demo

Select **Try the demo** on the Postcard homepage or sign-in page. On a local build, you can also open [localhost:3000/demo](http://localhost:3000/demo). Choose **Lisbon**, a five-day solo budget trip, or **Tokyo**, a four-day trip for three. Each shows the day-by-day itinerary, individual activity prices, daily activity totals, and budget dashboard.

The samples are read-only and bundled with the app. Browsing them needs no account and makes no AI calls. To generate, edit, or save your own trip, select **Plan my own trip** and sign in.

![Read-only trip picker with Lisbon and Tokyo postcards](docs/screenshots/demo.webp)

| Lisbon itinerary | Tokyo budget dashboard |
| --- | --- |
| ![Day-by-day Lisbon activities and costs](docs/screenshots/itinerary.webp) | ![Tokyo estimates, daily activity spend, and spending categories](docs/screenshots/budget.webp) |

*Screenshots are from the local Postcard build. See [Screenshots](#-screenshots) to regenerate them.*

---

## ✨ Features

- 📝 **Trip intake** — destination, dates, travel style, party size, pace and interests, with sensible defaults
- 🤖 **AI itineraries** — structured day-by-day plans (activities, meals, lodging) validated with Zod
- 💰 **Budget enforcement** — fixed budgets are verified, with up to 2 automatic revision passes; unlimited mode has no constraint
- 📊 **Budget dashboard** — per-day spend, category breakdown, remaining buffer, over/under indicators
- ✏️ **Editable plans** — reorder, add or remove days and activities; costs recalculate live
- ⏳ **Async generation** — job queue with progress stages, polling and automatic refund of the plan slot on failure
- 💾 **Trip history** — saved plans per user
- 📤 **Export** — Markdown for everyone, PDF (print-to-PDF) for Pro
- 💳 **Freemium** — 2 free AI plans per month, Pro unlimited (payments deferred, dev upgrade path included)
- 🔌 **Provider-agnostic AI** — Gemini, Groq (auto-selects an available model) or local Ollama
- 🧭 **Postcard theme** — cream, forest green, serif headings, and a location-pin mark, with system-aware light and dark modes

---

## 🛠 Tech Stack

| Layer      | Technology                                        |
| ---------- | ------------------------------------------------- |
| Framework  | Next.js 16 (App Router, Turbopack) + React 19     |
| Language   | TypeScript                                        |
| Auth       | Supabase Auth (email/password + Google OAuth)     |
| Database   | PostgreSQL + Drizzle ORM                          |
| AI         | OpenAI-compatible SDK → Gemini / Groq / Ollama    |
| Styling    | Tailwind CSS 4 + shadcn/ui (Base UI) + Motion     |
| Forms      | react-hook-form + Zod                             |
| Toasts     | sonner                                            |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 20.9+
- Docker (for the local Postgres)
- For generating your own trips, an API key for [Groq](https://console.groq.com) or [Gemini](https://aistudio.google.com), or a local [Ollama](https://ollama.com) instance

### 1. Install

```bash
git clone https://github.com/Adarsh-Raut/PocketTripAI.git
cd PocketTripAI
npm install
```

### 2. Start the database

```bash
docker compose up -d     # Postgres on :5442
```

### 3. Environment variables

Create `.env.local` in the project root:

```env
DATABASE_URL="postgresql://pockettrip:pockettrip@localhost:5442/pockettripai"
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_publishable_key

# AI — pick one provider: gemini | groq | ollama
AI_PROVIDER=groq
GROQ_API_KEY=your_key

# Local dev login (skips Supabase; development builds only)
DEV_LOGIN=1
NEXT_PUBLIC_DEV_LOGIN=1
UPGRADE_BYPASS=true
```

The app’s request proxy reads the Supabase URL and publishable key. The dev-login flags let you use a local test account without going through the Supabase sign-in screen.

### 4. Migrate and run

```bash
DATABASE_URL="postgresql://pockettrip:pockettrip@localhost:5442/pockettripai" npm run db:migrate
npm run dev
```

The explicit `DATABASE_URL=` prefix keeps the migration pointed at the local Docker database even if your `.env` holds a production URL (drizzle-kit reads `.env`).

Open [http://localhost:3000](http://localhost:3000) and select **Try the demo** to browse the sample trips. To generate a trip locally, go to **Sign in**, select **Dev login (local only)**, then open **Plan a trip**.

Check the AI provider with `GET /api/ai/test` (needs a signed-in session; in production it returns 404 unless `AI_TEST_ENABLED=true`).

---

## 🔐 Authentication

**Local development** — set `DEV_LOGIN=1` and `NEXT_PUBLIC_DEV_LOGIN=1` to enable the *Dev login* button. It sets a cookie that the proxy and server client treat as a signed-in user (`src/lib/auth/dev-login.ts`). Dev login is available in development only.

**Real auth** — create a [Supabase](https://supabase.com) project, add its URL and publishable key to `.env.local`, set `DATABASE_URL` to its Postgres connection string, run `npm run db:migrate`, and remove the `DEV_LOGIN` flags. To use Google sign-in, enable the provider in Supabase and add `http://localhost:3000/auth/callback` as a redirect URL.

---

## ☁️ Deploying to Vercel

1. Import the repo in Vercel. The framework (Next.js) is detected automatically.
2. Add these environment variables (Production):

   ```env
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=...
   DATABASE_URL=...            # Supabase pooler URL (transaction mode, port 6543)
   AI_PROVIDER=groq            # or gemini
   GROQ_API_KEY=...            # or GEMINI_API_KEY
   ```

   Do **not** set `DEV_LOGIN`, `NEXT_PUBLIC_DEV_LOGIN` or `UPGRADE_BYPASS` in production. The last one would let anyone give themselves Pro.
3. Run the migrations once against Supabase, from your machine: `DATABASE_URL="<session or direct connection string>" npm run db:migrate`. Use port 5432, not the 6543 pooler, for migrations.
4. In Supabase, go to Authentication → URL Configuration. Set the Site URL to your Vercel domain and add `https://<your-domain>/auth/callback` to the redirect URLs.
5. Deploy. `vercel.json` pins functions to `sin1` (Singapore) to sit next to the database. Change it if your Supabase project is in another region.

Generation runs for up to 5 minutes (`maxDuration = 300`), which Vercel's Hobby plan allows with Fluid Compute (the default on new projects).

---

## 🧠 How It Works

1. `POST /api/trips` validates the form, reserves a free-plan slot, saves the trip and returns `queued` in about 2 seconds.
2. Right after responding, the same request keeps working through Next.js `after()` (`src/lib/trip/job-queue.ts`). It claims the plan and calls the AI provider, reporting a `stage` as it goes. The route sets `maxDuration = 300`, so this works on Vercel without a separate worker.
3. `checkBudgetFit()` verifies the plan against the hard budget. If it is over, the model is re-prompted with the exact overage, up to 2 times.
4. The client polls `GET /api/plans/[id]` and renders the itinerary and dashboard when it completes. On failure the slot is refunded. A plan stuck too long (function timed out or was redeployed mid-run) is failed and refunded the next time it is polled.
5. Saved trips can be edited in place; `PATCH /api/trips/[id]` persists the changes and recomputes totals.

---

## 🧱 Project Structure

```
src/
├── app/
│   ├── api/            # trips, plans, upgrade, budget estimate, ai/test, dev-login
│   ├── demo/           # Public sample trip picker and read-only itineraries
│   ├── plan/           # Trip intake + generation
│   ├── trips/          # History list and saved trip detail
│   ├── pricing/  login/  signup/  auth/callback/
│   └── page.tsx        # Marketing landing
├── components/
│   ├── landing/  onboarding/  auth/  layout/  pricing/  ui/
├── data/demo-trips/    # Bundled Lisbon and Tokyo samples
├── db/                 # Drizzle schema + client
├── lib/
│   ├── ai/             # Provider adapter (Gemini / Groq / Ollama)
│   ├── auth/           # syncUser, usage limits, dev login
│   ├── budget/         # Per-city cost model engine
│   ├── supabase/       # Browser + server clients
│   └── trip/           # Schema, generation, budget-fit, job runner, markdown export
└── proxy.ts            # Session refresh + route guards
drizzle/                # SQL migrations
docs/screenshots/       # README screenshots + capture script
```

---

## 🧪 Scripts

```bash
npm run dev          # Development server
npm run build        # Production build
npm run lint         # ESLint
npm run db:generate  # Generate a migration from the schema
npm run db:migrate   # Apply migrations
npm run db:studio    # Drizzle Studio
```

---

## 📸 Screenshots

Run the dev server on port 3000, then run these commands in a second terminal:

```bash
npm i --no-save playwright && npx playwright install chromium
node docs/screenshots/capture.mjs
node docs/screenshots/optimize.mjs
```

Set `BASE_URL` for a different dev-server port. The capture script uses public pages and bundled sample trips, so it runs without signing in or generating trips.

Desktop and mobile PNGs go to the gitignored `docs/screenshots/raw/` directory. The optimizer converts the four desktop captures used above to WebP, with a maximum width of 1,600 px.

---

## 🔮 Roadmap

- Razorpay checkout (Pro currently uses a dev-only upgrade path)
- Currency conversion and local phrase guide
- Weather-aware suggestions
- Follow-up chat on an existing plan
- Live flight and hotel prices

See [PRD.md](PRD.md) for the full product spec and status log.

---

## 📄 License

MIT

---

Built by [Adarsh Raut](https://adarshraut.vercel.app), software engineer and full stack developer in Pune · [LinkedIn](https://www.linkedin.com/in/adarsh-raut/) · [GitHub](https://github.com/Adarsh-Raut)

Read how it was built: [How I built PocketTripAI](https://adarshraut.vercel.app/blog/how-i-built-pockettripai)
