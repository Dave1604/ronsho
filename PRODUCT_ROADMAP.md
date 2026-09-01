# Ronsho — Product Roadmap & Working Doc

> **Purpose of this file:** the single source of truth so any session (human or AI) can pick up exactly where we left off. If you're returning after a break, read the **"Current State"** and **"Where We Left Off"** sections first.
>
> **Last updated:** 2026-07-23
> **Maintained by:** Product + Engineering (you & Claude)

---

## 1. North Star

Ronsho is the **one-stop destination for Nigerian fashion** — for Nigerians at home and in the diaspora who want authentic bespoke tailoring, fabrics, and ready-made outfits, delivered with trust.

The bet: nobody has yet won the *trusted, end-to-end* Nigerian fashion marketplace. Competitors solve slices (tailor CRM, or storefront, or logistics). Our edge is combining **discovery + custom-order workflow + escrow-protected payment + delivery** into one polished experience that works on a cheap Android phone on a slow connection.

**Success looks like:** a diaspora customer in London can find a Lagos tailor, submit their measurements, pay into escrow, track the stitch progress, and receive an agbada — without ever worrying they'll get scammed.

---

## 2. Current State (as of 2026-07-23)

### Stack
- **client/** — Vite + React 18 + TypeScript + Tailwind + React Router v6. Runs on `:3000`.
- **server/** — Node + Express + TypeScript + supabase-js. Runs on `:4000`. Routes under `/api/*`.
- **supabase/** — full Postgres schema + RLS + triggers + seed data (migrations applied to a real Supabase project). Env is configured (`.env` files have real credentials now).

### What genuinely works well
- **The front-end craft is high.** Polished hero, rotating word animation, sticky search, scroll-in animations, strong design tokens (primary `#FFC015`, dark `#191917`). This is a real asset — the app *looks* like a fundable product.
- **The database is well-designed.** 15 tables covering profiles, vendors, packages, products, fabrics, reviews, bookings, cart, wishlist, conversations, messages, notifications. RLS policies, rating triggers, auto-profile-on-signup, FTS indexes, storage buckets. This is more mature than the front-end suggests.
- **Server routes migrated to real Supabase** last session (products, tailors, fabrics, search, bookings).

### The critical gap (⚠️ read this)
**The client and server are not connected.** All 5 client pages (`Home`, `Search`, `Tailors`, `TailorProfile`, `Fabrics`) still render from `client/src/lib/mockData.ts`. The client never calls the `/api/*` routes and doesn't use its own `supabase.ts`. So we have:
- a real backend nobody talks to, and
- a beautiful front-end showing fake data.

Wiring these together is the highest-leverage next step.

### What doesn't exist yet (despite the schema supporting it)
- **No authentication** in the UI (no login/signup, no session). Server RLS assumes an authenticated user that never arrives.
- **No transactional surface:** cart icon, "Become a Vendor", and "Try it on" in the navbar are decorative. No cart page, checkout, booking/custom-order flow, vendor dashboard, order management, messaging UI, or reviews UI.
- **No payments.** No Paystack/Flutterwave, no escrow.
- Only 5 read-only routes exist in `App.tsx`.

---

## 3. Market Research — Industry Standards (summary)

Competitors in the Nigerian/African bespoke fashion space, and what they teach us:

| Player | Model | Lesson for Ronsho |
|---|---|---|
| **Besh** | Marketplace w/ cart, checkout, **payment held in escrow until delivery confirmed** | Escrow is the trust unlock. Adopt it. |
| **ANKA (Afrikrea)** | SaaS storefront + payments (mobile money, PayPal, cards) + **DHL shipping at ~$20/parcel** + Visa payout card | Diaspora + integrated global logistics is a huge wedge. $15M+ GMV, 170 countries. |
| **Stylebitt** | Tailor CRM — **digital measurements (50–60 data points)**, order tracking, invoicing | A structured measurement profile is table stakes for custom orders. |
| **Urber4Fashion / tailorplug / tailor.ng** | "Uber for tailors" — pick tailor, share measurements, track every stitch | Order-status tracking ("track every stitch") is an expected feature. |
| **CustomFitForMe** | Diaspora ↔ African designers, milestone tracking, secure payments | Milestone-based progress + transparent comms builds diaspora trust. |

**E-commerce / mobile standards that apply to us (research-backed):**
- **~60% of African e-commerce is mobile; 70%+ of new users arrive on mobile.** Mobile-first, low-bandwidth, fast load are non-negotiable.
- **Trust signals lift conversion 15–30%** for lesser-known brands. ~25% of checkout abandonment is security concern, ~17% payment-security concern. → visible verification badges, secure-payment seals, transparent fees.
- Checkout best practices: **guest checkout, single-column mobile layout, short forms, progress indicators, wallet/mobile-money payments, estimated delivery dates, branded order tracking.**

**Sources:** TechCabal (Nigeria fashion software), Besh.app, ANKA/Afrikrea (TechCrunch, TechGist), Stylebitt, Salesforce/Yotpo checkout guides, XICTRON trust-signals.

---

## 4. Recommendations — Four Lenses

### 🧭 Product Engineer
1. **Pick the wedge: escrow-protected custom orders for the diaspora.** That's the defensible combination. Don't try to out-ready-made Jumia.
2. **The core loop must be:** discover tailor → configure order (style + fabric + measurements + delivery date + package) → pay into escrow → track milestones → confirm delivery → funds released → review. Everything else is secondary.
3. **Measurements are a first-class object,** not free text. A reusable measurement profile per user (save once, reuse everywhere) is a retention hook. Consider a guided "measurement wizard" + a "get measured by a nearby agent" fallback.
4. **Two-sided from day one.** A marketplace with no vendor tooling dies. Vendor onboarding + a dashboard (orders, earnings, portfolio) is P1, not "later."
5. **Instrument everything** (funnel analytics) before optimizing. We can't improve conversion we can't see.

### 🎨 UI/UX Designer
1. **Ship real states.** Empty states, loading skeletons, error states, and "no results" — none exist yet because everything is mock. These define perceived quality.
2. **Trust UI is a feature.** Verified-vendor badges, "payment protected by Ronsho escrow" seals at checkout, review counts, response-time, "X orders completed." Put them where decisions happen.
3. **Mobile-first pass.** Current layout uses a 120px desktop page margin and 4-col grids. Verify and design the phone experience deliberately (most users are there). Bottom nav, thumb-reachable CTAs.
4. **The custom-order flow deserves its own multi-step, progress-indicated design** — this is the emotional core (people are nervous handing money to a tailor online). Reassurance at every step.
5. **Accessibility & i18n baseline:** color contrast on the yellow, focus states, alt text, and Naira formatting (`₦`) consistently. Consider Pidgin/local-language copy later.

### 💻 Front-End Developer
1. **Build a data layer and delete mock-data-in-pages.** One typed API client (`client/src/lib/api.ts`) or React Query hooks; pages consume hooks. This is the unblock for everything.
2. **Adopt a server-state library** (TanStack Query) for caching, loading/error states, retries, pagination — instead of hand-rolled `useEffect` fetches.
3. **Auth context** — Supabase auth session provider, protected routes, and a real login/signup. The client already imports `@supabase/supabase-js`.
4. **Fix correctness debt:** duplicate React keys in `ProductGrid` (✅ fixed), the `Home` array-padding hack that duplicates products, and image placeholders.
5. **Performance:** route-based code splitting, image optimization / responsive images (hero images are large), lazy-load below-the-fold grids.

### 🗄️ Back-End Developer
1. **Auth is the missing spine.** Nothing enforces `auth.uid()` today because no user authenticates. Wire Supabase Auth end-to-end; decide whether the Express layer stays (BFF) or the client talks to Supabase directly for read paths.
2. **Decide the architecture explicitly** (see Open Decisions): Express BFF vs. direct-Supabase. Right now we maintain both a client `supabase.ts` and a server API — pick one primary path to avoid drift.
3. **Payments + escrow service.** Integrate **Paystack or Flutterwave** (Nigerian standard). Model: charge → hold → release on delivery confirmation → payout to vendor (minus commission). Needs a ledger, webhooks, and idempotency.
4. **Harden the API:** input validation (zod), rate limiting, pagination contracts, consistent error envelope, and don't leak the service-role key path to unauthenticated queries.
5. **Realtime + notifications:** the schema has `conversations`, `messages`, `notifications` — use Supabase Realtime for buyer↔vendor chat and order updates. This is what "track every stitch" needs.
6. **Search quality:** FTS indexes exist; wire them (and consider typo-tolerance) rather than `ilike %q%`.

---

## 5. Phased Roadmap

### P0 — Make it real (foundations)
- [x] Data layer: typed API client (`client/src/lib/api.ts`) + `useApi` hook (race-safe). Dependency-free; upgrade to TanStack Query later.
- [x] Real loading / empty / error states (`client/src/components/ui/DataStates.tsx` + shimmer CSS).
- [x] **Tailors page wired to live data** (first real vertical slice — client→API→Supabase→UI proven).
- [x] **Search page wired to live data** (products from API, filters preserved, skeleton/error states).
- [x] **Tailor Profile storefront wired to live data** (`api.tailors.get`) — loading/error/not-found states, "Start Custom Order" CTA, escrow trust badge, "Continue to Measurements" CTA. (Reviews tab still uses demo reviews — no reviews API yet.)
- [ ] Wire remaining pages: Fabrics, Home (still on `mockData`).
- [ ] **Replace generic Western stock images with authentic Nigerian fashion imagery** (seed data) — top trust/demo priority.
- [ ] Supabase Auth: signup/login/session, auth context, protected routes.

### P1 — The core transaction
- [ ] Custom-order flow (style → fabric → **measurements** → package → delivery date).
- [ ] Cart + checkout (guest-friendly, mobile-first, trust signals).
- [ ] Payments (Paystack/Flutterwave) + **escrow** hold/release.
- [ ] Order tracking with milestones + buyer↔vendor messaging (Realtime).
- [ ] Vendor onboarding + dashboard (orders, earnings, portfolio, packages).

### P2 — Become the destination
- [ ] Reviews & ratings UI (schema ready).
- [ ] Wishlist, notifications, saved measurement profiles.
- [ ] Diaspora logistics / shipping integration (DHL-style) + multi-currency.
- [ ] "Try it on" (virtual try-on) — currently a decorative nav button; scope it.
- [ ] Analytics/funnel instrumentation, SEO, performance budget.
- [ ] Admin/moderation tooling.

---

## 6. Strategy & Decisions (RESOLVED 2026-07-23)

### 🎯 The real near-term goal: a demo that recruits vendors
We have **no real tailors, fabrics, vendors, or buyers yet** — and that's fine. The immediate objective is **NOT a production launch.** It's a **jaw-dropping, fully end-to-end demo, running on beautiful demo data**, whose entire job is: when we show it to tailors and vendors, they think *"I need my shop on this platform."* Supply first. Once great vendors are on it, buyers follow (classic two-sided cold-start).

Everything we build is judged by one question: **does this make a vendor want to join?**

**Crucial nuance:** the vendor pitch and the buyer experience are **not** a trade-off — they're the same thing. A tailor is sold by *watching how effortless and trustworthy it is for a customer to order from them*. So the polished **buyer journey** (discover → tailor storefront → custom order → measurements → escrow checkout → order tracking) is simultaneously the user experience AND the vendor sales demo. We build the buyer flow first, beautifully, because it does double duty. The vendor dashboard is the closer we show right after.

### Locked decisions
| Decision | Answer |
|---|---|
| MVP audience | **Local Nigerian buyers** first (naira, local delivery, Paystack card/transfer) |
| Lead vertical | **Bespoke tailoring** (custom order + measurements + escrow = the wedge) |
| Payments | **Paystack** (card + transfer). Escrow: charge → hold → release on delivery confirmation. For the demo, run in **simulated/demo mode** — no real charges needed yet. |
| Measurements | **Both** a guided self-measure wizard **and** an in-person "measurement agent" option |
| Logistics | **No owned logistics, no third-party delivery API for now.** Buyers already trust known couriers (DHL, GIG) + local dispatch. Show courier trust badges; escrow is the real trust mechanism. |
| Architecture | (Still open — lean toward Express BFF for now; revisit when auth/payments land.) |

### 🔒 Trust & positioning principles (from founder's market knowledge)
Nigerians buy on **trust**, and trust here has specific, concrete triggers:
1. **Real, concrete images of actual work** — generic Western stock photos (our current Unsplash placeholders) actively destroy credibility. Demo must use **authentic Nigerian fashion imagery** (agbada, aso-ebi, ankara, gele, senator, real portfolio shots). **High priority.**
2. **Premium pricing signals authenticity.** Counter-intuitively, too-cheap reads as "fake/not original." Price demo items **confidently premium** (tailoring ₦25k–₦150k+). Don't look like a discount bin.
3. **Visible escrow** ("Ronsho holds your payment until you confirm delivery") is the headline trust feature at checkout.
4. **Trusted delivery names** (DHL / GIG / verified local dispatch) shown as badges — we don't operate logistics, we signal trust.
5. **Verified-vendor badges, real review counts, orders-completed, response time** — everywhere a decision is made.

### 💰 Commission recommendation (founder asked "what's fair?")
**Benchmarks:** Etsy ~9% effective, Mercari 10%, eBay ~13%, Poshmark 20%. Paystack processing = 1.5% + ₦100, capped ₦2,000.

**Recommendation:**
- **Headline take rate: 15%** of order value, deducted from the vendor's payout. Buyer sees one clean price.
- **We absorb Paystack fees** out of that 15% (on a ₦50k order: Paystack ≈ ₦850, Ronsho nets ≈ ₦6,650 ≈ 13.3%). Healthy and simple.
- **Founding-vendor offer (the cold-start lever): 0% commission for the first 90 days / first 10 orders, then locked at 10% for 12 months** for early adopters; standard vendors pay 15% thereafter. This is what makes tailors say *yes* when we pitch them.
- *Rationale:* bespoke + escrow + measurement tooling + we bring the customers justifies mid-market 12–15%; the founding discount is pure acquisition fuel.

*(This is a starting recommendation — adjust the % once we talk to real tailors about what they'll accept.)*

---

## 7. Where We Left Off / Session Resume Checklist

**Run the app:**
```bash
# server (http://localhost:4000)
cd server && npm run dev
# client — NOTE: another local project (StudentCribHub / a Next.js app) squats
# on 0.0.0.0:3000, so run Ronsho on its own port to avoid the IPv4/IPv6 collision:
cd client && npm run dev -- --port 3010 --strictPort   # http://localhost:3010
```
Server CORS now accepts any localhost port in dev (see `server/src/index.ts`), so the client port is flexible. Env is configured in `client/.env` and `server/.env` (real Supabase creds). Migrations live in `supabase/migrations/`. **Current dev URL for browser testing: http://localhost:3010**

### Recommended build order for the demo (the buyer journey = the vendor pitch)
1. ✅ **Tailor Profile storefront** (`/tailors/:id`) — DONE. Live data, "Start Custom Order" CTA (scrolls to order panel), escrow trust badge, "Continue to Measurements" CTA. *Reviews tab still on demo data; images still generic stock.*
2. ✅ **Custom-order flow** — DONE. `/tailors/:id/order` (`client/src/pages/OrderFlow.tsx`), 5-step wizard: Style → Fabric → **Measurements** (self-measure wizard w/ in/cm + save-to-profile, AND "send a measurement agent" option) → Package → Review. Storefront CTAs launch it (sidebar prefills + jumps to measurements). Ends in a demo confirmation screen with escrow messaging (no real charge). Verified in browser.
3. ✅ **Vendor dashboard** — DONE (built ahead of checkout, deliberately — it's the vendor closer). `client/src/pages/VendorDashboard.tsx`, route `/vendor` (navbar "Become a Vendor" links here). KPIs (available balance, held in escrow, active orders, rating), color-coded orders table with escrow states, payout panel, escrow explainer, and the **Founding Vendor 0% fee** badge. Runs on demo order data; vendor identity is live from the API.
4. **Escrow checkout** — replace the demo "Place Order" confirmation with real Paystack (charge → hold). Needs Supabase Auth first (a real buyer) + a bookings POST. Visible "payment protected until you confirm delivery."
5. **Order tracking** — milestones / "track every stitch" (buyer + vendor views).
6. Wire remaining pages (Fabrics, Home) + swap in authentic Nigerian imagery throughout.

**Known issues / debt:**
- **Fabrics + Home still render from `client/src/lib/mockData.ts`** (Tailors, Search, TailorProfile, Vendor are live). Wire them with the same pattern.
- Vendor dashboard + custom-order confirmation use **demo data** (no real bookings/auth yet).
- No auth in the UI yet; escrow checkout is simulated.
- `Home.tsx` `getProductsByCategory()` pads categories by re-pushing duplicate products (data hack).
- ✅ Images fixed — authentic Nigerian fashion throughout (DB via `server/scripts/update-images.mjs`; mockData via `fashionImages`/`fabricImages` arrays at top of `mockData.ts`). All free-licensed Unsplash. To refresh/extend: re-run the script / edit those arrays.
- Reviews tab on TailorProfile uses demo reviews (no reviews API endpoint).

**Immediate next step when we resume:** either (a) **Supabase Auth** → then real escrow checkout (Paystack) + bookings POST, or (b) the **authentic-imagery pass** (biggest demo-credibility jump), or (c) wire Fabrics + Home. The data layer (`client/src/lib/api.ts`, `hooks/useApi.ts`, `components/ui/DataStates.tsx`) is the template for any page wiring.

**Decisions locked (2026-07-23):** MVP audience = **local Nigerian buyers**; lead vertical = **bespoke tailoring**; payments = **Paystack** (escrow: charge → hold → release on delivery confirmation).

---

## 9. UI/UX polish backlog (from design audit 2026-07-27)
Fixed this pass: nav "Become a Vendor" vertical centering (`.bvd` needed inline-flex after becoming a `<Link>`); hero rotating word colliding with following text (fixed wrap to widest word); removed janky per-card ‹›  chevrons; product cards now have hover lift + image zoom + "Quick view" overlay; **added a quick-view modal** (`ProductQuickView.tsx`, portaled to `document.body` so it isn't trapped by card transforms); Home sections now show a distinct product mix (offset+dedupe in `getProductsByCategory`).

Second polish pass (2026-07-27) — DONE:
- [x] Expanded mock catalog 20 → 36 products (fills thin categories; Home sections no longer padded with repeats).
- [x] Fixed card grey-out — `ProductGrid` now uses pure-CSS staggered `float-in` with `both` fill (always ends visible); removed the fragile IntersectionObserver.
- [x] Search page top gap fixed (removed redundant `paddingTop:100px` that double-counted the sticky nav).
- [x] Footer rebuilt — newsletter, socials, escrow line, payment badges (Paystack/Visa/etc.), bottom bar.
- [x] App CTA redesigned — two balanced buttons + trust chips (was an empty yellow void).
- [x] **Cart** — `lib/cart.tsx` (context + localStorage), `components/cart/CartDrawer.tsx` (slide-in, portaled), nav badge, Add-to-Cart wired from quick-view.

Third pass (2026-07-28) — DONE:
- [x] **Checkout flow** — `pages/Checkout.tsx` (route `/checkout`): delivery details, delivery method (Local/GIG/DHL), payment (Paystack card/transfer), order summary, escrow note, Place Order → confirmation + clears cart. Drawer "Checkout" wired to it. Verified end-to-end (placed a real order, cart cleared).
- [x] Nav "Ready Made" wrap fixed (`white-space:nowrap` on `.nm a`).
- [x] **Auth screens** — `lib/auth.tsx` (Supabase auth context) + `components/auth/AuthModal.tsx` (login/signup, portaled). Nav person icon opens it; when signed in shows avatar + dropdown (name/email/sign out). Real Supabase wiring (handles email-confirmation case).

Fourth pass (2026-08-25) — **mobile pass, DONE**. The app had no mobile layout at all (414px showed a cropped desktop page, 518px of horizontal overflow on Home). Now:
- `globals.css` gained responsive dimension tokens (`--pc-h`, `--ci-size`, `--sb-circle`, `--slider-pad`, `--qv-media`…) that components read via `var()` so a media query can reach values set inline, plus a full `@media (max-width:768px)` block.
- **Mobile nav**: hamburger (`.nb`) + slide-down drawer (`.nd`) holding the links and the vendor CTA; closes on route change.
- **Hero**: single image, stacked search widget, headline above the search box, `100dvh`. `measureWord()` now measures at the *rendered* font size (it hardcoded 64px, so the rotating word was mis-sized on mobile).
- **Grids**: `.pg`/`.rg` collapse 4→3→2 columns, `.rg1` drops to one; `minmax(0,1fr)` so cards can shrink. Applied to every hardcoded grid across Search/Tailors/Fabrics/TailorProfile/Vendor/OrderFlow/Checkout/DataStates.
- **Search**: filters were `hidden lg:block` — unreachable on a phone. Added a Filters button + bottom-sheet with a "Show N results" action.
- **Quick view**: capped media height on mobile + sticky Add to Cart so the primary action is always reachable.
- **Checkout**: single-column form, persistent labels (were placeholder-only), `autocomplete`/`inputmode` per field, 16px inputs (no iOS zoom).
- **Vendor dashboard**: the 5-column orders table becomes a stacked card per order (`.order-row`).
- **Perf**: `loading="lazy" decoding="async"` on all card imagery (~90 eager remote images per page before).
- Fixed three classes referenced by components but **defined nowhere**: `.delivery-badge` (badge had no background), `.btn-gradient` (Try On rendered white-on-white), `.card-overlay` (cultural cards had no scrim). Added a global `prefers-reduced-motion` guard.

Still to do:
- Hero headline sits low/cramped at some viewport heights (desktop).
- Wishlist (Save buttons are inert); "Send Message" on tailor profile inert.
- Wire Home/Fabrics to the live API (still mockData); wire Checkout → real Paystack + a bookings/orders record; an account/orders page.
- Typography scale + section spacing/rhythm.
- `globals.css` still carries a shadow copy of the design as unused classes (`.cb-banner`, `.ci-circle`, `.wc`, `.pn`…) from the HTML→React port; components use Tailwind + inline styles instead. Worth reconciling.
- Not verified on mobile: OrderFlow (`/tailors/:id/order`) — needs a live tailor id, blocked by the dead database.

## 8. Changelog
- **2026-08-25 (session 6)** — ⚠️ **The Supabase project is gone.** `jiozvbenepjgxoamgycs.supabase.co` no longer resolves (NXDOMAIN, while other Supabase hosts do); `GET /api/tailors` and `/api/products` return `{"success":false,"message":"TypeError: fetch failed"}`. Both `client/.env` and `server/.env` point at it, so live data + Supabase auth are dead until a project is restored or recreated. Pages with a mockData fallback (Search, Tailors, Fabrics, Vendor) still render; TailorProfile shows its error state. **Then did the mobile pass** — see §9 fourth pass. Verified at a real 414px mobile viewport via CDP (`Emulation.setDeviceMetricsOverride`): Home, Search, Tailors, Fabrics, Checkout (empty + filled), Vendor dashboard, quick-view modal — all at `pageW === 414`, zero horizontal overflow; desktop 1440 re-checked for regressions. Typecheck + production build clean. *Note: the Chrome extension was unreliable this session; headless Chrome + CDP is the dependable way to screenshot at a true mobile viewport. Also: `npm run dev` exits when its stdin closes — start it as `tail -f /dev/null | npm run dev`.*
- **2026-07-28 (session 5)** — Servers survived; verified 0 console errors. Built the **Checkout flow** (`/checkout`: delivery + payment + escrow → confirmation, clears cart) and wired the cart drawer to it — placed a real test order end-to-end. Fixed nav "Ready Made" wrap. Built **auth screens** (`lib/auth.tsx` + `AuthModal.tsx`, Supabase-wired login/signup; nav avatar + dropdown when signed in). All verified in browser.
- **2026-07-27 (session 4, cont.)** — **Second polish pass** (worked down the §9 backlog): expanded catalog to 36 products, fixed card scroll-in grey-out (pure-CSS stagger), rebuilt footer (newsletter/socials/payment badges), redesigned App CTA, fixed Search top gap, and **built a working cart** (context + slide-in drawer + nav badge + Add-to-Cart from quick-view). All verified in browser.
- **2026-07-27 (session 4, cont.)** — **UI/UX audit + first polish pass** (user: "still messy, not slick/classy"). Did an end-to-end visual scan (see §9). Fixed nav alignment, hero word collision, removed janky card arrows, added hover states + a **quick-view modal** (portaled), de-duped Home sections. Verified in browser. Logged the rest in §9.
- **2026-07-27 (session 4)** — **Fixed "AI-slop" repetition + emojis** (user feedback). Root cause: only ~25 distinct images app-wide, so vendors/tailors/products recycled the same photos and shared avatars. Gathered a large verified pool (~69 distinct authentic Nigerian outfits + faces, mostly Pexels across 4 searches, reviewed via in-browser contact sheet). Rewrote `server/scripts/update-images.mjs` for **distinct assignment** — 23 vendors each get a unique avatar + unique 3-image hero portfolio (23×3=69, exact fit, zero visible repetition); products category-matched & distinct; fabrics = textures. Refreshed `mockData.ts` `fashionImages` (18 varied Pexels) + hardcoded component images. Replaced weird emojis (🔍 🧵 📦💬✅🌍) with clean SVG icons / plain labels. Verified: Tailors/Home/TailorProfile all distinct, 0 broken images.
- **2026-07-23 (session 3, cont.)** — **Authentic-imagery pass.** Curated free-licensed Unsplash Nigerian fashion photos (verified via in-browser contact sheet), updated the DB (`server/scripts/update-images.mjs`: 23 vendors, 20 products, 16 fabrics, category-aware) and `mockData.ts` (new `fashionImages` + `fabricImages` pools) + hardcoded component images. Home/Tailors/TailorProfile/Vendor/Search/Fabrics all now show real agbada/aso-ebi/gele/ankara + fabric textures. Verified: 0 broken images across the app. Chose Unsplash over Instagram deliberately (copyright/commercial-use safety).
- **2026-07-23 (session 3, cont.)** — **Built the Vendor Dashboard** (`client/src/pages/VendorDashboard.tsx`, route `/vendor`; navbar "Become a Vendor" now links to it). KPI cards, color-coded orders table with escrow states, Paystack payout panel, escrow explainer, Founding-Vendor 0% badge. Live vendor identity from API + demo order data. Verified in browser, no console errors. The two-sided demo loop (buyer orders → vendor sees orders/escrow/earnings) is now complete.
- **2026-07-23 (session 3, cont.)** — **Built the Custom-Order flow** (`client/src/pages/OrderFlow.tsx`, route `/tailors/:id/order`): 5-step wizard Style→Fabric→Measurements→Package→Review with self-measure wizard (in/cm, save-to-profile) + measurement-agent option, escrow messaging, demo confirmation screen. Storefront CTAs now launch it. Verified end-to-end in browser through the measurements step, no console errors. Noted plan for images: curate free-licensed authentic Nigerian fashion photos (Unsplash/Pexels), NOT Instagram scraping (copyright risk).
- **2026-07-23 (session 3)** — Restarted stack; **Ronsho now runs on http://localhost:3010** (port 3000 is taken by another project, StudentCribHub); made server CORS accept any localhost port in dev. **Built the Tailor Profile storefront** on live data (`api.tailors.get`) with "Start Custom Order" CTA, escrow trust badge, and "Continue to Measurements" CTA — verified in browser, no console errors. Documented recommended build order (buyer journey = vendor pitch).
- **2026-07-23 (session 2)** — Locked MVP decisions + **strategy reframe: demo-first, built to recruit vendors** (§6). Added commission recommendation (15% headline / founding-vendor 0%→10%) and trust/positioning principles. Built the front-end **data layer**: `lib/api.ts`, `hooks/useApi.ts`, `components/ui/DataStates.tsx` + shimmer CSS, `src/vite-env.d.ts`. **Wired Tailors AND Search pages to live data** — both verified in browser, no console errors. Fixed duplicate-key bug in `ProductGrid`. Flagged authentic-Nigerian-imagery as top demo priority.
- **2026-07-23 (session 1)** — Created this doc. Ran the app end-to-end, confirmed client/server disconnect, did market research.
