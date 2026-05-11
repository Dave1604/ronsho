# Ronsho — Developer Handover Document
**Project:** Ronsho Nigerian Fashion Marketplace  
**Date:** April 25, 2026  
**Handover to:** Development Team  
**Document type:** Design-to-development handover

---

## 1. Project Overview

Ronsho is a Nigerian bespoke fashion e-commerce marketplace that connects users with tailors, ready-made fashion, and premium fabrics. The platform serves three primary user types:

- **Buyers** — browse products, book tailors, purchase fabrics
- **Tailors/Vendors** — list services, manage orders, showcase portfolio
- **Admins** — platform management

The current deliverable is a **complete UI prototype** — 5 fully designed and interactive HTML pages ready to be converted into a production application.

---

## 2. Prototype Files

The following HTML files are the design prototype. They are self-contained with all assets (fonts, images) embedded as base64. They should be used as the **pixel-perfect design reference** for development — do not deploy these files directly.

| File | Page | Description |
|------|------|-------------|
| `ronsho.html` | Landing Page | Main homepage with hero, product sections, category slider, CTA |
| `ronsho-search.html` | Search Results | Filtered product search with sidebar, grid/list/map views |
| `ronsho-tailors.html` | Tailors Listing | Browse all tailors with filters and search |
| `ronsho-tailor-profile.html` | Tailor Profile | Individual tailor page with portfolio, reviews, booking |
| `ronsho-fabrics.html` | Fabrics Catalog | Browse and purchase fabrics by type and occasion |

**Pages still to be designed** (coming in next design sprint):
- Product Detail page
- Checkout / Booking flow
- User Profile
- Vendor Dashboard
- About / Brand page

---

## 3. Recommended Tech Stack

### Frontend
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Component library:** shadcn/ui (for forms, dialogs, tooltips)
- **Date picker:** Flatpickr or react-flatpickr
- **Animations:** Framer Motion
- **Icons:** Lucide React

### Backend
- **Runtime:** Node.js
- **Framework:** Next.js API routes (for simple endpoints) or NestJS (for complex backend)
- **Database:** PostgreSQL via Prisma ORM
- **Auth:** NextAuth.js or Clerk
- **File storage:** Cloudinary (for product images, portfolio photos)
- **Search:** Algolia or MeiliSearch

### Payments
- **Primary:** Paystack (Nigerian payment gateway — cards, bank transfer, USSD)
- **Secondary:** Flutterwave as fallback

### Deployment
- **Frontend + API:** Vercel
- **Database:** Supabase or Railway
- **CDN:** Cloudinary for media

---

## 4. Design System

All values below must be implemented as design tokens / CSS variables across the application.

### Color Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--y` | `#FFC015` | Primary yellow — CTAs, highlights, selected states |
| `--ps` | `#FF698D` | Pink accent — links, tags, secondary actions |
| `--tx` | `#191917` | Primary text, dark backgrounds |
| `--bd` | `#e8e8e4` | Borders, dividers |
| `--purple` | `#9C55F9` | Accent, badges |
| `--w` | `#fff` | White |

### Tailwind Config (add to tailwind.config.ts)
```ts
colors: {
  yellow: '#FFC015',
  pink: '#FF698D',
  dark: '#191917',
  border: '#e8e8e4',
  purple: '#9C55F9',
}
```

### Typography
- **Font:** GC Arturm (custom font, 9 weights: 100–900)
- Font files are in the prototype's base64 — extract or re-license for production
- Fallback: `sans-serif`

### Spacing
| Token | Value | Usage |
|-------|-------|-------|
| `--m` | `120px` | Page horizontal margin (left/right padding) |
| `--gap` | `56px` | Section vertical spacing |

### Breakpoints (to be defined in development)
- Mobile: < 768px
- Tablet: 768px – 1024px  
- Desktop: > 1024px
- The prototype is designed desktop-first — mobile responsive design is pending

---

## 5. Page-by-Page Component Breakdown

### 5.1 Global Components

