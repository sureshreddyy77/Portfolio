# AGENTS.md — Portfolio Website Guide

Context and rules for AI coding agents working in this repository.

## Project Overview

Personal portfolio website for **Suresh Reddy**, hosted on GitHub and auto-deployed via Vercel.

- **Local Folder:** `/Users/sureshreddy/Desktop/Portfolio_website`
- **GitHub Repo:** `https://github.com/sureshreddyy77/Portfolio` (remote: `origin`, branch: `main`)
- **Vercel Project:** `portfolio`
- **Vercel Project ID:** `prj_2gwHicbM8UbC8EXwXp7LEhytUujh`
- **Vercel Team ID:** `team_rY87YdutPlREtNEGMVl1utGu`
- **Live Production URL:** `https://suresh-reddy.vercel.app`
- **Legacy Alias:** `portfolio-jade-chi-43mzblvmr0.vercel.app` (initial auto-generated alias; can be removed or redirected under Vercel Dashboard → `portfolio` → Settings → Domains)

> **Important Deployment Behavior:**
> Vercel is connected directly to GitHub `main`. Every `git push origin main` automatically triggers a production rebuild and updates **https://suresh-reddy.vercel.app** live.
>
> **Whenever you finish making changes and push them to `main`, explicitly tell the user that their site will automatically redeploy and update live at `https://suresh-reddy.vercel.app`.** (If you did not push yet, ask or let them know changes are local until pushed to `main`.)

---

## Owner Profile — Source of Truth (Do NOT Fabricate)

Keep all content 100% honest and accurate. **Never** invent jobs, internships, club memberships, hackathon wins, projects, social links, or unconfirmed skills.

- **Name:** Suresh Reddy (`SR`)
- **College:** Rajeev Gandhi Memorial College of Engineering and Technology (**RGMCET**), Nandyal, Andhra Pradesh (`Autonomous · Affiliated to JNTUA · NAAC A+`)
- **Program:** B.Tech in Computer Science & Engineering (**Data Science**)
- **Year / Batch:** 1st Year, Batch **`2026 — 2030`**
- **Regulation:** **`RGM-R26`** (always `R26`, **never** `R23`)
- **Current Known Skill:** **Python only** (future coursework/skills belong under `Learning` / `Next Up`, never claimed as already known)
- **Clubs / Hackathons:** None yet
- **Real Links Only:**
  - GitHub: `https://github.com/sureshreddyy77`
  - Instagram: `https://instagram.com/suresh.reddy7`
  - Email: `sureshreddyy77@gmail.com`
  - No LinkedIn / LeetCode / Kaggle URLs yet — do not add placeholder URLs

Update personal data in [`src/data/portfolio.js`](src/data/portfolio.js) first before editing components.

---

## Tech Stack

- **Framework:** React 19 + Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`, class-based dark mode via `@custom-variant dark (&:where(.dark, .dark *));`)
- **Icons:** `lucide-react` + inline brand SVGs in [`src/components/SocialIcon.jsx`](src/components/SocialIcon.jsx) (note: `lucide-react` removed brand icons like `Github` and `Linkedin`)
- **Linter:** `oxlint`
- **Fonts (Google Fonts in `index.html`):**
  - Hero `<h1>` & section `<h2>` headings (`SectionHeading.jsx`): **Montserrat** Black Italic (`--font-strong`, Instagram Stories "Strong" style) — keep `Data Science` capitalized as **`Data Science`**, and add `pr-1` on italic gradient `<span>` accents so right edges never clip
  - Card titles / UI Display: **Plus Jakarta Sans** (`--font-display`)
  - Body: **Inter** (`--font-sans`)
  - Code / labels: **JetBrains Mono** (`--font-mono`)

---

## Repository Structure

```text
index.html                     # Meta tags, viewport-fit=cover, Google Fonts, no-flash theme script
public/favicon.svg             # Custom SR monogram favicon
src/
├── App.jsx                    # Theme state, toast state, section layout, subtle grain overlay
├── index.css                  # CSS theme variables, dark/light tokens, animations, mobile rules
├── data/portfolio.js          # Single source of truth for profile, socials, skills, R26 education, milestones
├── hooks/
│   ├── useActiveSection.js    # Scroll-spy active nav section + scroll progress hairline
│   └── useReveal.js           # IntersectionObserver scroll-reveal (honors prefers-reduced-motion)
└── components/
    ├── Navbar.jsx             # Floating glass pill nav, theme toggle, mobile drawer w/ scrim
    ├── Hero.jsx               # Split hero, Montserrat Black Italic h1, CTAs, social pills, marquee
    ├── CodeCard.jsx           # Interactive suresh.py / roadmap.py editor card + Run output + IST clock
    ├── About.jsx              # Bento grid (Overview, RGMCET RGM-R26, Python Focus, Key Facts)
    ├── Skills.jsx             # Filterable (All / Known / Learning) + full-width Python spotlight card
    ├── Timeline.jsx           # Education / Milestones / All tabs + Sem I / Sem II coursework switcher
    ├── Contact.jsx            # Copy-email card, social cards, form w/ Gmail + Copy + mailto fallback
    ├── Footer.jsx             # Monogram, section links, timezone note, back-to-top link
    ├── SectionHeading.jsx     # Numbered section headers + Reveal wrapper
    ├── SpotlightCard.jsx      # Cursor-reactive spotlight glow card primitive
    ├── SocialIcon.jsx         # Inline GitHub/Instagram SVGs + lucide Mail icon
    └── Toast.jsx              # Safe-area-aware bottom toast pill
```

---

## Commands

```bash
npm run dev       # Start local Vite dev server (typically http://localhost:5173/)
npm run lint      # Run oxlint (keep at 0 warnings, 0 errors)
npm run build     # Build production bundle into dist/
npm run preview   # Preview production build locally
```

Before pushing, always run:

```bash
npm run lint && npm run build
```

---

## Design, UX & Mobile Rules

1. **No raw `mailto:`-only interactions:** Plain `mailto:` redirects appear broken when no desktop Mail app is configured (including embedded previews). Keep Hero `Email` as copy-to-clipboard + smooth scroll to `#contact`, and keep the Contact form's ready-to-send panel (**Open in Gmail**, **Copy message**, **Mail app** fallback, **Clear**). There is no backend/email API connected yet.
2. **Mobile-first containment:** Put `min-w-0` on CSS grid/flex children (especially around `Hero` and `CodeCard`) and check widths **`320px`**, **`390px`**, and **`430px`** in both Dark and Light modes with zero horizontal page overflow.
3. **Prevent iOS Safari zoom:** Keep form `<input>` and `<textarea>` font sizes at `text-base sm:text-sm` (`16px` on mobile).
4. **Touch & safe areas:** Preserve `viewport-fit=cover`, safe-area padding on fixed header/toast/footer, `>=38–44px` tap targets on mobile controls, and `@media (hover: none)` rules in `src/index.css`.
5. **No `setState` synchronously inside `useEffect`:** Initialize client state lazily (see `useReveal.js` and `CodeCard.jsx`) so `oxlint` stays at **0 warnings**.
6. **Keep `CodeCard.jsx` lines short:** Lines in `suresh.py` and `roadmap.py` are intentionally concise so they fit cleanly on `390px` phones without clipping.
