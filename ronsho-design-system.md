# Ronsho Design System

Extracted from the landing page. All new pages must reference this document for consistency.

---

## Typography

**Font family:** `GCArturm` (embedded, 9 weights: 100–900)
**Fallback:** `sans-serif`

| Use | Size | Weight |
|-----|------|--------|
| Hero tagline — "Shop" | 64px | 500 (medium) |
| Hero tagline — rest | 40px | 300 (light) |
| Rotating word | 64px | 500 |
| Section title (h2) | 20px | 700 (bold) |
| Banner title | 28px | 500 (medium) |
| Promo banner title | 40px | 500 |
| Promo banner subtitle | 24px | 400 |
| CTA heading | 40px | 500 |
| CTA body | 18px | 400 |
| Nav links | 20px | 500 |
| Search field label | 11px | 600, UPPERCASE, letter-spacing 0.07em |
| Search field input | 15px | 400 |
| Product card name | 18px | 400 |
| Product card price | 15px | 700 |
| Product card old price | 12px | 400 |
| Maker badge name | 11px | 600 |
| Stars | 9px | — |
| Category label | 20px | 600 |
| Where-from label | 20px | 700 |
| Footer heading | 12px | 600, UPPERCASE |
| Footer links | 13px | 400 |
| Footer description | 13px | 400 |
| Footer copyright | 12px | 400 |
| See All links | 13px | 500 |

---

## Colors

### Core palette
| Token | Value | Use |
|-------|-------|-----|
| `--y` | `#FFC015` | Primary yellow — CTA, highlights, search button |
| `--ps` | `#FF698D` | Pink — "See All" links, accents |
| `--tx` | `#191917` | Primary text, dark backgrounds |
| `--w` | `#fff` | White backgrounds |
| `--bd` | `#e8e8e4` | Card borders |
| `--purple` | `#9C55F9` | Purple accent |

### Background system
| Context | Color |
|---------|-------|
| Page (white sections) | `#fff` |
| Nav | `#191917` |
| Hero | `#0a0a0a` |
| Dark sections (categories, where-from, CTA, footer) | `#0d0d0d` |
| Categories slider bg | `#111` (inside `#0d0d0d`) |
| Search widget | `rgba(21,21,21,0.80)` + backdrop blur 18px |
| Color dropdown | `#1e1e1e` |
| Flatpickr calendar | `#272724` |

### Gradients
| Name | Value | Use |
|------|-------|-----|
| `--gp` | `linear-gradient(135deg, #FF698D, #FF55E0)` | New Arrivals banner |
| `--btn-gp` | `linear-gradient(135deg, #F8C538, #C746D5, #9C55F9)` | Try On button |
| Men banner | `linear-gradient(135deg, #5A8FFF, #8EB4FF)` | — |
| Women banner | `linear-gradient(135deg, #FF5F8F, #FF9DC6)` | — |
| Kids banner | `linear-gradient(135deg, #8BFFA0, #FDFF8B)` | Use dark text `#191917` |
| Couple banner | `linear-gradient(135deg, #FF8C5A, #FF5F8F)` | — |
| Corporate banner | `linear-gradient(135deg, #1a1a1a, #3a3a3a)` | — |
| Promo banner | `linear-gradient(to right, #FFC015 0%, #d4d98a 55%, #a8c8d8 100%)` | — |
| CTA card | `#FFC015` solid yellow | — |

### Semantic colors
| Use | Color |
|-----|-------|
| Old/strikethrough price | `#e53935` |
| Star filled | `#FFC015` |
| Star empty | `#d0d0d0` |
| Flatpickr selected | `#FFD562` |
| Nav hover | `#FFC115` |

---

## Spacing

| Token | Value | Use |
|-------|-------|-----|
| `--m` | `120px` | Page horizontal margin (left/right) |
| `--gap` | `56px` | Vertical section padding-top |

