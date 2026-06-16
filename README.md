# Solvora — Premium Solar Energy Website

A production-ready **React + Vite + React Router** website for a residential & commercial
solar energy company. Built to feel like a modern clean-energy technology brand — bright,
fast, conversion-focused, and ready for **GitHub + Vercel** with zero changes.

---

## ✨ What's inside

- **13 homepage sections** — hero, savings calculator, incentives, solutions showcase,
  why-solar, install process, before/after, success stories, testimonials, service areas,
  booking, about, contact, final CTA.
- **4 routed pages** — `/` (home), `/solutions`, `/about`, `/contact`, plus a styled 404.
- **Embedded HuboWeb booking calendar** — every booking button on the site scrolls to the
  in-page calendar (or opens it in a modal on inner pages). **Never** opens a new tab or
  redirects away.
- **Twin conversion elements** — the consultation form and the booking calendar share
  identical card styling, as requested.
- **Mobile sticky action bar** — Call · Savings · Quote · Book.
- **Single edit point** — every client detail lives in one config file.
- **Graceful image fallbacks** — missing images render a branded placeholder, so the
  layout never breaks before you add the real photos.

---

## 🖥️ Run it locally (Windows)

You'll need **Node.js 18+** (LTS recommended). Download from <https://nodejs.org>.

Open **Command Prompt** (or PowerShell) in the project folder, then:

```cmd
:: 1. Install dependencies (first time only)
npm install

:: 2. Start the dev server
npm run dev
```

Vite will print a local URL — open it in your browser:

```
  ➜  Local:   http://localhost:5173/
```

The site hot-reloads as you edit. Press `Ctrl + C` in the terminal to stop.

### Build for production

```cmd
npm run build      :: outputs the optimized site to /dist
npm run preview    :: serve the built /dist locally to test it
```

---

## ✏️ Change client details (the ONE file you edit)

Open **`src/config/business.js`**. Everything client-specific is here — change it once and
it updates everywhere on the site:

```js
export const BUSINESS = {
  name: "Solvora",
  phone: "(415) 555-0192",
  phoneHref: "tel:+14155550192",
  whatsapp: "14155550192",        // digits only
  email: "hello@solvora.energy",
  address: "2200 Solaris Way, Suite 400, Austin, TX 78701",
  serviceRegions: [ ... ],
  bookingUrl: "https://api.huboweb.com/widget/booking/oKxvhghQdF51JzWfdODe",
  stats: { installs: "3,400+", avgBillCut: "92%", rating: "4.9", ... },
  certifications: [ ... ],
  social: { ... },
};
```

- **Phone / WhatsApp / email** → update `phone`, `phoneHref`, `whatsapp`, `email`.
- **Booking calendar** → change `bookingUrl` to swap the HuboWeb calendar.
- **Service areas** → edit the `serviceRegions` array.
- **Trust numbers** → edit `stats`.

No need to hunt through components — nothing else needs touching to re-brand.

---

## 🖼️ Adding images

All photos go in **`public/images/`** using the exact filenames listed in
**`IMAGE-GUIDE.md`**. Until you add them, each slot shows a clean branded placeholder, so
you can deploy immediately and drop real images in later. See `IMAGE-GUIDE.md` for exact
filenames, pixel sizes, and ready-to-use AI generation prompts.

---

## 🚀 Deploy to GitHub + Vercel

### 1. Push to GitHub

```cmd
git init
git add .
git commit -m "Initial commit — Solvora solar site"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/solvora-solar.git
git push -u origin main
```

> `node_modules/` and `dist/` are already git-ignored.

### 2. Deploy on Vercel

1. Go to <https://vercel.com> → **Add New… → Project**.
2. Import your `solvora-solar` GitHub repo.
3. Vercel auto-detects Vite. Defaults are correct:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**. Done.

**Route refreshes work out of the box.** The included **`vercel.json`** rewrites all paths
to `index.html`, so refreshing `/about` or `/solutions` (or sharing a deep link) never 404s.

---

## 🗂️ Project structure

```
solvora-solar/
├─ public/
│  ├─ favicon.svg
│  └─ images/            ← drop your photos here (see IMAGE-GUIDE.md)
├─ src/
│  ├─ config/business.js ← SINGLE EDIT POINT
│  ├─ context/           ← BookingProvider + modal (calendar routing)
│  ├─ hooks/             ← scroll reveal, count-up
│  ├─ components/        ← Navbar, Footer, BookButton, BookingSection, etc.
│  ├─ sections/          ← all 13 homepage sections
│  ├─ pages/             ← Home, Solutions, About, Contact, 404
│  ├─ App.jsx            ← routes + layout
│  ├─ main.jsx           ← entry
│  └─ index.css          ← design system (colors, type, components)
├─ index.html
├─ vite.config.js
├─ vercel.json           ← SPA routing for Vercel
└─ package.json
```

---

## 🎨 Design system

- **Colors:** deep emerald green, clean white, solar gold, sky blue, soft gray.
- **Type:** Outfit (display), Plus Jakarta Sans (body), Inter (numbers/data).
- All tokens live as CSS variables at the top of `src/index.css`.

---

## 🔗 Booking — how every button connects

Every call-to-action uses the shared `<BookButton>` component, which calls `goToBooking()`:

- On a page that has the booking section → **smooth-scrolls** to the embedded calendar.
- On a page without it → opens the calendar in a **modal** (still embedded, no redirect).

This guarantees **no booking button is ever disconnected** and the calendar always stays
inside the site.

---

Built for production. Ship it. ☀️
