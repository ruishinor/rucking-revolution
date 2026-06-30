# Rucking Revolution — Page Redesign Implementation Prompt (Design System Aligned)

## Executive Summary

Rebuild four pages (**Learn**, **Train**, **Lead**, **About**) of the Rucking Revolution website to match a specific visual design captured in reference screenshots, fully aligned with the "Quiet Momentum & Practical Capability" Brand Design System. The current pages are plain text-card layouts. The target design uses full-bleed hero images, photography-heavy sections, editorial typography, timeline components, team/leader cards with photos, interactive maps, workout cards with metadata, and rich newsletter CTAs.

This prompt is structured as **four sequential modules** (one per page). Each module must pass **three consecutive verification rounds** before proceeding to the next. The output is a set of replacement `.astro` files and supporting assets that drop into the existing repo and deploy via the existing `git push → GitHub → Vercel` pipeline.

---

## ⚠️ Critical Constraints

1. **DO NOT modify any existing repo files** other than the four target page files and any **new** files you create. The Layout, Header, Footer, CookieConsent, global CSS, tokens, site data, and all other components must remain untouched.
2. **All new files** go into the existing directory structure — new components into `src/components/`, new images into `public/images/`, new page-scoped styles inline in the `.astro` file's `<style>` block.
3. **Technology stack is fixed**: Astro 6.3+, Tailwind CSS 4.2+, Vercel adapter, TypeScript. No new npm dependencies unless absolutely required (and justified).
4. **Images**: The design uses specific photography. You must source or generate equivalent images and place them in `public/images/`. Use descriptive filenames (e.g., `hero-learn-rucking-form.png`). All images must have proper `alt` text. Use `.png` format with fallback `.jpg`. Compress to ≤200KB for hero images, ≤100KB for cards.
5. **The existing Layout.astro wraps every page**. It provides: `<html>`, `<head>` with SEO, header/nav, `<main id="main-content">`, Footer, CookieConsent, and theme toggle scripts. Your pages render inside the `<slot />` of `<main>`.

---

## 🎨 Design System: Quiet Momentum & Practical Capability

These guardrails govern all visual and tonal decisions. They override any conflicting detail elsewhere in this prompt.

### Visual Guardrails
1. **Civilian-First**: Approachable endurance over tactical aggression. Absolutely no military aesthetics.
2. **Editorial Sophistication**: High-impact typography and generous whitespace.
3. **Functional Clarity**: Data-driven UI for performance tools.

### Visual Never List
- **NO** tactical black or "operator" aesthetics (do not use `.btn-military` or `.card-military` classes on these pages, nor clip-path chamfered corners).
- **NO** cyberpunk, neon, or glowing borders.
- **NO** generic card grids — every card needs real photography and purposeful content.
- **NO** drop shadows on cards — use flat design with subtle 1px borders only.
- **NO** faux-military jargon (use "Join the Club" vs "Deploy to Sector", "training foundations" vs "operational readiness").

### Photography Direction
- **People first, gear second**: Emphasize people in outdoor environments.
- **Natural light**: Golden hour, bright daylight, not moody/studio lighting.
- **Diverse groups**: Mixed age, gender, fitness levels.
- **Community activity**: Show people rucking together rather than solo hero/gear close-ups.

### Typography Specifications
The four redesigned pages MUST render with:
- **Headlines**: Archivo Narrow (Google Fonts, not the Arial Narrow system fallback).
  - *Spec*: Bold, tracking-tight, uppercase for display titles.
- **Body**: IBM Plex Sans (Google Fonts, not the Segoe UI system fallback).
  - *Spec*: Regular/medium weights, line-height 1.5–1.6, distinct letterforms (clear distinction between `1`, `l`, and `I` to support readability/neurodiversity).
  - *Fallback font stack*: `"IBM Plex Sans", "Segoe UI", system-ui, sans-serif`
Inject Google Fonts link in page-scoped style if not already loaded (e.g., via Layout.astro or dynamic injection).

### Color Temperature & Token Override
Since existing repo files cannot be modified, you must use **page-scoped styles** to override custom properties to establish a warm, organic color temperature:
```css
:root {
  --rr-color-surface: #fbf9f5;      /* Canvas White (warm, organic feel) */
  --rr-color-background: #f0f4f6;   /* Mist (light container color) */
  --rr-color-border: #d6dbdd;       /* Steel (outline color) */
  --rr-color-foreground: #1a1a1a;   /* Deep Charcoal (on-surface) */
  --rr-font-heading: "Archivo Narrow", "Arial Narrow", "Roboto Condensed", sans-serif;
  --rr-font-body: "IBM Plex Sans", "Segoe UI", system-ui, sans-serif;
}
```

### Navigation & Future Transparent Nav Support
- The design system specifies: "Sticky top navigation, transparent to solid transition on scroll; uses `backdrop-blur-md`."
- Because `Layout.astro` cannot be modified under current constraints, you cannot implement the transparent nav scroll JS globally.
- **Action**: Design all four pages to be compatible with this future transparent nav. Ensure their hero sections have sufficient top padding and contrast so that a future transparent header overlay will not overlap or obscure critical text or actions.

---

## Architecture Reference

### Repo Location
```
C:\00 Prosjekter\Digital Content Creation\RuckingRevolution\website-rucking-revolution
```

### Key Files (READ-ONLY — do not modify)
| File | Purpose |
|------|---------|
| `src/components/Layout.astro` | Page shell — `<html>`, head, header, nav, footer, cookie consent, theme JS |
| `src/components/Header.astro` | Standalone header component (currently inlined into Layout) |
| `src/components/Footer.astro` | 5-column footer with site data driven links |
| `src/components/CookieConsent.astro` | GDPR cookie banner |
| `src/components/SEO.astro` | OpenGraph, Twitter Card, canonical URL, structured data |
| `src/styles/tokens.css` | CSS custom properties (brand colors, fonts, radii, shadows) |
| `src/styles/global.css` | Tailwind theme bridge, base styles, component classes (`.btn`, `.card-border`, etc.) |
| `src/data/site.ts` | Navigation items, footer columns, brand config |
| `src/lib/featureFlags.ts` | Environment-based feature toggles |
| `astro.config.mjs` | Astro config with Vercel adapter, sitemap, Critters |
| `vercel.json` | Security headers (CSP, HSTS, etc.), redirects |
| `package.json` | Dependencies — Astro 6.3, Tailwind 4.2, Sharp, etc. |

