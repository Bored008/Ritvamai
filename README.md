# Ritvam (`ritvam.ai`) — Enterprise AI Infrastructure Landing Page

A calm, minimalist enterprise landing page built for **Ritvam** (`ritvam.ai`), designed for security leaders, compliance teams, and engineering leads evaluating enterprise AI infrastructure across **Governance**, **Observability**, **Context**, and **Inference**.

---

## Tech Stack & Why Next.js + React

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router) with **React 19**
- **Language:** **TypeScript**
- **Styling:** **Tailwind CSS v4** (`@tailwindcss/turbopack`)
- **Fonts & Media:** `next/font/google` (`Inter` 400/500) and `next/image`

**Why this stack?**
- **Component & config separation:** React's composable component model paired with TypeScript lets us separate typed copy/navigation configuration (`src/config/site.ts`, `src/types/navigation.ts`) from presentation (`src/components/`).
- **Performance & asset discipline:** Next.js handles automatic font subsetting (`Inter` with `display: "swap"`), optimized image delivery, and zero-config Vercel deployment.
- **Lean styling:** Tailwind CSS v4 with CSS custom properties (`src/app/globals.css`) keeps the bundle small and avoids runtime CSS-in-JS overhead.

---

## Approach

1. **Restrained Enterprise Aesthetic**
   - Uses a high-contrast monochrome palette (`#f7f7f7` background, `#080808` / `#1f1f1f` primary ink and controls, `#8b8b8b`–`#828282` muted secondary text) and `Inter` typography to convey precision and credibility without generic AI tropes.
2. **Fluid Responsive Scaling**
   - `src/app/globals.css` defines viewport-clamped root `rem` scaling across three tiers—mobile (`< 640px`), tablet (`640px–1023px`), and desktop (`1024px+`)—so typography, spacing, and layout proportions scale smoothly across screen sizes.
   - `src/components/layout/Header.tsx` adapts from an inline desktop navigation bar with active-tab indicator to a full-screen accessible mobile navigation drawer (`role="dialog"`, `aria-modal="true"`).
3. **Config-Driven Content Architecture**
   - Brand assets, navigation items, hero messaging, and footer copy are centralized in `src/config/site.ts` and typed via `src/types/navigation.ts`, making copy and capability updates trivial without touching component logic.
4. **Interactive Frontend State**
   - Client-side React state drives active navigation selection, the responsive mobile menu drawer, and the accessible **Request Architecture Brief** modal dialog in `src/app/page.tsx`.

---

## Trade-Offs

- **Lightweight React state vs. external UI/state libraries:** Interactive elements (navigation state, mobile drawer, architecture brief modal) use native React `useState` and semantic ARIA attributes rather than third-party component libraries. This keeps dependencies and bundle size minimal, at the cost of manually managing focus-trap/escape-key enhancements if more modals are added later.
- **Fluid `rem` root scaling vs. per-component breakpoints:** Scaling `html { font-size: clamp(...) }` across mobile, tablet, and desktop keeps layouts proportional with fewer utility overrides, though it requires consistent `rem` usage across components.
- **Static configuration vs. live backend integration:** Copy lives in `src/config/site.ts` and the architecture brief dialog resolves client-side without a backend API or email webhook. This keeps the frontend self-contained and easy to deploy, while leaving CRM/API submission straightforward to wire in via a Next.js Route Handler.
- **Focused landing shell vs. full multi-section site:** The current implementation prioritizes a fast, focused hero shell and modal CTA (`src/components/sections/Hero.tsx`) as the foundation, ready to be extended with dedicated interactive sections for the four capabilities (Governance, Observability, Context, Inference) and light/dark theme tokens.

---

## Project Structure

```text
src/
├── app/
│   ├── globals.css          # Tailwind v4 setup, CSS variables, fluid rem breakpoints
│   ├── layout.tsx           # Root layout, Inter font loading, metadata
│   └── page.tsx             # Home page state & Request Architecture Brief dialog
├── components/
│   ├── layout/
│   │   ├── Header.tsx       # Responsive nav bar, active indicator, mobile drawer
│   │   └── Footer.tsx       # Responsive enterprise footer
│   └── sections/
│       └── Hero.tsx         # Primary hero section & CTA
├── config/
│   └── site.ts              # Centralized brand, nav, hero, and footer copy
└── types/
    └── navigation.ts        # TypeScript interfaces for SiteConfig & NavItem
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Run the development server
npm run dev

# Build for production
npm run build

# Run linter
npm run lint
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.
