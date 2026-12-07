---
name: Gorod Marine
description: Frosted maritime glass over continuous deep-ocean parallax imagery for Gorod International Agency Pvt. Ltd.
colors:
  deep-cyan: "#006873"
  deep-cyan-hover: "#00505a"
  light-cyan: "#67abaf"
  ice-cyan: "#8fe3e8"
  ice-cyan-bright: "#b8f5f9"
  ocean-abyss: "#071820"
  ocean-card: "#051c26"
  ocean-ink: "#062837"
  brochure-paper: "#f7f7f4"
  brochure-ink: "#0a1c22"
  surface-white: "#ffffff"
  input-surface: "#f8fafc"
  input-border: "#e2e8f0"
  slate-muted: "#64748b"
  error-red: "#dc2626"
typography:
  hero-display:
    fontFamily: "DrukWideMedium, sans-serif"
    fontSize: "clamp(30px, 4.3vw, 72px)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  display:
    fontFamily: "'Articulat CF', 'Outfit', 'Plus Jakarta Sans', sans-serif"
    fontSize: "clamp(38px, 4.4vw, 62px)"
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "'Articulat CF', 'Outfit', 'Plus Jakarta Sans', sans-serif"
    fontSize: "clamp(23px, 2.2vw, 31px)"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "'Articulat CF', 'Outfit', 'Plus Jakarta Sans', sans-serif"
    fontSize: "clamp(18px, 1.8vw, 22px)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  body:
    fontFamily: "'Articulat CF', 'Plus Jakarta Sans', 'Outfit', sans-serif"
    fontSize: "clamp(15px, 1.15vw, 17px)"
    fontWeight: 400
    lineHeight: 1.66
    letterSpacing: "0em"
  label:
    fontFamily: "'Articulat CF', 'Outfit', 'Plus Jakarta Sans', sans-serif"
    fontSize: "12px"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "0.14em"
rounded:
  field: "9px"
  card-sm: "14px"
  card-md: "16px"
  card-lg: "20px"
  header-bottom: "24px"
  section: "clamp(20px, 2.5vw, 32px)"
  pill: "9999px"
spacing:
  xs: "8px"
  sm: "14px"
  md: "20px"
  lg: "32px"
  xl: "48px"
components:
  button-glass-cta:
    backgroundColor: "rgba(255, 255, 255, 0.1)"
    textColor: "{colors.surface-white}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "10px 24px"
  button-primary-submit:
    backgroundColor: "{colors.deep-cyan}"
    textColor: "{colors.surface-white}"
    typography: "{typography.label}"
    rounded: "{rounded.field}"
    height: "52px"
  button-primary-submit-hover:
    backgroundColor: "{colors.deep-cyan-hover}"
  card-frosted-section:
    backgroundColor: "rgba(255, 255, 255, 0.08)"
    textColor: "{colors.surface-white}"
    rounded: "{rounded.section}"
    padding: "clamp(52px, 6vw, 88px) clamp(24px, 4.5vw, 64px)"
  card-frosted-stat:
    backgroundColor: "rgba(5, 28, 38, 0.52)"
    textColor: "{colors.surface-white}"
    rounded: "{rounded.card-md}"
    padding: "20px 20px 18px"
  card-form-surface:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.ocean-ink}"
    rounded: "{rounded.card-lg}"
    padding: "clamp(22px, 2.6vw, 32px) clamp(20px, 2.2vw, 30px)"
  input-field:
    backgroundColor: "{colors.input-surface}"
    textColor: "#0f172a"
    rounded: "{rounded.field}"
    height: "52px"
    padding: "0 16px"
---

# Design System: Gorod Marine

## Overview

**Creative North Star: "Bridge Glass Over Deep Water"**

Gorod Marine's interface pairs a continuous, scroll-linked aerial ocean-to-port parallax canvas with translucent frosted-glass cards and one crisp printed-paper moment in the interactive services brochure. Navigation, editorial metrics, and regional operations float directly over live maritime photography without heavy opaque wrappers, preserving depth while keeping operational copy sharp and scannable across desktop and mobile viewports.

