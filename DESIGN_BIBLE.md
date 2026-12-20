# Design Bible — Welcomhotel by ITC Hotels, Prayagraj

## 1. Emotional direction
Quiet Luxury × Heritage Grandeur. Twilight at Civil Lines: warm obsidian walls, champagne light, the calm of the Sangam. Restraint over decoration; every element earns its space.

## 2. Colour tokens
| Token | Hex | Use |
|---|---|---|
| obsidian | #0E0C0A | page bg (dark) |
| espresso | #1C1612 | cards, admin surfaces |
| teak | #3A2A1E | borders, deep accents |
| gold | #C9A66B | CTAs, rules, icons |
| gold-light | #E8D3A6 | hover, highlights |
| ivory | #F5EFE3 | primary text on dark, light sections |
| sandstone | #D9CBB3 | secondary text |
| sangam | #4B5A63 | slate accent, muted UI |
| emerald | #0F5B46 | WhatsApp dock |

Contrast: ivory on obsidian ≈ 17:1; gold on obsidian ≈ 8.5:1; obsidian on gold ≈ 8.5:1 (button text). Never put sangam text on obsidian below 18px.
Glass surface: `rgba(28,22,18,.55)` + `backdrop-blur(18px)` + 1px `rgba(201,166,107,.25)` border.
Gold gradient: `linear-gradient(135deg,#E8D3A6,#C9A66B 50%,#9C7A41)`.

## 3. Typography
Display: Cormorant Garamond (400/500/600, italic for pull-quotes). Body/UI: Plus Jakarta Sans.
Fluid scale: display `clamp(2.75rem,7vw,6.5rem)` / lh 1.02 / ls -0.02em; h2 `clamp(2rem,4vw,3.5rem)` / 1.1; h3 `clamp(1.35rem,2vw,1.75rem)`; body `clamp(.95rem,1.1vw,1.05rem)` / 1.7; eyebrow .72rem, uppercase, ls .28em, gold.

## 4. 3D & motion
- Hero: R3F Canvas, `dpr={[1,1.5]}`, ~600 gold dust points (drei `Points`), 2 floating silk planes (MeshPhysicalMaterial, transmission off on mobile), warm key light + sangam rim light. Camera eases toward mouse (lerp .04) and scroll progress.
- Cards: CSS perspective 1000px, ±8° tilt, specular gold sheen following pointer.
- Lenis smooth scroll; reveals use `ease [0.22,1,0.36,1]`, 0.9s, stagger .08s.
- Guardrails: lazy `dynamic(ssr:false)` Canvas; skip 3D on `prefers-reduced-motion`, `deviceMemory<=4`, or width<640 (static gradient + CSS dust fallback).

## 5. Layout
12-col grid, max 1440px, gutters 24/32px, section padding `clamp(5rem,10vw,10rem)`. Asymmetry: text spans 5 cols, imagery 7 cols offset by 1; alternate sides per section.

## 6. Components
Navbar (transparent → glass on scroll) · QuickBookBar (glass, floats over hero bottom) · BookingDrawer · ConciergeDock (call + WhatsApp, bottom-right) · RoomCard/RoomModal · DiningTabs · BanquetExplorer · GalleryLightbox · ReviewsCarousel · Admin: Sidebar, KpiCard, DataTable, StatusPill, SettingsForm.

## 7. Data
See `supabase/schema.sql`. Public reads only active content; anyone may INSERT bookings; everything else admin-only via `is_admin()`.