#### Navigation (`<Nav />`)
- Sticky, `top: 0`, `z-index: 100`
- Background: `#191917`
- Height: `100px`
- Left: Ronsho logo (links to homepage)
- Center: Links — Home, Explore, Tailors, Fabrics, Ready Made
- Right: Try On button (SVG) | Become a Vendor (outlined pill) | Cart icon | Profile icon
- Hover state: `#FFC015`

#### Footer (`<Footer />`)
- Background: `#0d0d0d`
- Left: Logo + brand description (max-width 260px)
- Right: 3 link groups — Company, Services, Support (64px gap between groups)
- Bottom bar: copyright left, tagline right
- Divider: `1px solid rgba(255,255,255,0.08)`

---

### 5.2 Landing Page (`/`)

#### Hero Section
- Full viewport height (`100vh`)
- 3 hero images side by side, Ken Burns animation + fade-in
- Dark overlay: `linear-gradient(to top, rgba(0,0,0,.82), rgba(0,0,0,.18), rgba(0,0,0,.38))`
- **Search Widget** (centered, max-width 1544px):
  - Glass effect: `rgba(21,21,21,0.80)` + `backdrop-filter: blur(18px)`
  - 3 fields: Style (text) | Delivery Date (date picker) | Color (custom dropdown)
  - Yellow Search button
  - On submit: navigate to `/search?q=...&date=...&color=...`
- **Tagline:** "Shop [rotating word] for Weddings, Events & Anniversaries"
  - Rotating words: Tailors, Fabrics, Ready Made, Style, Ronsho
  - Interval: 2800ms, animated width transition

#### Sticky Bottom Search Bar
- Position: `fixed`, `bottom: 0`
- Shows only after scrolling past hero (`IntersectionObserver` or scroll event)
- Background: `rgba(21,21,21,0.88)` + blur
- Single text input + Search button
- Slides up with CSS transition

#### Promo Banner
- Gradient: yellow→green→light blue
- Inner glow: `inset 0 0 31.3px rgba(255,255,255,0.71)`
- Left: text ("Shop items Up to 90% OFF")
- Right: 3D percentage image (overflows top)

#### Product Sections
Each section (Discounted, New Arrivals, Men, Women, Kids, Couple, Corporate) follows this pattern:

**Circle Banner** (for named sections, not Discounted):
- Border-radius: 16px, min-height: 110px
- Title: 28px / weight 500
- Right side: 4 circular product thumbnails (80×80px, 16px gap)
- Each section has unique gradient (see design tokens)

**Product Grid:**
- 4 columns, gap: 12px
- 8 cards per section

**Product Card** (`<ProductCard />`):
```
Height: 381px
Border-radius: 20px
Border: 1px solid #e8e8e4

Image Area (276px):
  - object-fit: cover, scale(1.03) on hover
  - Delivery badge: top-left, dark pill with clock icon
    Style: rgba(25,25,23,0.72) + backdrop-filter blur
  - Card tag (New/Sale/Top Rated): top-left (when no delivery badge overlap)
  - Chevrons: bottom-right — left dark, right yellow (24×24px each)

Info Area:
  - Product name: 16-18px / weight 400
  - Vendor row (space-between):
      Left: 16px circular logo + vendor name (12px/500/grey)
      Right: ★ rating score (12px/700/grey)
  - Price row (space-between):
      Left: price (15px/700) + old price (12px, red, strikethrough)
      Right: Try On button (appears on hover, slides in from right)

Animations:
  - Float-in via IntersectionObserver, opacity 0→1, translateY(24px→0)
  - Staggered: column index × 0.1s delay
```

#### Categories Slider
- Dark background `#0d0d0d`
- Horizontal drag scroll (mouse + touch)
- Left peek: 80px (signals scrollability)
- 216×216px circular images
- Overlay fades on hover, label fades on hover

#### Where Are You From
- Dark background, horizontal drag scroll
- 320×420px cards
- 70% black overlay → 0% on hover
- Label stays white throughout