Every surface earns its contrast through controlled translucency and clean geometric structure rather than ornamental clutter. The brand avoids generic agency gradients, neon borders, and decorative dividers, reserving saturated color strictly for maritime teal accents and interactive states.

**Key Characteristics:**
- Continuous four-slice WebP ocean parallax track transitioning from open sea in the Hero to Vizhinjam sunset port terminals in the Contact footer.
- Translucent frosted glass containers (`backdrop-filter`) with 1px specular borders and 20px–32px corners over dark water.
- Contrast-aware fixed header that adapts individual links, logo, CTA pill, and mobile menu icon to dark ink (`#071820`) whenever white panels or forms scroll underneath.
- High-contrast white tactical nomination form card and warm off-white brochure selector panel providing tactile contrast against the surrounding dark ocean.

## Colors

The palette is anchored in deep oceanic abyssal tones, luminous seafoam/ice-cyan accents for maritime telemetry, and high-legibility white and off-white paper surfaces for interactive workflows.

### Primary
- **Deep Maritime Cyan** (`deep-cyan`): Primary brand action color used for submit buttons, active brochure service rows (`#073E45`), active calendar dates, and brochure details panels.
- **Deep Cyan Hover** (`deep-cyan-hover`): Pressed and hover state for primary form actions.

### Secondary
- **Seafoam Cyan** (`light-cyan`): Highlight color for flipping hero vessel categories (`CARRIERS`, `BULKERS`, `TANKERS`, `CRUISES`), italic display accents, and focus indicators.
- **Ice Cyan** (`ice-cyan`) & **Bright Ice Cyan** (`ice-cyan-bright`): Section eyebrows, stat titles, badge labels, and footer contact icons over dark ocean surfaces.

### Neutral
- **Ocean Abyss** (`ocean-abyss`): Root canvas fallback and high-contrast dark ink (`--over-light` header text, dark hover fill).
- **Ocean Card Tint** (`ocean-card`): Semi-translucent dark interior for stat cells and Vizhinjam metric cards inside frosted glass containers.
- **Brochure Paper** (`brochure-paper`) & **Brochure Ink** (`brochure-ink`): Warm off-white background and deep slate ink for the interactive services index panel.
- **Pure White Surface** (`surface-white`), **Slate Input Surface** (`input-surface`), **Input Border** (`input-border`), and **Muted Slate** (`slate-muted`): Clean light surface hierarchy for the PDA nomination form, custom dropdown, and custom ETA calendar picker.
- **Validation Red** (`error-red`): Inline validation border and error messaging in the nomination form.

**The Single-Hue Telemetry Rule.** All maritime accents stay within the deep-teal to ice-cyan spectrum (`184°–192°`); warm sunset tones appear only in photography, never as UI chrome.

## Typography

**Hero Display Font:** `DrukWideMedium` (self-hosted `.woff2`)
**Display & Body Font:** `'Articulat CF'`, falling back to `'Outfit'`, `'Plus Jakarta Sans'`, sans-serif

**Character:** Wide, architectural `DrukWideMedium` commands the hero vessel stage like hull lettering, while geometric `'Articulat CF'` delivers high legibility across editorial narratives, technical port metrics, and interactive forms.

### Hierarchy
- **Hero Display** (700, `clamp(30px, 4.3vw, 72px)` desktop / `clamp(22px, 7.3vw, 38px)` with `scaleY(1.45)` mobile, `1.05` line-height): Uppercase hero framing above and below the rotating vessel fleet.
- **Display** (800, `clamp(38px, 4.4vw, 62px)`, `1.08` line-height, `-0.025em` tracking): Section titles in About Us and Services (`Services` scales up to `clamp(48px, 6vw, 96px)`).
- **Headline** (800, `clamp(23px, 2.2vw, 31px)`, `1.15` line-height, `text-wrap: balance`): Vizhinjam strategic base heading, brochure panel titles, and PDA card headings.
- **Title** (700, `clamp(18px, 1.8vw, 22px)`, `1.2` line-height): Form headings and service details headlines.
- **Body** (400–500, `clamp(15px, 1.15vw, 17px)`, `1.66` line-height, `max-width: 60ch`, `text-wrap: pretty`): Narrative copy, service descriptions, and regional descriptions.
- **Label** (700–800, `11px–13px`, `0.12em–0.16em` tracking, uppercase): Eyebrows (`01 / ABOUT GOROD MARINE`, `02 / SERVICES REGISTER`, `03 / CONTACT`), nav items, button labels, and tabular numeric indices.