### Component spacing
| Component | Value |
|-----------|-------|
| Nav height | `100px` |
| Search widget min-height | `76px` |
| Search field padding | `16px 24px` |
| Section divider width | `1px` |
| Card height | `381px` |
| Card image area height | `276px` |
| Card border-radius | `20px` |
| Banner border-radius | `16px` |
| Banner min-height | `110px` |
| Banner padding | `20px 32px` |
| Banner circle size | `80×80px` |
| Banner circle gap | `16px` |
| Category circle size | `216×216px` |
| Category slider gap | `32px` |
| Category slider left peek | `80px` (instead of `120px`) |
| Where-from card size | `320×420px` |
| Where-from slider gap | `16px` |
| CTA card min-height | `300px` |
| CTA image width | `420px` |
| CTA text padding | `48px 56px` |
| Footer padding | `56px var(--m) 32px` |
| Footer links gap | `64px` |
| Product grid gap | `12px` |

---

## Borders & Shadows

| Component | Value |
|-----------|-------|
| Card border | `1px solid #e8e8e4` |
| Card hover shadow | `0 8px 28px rgba(0,0,0,.12)` |
| Maker badge shadow | `0 2px 8px rgba(0,0,0,.15)` |
| Promo banner inner shadow | `inset 0 0 31.3px rgba(255,255,255,0.71)` |
| Search widget border | `1px solid rgba(255,255,255,.1)` |
| Search widget border-radius | `14px` |
| Color dropdown border | `1px solid rgba(255,255,255,.12)` |
| Color dropdown border-radius | `12px` |
| Flatpickr border-radius | `16px` |
| Flatpickr day border-radius | `8px` |
| Category circle border | `3px solid rgba(255,255,255,.15)` |
| Category circle hover border | `3px solid #FFC015` |
| Where-from card border-radius | `14px` |
| CTA card border-radius | `20px` |
| Footer top border | `1px solid rgba(255,255,255,.06)` |

---

## Components

### Nav
- Sticky, z-index 100, height 100px, background `#191917`
- Logo: 32px height
- Links: 20px / 500 weight, `rgba(255,255,255,0.85)`, hover `#FFC115`
- Order: Explore → Tailors → Fabrics → Ready Made
- Right side: Try On button (45px) | Become a Vendor (outlined pill) | cart + profile icons

### Search Widget
- Dark glass: `rgba(21,21,21,0.80)` + `backdrop-filter:blur(18px)`
- 3 fields separated by 1px dividers: Style (text) | Delivery Date (Flatpickr) | Color (custom dropdown)
- Search button: yellow `#FFC015`, full height, flush right, search icon + "Search" text, border-radius `0 14px 14px 0`
- Field labels: 11px / 600 / UPPERCASE
- Flatpickr: min date = tomorrow, `dateFormat: 'd / m / Y'`, `disableMobile: true`

### Product Card
- Height 381px, border-radius 20px, white background
- Image area: 276px, object-fit cover
- Maker badge: top-right, white bg, 8px border-radius, VJ logo + name + stars
- Stars: ★ filled `#FFC015`, ★ empty `#d0d0d0`, 9px, 1px border-radius
- Chevrons: bottom-right, 24×24px — left black/white, right yellow
- Info: name 18px/400, price 15px/700, old price 12px strikethrough red
- Hover: Try On button slides in from right, scale image 1.03
- Float-in: opacity 0 → 1, translateY(32px) → 0, staggered by column × 0.1s

### Section Banner (circle style)
- Border-radius 16px, min-height 110px, padding 20px 32px
- Title: 28px / 500 (medium), color matches section (white except Kids = `#191917`)
- 4 circles: 80×80px, border-radius 50%, border `rgba(255,255,255,0.5)`, 16px gap, pushed right
- Each section has its own gradient (see Colors → Gradients)

### Promo Banner
- Border-radius 20px, yellow→green→blue gradient
- Inner white shadow: `inset 0 0 31.3px rgba(255,255,255,0.71)`
- Title 40px/500, subtitle 24px/400
- 3D % image: absolute right, height 528px, overflows top and bottom

