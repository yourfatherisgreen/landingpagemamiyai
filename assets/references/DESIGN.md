# DESIGN.md: SMAS Mamiyai Al Ittihadiyah Medan (Taste Skill 2.6 Rework)

## Direction & Architecture
- **Taste Skill Draw:** `threshold` (`subskills/space/SKILL.md`, `--from courtyard,feature,salon,catalogue,threshold`) adapted with institutional WordPress clarity for SMAS Mamiyai Al Ittihadiyah Medan (Jl. Bromo No. 25, Kec. Medan Area, Kota Medan).
- **Visual Language:** Architectural Editorial Institutional School. Grounded archival paper, deep Al Ittihadiyah forest threshold, asymmetric 6-column `ts-flow` storytelling (8 distinct sections on `/`), and orientation-accurate documentary school photography.
- **Antislop Dials:** `ENERGY 2 / RHYTHM 3 / MOTION 2`
  - **ENERGY 2:** Calm, authoritative, welcoming presence built for parents and prospective students.
  - **RHYTHM 3:** Deliberately varied asymmetric section compositions across all 8 sections of `/` (`threshold` opening, overlapping 4-pillar bridge, portrait-plus-landscape editorial split, interactive orientation-aware extracurricular stage, archival Visi/Misi ledger, two-up seam-captioned news, facts-first SPMB ledger, uncropped official banner action strip).
  - **MOTION 2:** Restrained institutional motion (play-once AOS scroll reveals `16px` over `520ms` with `85-90ms` stagger, `.ts-button` radial invert hover, sticky header scroll shadow, `translateY(-4px)` card lift + `scale(1.03)` thumbnail zoom, `200ms` filter/tab cross-fade); zero bounce, zero parallax, full `prefers-reduced-motion` support.

## Color Palette (WCAG AA/AAA Verified via `contrast-check.py`)
- **Threshold Forest (`--forest`):** `#0A3629` (opening threshold, page header banners, solid institutional buttons)
- **Footer Deep Forest (`--forest-deep`):** `#0B1F19` (institutional footer with `#D7E6DF` text: `13.29:1`)
- **Archival Paper (`--paper`):** `#FBF9F1` (primary warm editorial background)
- **Soft Sage Wash (`--sage-wash`):** `#EEF4F0` (alternating quiet chapter surface, Visi & Misi plate)
- **Elevated Surface (`--surface-white`):** `#FFFFFF` (interactive directories, floating bridge, data ledgers)
- **Primary Ink (`--ink`):** `#1C2621` (`14.77:1` on `#FBF9F1`, `10.17:1` on `#FACC15`)
- **Secondary Ink (`--ink-muted`):** `#4B5851` (`7.08:1` on `#FBF9F1`)
- **Threshold Ivory Ink (`--ivory`):** `#FBF9F1` (`12.67:1` on `#0A3629`) & Soft Mint `#C7E3D7` (`9.79:1` on `#0A3629`)
- **Single Deliberate Accent (School Yellow):** `#FACC15` (hover `#EAB308`, `#1C2621` ink: `10.17:1` / `8.12:1`), warm banner wash `#FEF9E3` with `#E5C76B` hairline rule.

## Typography
- **Primary Typeface:** `Figtree` (`next/font/google`, weights `400, 500, 600, 700`, `OFL.txt` kept in `public/fonts/OFL.txt`).
- **Display Titles (`.ts-title`):** `Figtree` weight `400`, letter-spacing `-0.015em`, tight editorial line-height `1.06`, fluid `clamp()` sizing.
- **Navigation:** `Figtree` weight `500`, native letter-spacing, near `15-16px` readability.
- **Editorial Body:** `Figtree` weight `400`, `leading-[1.68]`, `max-w-[58ch]` reading measure.

## Media Orientation Discipline
- Landscape photos (`kegiatan-bersama-1..3.jpeg` `3:2`, `ekskul-drama.jpeg` `4:3`, `ekskul-pramuka.jpeg` `5:4`, `ekskul-tari-3.jpeg` `4:3`, `hero-banner.png` `2:1`) render in landscape frames.
- Portrait photos (`hero-sekolah.jpeg` `9:16`, `ekskul-futsal-1.jpeg` `2:3`, `ekskul-futsal-2.jpeg` `9:16`, `ekskul-tari-1.jpeg` `3:4`, `ekskul-tari-2.jpeg` `3:4`) render in dedicated vertical/portrait frames or `object-top` pairings so student faces are never cropped off.