**The Tabular Numerals Rule.** All dynamic counters, brochure service indices (`01`–`08`), and Vizhinjam metrics (`10 NM`, `20M+`, `22M`) enforce `font-variant-numeric: tabular-nums` so columns and chevrons align cleanly.

## Layout

Full-bleed continuous background (`100%` viewport width) paired with centered editorial containers capped at `1360px–1420px` max width and fluid side gutters (`clamp(24px, 4.5vw, 64px)` desktop, `12px–16px` mobile).

- **Hero (`#main-screen`):** Full-viewport `100svh` stage (`min-height: 580px` desktop, `540px` mobile). Desktop places `REPRESENTING` at top, animated vessels centered at `top: 45%`, and vessel word + `ACROSS SEAS` + sub-row at bottom. Tablet (`<= 992px`) and mobile (`<= 576px`) synchronize `--hero-ship-y` (`42svh` / `43svh`) and `--hero-ship-w` so headlines frame the vessel tightly while pinning the subtitle, explore action, and pagination bar at the bottom.
- **About Us (`#about`):** Frosted glass outer card (`max-width: 1420px`). Top two-column grid (`1.08fr 0.92fr`) pairs the narrative and Company Profile quote with the clip-pathed port vessel photo (`clamp(410px, 34vw, 480px)` height); a 4-column stat grid (`repeat(4, minmax(0, 1fr))`) spans cleanly below. Collapses to `1fr` top grid and `2x2` stats at `<= 1100px`.
- **Services (`#services`):** `1400px` container hosting the Services Register header + Company Profile PDF download pill, followed by the 3-panel GSAP-animated trifold brochure (`800px` height on `>= 1024px`). Below `1024px`, switches to a touch-friendly 3-tab horizontal deck (`01. Overview`, `02. Services`, `03. Details`).
- **Contact & Footer (`#contact`):** `1360px` container stacked into the full-width India Presence & Vizhinjam Hero card (`1.12fr 1fr` splitting copy and 3 metrics; stacks `1fr` at `<= 1024px`, metric cards stack `1fr` at `<= 640px`), followed by a `1fr 1fr` equal-height grid pairing brand/Regional Office/Map on the left with the Nomination/PDA form on the right (`1fr` at `<= 1024px`).

## Elevation & Depth

Depth is conveyed through **translucent glass layering over moving ocean photography** combined with soft ambient shadows and 1px top/inner specular highlights.

### Shadow & Glass Vocabulary
- **Outer Frosted Container:** `0 20px 50px rgba(0, 0, 0, 0.35), inset 0 1px 1px rgba(255, 255, 255, 0.2)` with `backdrop-filter: blur(8px–10px)` and `1px solid rgba(255, 255, 255, 0.25)`.
- **Inner Frosted Stat Card:** `0 10px 24px rgba(0, 0, 0, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.14)` over `rgba(5, 28, 38, 0.52)`, lifting `translateY(-2px)` on hover.
- **Scrolled Header Glass:** `rgba(6, 26, 36, 0.16)` with `backdrop-filter: blur(12px) saturate(130%)` and `0 16px 40px rgba(0, 0, 0, 0.32)` once scrolled past `60px`.
- **Solid White Form Surface:** `0 24px 50px rgba(0, 0, 0, 0.45)` elevating cleanly above the sunset shoreline background.

**The Translucent Hierarchy Rule.** Outer wrappers stay light and airy (`8%` white or `16%` ocean tint) so water motion remains visible; nested stat cards carry darker `48%–52%` ocean tint only to guarantee text contrast ≥4.5:1.

