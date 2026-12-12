# EduFlow Flagship SaaS Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace EduFlow's basic `/` landing page with an animated, high-converting, human-centered SaaS branding and marketing experience featuring real coaching-center people photography, live UI screenshots, an interactive ROI calculator, `৳1,500 / ৳3,500 / ৳7,500` pricing tiers, and a demo checkout flow leading into `/register`.

**Architecture:** Extract pure pricing, annual-discount, and ROI calculation helpers into `frontend/src/lib/marketing/pricing.ts` (tested via `node --test`), install `motion` for GPU-friendly animations and `lucide-react` / existing `Icon` helpers, copy real product screenshots into `frontend/public/images/showcase/`, build modular marketing components under `frontend/src/components/marketing/`, localize all copy in `en.json` and `bn.json`, and wire plan-aware banners into `/register`.

**Tech Stack:** Next.js 16.2.12 (App Router), React 19.2.4, Tailwind CSS v4, TypeScript 5, `next-intl` 4.13.4, `motion`, `node:test`.

**Spec:** `docs/superpowers/specs/2026-12-12-eduflow-landing-page-design.md`

## Global Constraints
- Pricing values must remain exact: Starter `৳1,500/mo` (up to 100 students), Growth `৳3,500/mo` (up to 500 students, Most Popular), Pro `৳7,500/mo` (Unlimited students); Annual billing frames as "2 Months Free" (`৳1,250/mo`, `৳2,917/mo`, `৳6,250/mo` equivalent).
- All landing page copy must support both English (`en.json`) and Bangla (`bn.json`) via `next-intl` and `LanguageToggle`.
- Showcase real people photography from `frontend/public/images/` (`hero.png`, `about-team.png`, `testimonial-1.png`, `testimonial-2.png`, `testimonial-3.png`, `avatars/*`) alongside real EduFlow screenshots from `others/screenshots/`.
- Preserve `/login`, `/register`, `/showcase`, and signed-in ERP styling (do not alter `body:has(aside)` rules in `globals.css`).
- Use `rounded-2xl` / `rounded-3xl` and explicit Tailwind spacing (`px-6`, `py-24`, `gap-8`) so `tailwind.config.ts` `lg`/`xl` overrides do not flatten cards.
- Must pass `npm run lint`, `npm run build`, unit tests, and live browser inspection across desktop and mobile.

## Review Focus
- `Annual` vs `Monthly` pricing toggle consistency across `PricingSection`, `RoiCalculatorSection`, `DemoCheckoutModal`, and `/register?plan=...&billing=...`.
- `next-intl` locale switching (`EN` <-> `বাং`) without missing-key runtime errors or layout overflow in Bangla typography.
- `DemoCheckoutModal` keyboard Escape / backdrop close, focus/scroll behavior, and zero real-charge ambiguity (clearly labeled demo simulation + 14-day free trial option).
- `useReducedMotion()` support and zero horizontal overflow (`overflow-x-hidden`) on `375px` mobile viewports.
- Zero dead `#` or 404 footer links; every link resolves to a live section anchor or existing Next.js route.

---

### Task 1: Environment Setup, Dependencies, Assets & Pure Pricing/ROI Logic (TDD)

**Files:**
- Modify: `frontend/package.json`
- Create: `frontend/public/images/showcase/*.png` (copied from `others/screenshots/`)
- Create: `frontend/src/lib/marketing/pricing.ts`
- Test: `frontend/src/lib/marketing/pricing.test.ts` (run with `node --experimental-strip-types --test`)

**Interfaces:**
- Produces:
  - `PlanId = "starter" | "growth" | "pro"`
  - `BillingCycle = "monthly" | "annual"`
  - `PLAN_TIERS: Record<PlanId, PlanDefinition>`
  - `getPlanPrice(planId: PlanId, billing: BillingCycle): { monthlyDisplay: number; annualTotal: number; savingsPerYear: number }`
  - `calculateCoachingRoi(students: number, monthlyTuition: number): { weeklyHoursSaved: number; monthlyRecoveredFees: number; annualValueCreated: number; recommendedPlan: PlanId }`

- [ ] **Step 1: Install frontend packages (`npm ci` + `motion`) and copy product screenshots**
  Run `cd frontend && npm install && npm install motion` and copy `screenshot_owner_dashboard.png`, `screenshot_teacher_dashboard.png`, `screenshot_student_dashboard.png`, `fees_page.png`, and `screenshot_student_calendar_today_my_attendance.png` into `frontend/public/images/showcase/`.
- [ ] **Step 2: Write failing unit tests in `frontend/src/lib/marketing/pricing.test.ts`**
  Assert exact prices (`1500`, `3500`, `7500`), annual 2-months-free math (`1250`, `2917`, `6250`; `annualTotal = monthly * 10`), and ROI recommendations (`<=100 -> starter`, `101..500 -> growth`, `>500 -> pro`, clamped minimum bounds).