#### App CTA
- Yellow background `#FFC015`
- Left: fashion image (420px wide, overflows top)
- Right: heading, description, Sign Up button (right-aligned)

---

### 5.3 Search Results Page (`/search`)

#### URL Parameters
- `?q=` — search query (pre-fills style input, updates results heading)
- `?date=` — delivery date
- `?color=` — selected color

#### Search Bar
- Light theme (white background)
- Same 3-field layout as hero widget
- Flatpickr: `position: 'auto left'` to prevent viewport overflow

#### Layout
- Left sidebar: 280px fixed, sticky (`top: 120px`)
- Right results area: `flex: 1`

#### Sidebar Filters
1. **Category** — pill buttons
2. **Price Range:**
   - Two text inputs (Min/Max) with labels, transparent bg, border only
   - Both use `flex: 1; min-width: 0` to stay within 280px
   - Dual-handle range slider below
3. **Rating** — checkboxes
4. **Color:**
   - "Any Color" conic gradient pill (top, toggleable)
   - 10 color swatches in 5-column grid with labels
   - Multi-select (multiple colors can be active simultaneously)
   - Selecting Any Color deselects all individual swatches
5. **Fabric** — checklist
6. **Style** — checklist
7. **Delivery Date** — Flatpickr

#### Results
- Active filter pills: white bg, `1.5px solid #191917`, dark text, × to remove
- Sort dropdown: Newest / Price Low-High / Price High-Low / Top Rated
- View toggle: Grid | List | Map
- **Grid:** 3 columns, same ProductCard as landing
- **List:** full-width cards with description, Add to Cart + Try On
- **Map:** dark Lagos map with tailor price pins, tailor cards below
- Pagination

#### Recommendations Section
- Below results, white background
- "Recommended for You" + contextual subtitle
- 4-column product grid, 8 cards

---

### 5.4 Tailors Page (`/tailors`)

#### Banner
- Height: 307px
- Full-width image with dark overlay
- Title: "Tailors" — 72px / weight 500 (medium, not bold)
- Subtitle below

#### Sticky Search Bar
- Sticks below nav (`top: 100px`)
- Single input + Search button
- Filter chips: Men | Women | All | Agbada | Bridal | Senator | Kaftan | Corporate | Ankara | Aso-ebi | Kids

#### Tailor Card (`<TailorCard />`)
```
Border-radius: 20px
Hover: translateY(-4px) + box-shadow

Portfolio area (200px):
  - 3-column image grid
  - Logo badge: 52px circle, positioned bottom-left (-24px offset)
    border: 3px solid white, box-shadow
  - Featured badge: top-left, yellow

Info area:
  - Name + Verified badge (green, rounded pill)
  - Location (with pin icon)
  - Rating row (space-between):
      Left: ★ score (reviews count)
      Right: delivery time (e.g. "5–7 days")
  - Footer (space-between):
      Left: "From ₦25,000"
      Right: "Book" button (dark bg)
```

#### Sections
- Top Rated (4 cards)
- Near You in Lagos (4 cards)
- Recommended for You (4 cards)
- Browse by Category (6 category cards)

---

### 5.5 Tailor Profile Page (`/tailors/[id]`)

#### Hero
- Dark `#191917` background
- Tailor photo (160×160px, border-radius 20px)
- Verified badge, name, tagline, meta row (location, rating, response time, member since)
- CTA: Book Now (yellow) + Send Message (outlined) + Save to Favourites

#### Stats Bar
- 5 stats: Orders Completed | Reviews | Avg Rating | Avg Delivery | Experience
- White background, bordered, sticky below hero

#### Sticky Tabs
- Overview | Portfolio | Reviews | Packages
- Clicking scrolls to section

#### Main Content
- About (text + specialty pills)
- Portfolio (3-col grid, hover overlay)
- Reviews (rating breakdown bars + individual reviews with images)

#### Sidebar (sticky, 340px)
- Booking form: Style | Delivery Date | Fabric | Notes | Request Booking button
- Packages: Basic / Premium / Luxury (selectable, active state)
- Details card: location, turnaround, languages, member since