### Design Tokens (from `tokens.css`, overridden by page-scoped variables)
```css
--rr-color-primary: #8a1e1e;        /* Deep maroon/crimson (Heritage Red) */
--rr-color-primary-dark: #651515;   /* Darker maroon */
--rr-color-secondary: #11161a;      /* Near-black */
--rr-color-accent: #c44c28;         /* Burnt orange */
--rr-color-forest: #32443c;         /* Dark green */
--rr-color-steel: #667684;          /* Steel grey */
--rr-color-background: #eef2f4;     /* Light grey-blue (Overridden to #f0f4f6) */
--rr-color-surface: #f7f9fa;        /* White-ish (Overridden to #fbf9f5) */
--rr-color-foreground: #11161a;     /* Text color (Overridden to #1a1a1a) */
--rr-color-muted: #4f5a63;          /* Muted text */
--rr-color-border: #c9d3da;         /* Border grey (Overridden to #d6dbdd) */
```

### Existing Nav Items (from `site.ts`)
```
Home → /
Learn → /learn
Train → /train
Lead → /lead
Red Rucker → /red-rucker
About → /about
```

### Existing CSS Classes Available (from `global.css`)
- `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-utility`
- `.btn-sm`, `.btn-md`, `.btn-lg`
- `.card-border` (flat design, no drop shadow, uses `--rr-color-border` outline)
- `.eyebrow` (uppercase metadata/category tag styling)
- `.prose`, `.prose-editorial`
- All Tailwind 4 utility classes
- **DO NOT USE**: `.btn-military`, `.btn-military-primary`, `.btn-military-secondary`, `.card-military`, `.soft-panel`, `.stamp`, `.stamp-primary`, `.stamp-secondary` on these pages. Keep design civilian-first.

### Pre-created Brand SVG Icons (Available in `public/images/icons/`)
Use these clean, modern vector icons for categories, core values, checkout trust badges, and shop gear:
- **General Library & Trust Badges** (`public/images/icons/`):
  - `icon-all-products.svg` (Grid - All products view)
  - `icon-books.svg` (Book shape - Books filter tab)
  - `icon-guides.svg` (Document lines - Guides filter tab)
  - `icon-training.svg` (Progress chart/symbol - Training Materials)
  - `icon-workout.svg` (Dumbbell - Workout Packs)
  - `icon-other.svg` (Ellipsis chat bubble - Other/General)
  - `icon-lock.svg` (Padlock - Secure Checkout)
  - `icon-download.svg` (Cloud down-arrow - Instant Download)
  - `icon-star.svg` (Star outline - Expert Content)
- **Core Values** (`public/images/icons/`):
  - `icon-scales.svg` (Scales of justice - Discipline)
  - `icon-users.svg` (Three user silhouettes - Community)
  - `icon-bulb.svg` (Lightbulb - Purpose)
- **Gear Shop Items** (`public/images/icons/gear/`):
  - `gear-carrier.svg` (Plate carrier vest - Ruck Plate Carrier)
  - `gear-backpack.svg` (Detailed rucksack - 20L Backpack)
  - `gear-apparel.svg` (T-shirt & collar - Apparel Kit)
  - `gear-vest.svg` (Weighted vest grid pockets - Training Vest)
  - `gear-socks.svg` (Pair of athletic socks - Ruck Socks)
  - `gear-boots.svg` (Rugged boot profile - Rucking Boots)
  - `gear-kit.svg` (3D box container - Field-Tested Starter Kit/Bundle)

*Note: All pre-created SVGs are optimized with `stroke="currentColor"` and `fill="none"` to inherit parent CSS styling dynamically, supporting dark mode toggle states automatically.*

---

## Target Design Specification (from screenshots)

### Global Design Patterns Visible Across All Screenshots