- [ ] **Step 3: Run test to verify it fails**
  Run: `node --experimental-strip-types --test frontend/src/lib/marketing/pricing.test.ts`
  Expected: FAIL (`Cannot find module './pricing.ts'`).
- [ ] **Step 4: Implement `frontend/src/lib/marketing/pricing.ts`**
  Export typed plan definitions, `getPlanPrice`, `calculateCoachingRoi`, and `formatBdt`.
- [ ] **Step 5: Run test to verify it passes**
  Run: `node --experimental-strip-types --test frontend/src/lib/marketing/pricing.test.ts`
  Expected: PASS (all assertions green).
- [ ] **Step 6: Commit**
  `git add frontend/package.json frontend/package-lock.json frontend/public/images/showcase frontend/src/lib/marketing/`

---

### Task 2: Bilingual Marketing Translations (`en.json` & `bn.json`)

**Files:**
- Modify: `frontend/messages/en.json`
- Modify: `frontend/messages/bn.json`

**Interfaces:**
- Produces: Complete `Landing` namespace in both `en.json` and `bn.json` covering `Nav`, `Hero`, `Trust`, `Showcase`, `Bento`, `Roi`, `Pricing`, `Checkout`, `Testimonials`, `Migration`, `Faq`, `FinalCta`, `Footer`. (Preserves existing top-level namespaces so `/dashboard`, `/login`, `/register`, etc. remain untouched.)

- [ ] **Step 1: Add `Landing` namespace to `frontend/messages/en.json` and `frontend/messages/bn.json`**
  Ensure every claim matches real EduFlow capabilities (manual bKash/Nagad/cash receipts, pending fee visibility, 3-sec attendance, report cards, expenses, `/showcase` portal, Bangla+English) and uses exact `৳1,500`, `৳3,500`, `৳7,500` pricing.
- [ ] **Step 2: Validate JSON integrity and key parity between `en.json` and `bn.json`**
  Run a Node check script confirming both files parse cleanly and every key in `en.Landing` exists in `bn.Landing`.
  Expected: Exit 0, zero missing keys.
- [ ] **Step 3: Commit**
  `git add frontend/messages/en.json frontend/messages/bn.json`

---

### Task 3: Motion Primitives, Navbar, Hero & Trust Strip

**Files:**
- Create: `frontend/src/components/marketing/MotionPrimitives.tsx`
- Create: `frontend/src/components/marketing/MarketingNavbar.tsx`
- Create: `frontend/src/components/marketing/HeroSection.tsx`
- Create: `frontend/src/components/marketing/TrustMetricsStrip.tsx`

**Interfaces:**
- Consumes: `useTranslations("Landing.*")`, `LanguageToggle`, `Icon`
- Produces:
  - `FadeInUp`, `StaggerContainer`, `StaggerItem`, `AnimatedCounter`, `SpotlightCard`
  - `MarketingNavbar` (sticky frosted header + mobile drawer)
  - `HeroSection({ onStartTrial }: { onStartTrial: () => void })`
  - `TrustMetricsStrip()`

- [ ] **Step 1: Build `MotionPrimitives.tsx`** with `motion/react` (`useReducedMotion`, viewport reveal, smooth spring counter, interactive cursor spotlight card).
- [ ] **Step 2: Build `MarketingNavbar.tsx`** with glass blur, anchor links (`#features`, `#showcase`, `#roi`, `#pricing`, `#faq`), `LanguageToggle`, `Log In`, `Start Free Trial`, and animated mobile sheet.
- [ ] **Step 3: Build `HeroSection.tsx`** with deep obsidian `#090D16` atmospheric backdrop, animated grid/glow, outcome-driven typography, dual CTAs, human trust row with avatars (`/images/avatars/*.png`), and `hero.png` (educator with tablet in live classroom) framed with floating animated KPI chips.
- [ ] **Step 4: Build `TrustMetricsStrip.tsx`** with animated numeric counters (`50+`, `12,000+`, `98%`, `2`) and institute archetype marquee/strip.
- [ ] **Step 5: Verify TypeScript compilation**
  Run: `cd frontend && npx tsc --noEmit`
  Expected: Exit 0.
- [ ] **Step 6: Commit**
  `git add frontend/src/components/marketing/`

---

### Task 4: Interactive Role Showcase, Bento Benefits & ROI Calculator

**Files:**
- Create: `frontend/src/components/marketing/InteractiveShowcase.tsx`
- Create: `frontend/src/components/marketing/BentoBenefitsSection.tsx`
- Create: `frontend/src/components/marketing/RoiCalculatorSection.tsx`