## Shapes

- **Cards & Sections:** `20px` corners across all Contact cards (`.footer__vizhinjam-hero`, `.footer__brand-block`, `.footer__contact-card`, `.port-map-embed`, `.footer-form-card`), `clamp(20px, 2.5vw, 32px)` on the About Us shell, `16px` on inner stat cards, and `9px` on form inputs/buttons.
- **Header & Pills:** `24px` bottom-left and bottom-right corners on desktop header (`16px` on `<= 768px`); `9999px` full pill radius on `Nominate Now`, `Download Company Profile`, and mobile brochure tab bar.
- **Brochure Trifold:** Sharp inner crease (`0px`) on fold seams with `6px` outer paper corners on desktop; `16px` rounded deck container on mobile.
- **Organic Vessel Silhouette:** Desktop About Us photo uses custom SVG `#aboutVesselClipPath` (`objectBoundingBox`) echoing a ship bow; falls back to `14px` rounded corners on `<= 768px`.

## Components

### Buttons
- **Frosted Glass CTA (`Nominate Now` & `Download Company Profile`):** Full pill (`9999px`), `10px 24px` padding, `rgba(255, 255, 255, 0.1)` fill with `blur(10px)` and `1.5px solid rgba(255, 255, 255, 0.72)`. `Nominate Now` includes a subtle border glow (`nominateGlow`) and glass sheen sweep (`nominateSheen`, disabled via `prefers-reduced-motion`). Switches to `#071820` ink and border when `--over-light` is active.
- **Primary Form Submit:** Full-width `52px` height, `9px` radius, solid `#006873` (`#00505a` hover with `-1px` lift).

### Cards & Containers
- **About Us & Vizhinjam Frosted Panels:** `1px solid rgba(255, 255, 255, 0.25)` border, unified `blur(8px–10px)`, responsive grid layout, and `rgba(5, 28, 38, 0.48–0.52)` inner stat boxes.
- **Contact Left Column:** Three vertically stacked `20px`-radius frosted glass blocks (`footer__brand-block`, `footer__contact-card`, `port-map-embed` iframe).

### Inputs / Fields & Pickers
- **Text Inputs, Textarea & Custom Triggers:** `52px` height (`76px` textarea), `9px` radius, `#f8fafc` fill, `1px solid #e2e8f0` border; focuses to `#ffffff` fill with `#006873` border and `0 0 0 3px rgba(0, 104, 115, 0.12)` focus ring; invalid state switches to `#dc2626` border and `#fef2f2` fill with accessible `role="alert"` message.
- **Custom Dropdown & ETA DatePicker:** Popovers (`z-index: 60` when `--open`, `10px–14px` radius, `#ffffff` surface) display selected destination port (defaulting to `Vizhinjam / Trivandrum`) and formatted ETA (`DD MMM YYYY`) inside the trigger button, with `data-lenis-prevent` scroll isolation.

### Navigation
- **Fixed Glass Header:** `90px` desktop height (`64px` at `<= 768px`), transparent at page top and switching to subtle `rgba(6, 26, 36, 0.16)` frosted glass on scroll (`> 60px`). Per-element `elementsFromPoint` luminance detection dynamically applies `--over-light` (`#071820`) to individual nav links, logo, CTA button, and burger icon over white backgrounds.
- **Fullscreen Navigation Overlay (`NavigationMenu`):** Dark `#071820` overlay with numbered hover-preview links that unlock body overflow and smooth-scroll cleanly via Lenis (`duration: 1.2`, `offset: -70`).