### Category Slider (dark)
- Background `#0d0d0d`, inside a `.dark-body` wrapper
- Circles: 216×216px, horizontal scroll, no scrollbar, drag enabled
- Left peek at 80px (not full 120px margin) to signal scrollability
- Overlay: `rgba(0,0,0,0.38)` → `rgba(0,0,0,0)` on hover, label fades out on hover
- Hover: yellow border, scale 1.04

### Where Are You From Slider (dark)
- Same dark body, same peek/scroll pattern as categories
- Cards: 320×420px, 3/4 aspect, border-radius 14px
- Overlay: `rgba(0,0,0,0.70)` → `rgba(0,0,0,0)` on hover
- Label: white, stays visible through hover (does NOT fade)

### App CTA Card
- Yellow `#FFC015` background, border-radius 20px, `overflow:hidden`
- Image: 420px wide, covers left panel, object-position top center
- Text: flex:1, padding 48px 56px, heading 40px/500, body 18px/400
- Sign up button: white bg, dark text, 45px height, 24px border-radius, right-aligned

### Footer
- Background `#0d0d0d`, top border `rgba(255,255,255,.06)`
- Layout: brand+description left (max-width 260px) | Company/Services/Support grouped right
- Links gap: 64px between columns
- Logo: 22px height, inverted to white
- Description: 13px, `rgba(255,255,255,.35)`
- Column headers: 12px / 600 / UPPERCASE / `rgba(255,255,255,.7)`
- Links: 13px, `rgba(255,255,255,.4)`, hover `#FFC015`
- Bottom bar: copyright left, "Made with ♥ in Nigeria" right

---

## Page Structure / Layout Pattern

```
Nav (dark, sticky)
  ↓
Hero (dark, 100vh) — only on landing/main pages
  ↓
White sections (flow continuously)
  - Promo banner
  - Discounted Items
  - New Arrivals (with banner)
  ↓
Dark break — Categories slider
  ↓
White sections continue
  - Men, Women, Kids, Couple, Corporate (each with banner)
  ↓
Dark section (from here to end of page)
  - Where are you from slider
  - App CTA card
  - Footer
```

---

## Animations & Transitions

| Effect | Value |
|--------|-------|
| Hero image fade-in | `opacity 0→1, scale 1.03→1, 1s ease` |
| Hero Ken Burns | `scale 1→1.08, translate 0→-1%/1%, 18s infinite alternate` |
| Rotating word | `translateY 0→-110%, 0.52s cubic-bezier(0.76,0,0.24,1)` |
| Rotating interval | `2800ms` |
| Card float-in | `opacity 0→1, translateY 32px→0, 0.55s ease, stagger 0.1s/col` |
| Card image hover | `scale 1→1.03, 0.4s ease` |
| Try On hover | `opacity 0→1, translateX 8px→0, 0.3s ease` |
| Nav link hover | `color transition 0.2s` |
| Category circle hover | `scale 1→1.04, border-color, 0.3s` |
| Category overlay hover | `background 0.3s ease` |
| Where-from hover | `image scale 1→1.05, overlay 0.35s ease` |
| Color chevron open | `rotate 180deg, 0.2s` |
| Dropdown open/close | `display none/flex (instant)` |

---

## Z-index Stack

| Layer | Value |
|-------|-------|
| Nav | 100 |
| Color dropdown | 300 |
| Flatpickr calendar | (managed by library) |

---

## JavaScript Patterns

- **No inline `onclick` attributes** — all interactions use `addEventListener`
- **Color dropdown:** `data-hex` / `data-name` on `.color-opt` elements
- **Flatpickr:** loaded from CDN `cdnjs.cloudflare.com/ajax/libs/flatpickr/4.6.13/`
- **Sliders:** mousedown/mouseleave/mouseup/mousemove drag-to-scroll
- **Card observer:** IntersectionObserver with threshold 0.12
- **Rotating word:** `window.addEventListener('load', ...)`, measures word width dynamically

---

## External Dependencies

| Lib | Version | CDN |
|-----|---------|-----|
| Flatpickr CSS | 4.6.13 | cdnjs.cloudflare.com |
| Flatpickr JS | 4.6.13 | cdnjs.cloudflare.com |