1. **Header**: Dark background (`#11161a`/secondary), "RUCKING REVOLUTION" in uppercase heading font left-aligned, nav items (HOME, LEARN, TRAIN, LEAD, RED RUCKER, ABOUT) right-aligned, active nav item has a lighter/highlighted treatment. Cart icon visible on far right.
2. **Footer**: Three-column layout (ABOUT, CONNECT, LEGAL) on dark secondary background. Includes newsletter signup section above footer with "JOIN THE MOVEMENT" heading, email input, and SUBSCRIBE button with maroon accent.
3. **Cookie Banner**: Bottom-fixed bar mentioning GDPR, EU, Norwegian Personal Data Act compliance. "Reject Non-Essential" and "Subscribe" buttons.
4. **Typography**: Large, bold uppercase headings (Archivo Narrow). Body text in sans-serif (IBM Plex Sans). Serif for editorial/quote content.
5. **Color Usage**: Maroon/Heritage Red (#8a1e1e) for accents, buttons, timeline markers. Deep Charcoal (#1a1a1a) for headings and text. Canvas White (#fbf9f5) for main page background. Mist (#f0f4f6) for secondary containers.

---

## MODULE 1: LEARN PAGE (`src/pages/learn/index.astro`)

### Target File
```
src/pages/learn/index.astro
```

### What the Screenshot Shows (Learn Page)

The Learn page has a rich editorial layout with these sections from top to bottom:

#### Section 1: Hero Banner
- **Full-width hero** with dark gradient overlay on a background image (group of diverse ruckers walking together on an outdoor path during late afternoon golden hour. Natural light, civilian-first tone)
- Large uppercase heading: **"RUCKING REVOLUTION: LEARN."**
- Subtitle: "Your Guide to Techniques, Safety, and Benefits"
- Text is white, left-aligned over the darkened image
- Padding: py-20 md:py-32, px-4 to px-8
- Min-height: min-h-[400px] md:min-h-[500px]

#### Section 2: Rucking Basics
- Warm white/light background section (`bg-surface`)
- Heading: **"RUCKING BASICS"** (large, bold, uppercase)
- Bulleted list of key tips:
  - **Start Light**: Begin with 10% of body weight.
  - **Posture is Key**: Maintain an upright, neutral spine.
  - **Pack Placement**: Keep weight high and tight on your back.
  - **Pace Yourself**: Focus on a steady, sustainable rucking pace.
  - **Hydration & Fuel**: Stay hydrated and fueled for your training.
- Each bullet has the keyword bolded. Use civilian-friendly language (e.g., "training" instead of "mission").

#### Section 3: Embedded YouTube Video
- Embedded YouTube video player with title: "WATCH: MASTER YOUR RUCKING FORM"
- YouTube branding visible (Watch on YouTube link, share button)
- 16:9 aspect ratio embed (flat design, no drop shadow, use subtle outline border)

#### Section 4: Benefits of Rucking
- Heading: **"BENEFITS OF RUCKING"**
- Two paragraphs of editorial body text describing rucking benefits
- Sub-heading: **"Benefits of Rucking"** with additional paragraph content

#### Section 5: Newsletter CTA ("Join the Movement")
- Dark background section (`bg-secondary`), white text
- "NEWSLETTER & UPDATES" eyebrow label above
- Heading: **"JOIN THE MOVEMENT"**
- Descriptive paragraph
- Email input field with "Enter your email" placeholder + "SUBSCRIBE" button (Heritage Red maroon)

### Implementation Instructions

```astro
---
import Layout from '@/components/Layout.astro';
---
<Layout 
  title="Learn - Rucking Revolution" 
  description="Your guide to rucking techniques, safety, benefits, and the fundamentals of weighted walking."
  currentPage="/learn"
>
  <!-- Google Fonts Injection (Fallback if not globally loaded) -->
  <style is:global>
    @import url('https://fonts.googleapis.com/css2?family=Archivo+Narrow:wght@600;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap');
  </style>

  <!-- Page-scoped Design Token Overrides -->
  <style>
    :root {
      --rr-color-surface: #fbf9f5;
      --rr-color-background: #f0f4f6;
      --rr-color-border: #d6dbdd;
      --rr-color-foreground: #1a1a1a;
      --rr-font-heading: "Archivo Narrow", "Arial Narrow", "Roboto Condensed", sans-serif;
      --rr-font-body: "IBM Plex Sans", "Segoe UI", system-ui, sans-serif;
    }
  </style>

  <!-- SECTION 1: Hero Banner -->
  <!-- 
    Create a full-width hero section with:
    - Background image: public/images/hero-learn.png
    - Dark gradient overlay: linear-gradient(to bottom, rgba(0,0,0,0.55), rgba(0,0,0,0.7))
    - Content: left-aligned white text
    - H1: "RUCKING REVOLUTION: LEARN." — use font-heading, text-4xl md:text-6xl, uppercase, white
    - Subtitle: "Your Guide to Techniques, Safety, and Benefits" — text-lg, white/80
    - Spacing: py-16 md:py-24, px-4 to px-8 (ensure compatibility with future transparent nav)
    - Min-height: min-h-[400px] md:min-h-[500px]
    - Background-size: cover, background-position: center
  -->

  <!-- SECTION 2: Rucking Basics -->
  <!--
    Light background (bg-surface)
    Container: max-w-4xl mx-auto px-4 py-16 md:py-24
    H2: "RUCKING BASICS" — text-3xl md:text-4xl font-heading text-secondary
    Unordered list with styled bullet points:
    - Each list item has a bold keyword followed by a colon and description
    - Use: <strong class="text-foreground">keyword</strong>: description text
    - List styling: list-disc list-inside space-y-3, text color muted-foreground
    - Font size: text-base md:text-lg
  -->

  <!-- SECTION 3: YouTube Video Embed (Facade Pattern) -->
  <!--
    Same container as above (or its own section)
    Embed a YouTube video using a FACADE PATTERN to resolve CSP frame-src restrictions and speed up loading:
    - Show a high-quality, natural-light thumbnail image (public/images/video-thumb-rucking-form.png)
    - Overlay a clear, keyboard-accessible play button with aria-label="Play video: Master Your Rucking Form"
    - On click, replace the element with the actual iframe (src="https://www.youtube-nocookie.com/embed/VIDEO_ID")
    - Container: aspect-video w-full max-w-3xl mx-auto rounded-lg overflow-hidden border border-border (flat design, NO drop shadow)
  -->

  <!-- SECTION 4: Benefits of Rucking -->
  <!--
    Container: max-w-4xl mx-auto px-4 py-16 md:py-24
    H2: "BENEFITS OF RUCKING" — text-3xl font-heading text-secondary mb-8 md:mb-12
    Body text: prose or prose-editorial class, text-muted-foreground
    Two paragraphs of content about rucking benefits
    Sub-heading (h3): "Benefits of Rucking" with additional content paragraph
  -->

  <!-- SECTION 5: Newsletter CTA -->
  <!--
    Dark background (bg-secondary), white text.
    - eyebrow class: "NEWSLETTER & UPDATES"
    - H2: "JOIN THE MOVEMENT" — text-3xl font-heading text-white
    - Paragraph: descriptive text in muted-200 color
    - Beehiiv embed iframe matching the homepage configuration
  -->
</Layout>
```

### Required Image Assets for Learn Page
| Filename | Description | Dimensions | Max Size |
|----------|-------------|------------|----------|
| `public/images/hero-learn.png` | Group of diverse ruckers walking together outdoors. Natural light. | 1920×800 | 200KB |
| `public/images/video-thumb-rucking-form.png` | Rucker with proper posture walking on park trail. Warm daylight. | 1280×720 | 100KB |

### Accessibility Requirements
- Hero image: use `role="img"` with `aria-label` on the background div, or use an `<img>` with proper `alt`.
- Video facade: keyboard-accessible play button with `aria-label="Play video: Master Your Rucking Form"`.
- All headings in proper hierarchy (h1 → h2 → h3).
- Bullet list items use semantic `<ul>` and `<li>`.
- Color contrast: all text on dark backgrounds must meet WCAG 2.1 AA (4.5:1 minimum).

### Links to Preserve
Add a "Resources" section at the bottom of the page content. Style it as a simple, flat grid of card-border links (`gap-8 lg:gap-10`) containing:
- `/learn/articles` — Articles listing
- `/learn/library` — Digital Library
- `/learn/after-action-reviews` — AARs
- `/learn/knowledgebase/recommended-reading` — Reading list
- `/learn/knowledgebase/international-events` — Events
- `/why-rucking` — Why Rucking page
- `/routes` — Routes
- `/events` — Events
- `/field-notes` — Field Notes

---

## MODULE 2: TRAIN PAGE (`src/pages/train/index.astro`)

### Target File
```
src/pages/train/index.astro
```

### What the Screenshot Shows (Train Page)

#### Section 1: Hero Banner
- Dark gradient header area (maroon-to-dark gradient or dark overlay)
- Sub-nav indicator: "WORKOUTS" tab highlighted under TRAIN in the main nav
- Heading: **"EDITORIAL WORKOUTS"**
- Subtitle: "Curated rucking routines for every level. Build strength and community."
- Padding: py-16 md:py-24

#### Section 2: Workout of the Day (WOD)
- Split card layout (image left, content right), flat design with 1px border and NO shadow.
- Left side: Full-height image of a single rucker walking on a woodland path under soft canopy sunlight.
- Right side: Warm white/light background (`bg-surface`) with:
  - Badge: **"WORKOUT OF THE DAY"** (Heritage Red maroon background, white text, uppercase)
  - Title: **"TODAY'S CHALLENGE: THE RUCK MARCH INTERVALS."**
  - Details in bold-label format (e.g., **WARM-UP:**, **WORKOUT:**). Replace "operational readiness" with "training foundations".
  - CTA Button: **"START THIS WORKOUT"** (maroon, full-width)

#### Section 3: Workout Cards Grid
- 4-column grid of workout program cards (`gap-8 lg:gap-10`)
- Each card (flat design, `border border-border rounded-lg`, NO drop shadows):
  - Top image (approachable portrait/group photo outdoors, natural light)
  - Title in bold uppercase below the image (e.g., "BEGINNER'S FOUNDATION", "ENDURANCE BUILDER", "STRENGTH & POWER", "COMMUNITY RUCK")
  - Brief description text
  - Metadata row using **minimalist monochromatic SVG stroke icons** (DO NOT use emoji):
    - Clock icon (⏱) for TIME — 16×16, stroke-width 1.5, currentColor
    - Weight/Scale icon (⚖) for LOAD — 16×16, stroke-width 1.5, currentColor
    - Intensity indicator for INTENSITY
  - CTA Button: **"VIEW WORKOUT"** (Heritage Red maroon, small)

### Implementation Instructions

```astro
---
import Layout from '@/components/Layout.astro';
import { workouts } from '@/data/workouts';

const today = new Date();
const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000);

const featuredPrograms = [
  {
    title: "Beginner's Foundation",
    slug: "beginners-foundation",
    description: "An approachable program designed to build training foundations, establish proper posture, and welcome beginners.",
    time: "10 min",
    load: "20% weight",
    image: "/images/workout-beginners.png"
  },
  {
    title: "Endurance Builder",
    slug: "endurance-builder", 
    description: "A comprehensive training system focused on progressive cardiovascular capacity and steady endurance.",
    time: "10 min",
    load: "20% body",
    image: "/images/workout-endurance.png"
  },
  {
    title: "Strength & Power",
    slug: "strength-power",
    description: "Incorporate bodyweight squats and structured weighted movement to build muscle and bone density.",
    time: "20 min",
    load: "20% body",
    image: "/images/workout-strength.png"
  },
  {
    title: "Community Ruck",
    slug: "community-ruck",
    description: "Gather with a group, pace together, and experience the social benefits of shared physical challenge.",
    time: "10 min",
    load: "20% weight",
    image: "/images/workout-community.png"
  }
];

const wod = {
  title: "Today's Challenge: The Ruck March Intervals.",
  warmup: "10 min light ruck.",
  workout: "5 rounds of 2 min fast pace, 3 min moderate pace.",
  cooldown: "10 min stretch.",
  load: "20% body weight.",
  image: "/images/wod-rucker.png"
};
---
<Layout
  title="Train - Rucking Revolution"
  description="Curated rucking workouts, training programs, and routines for every fitness level. Build strength and community."
  currentPage="/train"
>
  <!-- Google Fonts Injection (Fallback if not globally loaded) -->
  <style is:global>
    @import url('https://fonts.googleapis.com/css2?family=Archivo+Narrow:wght@600;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap');
  </style>

  <!-- Page-scoped Design Token Overrides -->
  <style>
    :root {
      --rr-color-surface: #fbf9f5;
      --rr-color-background: #f0f4f6;
      --rr-color-border: #d6dbdd;
      --rr-color-foreground: #1a1a1a;
      --rr-font-heading: "Archivo Narrow", "Arial Narrow", "Roboto Condensed", sans-serif;
      --rr-font-body: "IBM Plex Sans", "Segoe UI", system-ui, sans-serif;
    }
  </style>

  <!-- SECTION 1: Hero/Header Area -->
  <!--
    Dark background (Heritage Red maroon gradient to dark secondary)
    - Background: linear-gradient(to bottom, var(--rr-color-primary-dark), var(--rr-color-secondary))
    - Sub-nav breadcrumb: "WORKOUTS" styled as a pill/tab under TRAIN
    - H1: "EDITORIAL WORKOUTS" — text-4xl md:text-5xl, font-heading, white, uppercase, centered
    - Subtitle: centered, white/80, text-lg
    - Spacing: py-16 md:py-24
  -->

  <!-- SECTION 2: Workout of the Day -->
  <!--
    Container: max-w-6xl mx-auto px-4 py-16 md:py-24
    Two-column layout: grid md:grid-cols-2 gap-0 border border-border rounded-lg overflow-hidden
    Flat design, NO drop shadow.
    
    LEFT COLUMN:
    - Full-height image container with object-cover
    - Image: public/images/wod-rucker.png (Rucker walking on woodland path)
    
    RIGHT COLUMN:
    - Background: bg-surface
    - Padding: p-6 md:p-8
    - Badge: "WORKOUT OF THE DAY" — inline-block, bg-primary, text-white, px-4 py-2, text-sm font-heading uppercase
    - Title: H2, text-xl md:text-2xl, font-heading, text-secondary, uppercase, mt-4
    - Detail lines:
      <p class="mb-2"><strong>WARM-UP:</strong> 10 min light ruck.</p>
      ...
    - CTA: Full-width btn btn-primary mt-6, "START THIS WORKOUT"
  -->

  <!-- SECTION 3: Workout Program Cards Grid -->
  <!--
    Background: bg-background (Mist #f0f4f6)
    Container: max-w-7xl mx-auto px-4 py-16 md:py-24
    Grid: grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10
    
    Each card:
    - Background: bg-surface (#fbf9f5)
    - Border: 1px solid var(--rr-color-border)
    - Border-radius: rounded-lg
    - Flat design, NO drop shadow (no shadow-sm, no shadow-lg, no box-shadow)
    - Structure:
      1. Image container: aspect-[4/3] overflow-hidden rounded-t-lg
         <img> with object-cover, w-full, h-full
      2. Content padding: p-6 md:p-8
      3. Title: H3, text-lg font-heading text-secondary uppercase font-bold
      4. Description: text-sm text-muted-foreground mt-2 line-clamp-3
      5. Metadata row: flex items-center gap-4 mt-4 text-xs text-muted-foreground
         - Clock SVG:
           <svg class="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
             <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
           </svg>
           <span>TIME: 10 min</span>
         - Scale/Weight SVG:
           <svg class="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
             <path stroke-linecap="round" stroke-linejoin="round" d="M3 6h18m-2 0v12a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2m-6 8h4" />
           </svg>
           <span>LOAD: 20% weight</span>
      6. CTA: btn btn-primary btn-sm mt-6, "VIEW WORKOUT"
  -->

  <!-- SECTION 4: Preserve Links to Existing Sub-Routes -->
  <!--
    Below the cards, add a section linking to:
    - /train/workouts — Full workout library
    - /train/performance-kit — Performance Kit
    - /train/testing — Testing & Assessments
    - /train/programming-principles — Programming Principles
    
    Style as a simple flat grid of card-border links (no shadows)
  -->
</Layout>
```

### Required Image Assets for Train Page
| Filename | Description | Dimensions | Max Size |
|----------|-------------|------------|----------|
| `public/images/hero-train.png` | Group of approachable people training outdoors with packs. Natural light. | 1920×600 | 200KB |
| `public/images/wod-rucker.png` | Rucker walking on woodland trail under canopy sunlight. | 800×1000 | 150KB |
| `public/images/workout-beginners.png` | Approachable beginner rucker in a bright park. | 600×450 | 100KB |
| `public/images/workout-endurance.png` | Small group walking along a sunny trail. | 600×450 | 100KB |
| `public/images/workout-strength.png` | Person doing bodyweight lunges/squats outdoors with pack. | 600×450 | 100KB |
| `public/images/workout-community.png` | Group of smiling ruckers standing together at trail start. | 600×450 | 100KB |

---

## MODULE 3: LEAD PAGE (`src/pages/lead/index.astro`)

### Target File
```
src/pages/lead/index.astro
```

### What the Screenshot Shows (Lead Page)

#### Section 1: Hero Banner
- Full-width hero image: group of diverse hikers/ruckers walking side-by-side on an open mountain ridge. Clear, bright natural light.
- Dark overlay on image
- Large heading: **"RUCK CLUBS"** (massive, white, centered, uppercase, Archivo Narrow)
- Subtitle: "Find your community. Lead the movement." (Civilian-first tone: "movement" instead of "revolution")
- Both centered over the hero image. Min-height: min-h-[450px]

#### Section 2: Interactive Map
- Full-width embedded map (Option A: high-contrast civilian world map image with red pin markers)
- Search bar overlay: "Search for ruck clubs..." with magnifying glass icon. Light grey/warm background. No military tactical styling.
- Height: h-[400px] md:h-[500px]

#### Section 3: Club Directory
- Heading: **"CLUB DIRECTORY"** (large, uppercase, bold)
- Organized by regions with sub-headings (NORTH AMERICA, EUROPE, ASIA PACIFIC).
- Club cards in a 3-column grid (`gap-8 lg:gap-10`):
  - Photo of the club group outdoors in natural daylight.
  - Club name: "Boston Ruck Club", "Mantiss Ruck Club", etc.
  - Location: "Boston, MA"
  - Description: "Community-focused rucking and social events."
  - CTA Button: **"JOIN CLUB"** (small, Heritage Red maroon, uppercase).
  - Flat card design: `border border-border rounded-lg`, NO drop shadows.

### Implementation Instructions

```astro
---
import Layout from '@/components/Layout.astro';

const regions = [
  {
    name: "North America",
    clubs: []
  },
  {
    name: "Europe", 
    clubs: [
      {
        name: "Boston Ruck Club",
        location: "Boston, MA",
        description: "Community-focused rucking and social events.",
        image: "/images/club-boston.png"
      },
      {
        name: "Mantiss Ruck Club",
        location: "Houston, MA",
        description: "Community-focused rucking and social events.",
        image: "/images/club-mantiss.png"
      },
      {
        name: "Boston Ruck Club",
        location: "Boston, MA",
        description: "Community-focused rucking and social events.",
        image: "/images/club-boston-2.png"
      }
    ]
  },
  {
    name: "Asia Pacific",
    subregions: ["Japan", "Gur Friese", "Others"],
    clubs: []
  }
];
---
<Layout
  title="Lead - Ruck Clubs - Rucking Revolution"
  description="Find ruck clubs near you, lead your community, and join the rucking revolution worldwide."
  currentPage="/lead"
>
  <!-- Google Fonts Injection (Fallback if not globally loaded) -->
  <style is:global>
    @import url('https://fonts.googleapis.com/css2?family=Archivo+Narrow:wght@600;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap');
  </style>

  <!-- Page-scoped Design Token Overrides -->
  <style>
    :root {
      --rr-color-surface: #fbf9f5;
      --rr-color-background: #f0f4f6;
      --rr-color-border: #d6dbdd;
      --rr-color-foreground: #1a1a1a;
      --rr-font-heading: "Archivo Narrow", "Arial Narrow", "Roboto Condensed", sans-serif;
      --rr-font-body: "IBM Plex Sans", "Segoe UI", system-ui, sans-serif;
    }
  </style>

  <!-- SECTION 1: Hero Banner -->
  <!--
    Full-width hero with group rucking image:
    - Background image: public/images/hero-lead.png
    - Dark overlay: linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.6))
    - H1: "RUCK CLUBS" — text-5xl md:text-7xl, font-heading, white, uppercase, centered
    - Subtitle: "Find your community. Lead the movement."
    - Padding: py-24 md:py-36, min-h-[450px]
  -->

  <!-- SECTION 2: Map Section (Option A: Static Map Image) -->
  <!--
    Implement a clean, civilian world map with pins and overlay search.
    - Container: relative, w-full, h-[400px] md:h-[500px]
    - Background: public/images/map-ruck-clubs.png (object-cover, w-full, h-full)
    - Search Overlay: absolute, top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md px-4
    - Search Input: styled with border (var(--rr-color-border)), rounded-lg, flat design (no shadow), bg-surface, px-4 py-3
  -->

  <!-- SECTION 3: Club Directory -->
  <!--
    Background: bg-surface (#fbf9f5)
    Container: max-w-7xl mx-auto px-4 py-16 md:py-24
    H2: "CLUB DIRECTORY" — text-3xl md:text-4xl font-heading text-secondary mb-8 md:mb-12
    
    For each region:
      H3: Region name — text-2xl font-heading text-secondary uppercase border-b-2 border-primary pb-2 mb-8 md:mb-12
      
      Grid: grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10
      
      Each club card (.club-card):
      - Background: bg-surface, rounded-lg, border border-border, flat design (NO drop shadow)
      - Image: aspect-[4/3] overflow-hidden rounded-t-lg
      - Content padding: p-6 md:p-8
      - H4: club name, font-heading text-lg text-secondary
      - Location: text-sm text-muted-foreground italic mb-2
      - Description: text-sm text-muted-foreground mt-2
      - Button: btn btn-primary btn-sm mt-6, "JOIN CLUB"
  -->

  <!-- SECTION 4: Preserve Existing Links -->
  <!--
    Add a secondary flat resources link section for:
    - /lead/ruck-clubs-on-social-media
    - /lead/crew-tactics (Rename UI link text to "Group Tactics" or "Club Leadership Guidelines" to maintain civilian tone. 
      Check the feature flag PUBLIC_SHOW_CREW_TACTICS via import.meta.env to preserve conditional compilation)
  -->
</Layout>
```

### Required Image Assets for Lead Page
| Filename | Description | Dimensions | Max Size |
|----------|-------------|------------|----------|
| `public/images/hero-lead.png` | Group of diverse hikers/ruckers on open trail under natural sunlight. | 1920×800 | 200KB |
| `public/images/map-ruck-clubs.png` | High-contrast modern world map, light grey background, red club pins. | 1920×600 | 200KB |
| `public/images/club-boston.png` | Club group photo outdoors in daylight. | 600×450 | 100KB |
| `public/images/club-mantiss.png` | Club members hiking on city park path. | 600×450 | 100KB |
| `public/images/club-boston-2.png` | Rucking meet group portrait outdoors. | 600×450 | 100KB |

---

## MODULE 4: ABOUT PAGE (`src/pages/about/index.astro`)

### Target File
```
src/pages/about/index.astro
```

### What the Screenshot Shows (About Page)

#### Section 1: Hero Banner (Mission Statement)
- Full-width hero with outdoor vista (mountain range at sunrise) with a group of friends rucking in the distance. Warm, natural light.
- Dark overlay gradient
- Large heading: **"OUR MISSION: RUCKING REVOLUTION"**
- Subtitle: "More than fitness. A call to leadership and community."

#### Section 2: The Red Rucker Story
- Two-column layout (image left, text right), generous gap (`gap-10 lg:gap-16`).
- Left: A high-quality, natural-light photo of a person wearing a backpack with a Heritage Red accent on a sunny trail. Focus on the person, not just a close-up of a tactical product. Flat design, no shadow.
- Right: 
  - Heading: **"THE RED RUCKER STORY"**
  - Multiple paragraphs of narrative text about the origin story
  - Editorial serif font (`font-serif`, `prose-editorial`) for body text

#### Section 3: Timeline
- Horizontal timeline with 5 milestones, responsive (stacks vertically on mobile).
- Milestones: Founded (2020), First Ruck (2021), Red Rucker Initiative (2022), Community Growth (2023), Global Movement (2024).
- Timeline uses Heritage Red maroon accent color for markers. Flat design (no drop shadows).
- Spacing: py-12 md:py-16

#### Section 4: Meet the Leaders
- Heading: **"MEET THE LEADERS"**
- 3-column grid of team member cards (`gap-10 lg:gap-12`)
- Leader cards (flat design, `border border-border rounded-lg`, p-8, NO shadows):
  - circular photo at top (`w-32 h-32 md:w-40 md:h-40`, border 3px solid Heritage Red)
  - Approachable, smiling portrait of team members in outdoor settings with natural lighting.
  - Name/Role heading
  - Description paragraph
- Below the grid: "FIND OUT MORE" or "GET IN TOUCH" link to Settings/Contact.

### Implementation Instructions

```astro
---
import Layout from '@/components/Layout.astro';

const timeline = [
  { year: "2020", label: "Founded" },
  { year: "2021", label: "First Ruck" },
  { year: "2022", label: "Red Rucker Initiative" },
  { year: "2023", label: "Community Growth" },
  { year: "2024", label: "Global Movement" },
];

const leaders = [
  {
    name: "Founder",
    title: "Founder",
    description: "Founded the initiative to share new perspectives, build strong peer communities, and provide educational resources.",
    image: "/images/leader-founder.png"
  },
  {
    name: "Lead Trainer",
    title: "Lead Trainer",
    description: "Develops training protocols focused on physical sustainability, movement mechanics, and community fitness.",
    image: "/images/leader-trainer.png"
  },
  {
    name: "Community Manager",
    title: "Community Manager",
    description: "Supports local club organizers, coordinates regional events, and handles club communications.",
    image: "/images/leader-community.png"
  }
];
---
<Layout
  title="About - Rucking Revolution"
  description="Our mission, the Red Rucker story, leadership team, and the movement behind Rucking Revolution."
  currentPage="/about"
>
  <!-- Google Fonts Injection (Fallback if not globally loaded) -->
  <style is:global>
    @import url('https://fonts.googleapis.com/css2?family=Archivo+Narrow:wght@600;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap');
  </style>

  <!-- Page-scoped Design Token Overrides -->
  <style>
    :root {
      --rr-color-surface: #fbf9f5;
      --rr-color-background: #f0f4f6;
      --rr-color-border: #d6dbdd;
      --rr-color-foreground: #1a1a1a;
      --rr-font-heading: "Archivo Narrow", "Arial Narrow", "Roboto Condensed", sans-serif;
      --rr-font-body: "IBM Plex Sans", "Segoe UI", system-ui, sans-serif;
    }
  </style>

  <!-- SECTION 1: Hero Banner -->
  <!--
    Full-width hero:
    - Background image: public/images/hero-about.png
    - Dark overlay gradient
    - H1: "OUR MISSION: RUCKING REVOLUTION" — text-4xl md:text-6xl, white, uppercase, font-heading
    - Subtitle: "More than fitness. A call to leadership and community."
    - py-24 md:py-36, min-h-[450px]
  -->

  <!-- SECTION 2: The Red Rucker Story -->
  <!--
    Light background (bg-surface)
    Container: max-w-6xl mx-auto px-4 py-16 md:py-24
    Two-column grid: grid md:grid-cols-2 gap-10 lg:gap-16 items-center
    
    LEFT COLUMN:
    - Image: public/images/story-rucker.png (Person wearing pack on path, natural light)
    - Flat design, NO drop shadow, rounded-lg, border border-border
    
    RIGHT COLUMN:
    - H2: "THE RED RUCKER STORY" — text-3xl md:text-4xl font-heading text-secondary
    - Paragraphs using prose-editorial and font-serif (editorial feel)
  -->

  <!-- SECTION 3: Timeline -->
  <!--
    Background: bg-background (Mist #f0f4f6)
    Container: max-w-5xl mx-auto px-4 py-12 md:py-16
    
    Horizontal timeline:
    - Container: flex justify-between items-start relative
    - Line: absolute top-4 left-0 right-0 h-1 bg-primary
    - Milestones:
      - Marker dot: w-4 h-4 rounded-full bg-primary border-2 border-white
      - Year: text-xl md:text-2xl font-heading font-bold text-secondary
      - Label: text-sm text-muted-foreground
    - Responsive: on mobile (max-width: 640px) switch to a vertical layout using a left border.
  -->

  <!-- SECTION 4: Meet the Leaders -->
  <!--
    Light background (bg-surface)
    Container: max-w-6xl mx-auto px-4 py-16 md:py-24
    H2: "MEET THE LEADERS" — text-3xl md:text-4xl font-heading text-secondary text-center mb-12
    Grid: grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12
    
    Each card:
    - Background: bg-surface, rounded-lg, border border-border, p-8, text-center
    - Flat design, NO drop shadow
    - Image: w-32 h-32 md:w-40 md:h-40 mx-auto rounded-full overflow-hidden mb-4 border-3 border-primary (object-cover)
    - Name: H3, text-xl font-heading text-secondary
    - Title: text-sm text-primary uppercase tracking-wider mb-3
    - Description: text-sm text-muted-foreground
  -->

  <!-- SECTION 5: Settings, Support, and GDPR Article 17/20 Compliance Area (Isolated Module) -->
  <!--
    To strictly fulfill Norwegian/EU GDPR compliance (Right to Erasure Article 17, and Portability Article 20) 
    and provide accessibility settings:
    - Implement a button/trigger that loads a dedicated, full-screen overlay or modal settings panel.
    - This Settings Menu must be completely isolated from the main user interface.
    - Inside this Settings Panel, consolidate:
      1. Platform Information: "About Rucking Revolution" legal summary
      2. Contact Us link: a clear button pointing to info@ruckingrevolution.org
      3. Cookie Preferences Manager: to change essential / marketing cookies
      4. GDPR Article 17 Data Erasure Engine: A self-service utility that deletes all local cookies, 
         localStorage, and IndexedDB data, and displays a confirmation message.
      5. GDPR Article 20 Self-Service Exporter: A utility allowing users to download their local profile 
         and workout preferences data in a JSON file format.
  -->

  <!-- SECTION 6: Newsletter CTA -->
  <!--
    Same "JOIN THE MOVEMENT" section as Module 1
  -->
</Layout>
```

### Required Image Assets for About Page
| Filename | Description | Dimensions | Max Size |
|----------|-------------|------------|----------|
| `public/images/hero-about.png` | Mountain range at sunrise with hikers in distance. Warm daylight. | 1920×800 | 200KB |
| `public/images/story-rucker.png` | Person wearing a pack with a red accent on outdoor path. | 800×1000 | 150KB |
| `public/images/leader-founder.png` | Smiling portrait of Founder outdoors, natural light. | 400×400 | 80KB |
| `public/images/leader-trainer.png` | Smiling portrait of Trainer outdoors, natural light. | 400×400 | 80KB |
| `public/images/leader-community.png` | Smiling portrait of Community Manager outdoors, natural light. | 400×400 | 80KB |

---

## GDPR, Legal, and Compliance Requirements

### 1. High-Contrast Accessibility (WCAG 2.1 AA/AAA Compliance)
- **White text on Orange is strictly banned**: White text (`#ffffff`) on Burnt Orange (`#c44c28` / `--rr-color-accent`) fails contrast ratio requirements.
- **Substitution**:
  - If a button, badge, or text block uses the Burnt Orange background (`#c44c28`), the text MUST be **Deep Charcoal (`#1a1a1a`)** which delivers a 5.17:1 ratio (AA compliant).
  - Alternatively, use a **Heritage Red (`#8a1e1e`)** background with white text, which achieves a 6.26:1 ratio.
- Ensure all other text-to-background combinations meet or exceed a 4.5:1 ratio for regular text and 3:1 for large text.

### 2. Client-Side Crash Handling
- Implement robust crash handling for any client-side JavaScript (e.g., the map search on the Lead page or the data exporter in the Settings modal).
- Wrap all search operations and JSON data downloads in `try-catch` blocks, providing visual, accessible error notifications to the user if an operation fails.

### 3. GDPR Compliance Modules (Settings Page / Panel)
- Ensure the isolated Settings panel contains:
  - An **Article 17 Erasure Engine** (clears local browser state).
  - An **Article 20 Data Exporter** (downloads settings JSON).
  - A dedicated **Contact Us link** pointing to `info@ruckingrevolution.org`.
  - Links to the platform's Terms and Conditions and Privacy Policy.

### 4. Dark Mode Support & Light/Dark Toggle
- The light/dark toggle script in `Layout.astro` changes the `data-theme` attribute on the `<html>` or `<body>` element.
- You must verify that the pages adapt correctly to both states. Rely strictly on CSS custom properties (e.g. `var(--rr-color-surface)`) instead of hardcoding text or background hex codes in Tailwind classes (e.g., do not hardcode `text-black` or `bg-white` unless styled specifically inside an overlay section).

---

## Verification Protocol

### Per-Module Verification (Run 3 times consecutively, all must pass)

To meet the quality threshold, each module must achieve **three consecutive 100% successful passes** free of errors, warnings, or flags before code is considered complete.

#### 1. Build Verification
```bash
cd "C:\00 Prosjekter\Digital Content Creation\RuckingRevolution\website-rucking-revolution"
npm run build
```
- ✅ Zero build errors.
- ✅ Zero build warnings.
- ✅ Generated pages exist in `dist/`.

#### 2. Local Dev Server Verification
```bash
npm run dev
```
- ✅ Page loads with zero console errors or uncaught exceptions.
- ✅ All images render correctly (no 404s).
- ✅ All internal links resolve (no broken routing).
- ✅ Responsive layouts scale seamlessly at 375px, 768px, 1024px, and 1440px viewports.
- ✅ Dark/light theme toggle switches successfully and colors invert dynamically.
- ✅ Settings panel opens, Article 17 Erasure operates, and Article 20 Exporter generates valid JSON downloads.

#### 3. Automated Accessibility Audit
```bash
npx axe-cli http://localhost:4321/learn --exit
npx axe-cli http://localhost:4321/train --exit
npx axe-cli http://localhost:4321/lead --exit
npx axe-cli http://localhost:4321/about --exit
```
- ✅ Zero critical or serious accessibility violations.
- ✅ Every image has a valid, descriptive `alt` attribute.
- ✅ Color contrast complies with WCAG 2.1 AA (including the white-on-orange ban remediation).

---

## Deployment Checklist

1. **Git**: Stage only the modified/new files.
   ```bash
   git add src/pages/learn/index.astro
   git add src/pages/train/index.astro
   git add src/pages/lead/index.astro
   git add src/pages/about/index.astro
   git add public/images/hero-*.png
   git add public/images/workout-*.png
   git add public/images/club-*.png
   git add public/images/leader-*.png
   git add public/images/map-*.png
   git add public/images/story-*.png
   git add public/images/video-thumb-*.png
   git add public/images/icons/
   ```
2. **Commit**: `git commit -m "feat: redesign Learn, Train, Lead, About pages with brand aligned design system"`
3. **Push**: `git push origin main`
4. **Vercel**: Verify that the build completes successfully on Vercel and post-deployment URL checks out.

---

## Summary of Files Modified/Created

### Modified Files (4)
| File | Action |
|------|--------|
| `src/pages/learn/index.astro` | Complete rewrite |
| `src/pages/train/index.astro` | Complete rewrite |
| `src/pages/lead/index.astro` | Complete rewrite |
| `src/pages/about/index.astro` | Complete rewrite |

### New Files (est. 30-35)
- `public/images/hero-learn.png`
- `public/images/hero-train.png`
- `public/images/hero-lead.png`
- `public/images/hero-about.png`
- `public/images/wod-rucker.png`
- `public/images/workout-beginners.png`
- `public/images/workout-endurance.png`
- `public/images/workout-strength.png`
- `public/images/workout-community.png`
- `public/images/map-ruck-clubs.png`
- `public/images/club-boston.png`
- `public/images/club-mantiss.png`
- `public/images/club-boston-2.png`
- `public/images/story-rucker.png`
- `public/images/leader-founder.png`
- `public/images/leader-trainer.png`
- `public/images/leader-community.png`
- `public/images/video-thumb-rucking-form.png`
- **Pre-created SVG Icons** (located in `public/images/icons/`):
  - `icon-all-products.svg`
  - `icon-books.svg`
  - `icon-guides.svg`
  - `icon-training.svg`
  - `icon-workout.svg`
  - `icon-other.svg`
  - `icon-lock.svg`
  - `icon-download.svg`
  - `icon-star.svg`
  - `icon-scales.svg`
  - `icon-users.svg`
  - `icon-bulb.svg`
  - `gear/gear-carrier.svg`
  - `gear/gear-backpack.svg`
  - `gear/gear-apparel.svg`
  - `gear/gear-vest.svg`
  - `gear/gear-socks.svg`
  - `gear/gear-boots.svg`
  - `gear/gear-kit.svg`

### Unmodified Files (All Others)
Every other file in the repo stays exactly as-is. Do not touch Layout, Header, Footer, CookieConsent, global.css, tokens.css, site.ts, astro.config, vercel.json, package.json, or any sub-page files.