**Interfaces:**
- Consumes: `MotionPrimitives`, `calculateCoachingRoi`, `formatBdt`, `PlanId`, `/images/showcase/*.png`, `/images/about-team.png`
- Produces:
  - `InteractiveShowcase()` (Owner / Teacher / Student animated role switcher with `AnimatePresence` + real screenshots + `/showcase` link)
  - `BentoBenefitsSection()` (Asymmetric bento grid + live EN/বাংলা mini preview + `about-team.png` human story card)
  - `RoiCalculatorSection({ onSelectPlan }: { onSelectPlan: (plan: PlanId) => void })`

- [ ] **Step 1: Implement `InteractiveShowcase.tsx`** using `AnimatePresence` + `layoutId` pill tabs switching between Owner, Teacher, and Student portals with real screenshots (`owner-dashboard.png`, `teacher-dashboard.png`, `student-dashboard.png`, `fees-ledger.png`, `attendance-calendar.png`).
- [ ] **Step 2: Implement `BentoBenefitsSection.tsx`** pairing real pain-to-relief bento cards with micro-UI visuals and `about-team.png` coaching directors photo.
- [ ] **Step 3: Implement `RoiCalculatorSection.tsx`** wired to `calculateCoachingRoi` with interactive range sliders, animated output numbers, recommended tier highlight, and 1-click plan selection callback.
- [ ] **Step 4: Verify TypeScript compilation**
  Run: `cd frontend && npx tsc --noEmit`
  Expected: Exit 0.
- [ ] **Step 5: Commit**
  `git add frontend/src/components/marketing/`

---

### Task 5: Pricing Section, Demo Checkout Modal, Testimonials, Migration/FAQ & Assembly

**Files:**
- Create: `frontend/src/components/marketing/PricingSection.tsx`
- Create: `frontend/src/components/marketing/DemoCheckoutModal.tsx`
- Create: `frontend/src/components/marketing/TestimonialsSection.tsx`
- Create: `frontend/src/components/marketing/MigrationFaqFooter.tsx`
- Create: `frontend/src/components/marketing/LandingPageClient.tsx`
- Modify: `frontend/src/app/(marketing)/page.tsx`
- Modify: `frontend/src/app/(marketing)/register/page.tsx`

**Interfaces:**
- Consumes: `PLAN_TIERS`, `getPlanPrice`, `formatBdt`, `MarketingNavbar`, `HeroSection`, `TrustMetricsStrip`, `InteractiveShowcase`, `BentoBenefitsSection`, `RoiCalculatorSection`
- Produces: Complete `/` landing page (`LandingPageClient` orchestrating selected plan/billing state + `DemoCheckoutModal`) and plan-aware `/register` banner (`?plan=...&billing=...`).

- [ ] **Step 1: Implement `PricingSection.tsx`** with Monthly / Annual ("2 Months Free") `layoutId` switch, 3-tier cards (`Starter ৳1,500`, `Growth ৳3,500` highlighted center-stage, `Pro ৳7,500`), comparison strip, and `onSelectPlan(planId, billing)` callback.
- [ ] **Step 2: Implement `DemoCheckoutModal.tsx`** with Escape/backdrop close, trial vs simulated purchase mode toggle, `bKash / Nagad / Card` demo tabs, instant simulated order receipt confirmation, and link to `/register?plan=<plan>&billing=<billing>`.
- [ ] **Step 3: Implement `TestimonialsSection.tsx`** featuring `testimonial-1.png`, `testimonial-2.png`, and `testimonial-3.png` real people portraits with coaching center stories.
- [ ] **Step 4: Implement `MigrationFaqFooter.tsx`** with the 24h white-glove migration banner (`about-team.png`), animated FAQ accordion, final high-contrast CTA band, and zero-dead-link footer.
- [ ] **Step 5: Assemble `LandingPageClient.tsx`, update `frontend/src/app/(marketing)/page.tsx`, and add plan banner to `frontend/src/app/(marketing)/register/page.tsx`** (wrapped safely in `Suspense` for `useSearchParams()`).
- [ ] **Step 6: Run lint, unit tests, and production build**
  Run: `cd frontend && node --experimental-strip-types --test src/lib/marketing/pricing.test.ts && npm run lint && npm run build`
  Expected: All tests pass, lint clean (0 errors), `next build` exits 0.
- [ ] **Step 7: Commit**
  `git add frontend/src/`

---

### Task 6: Live Browser Verification (Desktop & Mobile)

- [ ] **Step 1: Start Next.js dev/production server and visually inspect `/` via browser subagent**
  Verify desktop (`1440px`) and mobile (`375px`), test role switcher, ROI calculator sliders, Annual/Monthly toggle, `DemoCheckoutModal` flow, `/register?plan=growth&billing=annual` handoff, and `EN` <-> `বাং` toggle with zero console/runtime errors.
