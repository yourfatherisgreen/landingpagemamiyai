# DESIGN.md: SMAS Mamiyai Al Ittihadiyah Medan

## Identity & Direction
- **Institution:** SMAS Mamiyai Al Ittihadiyah Medan (Jl. Bromo No. 25, Kec. Medan Area, Kota Medan, Sumatera Utara)
- **Visual Language:** Editorial Institutional Islamic School (warm, credible, grounded, built for parents and prospective senior high school students)
- **Antislop Dials:** `ENERGY 2 / RHYTHM 2 / MOTION 2`
  - **ENERGY 2:** Authoritative and welcoming institutional presence without startup hype.
  - **RHYTHM 2:** Varied section compositions across the page (full-bleed photographic hero, overlapping 4-pillar bridge, editorial split, interactive photo-strip, news grid, warm amber SPMB action block) with 64-96px section breathing room.
  - **MOTION 2:** Calm, predictable institutional motion (play-once AOS-style scroll reveals `16px` over `500ms` with `80-100ms` grid stagger, sticky navbar scroll shadow, `translateY(-4px)` card lift + `scale(1.03)` thumbnail zoom, `200ms` filter/tab cross-fade); zero bounce, zero parallax, respects `prefers-reduced-motion`.

## Color Palette (WCAG AA Verified)
- **Core Emerald Deep:** `#064E3B` (hero scrim, deep accents, dark borders)
- **Core Emerald Primary:** `#065F46` (page header banners, secondary solid buttons, active indicators)
- **Soft Emerald Tint:** `#ECFDF5` (active pill bg, subtle Visi & Misi card), `#D1FAE5` (text on deep emerald), `#A7F3D0` (subtle emerald border)
- **Single Deliberate Accent (School Yellow):** `#FACC15` (hover `#EAB308`) for primary SPMB CTA with `#0F172A` text (`11.66:1` resting / `9.31:1` hover, PASS AAA; never white text on yellow), `#FFFBEB` + `#FCD34D` border for SPMB highlight banners, `#FDE68A` for hero motto highlight
- **Neutrals:** `#0F172A` (headings & dark slate footer), `#1E293B` (footer divider/surface), `#475569` (body copy), `#CBD5E1` / `#E2E8F0` (hairline borders), `#F8FAFC` (alternating soft paper surface), `#FFFFFF` (primary surface)

## Typography
- **Display / Headings:** `Merriweather` (Bold 700), `tracking-[-0.02em]`, chosen for institutional academic authority.
- **Body / UI:** `Plus Jakarta Sans` (400, 500, 600, 700), `leading-[1.7]` on narrative copy (`max-w-[65ch]`).
- **Fluid Scale:** Use `clamp()` on H1 and H2 so mobile and tablet viewports scale cleanly without oversized desktop type.

## Radii, Elevation & Layout
- **Container:** `max-w-7xl` (`1280px`) with `px-4 sm:px-6 lg:px-8`.
- **Radii:** `rounded-lg` (`8px`) for buttons, `rounded-xl` (`12px`) for content cards, `rounded-2xl` (`16px`) for featured panels/banners, `rounded-full` strictly for filter chips and functional status badges.
- **Elevation:** Flat surfaces with `1px` borders by default; reserve layered shadow strictly for the overlapping Floating 4-Pilar Bar and subtle hover lift.
- **Accessibility:** Minimum `44x44px` tap targets, base-layer `cursor: pointer` on enabled interactive elements, visible `3:1` `:focus-visible` ring, native `<dialog>` lightbox, semantic HTML/CSS org chart.