---

### 5.6 Fabrics Page (`/fabrics`)

#### Banner
- Same style as tailors (307px, medium weight title)

#### Filters
- Sticky search bar with type chips: Men | Women | All | Ankara | Aso-oke | Adire | Lace | Brocade | George | Cotton
- Occasion chips: All Occasions | Wedding | Owambe | Corporate | Casual | Traditional | Burial | Bridal

#### Fabric Card (`<FabricCard />`)
```
Border-radius: 16px
Display: flex-column
Hover: translateY(-3px) + box-shadow

Image (200px):
  - New/Featured badge: top-left
  - Wishlist heart: top-right (appears on hover)

Info:
  - Material type label (uppercase, 11px, grey)
  - Fabric name (15px/600)
  - Vendor logo (18px) + vendor name
  - Color dots (14px circles, multi-color)
  - Price per yard (16px/800) — sits above footer, NO divider
  
Footer (no border/divider):
  - Send to Tailor button (outlined, flex:1)
  - Buy button (yellow, flex:1)
```

#### Sections
- Ankara | Aso-oke | Adire | Lace
- Mid-page feature banner: "Pick your fabric. We'll find your tailor."

---

## 6. Key Interactions & Behaviours

### Search Flow
1. User types in hero search widget → clicks Search
2. Navigates to `/search?q=agbada&date=...&color=...`
3. Search page reads URL params, pre-fills inputs, updates results heading

### Tailor Booking Flow
1. User finds tailor on `/tailors` or `/search` map view
2. Clicks card → goes to `/tailors/[id]`
3. Fills booking form in sidebar
4. Clicks "Request Booking" → goes to checkout/booking page (TBD)

### Fabric → Tailor Flow
1. User finds fabric on `/fabrics`
2. Clicks "Send to Tailor" → goes to `/tailors` filtered by fabric type

### Try On
- "Try It On" button uses AI virtual try-on feature (integration TBD)
- Button appears on hover on product cards (slides in from right)
- Also available in nav as standalone CTA

---

## 7. Animation Specs

| Component | Animation | Values |
|-----------|-----------|--------|
| Product cards | Float-in on scroll | opacity 0→1, translateY(24px→0), 0.55s ease, staggered by column ×0.1s |
| Hero images | Ken Burns | scale(1)→scale(1.08) translate(-1%,1%), 18s ease-in-out infinite alternate |
| Hero images | Fade in | opacity 0→1, 1s ease, staggered 0.35s per image |
| Rotating word | Slide up | 0.52s cubic-bezier(0.76,0,0.24,1), width transition on wrap |
| Sticky bottom bar | Slide up | translateY(100%)→translateY(0), 0.3s ease |
| Product image | Scale on hover | scale(1.03), 0.4s ease |
| Try On button | Slide in | opacity 0→1, translateX(8px→0), 0.3s ease |

---

## 8. Responsive Design Notes

The prototype is **desktop-first**. Mobile responsive design has not been designed yet. When implementing:

- Page margin `--m: 120px` should reduce to `24px` on mobile
- 4-column product grid → 2 columns on tablet, 1 on mobile
- Sidebar filters → bottom sheet / drawer on mobile
- Hero search widget → stacked fields on mobile
- Horizontal sliders → remain horizontal (swipeable) on mobile
- Sticky bottom search bar → stays (it's already mobile-friendly)

---

## 9. Data Models (Suggested)

### Product
```ts
interface Product {
  id: string
  name: string
  price: number
  originalPrice: number
  images: string[]
  category: 'men' | 'women' | 'kids' | 'couple' | 'corporate'
  style: string        // e.g. "Agbada", "Senator"
  fabric: string       // e.g. "Aso-oke", "Ankara"
  colors: string[]
  vendorId: string
  rating: number
  reviewCount: number
  deliveryDays: string // e.g. "5–7 days"
  tags: string[]       // e.g. ["New", "Top Rated", "Sale"]
  createdAt: Date
}
```

### Tailor
```ts
interface Tailor {
  id: string
  name: string          // Brand/atelier name
  location: string
  bio: string
  specialties: string[]
  portfolio: string[]   // Image URLs
  rating: number
  reviewCount: number
  ordersCompleted: number
  responseTime: string  // e.g. "2 hours"
  deliveryDays: string
  languages: string[]
  memberSince: Date
  verified: boolean
  packages: Package[]
  priceFrom: number
}
```

### Fabric
```ts
interface Fabric {
  id: string
  name: string
  material: string      // e.g. "Ankara", "Aso-oke"
  pricePerYard: number
  vendorId: string
  colors: string[]      // hex values
  images: string[]
  gender: 'men' | 'women' | 'unisex'
  occasion: string[]
  inStock: boolean
  tags: string[]
}
```

### Booking
```ts
interface Booking {
  id: string
  userId: string
  tailorId: string
  style: string
  fabricPreference: string
  deliveryDate: Date
  notes: string
  packageId: string
  status: 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled'
  totalAmount: number
  createdAt: Date
}
```

---

## 10. API Endpoints (Suggested)

```
GET  /api/products              — list products (with filters)
GET  /api/products/:id          — single product
GET  /api/tailors               — list tailors (with filters)
GET  /api/tailors/:id           — tailor profile
GET  /api/fabrics               — list fabrics (with filters)
GET  /api/search?q=             — global search
POST /api/bookings              — create booking
GET  /api/bookings/:userId      — user's bookings
POST /api/auth/register
POST /api/auth/login
GET  /api/recommendations       — personalised recommendations
```

---

## 11. Third-Party Integrations

| Service | Purpose | Notes |
|---------|---------|-------|
| Paystack | Payments | Nigerian cards, bank transfer, USSD |
| Cloudinary | Image hosting | Product images, portfolio, fabric swatches |
| Flatpickr | Date picker | Already in prototype, use react-flatpickr |
| Algolia | Search | Fast product/tailor search with filters |
| Google Maps | Map view on search | Tailor location map |
| Sendgrid | Email | Booking confirmations, notifications |
| Firebase / OneSignal | Push notifications | Order updates |

---

## 12. Important Notes for Developers

1. **Font licensing** — GC Arturm is a custom font embedded in the prototype. Ensure a proper commercial license is obtained before production deployment.

2. **Try On feature** — The "Try It On" button is a placeholder for an AI virtual try-on integration. This needs a third-party AI service (e.g. Google's virtual try-on API or a custom model).

3. **No inline event handlers** — The prototype consistently uses `addEventListener` throughout. Maintain this pattern in React with proper `onClick` props.

4. **Image optimization** — All images in the prototype are base64-embedded. In production, use Next.js `<Image />` component with Cloudinary for optimization.

5. **Flatpickr date picker** — Must be configured with `position: 'auto left'` to prevent viewport overflow on the right side.

6. **Where Are You From section** — This is a cultural personalization feature. It filters content by Nigerian ethnic group (Hausa, Yoruba, Igbo, Ijaw, Edo, Tiv). This needs a user preference setting and filtered product/tailor API.

7. **Paystack** — For Nigeria specifically, ensure Paystack is configured to support NGN currency, bank transfers, and USSD payments in addition to card payments.

8. **Mobile** — The sticky bottom search bar (`position: fixed; bottom: 0`) is already mobile-friendly and should be kept as-is on mobile.

---

## 13. File Delivery

The following files are delivered with this document:

| File | Description |
|------|-------------|
| `ronsho.html` | Landing page prototype |
| `ronsho-search.html` | Search results prototype |
| `ronsho-tailors.html` | Tailors listing prototype |
| `ronsho-tailor-profile.html` | Tailor profile prototype |
| `ronsho-fabrics.html` | Fabrics catalog prototype |
| `ronsho-design-system.md` | Design tokens reference |
| `ronsho-developer-handover.md` | This document |

Open each HTML file directly in a browser to view the interactive prototype. All assets are self-contained — no server or build step required.

---

*Prepared by Ronsho Design Team · April 2026*