### Signature Component: Interactive 3-Fold Services Brochure
Desktop (`>= 1024px`) unfolds from a covered `Panel 1` cover via GSAP ScrollTrigger (`rotateY(180deg) -> 0deg` left, `rotateY(-180deg) -> 0deg` right with paper sheen sweeps), revealing:
- **Panel 1 (Left):** `OUR PROMISE` overview, 4 operational metrics (`360°`, `100%`, `ISO`, `EDI`), trust badges (`ISPS Compliant`, `24/7 Operations`, `Indian Ports Specialist`), and Company Profile quote + `#RepresentationAcrossSeas` hashtags.
- **Panel 2 (Middle):** Off-white `#f7f7f4` 8-service register in Company Profile order (`01 Port agency` through `08 Documentation`) with `tabular-nums` alignment.
- **Panel 3 (Right):** Deep cyan `#006873` detail sheet with hero photography, 2x2 capability grid, and `NOMINATE NOW ->` smooth-scroll CTA.

## Do's and Don'ts

### Do:
- **Do** preserve translucent frosted glass layering (`blur(8px–18px)`) over the continuous ocean parallax background on all Hero, About, Header, and Contact left-column surfaces.
- **Do** preserve `text-wrap: balance` on multi-line display headings and `tabular-nums` on counters, brochure indices, and metric values.
- **Do** keep `prefers-reduced-motion: reduce` guards on CSS ambient animations (`nominateGlow`, `nominateSheen`).
- **Do** keep `--over-light` active regardless of `--scrolled` state whenever the header stays translucent (`<= 0.35` background alpha).

### Don't:
- **Don't** add duplicate Gorod Marine logos inside section bodies (the fixed header and closed brochure cover already carry the mark).
- **Don't** add decorative horizontal or vertical accent rules next to headings, quotes, or form titles.
- **Don't** replace `DrukWideMedium` or `'Articulat CF'` font stacks with generic system fonts.
- **Don't** query `"Seaport-Airport Road"` directly in Google Maps embeds for Thiruvallam (query `Thiruvallam, Thiruvananthapuram, Kerala 695527` so the pin stays in Thiruvananthapuram near Vizhinjam rather than snapping to Kochi).

---

## Implemented Changes Log

Chronological record of all completed website updates to date:

