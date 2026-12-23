# Web Design Studio Booking Website: "Artboard" Starter

A finished booking website for a very small web design studio whose clients are small companies, not designers, ready to make your own with Claude Code and publish on Hostinger.
It ships as **Studio Nudge**, a fictional two-desk web design studio in Berlin (Europe/Berlin, EUR, en-GB).

A studio website that shows the work instead of describing it. The first screen is one page that turns from a sketch into a design into a live website while you watch, and then belongs to the visitor: the switch goes back and forth, and the red teapot standing on the headline can be pushed. Three example websites are real pages inside the page, for companies that do not exist and that say so. Further down a badly made notice waits to be put right with three sliders, and the headline comes back with a gap in it that becomes the first line of the booking.

- **First screen**: “You make teapots. We make websites.” as a sketch, as a design and live, with a switch for the mouse, a finger and the keyboard. The measurements on the drawing are read from the page. The teapot stands on the letters and rocks when it is nudged.
- **Work**: three made-up companies with real, selectable pages: a teapot shop that asks how many are coming, a mountain hut in two languages, and a bakery whose page is its shelf at three times of one morning. Each can be replaced by a picture of your own project.
- **Calls and prices**: the free first calls on your colour, the paid ones as a price list, all from the dashboard. The one you point at is outlined the way a drawing tool outlines a selection.
- **Nudge it**: a notice somebody made in a hurry and three sliders for size, space and width. Each answers in plain words, from “mumbling” to “shouting”.
- **Five weeks**: a plan with one row per week. The studio's days are in its colour, the client's in white.
- **The call**: what the studio asks, and straight answers to what people ask a studio.
- **Book**: the headline again with a gap. What the visitor types starts their booking note.
- **Online booking**: One booking is one video call with one designer, for one company. A day and time, contact details, an optional note and an emailed 6-digit code; the time is confirmed as soon as the code is entered.
- **The owner dashboard** at `/admin/`: calls, services and prices, hours and closures, email health, and the website's own text, pictures and brand colour.

**The look.** The light grey of a drawing table, white paper, black ink and one loud lime. Geist, very large and tight, with Fragment Mono only for measurements. Blue appears only as outlines and corner points. Photographs of things and hands, with a red teapot in the middle of it.

Booking runs on [`@profitstudio/booking-engine`](https://www.npmjs.com/package/@profitstudio/booking-engine) **2.0.1** (pinned) with your own Supabase project and Resend for email.

## 1. Try it (no accounts needed)

```bash
npm install
npm run dev:demo   # the full Live Demo: book, then see it at /admin/
npm run dev        # preview mode: the website with sample times, nothing saved
```

In the Live Demo everything stays in your browser. Nothing is sent anywhere.

## 2. Make it yours with Claude Code

Open this folder in a Claude Code session and paste the prompt in [`CUSTOMIZE.md`](CUSTOMIZE.md), filled in with your business. Claude edits a short list of files (name, city, words, colours); the booking system, the dashboard and the layout stay as they are.

Services, prices, lengths, hours and contact details are **not** code: you set them in the dashboard once the booking backend is connected.

**Nothing is invented.** There are no clients, awards, numbers, results or reviews on this page, because none exist. The three example websites are labelled “Made-up company”. When you replace one with your own project, the label disappears; ask that client before you show their site.

## 3. Connect real bookings

You need a free Supabase project and a Resend account for booking emails.

```bash
cp .env.example .env.local    # your Supabase Project URL + Publishable key (Windows Command Prompt: copy .env.example .env.local)
npx supabase@2 login          # once, in your own terminal
npx booking-engine connect --admin you@example.com
```

`connect` links the project, sets up the database and the booking-email function, and tells you exactly what is left for you to do (your dashboard login and the two email secrets). Full steps: the Profit Studio guide *Build a Premium Booking Website with Claude Code*, Step 3, or `node_modules/@profitstudio/booking-engine/docs/INTEGRATION.md` §11.

Never put a Supabase **Secret** key or your Resend API key in `.env.local`, in a prompt or in Hostinger. The Resend key lives only in Supabase's Edge Function secrets.

**Currency.** Prices show in the business's own currency and locale (EUR, en-GB here). A new database starts at USD / en-US: set yours in the dashboard → Business before you open bookings.

## 4. Publish on Hostinger

Push this project to a private GitHub repository, then in Hostinger create a **Web App** from it (Websites → Create site → Web App → Import Git Repository):

| Setting | Value |
|---|---|
| Framework | Vite |
| Build command | `npm run build` (never `build:demo`) |
| Output directory | `dist` |
| Node.js | 22 or newer |
| Environment variables | `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` (public values only) |

`dist/` contains the website and `dist/admin/` the dashboard. Every push to `main` redeploys.

## The sample services

| Service | Length | Buffer after | Price |
|---|---|---|---|
| Say Hello | 20 min | 10 min | free |
| Project Call | 45 min | 15 min | free |
| Website Review | 60 min | 15 min | €120 |
| Design Afternoon | 180 min | 15 min | €480 |
| Launch Check | 60 min | 15 min | €120 |

Hours: Monday 13:00–18:00 · Tuesday 13:00–18:00 · Wednesday 13:00–18:00 · Thursday 13:00–18:00 · Friday 13:00–16:30 · Saturday 10:00–12:30. Times every 30 minutes, 12 hours' notice, up to 60 days ahead.

## What is in this folder

| | |
|---|---|
| `src/site.config.ts` | The business name, time zone and preview contact details |
| `src/content/site.ts` | Everything the owner can edit in the dashboard → Website, with its default text and pictures |
| `src/content/words.ts` | The booking window's words (what a booking is called, the steps, the button) and its shape |
| `src/styles/tokens.css` | The design's colours, type and spacing in one file; [`DESIGN.md`](DESIGN.md) explains the system |
| `src/components/` | The website's sections; `src/components/booking/` is the booking flow |
| `src/lib/preset.ts` | The sample services and hours used by preview mode and offered in a new dashboard |
| `admin/` + `src/admin-main.tsx` | The packaged dashboard, mounted at `/admin/` |
| `src/demo/` | The Live Demo's in-browser engine and sample data, used only by `dev:demo` / `build:demo` |
| `supabase/` | The engine's database migrations and email function (managed by `npx booking-engine`; do not edit) |
| `CLAUDE.md`, `BOOKING_ENGINE.md` | Rules Claude Code follows in this project |
| `PHOTOS.md`, `photos.provenance.json`, `provenance/` | Where every picture comes from and what you may do with it |

## Commands

```bash
npm run dev          # preview mode (sample data) until .env.local exists: http://localhost:5429
npm run dev:demo     # the Live Demo (in-browser data, dashboard included)
npm run build        # production build → dist/
npm run build:demo   # the public Live Demo build → dist/ (never deploy this as your site)
npx booking-engine doctor             # checks versions, engine files and keys
npx booking-engine doctor --dist dist # after a build: also scans the output for secrets
```

## Licence

The code is MIT-licensed: see [`LICENSE`](LICENSE) (Copyright (c) 2026 Youssef Es-salhi). The pictures and typefaces keep their own terms, listed in [`ASSETS.md`](ASSETS.md) and [`PHOTOS.md`](PHOTOS.md).