1. **Brand, Media & SEO Foundations (`e24ce0c`, `d551948`, `1a687d2`):**
   - Converted heavy image assets to optimized `.webp`, removed unused images, updated favicon, and updated browser tab title to `Gorod Marine — Port Agency & Maritime Logistics in India` in [index.html](file:///c:/Users/adith/Desktop/work%20files/marine/gorod-temp/index.html).
   - Updated phone (`+0471-3191914`), email (`info@gorodmarine.com`), and Regional Office address (`508/1-8, Block No: 29, Seaport-Airport Road, Thiruvallam, Thiruvananthapuram - 695527`).
   - Added `robots.txt`, `sitemap.xml`, `llms.txt`, and `Gorod-Marine-Company-Profile.pdf` in `public/`.
   - Preserved `backdrop-filter` prefixes in production CSS builds.

2. **Hero & Mobile Typography / Spacing (`acce8b7`, `c8f17a2`):**
   - Synchronized mobile (`<= 576px`) and tablet (`<= 992px`) hero text-to-ship vertical spacing (`--hero-ship-y`, `--hero-ship-w`) so `REPRESENTING` and `[VESSEL] / ACROSS SEAS` frame each ship closely without overlapping the tallest vessel (`Gorod_cruise.webp`).
   - Increased mobile hero letter height (`scaleY(1.45)` on `<= 576px`, `scaleY(1.3)` on `<= 992px`, with bumped mobile font size `clamp(22px, 7.3vw, 38px)`) and compensated row gaps.

3. **About Us Content, Visual Cleanup & Layout Polish (`c8f17a2`, `f9e48e3`, `e9a0019`, current pass):**
   - Removed the skewed translucent backdrop accent behind the clipped vessel image ([AboutUs.tsx](file:///c:/Users/adith/Desktop/work%20files/marine/gorod-temp/src/sections/AboutUs.tsx), [AboutUs.css](file:///c:/Users/adith/Desktop/work%20files/marine/gorod-temp/src/sections/AboutUs.css)).
   - Added the Company Profile narrative and quote (*“Respecting the legacy of the sea, Reimagining the way forward.”*) alongside `01 / ABOUT GOROD MARINE` and updated stats (`20+` years, `1,000+` vessels attended, `10+` Indian Ports, `24/7` dispatch desk).
   - Removed decorative cyan divider lines on the headline and quote.
   - Repositioned `.about-stats-row` across the full container width below `.about-top-grid` to balance the top two columns, refine frosted stat card contrast (`rgba(5, 28, 38, 0.52)`), and remove dead `.about-vision-*` CSS.

4. **Services Register & Interactive Trifold Brochure (`6ff4d78`, `d551948`, `f9e48e3`, `e9a0019`):**
   - Reordered all 8 services in [BrochureFold.tsx](file:///c:/Users/adith/Desktop/work%20files/marine/gorod-temp/src/components/BrochureFold.tsx) to match the Company Profile PDF (`01 Port agency`, `02 Crew & welfare`, `03 Vessel support`, `04 Maritime technology`, `05 Bunkering`, `06 Cargo operations`, `07 Technical assistance`, `08 Documentation`).
   - Replaced lodging with `Hotel & accommodation`, added `Class Surveyors` and `Bunker Surveyors` to Launch Services, replaced Quality Testing / Safety Attendance with `Barge coordination` and `Surveyor coordination`, and replaced Sustainability Support with `Maritime technology`.
   - Aligned selector list rows with `tabular-nums` in [BrochureFold.css](file:///c:/Users/adith/Desktop/work%20files/marine/gorod-temp/src/components/BrochureFold.css), added Company Profile PDF download in [Services.tsx](file:///c:/Users/adith/Desktop/work%20files/marine/gorod-temp/src/sections/Services.tsx), replaced Panel 1 `About Us` / `FONASBA Certified` with `OUR PROMISE` / `ISPS Compliant`, `24/7 Operations`, `Indian Ports Specialist`, reworked non-repeating stats (`360°`, `100%`, `ISO`, `EDI`), added the PDF quote (*“Simplifying operations. Delivering responsive service with speed and efficiency.”*) + `#RepresentationAcrossSeas` hashtags, and removed the duplicate inner-panel logo.

5. **Header, Navigation & Smooth Scrolling (`e9a0019`, current pass):**
   - Made scrolled header background lightly translucent frosted glass (`rgba(6, 26, 36, 0.16)`, `blur(12px)`).
   - Restored frosted glass pill styling on `Nominate Now` with subtle `nominateGlow` and `nominateSheen` animations (`prefers-reduced-motion` guarded).
   - Fixed single-pass smooth scrolling in [Header.tsx](file:///c:/Users/adith/Desktop/work%20files/marine/gorod-temp/src/components/Header.tsx) and [NavigationMenu.tsx](file:///c:/Users/adith/Desktop/work%20files/marine/gorod-temp/src/components/NavigationMenu.tsx), and enabled per-element `--over-light` dynamic contrast (`#071820` dark text/logo/button/burger over white backgrounds even while scrolled).

6. **Contact Us, Vizhinjam Hero & Map (`6ff4d78`, `d551948`, `f9e48e3`, `e9a0019`, current pass):**
   - Added the India Presence & Vizhinjam Hero section per Company Profile (`10 NM`, `20M+`, `22M`) in [Footer.tsx](file:///c:/Users/adith/Desktop/work%20files/marine/gorod-temp/src/sections/Footer.tsx), unified `20px` frosted glass cards across the footer, updated copy to `Global standards`, set `Vizhinjam / Trivandrum` as Destination Port Option 1, aligned service dropdown options with the 8 Company Profile services, and removed the form heading accent line.
   - Fixed [PortMap.tsx](file:///c:/Users/adith/Desktop/work%20files/marine/gorod-temp/src/components/PortMap.tsx) to query `Thiruvallam, Thiruvananthapuram, Kerala 695527` cleanly, and implemented custom themed [DatePicker.tsx](file:///c:/Users/adith/Desktop/work%20files/marine/gorod-temp/src/components/ui/DatePicker.tsx) with visible formatted ETA display and `z-index: 60` popover layering.
