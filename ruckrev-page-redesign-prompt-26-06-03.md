# Rucking Revolution — Page Redesign Implementation Prompt

## Executive Summary

Rebuild four pages (**Learn**, **Train**, **Lead**, **About**) of the Rucking Revolution website to match a specific visual design captured in reference screenshots. The current pages are plain text-card layouts. The target design uses full-bleed hero images, photography-heavy sections, editorial typography, timeline components, team/leader cards with photos, interactive maps, workout cards with metadata, and rich newsletter CTAs.

This prompt is structured as **four sequential modules** (one per page). Each module must pass **three consecutive verification rounds** before proceeding to the next. The output is a set of replacement `.astro` files and supporting assets that drop into the existing repo and deploy via the existing `git push → GitHub → Vercel` pipeline.

---

## ⚠️ Critical Constraints

1. **DO NOT modify any existing repo files** other than the four target page files and any **new** files you create. The Layout, Header, Footer, CookieConsent, global CSS, tokens, site data, and all other components must remain untouched.
2. **All new files** go into the existing directory structure — new components into `src/components/`, new images into `public/images/`, new page-scoped styles inline in the `.astro` file's `<style>` block.
3. **Technology stack is fixed**: Astro 6.3+, Tailwind CSS 4.2+, Vercel adapter, TypeScript. No new npm dependencies unless absolutely required (and justified).
4. **Images**: The design uses specific photography. You must source or generate equivalent images and place them in `public/images/`. Use descriptive filenames (e.g., `hero-learn-rucking-form.webp`). All images must have proper `alt` text. Use `.webp` format with fallback `.jpg`. Compress to ≤200KB for hero images, ≤100KB for cards.
5. **The existing Layout.astro wraps every page**. It provides: `<html>`, `<head>` with SEO, header/nav, `<main id="main-content">`, Footer, CookieConsent, and theme toggle scripts. Your pages render inside the `<slot />` of `<main>`.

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
| `src/styles/global.css` | Tailwind theme bridge, base styles, component classes (`.btn`, `.card-border`, `.stamp`, `.prose`, etc.) |
| `src/data/site.ts` | Navigation items, footer columns, brand config |
| `src/lib/featureFlags.ts` | Environment-based feature toggles |
| `astro.config.mjs` | Astro config with Vercel adapter, sitemap, Critters |
| `vercel.json` | Security headers (CSP, HSTS, etc.), redirects |
| `package.json` | Dependencies — Astro 6.3, Tailwind 4.2, Sharp, etc. |

### Design Tokens (from `tokens.css`)
```css
--rr-color-primary: #8a1e1e;        /* Deep maroon/crimson */
--rr-color-primary-dark: #651515;   /* Darker maroon */
--rr-color-secondary: #11161a;      /* Near-black */
--rr-color-accent: #c44c28;         /* Burnt orange */
--rr-color-forest: #32443c;         /* Dark green */
--rr-color-steel: #667684;          /* Steel grey */
--rr-color-background: #eef2f4;     /* Light grey-blue */
--rr-color-surface: #f7f9fa;        /* White-ish */
--rr-color-foreground: #11161a;     /* Text color */
--rr-color-muted: #4f5a63;          /* Muted text */
--rr-color-border: #c9d3da;         /* Border grey */
--rr-font-heading: "Arial Narrow", "Roboto Condensed", sans-serif;
--rr-font-body: "Segoe UI", system-ui, sans-serif;
--rr-font-serif: Georgia, "Times New Roman", serif;
--rr-font-mono: "SFMono-Regular", Consolas, monospace;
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
- `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-utility`, `.btn-military`, `.btn-military-primary`, `.btn-military-secondary`
- `.btn-sm`, `.btn-md`, `.btn-lg`
- `.card-border`, `.card-military`, `.soft-panel`
- `.stamp`, `.stamp-primary`, `.stamp-secondary`, `.stamp-muted`
- `.section-marker`, `.label-mono`, `.eyebrow`
- `.resource-card`, `.resource-card-forest`, `.resource-card-steel`
- `.prose`, `.prose-editorial`
- All Tailwind 4 utility classes

---

## Target Design Specification (from screenshots)

### Global Design Patterns Visible Across All Screenshots

1. **Header**: Dark background (`#11161a`/secondary), "RUCKING REVOLUTION" in uppercase heading font left-aligned, nav items (HOME, LEARN, TRAIN, LEAD, RED RUCKER, ABOUT) right-aligned, active nav item has a lighter/highlighted treatment. Cart icon visible on far right.
2. **Footer**: Three-column layout (ABOUT, CONNECT, LEGAL) on dark secondary background. Includes newsletter signup section above footer with "JOIN THE MOVEMENT" heading, email input, and SUBSCRIBE button with maroon accent.
3. **Cookie Banner**: Bottom-fixed bar mentioning GDPR, EU, Norwegian Personal Data Act compliance. "Reject Non-Essential" and "Subscribe" buttons.
4. **Typography**: Large, bold uppercase headings (heading font). Body text in sans-serif. Serif for editorial/quote content.
5. **Color Usage**: Maroon (#8a1e1e) for accents, buttons, timeline markers. Dark (#11161a) for backgrounds and headings. White text on dark/image backgrounds. Light grey backgrounds for card sections.

---

## MODULE 1: LEARN PAGE (`src/pages/learn/index.astro`)

### Target File
```
src/pages/learn/index.astro
```

### What the Screenshot Shows (Learn Page)

The Learn page has a rich editorial layout with these sections from top to bottom:

#### Section 1: Hero Banner
- **Full-width hero** with dark gradient overlay on a background image (mountain/sunset landscape with silhouette of a rucker)
- Large uppercase heading: **"RUCKING REVOLUTION: LEARN."**
- Subtitle: "Your Guide to Techniques, Safety, and Benefits"
- Text is white, left-aligned over the darkened image

#### Section 2: Rucking Basics
- White/light background section
- Heading: **"RUCKING BASICS"** (large, bold, uppercase)
- Bulleted list of key tips:
  - **Start Light**: Begin with 10% of body weight.
  - **Posture is Key**: Maintain an upright, neutral spine.
  - **Pack Placement**: Keep weight high and tight on your back.
  - **Pace Yourself**: Focus on a steady, sustainable rucking pace.
  - **Hydration & Fuel**: Stay hydrated and fueled for your mission.
- Each bullet has the keyword bolded

#### Section 3: Embedded YouTube Video
- Embedded YouTube video player with title: "WATCH: MASTER YOUR RUCKING FORM"
- YouTube branding visible (Watch on YouTube link, share button)
- 16:9 aspect ratio embed

#### Section 4: Benefits of Rucking
- Heading: **"BENEFITS OF RUCKING"**
- Two paragraphs of editorial body text describing rucking benefits
- Sub-heading: **"Benefits of Rucking"** with additional paragraph content

#### Section 5: Newsletter CTA ("Join the Movement")
- Dark background section
- "NEWSLETTER" stamp/label above
- Heading: **"JOIN THE MOVEMENT"**
- Descriptive paragraph
- Email input field with "Enter your email" placeholder + "SUBSCRIBE" button (maroon)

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
  <!-- SECTION 1: Hero Banner -->
  <!-- 
    Create a full-width hero section with:
    - Background image: use an image of a mountain/sunset landscape with a rucker silhouette
    - Place image at: public/images/hero-learn.webp (you need to source/generate this)
    - Dark gradient overlay: linear-gradient(to bottom, rgba(0,0,0,0.55), rgba(0,0,0,0.7))
    - Content: left-aligned white text
    - H1: "RUCKING REVOLUTION: LEARN." — use font-heading, text-4xl md:text-6xl, uppercase, white
    - Subtitle: "Your Guide to Techniques, Safety, and Benefits" — text-lg, white/80
    - Padding: py-20 md:py-32, px-4 to px-8
    - Min-height: min-h-[400px] md:min-h-[500px]
    - Background-size: cover, background-position: center
  -->

  <!-- SECTION 2: Rucking Basics -->
  <!--
    Light background (bg-surface or bg-background)
    Container: max-w-4xl mx-auto px-4 py-12 md:py-16
    H2: "RUCKING BASICS" — text-3xl md:text-4xl font-heading text-secondary
    Unordered list with styled bullet points:
    - Each list item has a bold keyword followed by a colon and description
    - Use: <strong class="text-foreground">keyword</strong>: description text
    - List styling: list-disc list-inside space-y-3, text color muted-foreground
    - Font size: text-base md:text-lg
  -->

  <!-- SECTION 3: YouTube Video Embed -->
  <!--
    Same container as above (or its own section)
    Embed a YouTube video using an iframe:
    - Container: aspect-video w-full max-w-3xl mx-auto rounded-lg overflow-hidden shadow-lg
    - iframe: width="100%" height="100%" src="https://www.youtube-nocookie.com/embed/VIDEO_ID"
    - Use youtube-nocookie.com domain for privacy
    - Add title attribute for accessibility
    - Add loading="lazy"
    - NOTE: You will need to update the CSP in vercel.json to allow youtube-nocookie.com in frame-src
      OR use a click-to-load facade pattern to avoid CSP issues
    
    IMPORTANT CSP NOTE: The existing vercel.json has frame-src set to only allow challenges.cloudflare.com.
    To embed YouTube without modifying vercel.json, implement a FACADE PATTERN:
    - Show a thumbnail image of the video with a play button overlay
    - On click, replace with the actual iframe
    - This avoids CSP issues and improves page load performance
    - Use thumbnail URL: https://img.youtube.com/vi/VIDEO_ID/maxresdefault.jpg
    - Or generate/source a static thumbnail and place in public/images/
  -->

  <!-- SECTION 4: Benefits of Rucking -->
  <!--
    Container: max-w-4xl mx-auto px-4 py-12
    H2: "BENEFITS OF RUCKING" — text-3xl font-heading text-secondary mb-6
    Body text: prose or prose-editorial class, text-muted-foreground
    Two paragraphs of content about rucking benefits
    Sub-heading (h3): "Benefits of Rucking" with additional content paragraph
    
    CONTENT TO USE (adapt from existing about page and website content):
    - Rucking builds cardiovascular endurance, muscular strength, and mental toughness simultaneously
    - Low-impact compared to running, easier on joints
    - Burns 2-3x more calories than regular walking
    - Builds posture, core strength, and functional fitness
    - Community aspect: shared adversity builds bonds
  -->

  <!-- SECTION 5: Newsletter CTA -->
  <!--
    This section uses the same "JOIN THE MOVEMENT" pattern visible on the homepage.
    Dark background (bg-secondary), white text.
    
    Replicate the existing homepage pattern:
    - stamp stamp-primary: "NEWSLETTER"
    - H2: "JOIN THE MOVEMENT" — text-3xl font-heading text-white
    - Paragraph: descriptive text in muted-200 color
    - Beehiiv embed iframe (same as homepage): 
      src="https://subscribe-forms.beehiiv.com/8bd044bf-35a4-4f3a-8da4-cc7808c49496"
    
    NOTE: The beehiiv iframe is already allowed by the existing CSP because it uses
    connect-src 'self' — but actually check: the CSP only allows frame-src for cloudflare.
    The homepage already embeds this iframe successfully, so match that exact implementation.
    Copy the exact iframe code from the homepage (src/pages/index.astro lines ~28-30 area).
  -->
</Layout>
```

### Required Image Assets for Learn Page
| Filename | Description | Dimensions | Max Size |
|----------|-------------|------------|----------|
| `public/images/hero-learn.webp` | Mountain sunset landscape with rucker silhouette | 1920×800 | 200KB |
| `public/images/video-thumb-rucking-form.webp` | YouTube video thumbnail (play button facade) | 1280×720 | 100KB |

### Accessibility Requirements
- Hero image: use `role="img"` with `aria-label` on the background div, or use an `<img>` with proper `alt`
- Video facade: keyboard-accessible play button with `aria-label="Play video: Master Your Rucking Form"`
- All headings in proper hierarchy (h1 → h2 → h3)
- Bullet list items use semantic `<ul>` and `<li>`
- Color contrast: all text on dark backgrounds must meet WCAG 2.1 AA (4.5:1 minimum)

### Links to Preserve
The current Learn page links to these child routes that must still be reachable (either from the new page or via the existing navigation):
- `/learn/articles` — Articles listing
- `/learn/library` — Digital Library
- `/learn/after-action-reviews` — AARs
- `/learn/knowledgebase/recommended-reading` — Reading list
- `/learn/knowledgebase/international-events` — Events
- `/why-rucking` — Why Rucking page
- `/routes` — Routes
- `/events` — Events
- `/field-notes` — Field Notes

**Strategy**: The new design simplifies the Learn landing page to focus on basics/benefits (matching the screenshot). The child routes remain accessible via the article navigation and the site-wide nav. You may optionally add a "Resources" section at the bottom with card links to the existing child routes. The screenshot does not show them on the landing page, but preserving navigation paths is critical for SEO.

**Recommended approach**: Add a collapsible or secondary nav section below the main content with links to all child routes, styled as a simple grid of card links (similar to the current implementation but styled to match the new design).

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

#### Section 2: Workout of the Day (WOD)
- Split card layout (image left, content right)
- Left side: Full-height image of a rucker in action
- Right side: White/light background with:
  - Badge: **"WORKOUT OF THE DAY"** (maroon background, white text, uppercase)
  - Title: **"TODAY'S CHALLENGE: THE RUCK MARCH INTERVALS."**
  - Details in bold-label format:
    - **WARM-UP:** 10 min light ruck.
    - **WORKOUT:** 5 rounds of 2 min fast pace, 3 min moderate pace.
    - **COOL-DOWN:** 10 min stretch.
    - **LOAD:** 20% body weight.
  - CTA Button: **"START THIS WORKOUT"** (maroon, full-width)

#### Section 3: Workout Cards Grid
- 4-column grid of workout program cards
- Each card has:
  - Top image (rucker/group photo)
  - Title in bold uppercase below the image (e.g., "BEGINNER'S FOUNDATION", "ENDURANCE BUILDER", "STRENGTH & POWER", "COMMUNITY RUCK")
  - Brief description text
  - Metadata row: ⏱ **TIME:** 10 min | **LOAD:** 20% weight
  - CTA Button: **"VIEW WORKOUT"** (maroon, small)
- Cards have light grey background with subtle border/shadow

### Implementation Instructions

```astro
---
import Layout from '@/components/Layout.astro';
import { workouts } from '@/data/workouts';

// Select a "Workout of the Day" — either hardcode one or use date-based rotation
const today = new Date();
const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000);

// Featured workout programs for the card grid
const featuredPrograms = [
  {
    title: "Beginner's Foundation",
    slug: "beginners-foundation",
    description: "Rucking Revolution is a content training program, move to your apprentice, and beginner to in beginning Founder.",
    time: "10 min",
    load: "20% weight",
    image: "/images/workout-beginners.webp"
  },
  {
    title: "Endurance Builder",
    slug: "endurance-builder", 
    description: "Rucking Revolution is a rucking, rucking grassists, and training comprehensive traceable endurance builder.",
    time: "10 min",
    load: "20% body",
    image: "/images/workout-endurance.webp"
  },
  {
    title: "Strength & Power",
    slug: "strength-power",
    description: "Rucking Revolution is a team ruck of strength & power strength & power rate and maximums.",
    time: "20 min",
    load: "20% body",
    image: "/images/workout-strength.webp"
  },
  {
    title: "Community Ruck",
    slug: "community-ruck",
    description: "Rucking Revolution is a content with unite-oo team rucking community rucks starting the ruck.",
    time: "10 min",
    load: "20% weight",
    image: "/images/workout-community.webp"
  }
];

// WOD data
const wod = {
  title: "Today's Challenge: The Ruck March Intervals.",
  warmup: "10 min light ruck.",
  workout: "5 rounds of 2 min fast pace, 3 min moderate pace.",
  cooldown: "10 min stretch.",
  load: "20% body weight.",
  image: "/images/wod-rucker.webp"
};
---
<Layout
  title="Train - Rucking Revolution"
  description="Curated rucking workouts, training programs, and routines for every fitness level. Build strength and community."
  currentPage="/train"
>
  <!-- SECTION 1: Hero/Header Area -->
  <!--
    Dark background (maroon gradient or dark overlay on image)
    - Background: linear-gradient(to bottom, var(--rr-color-primary-dark), var(--rr-color-secondary))
    - Or use a hero image with dark overlay
    - Sub-nav breadcrumb: "WORKOUTS" styled as a pill/tab under TRAIN
    - H1: "EDITORIAL WORKOUTS" — text-4xl md:text-5xl, font-heading, white, uppercase, centered
    - Subtitle: centered, white/80, text-lg
    - Padding: py-16 md:py-24
  -->

  <!-- SECTION 2: Workout of the Day -->
  <!--
    Container: max-w-6xl mx-auto px-4 py-12
    Two-column layout: grid md:grid-cols-2 gap-0
    
    LEFT COLUMN:
    - Full-height image container with object-cover
    - Image of a rucker exercising
    - Rounded left corners, flat right edge (or full rounded)
    
    RIGHT COLUMN:
    - Background: white/surface
    - Padding: p-6 md:p-8
    - Badge: "WORKOUT OF THE DAY" — inline-block, bg-primary, text-white, 
      px-4 py-2, text-sm font-heading uppercase tracking-wider
    - Title: H2, text-xl md:text-2xl, font-heading, text-secondary, uppercase, mt-4
    - Detail lines: each as a paragraph with bold label
      <p><strong>WARM-UP:</strong> 10 min light ruck.</p>
    - CTA: Full-width btn btn-primary, "START THIS WORKOUT"
    - CTA links to: /train/workouts (or a specific workout slug)
  -->

  <!-- SECTION 3: Workout Program Cards -->
  <!--
    Background: bg-background or bg-surface (light grey)
    Container: max-w-7xl mx-auto px-4 py-12
    Grid: grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6
    
    Each card:
    - Background: white (bg-white or bg-surface)
    - Border: 1px solid var(--rr-color-border)
    - Border-radius: rounded-lg
    - Shadow: shadow-sm
    - Structure:
      1. Image container: aspect-[4/3] overflow-hidden rounded-t-lg
         <img> with object-cover, w-full, h-full
      2. Content padding: p-4 md:p-5
      3. Title: H3, text-lg font-heading text-secondary uppercase font-bold
      4. Description: text-sm text-muted-foreground mt-2 line-clamp-3
      5. Metadata row: flex items-center gap-4 mt-3 text-xs text-muted
         - Clock icon + "TIME: 10 min"
         - "LOAD: 20% weight"
      6. CTA: btn btn-primary btn-sm mt-4, "VIEW WORKOUT"
         Links to: /train/workouts/{slug}
  -->

  <!-- SECTION 4: Preserve Links to Existing Sub-Routes -->
  <!--
    Below the workout cards, add a simple section linking to:
    - /train/workouts — Full workout library
    - /train/performance-kit — Performance Kit
    - /train/testing — Testing & Assessments
    - /train/programming-principles — Programming Principles
    
    Style as a simple grid of card-border links (3-column)
    This ensures existing routes remain discoverable
  -->
</Layout>
```

### Required Image Assets for Train Page
| Filename | Description | Dimensions | Max Size |
|----------|-------------|------------|----------|
| `public/images/hero-train.webp` | Training/workout hero banner image | 1920×600 | 200KB |
| `public/images/wod-rucker.webp` | Single rucker exercising/rucking (WOD left panel) | 800×1000 | 150KB |
| `public/images/workout-beginners.webp` | Rucker portrait for beginners card | 600×450 | 100KB |
| `public/images/workout-endurance.webp` | Rucker/group for endurance card | 600×450 | 100KB |
| `public/images/workout-strength.webp` | Rucker with heavy pack for strength card | 600×450 | 100KB |
| `public/images/workout-community.webp` | Group rucking for community card | 600×450 | 100KB |

### Data Integration
- The repo has `src/data/workouts.ts` with 33KB of workout data. Import and use real workout data where possible.
- The WOD can be derived from the workouts array using a date-based index rotation.

---

## MODULE 3: LEAD PAGE (`src/pages/lead/index.astro`)

### Target File
```
src/pages/lead/index.astro
```

### What the Screenshot Shows (Lead Page)

#### Section 1: Hero Banner
- Full-width hero image: group of ruckers walking together on a mountain trail
- Dark overlay on image
- Large heading: **"RUCK CLUBS"** (massive, white, centered, uppercase)
- Subtitle: "Find your community. Lead the revolution."
- Both centered over the hero image

#### Section 2: Interactive Map
- Full-width embedded map (appears to be Google Maps or Leaflet)
- World map showing pin markers for ruck club locations
- Search bar overlay: "Search for ruck clubs..." with magnifying glass icon
- Pins are styled as dark maroon markers
- Map shows locations across North America, Europe, Asia Pacific

#### Section 3: Club Directory
- Heading: **"CLUB DIRECTORY"** (large, uppercase, bold)
- Organized by regions with sub-headings:
  - **NORTH AMERICA**
  - **EUROPE** (with club cards)
  - **ASIA PACIFIC**
  - Sub-regions: JAPAN, GUR FRIESE, OTHERS
- Club cards in a 3-column grid:
  - Photo of the club/group
  - Club name: "Boston Ruck Club", "Mantiss Ruck Club", etc.
  - Location: "Boston, MA" / "Houston, MA"
  - Description: "Community-focused rucking and social events."
  - CTA Button: **"JOIN CLUB"** (small, maroon, uppercase)

### Implementation Instructions

```astro
---
import Layout from '@/components/Layout.astro';

// Club directory data — you'll need to create this data structure
// For now, define inline. Later can be moved to src/data/clubs.ts
const regions = [
  {
    name: "North America",
    subregions: [],
    clubs: [] // Placeholder — populate with actual club data
  },
  {
    name: "Europe", 
    subregions: [],
    clubs: [
      {
        name: "Boston Ruck Club",
        location: "Boston, MA",
        description: "Community-focused rucking and social events.",
        image: "/images/club-boston.webp",
        joinUrl: "#"
      },
      {
        name: "Mantiss Ruck Club",
        location: "Houston, MA",
        description: "Community-focused rucking and social events.",
        image: "/images/club-mantiss.webp",
        joinUrl: "#"
      },
      {
        name: "Boston Ruck Club",
        location: "Boston, MA",
        description: "Community-focused rucking and social events.",
        image: "/images/club-boston-2.webp",
        joinUrl: "#"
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
  <!-- SECTION 1: Hero Banner -->
  <!--
    Full-width hero with group rucking image
    - Background image: public/images/hero-lead.webp
    - Dark overlay: linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.6))
    - H1: "RUCK CLUBS" — text-5xl md:text-7xl, font-heading, white, uppercase, centered
    - Subtitle: "Find your community. Lead the revolution." — text-xl, white/80, centered
    - Padding: py-24 md:py-36
    - Min-height: min-h-[450px]
  -->

  <!-- SECTION 2: Interactive Map -->
  <!--
    IMPORTANT: Due to CSP restrictions, you cannot embed Google Maps iframe directly.
    Two options:
    
    OPTION A (Recommended — Static Map Image):
    - Use a static world map image with pin markers
    - Place in public/images/map-ruck-clubs.webp
    - Overlay a search input on top
    - Search filters the club directory below (client-side JS)
    
    OPTION B (Leaflet.js — requires CSP update):
    - Would need to add leaflet CDN to CSP script-src and style-src
    - Not recommended without modifying vercel.json
    
    Implementation for OPTION A:
    - Container: relative, w-full
    - Background image: the map image, object-cover
    - Search overlay: absolute positioned, centered
    - Search input: styled with border, rounded, shadow, bg-white
    - Magnifying glass icon inside or adjacent to input
    - Height: h-[400px] md:h-[500px]
    
    Client-side JS for search:
    <script>
    document.getElementById('club-search').addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase();
      document.querySelectorAll('.club-card').forEach(card => {
        const name = card.dataset.name?.toLowerCase() || '';
        const location = card.dataset.location?.toLowerCase() || '';
        card.style.display = (name.includes(query) || location.includes(query)) ? '' : 'none';
      });
    });
    </script>
  -->

  <!-- SECTION 3: Club Directory -->
  <!--
    Background: bg-surface (white/light)
    Container: max-w-7xl mx-auto px-4 py-12
    
    H2: "CLUB DIRECTORY" — text-3xl md:text-4xl font-heading text-secondary mb-8
    
    For each region:
      H3: Region name — text-2xl font-heading text-secondary uppercase border-b-2 border-primary pb-2 mb-6
      
      If region has clubs, render a grid: grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6
      
      Each club card (.club-card):
      - data-name="{club.name}" data-location="{club.location}" (for search filtering)
      - Background: white, rounded-lg, border, shadow-sm
      - Image: aspect-[4/3] overflow-hidden rounded-t-lg
      - Content: p-4
      - H4: club name, font-heading text-lg text-secondary
      - Location: text-sm text-muted italic
      - Description: text-sm text-muted-foreground mt-2
      - Button: btn btn-primary btn-sm mt-3, "JOIN CLUB"
      
      If region has subregions, render sub-heading for each:
      H4: Subregion name — text-xl font-heading text-secondary uppercase mt-6 mb-4
  -->

  <!-- SECTION 4: Preserve Existing Links -->
  <!--
    The current Lead page links to:
    - /lead/ruck-clubs — Ruck Clubs (this IS the main content now)
    - /lead/crew-tactics — Crew Tactics (feature-flagged)
    - /lead/ruck-clubs-on-social-media — Social Media clubs
    
    Add a small "More Resources" section at bottom:
    - Link to /lead/ruck-clubs-on-social-media
    - Link to /lead/crew-tactics (conditionally, based on feature flag)
    
    Import the feature flag:
    const SHOW_CREW_TACTICS = import.meta.env.PUBLIC_SHOW_CREW_TACTICS === 'true';
  -->
</Layout>
```

### Required Image Assets for Lead Page
| Filename | Description | Dimensions | Max Size |
|----------|-------------|------------|----------|
| `public/images/hero-lead.webp` | Group of ruckers on mountain trail | 1920×800 | 200KB |
| `public/images/map-ruck-clubs.webp` | World map with pin markers | 1920×600 | 200KB |
| `public/images/club-boston.webp` | Boston Ruck Club group photo | 600×450 | 100KB |
| `public/images/club-mantiss.webp` | Mantiss Ruck Club group photo | 600×450 | 100KB |
| `public/images/club-boston-2.webp` | Second club group photo | 600×450 | 100KB |
| `public/images/club-japan.webp` | Japan ruck club photo | 600×450 | 100KB |
| `public/images/club-gur-friese.webp` | Gur Friese club photo | 600×450 | 100KB |
| `public/images/club-others.webp` | Other region club photo | 600×450 | 100KB |

---

## MODULE 4: ABOUT PAGE (`src/pages/about/index.astro`)

### Target File
```
src/pages/about/index.astro
```

### What the Screenshot Shows (About Page)

#### Section 1: Hero Banner (Mission Statement)
- Full-width hero with dramatic mountain/sunset background image
- Dark overlay
- Large heading: **"OUR MISSION: RUCKING REVOLUTION"**
- Subtitle: "More than fitness. A call to leadership and community."
- White text, left-aligned or centered

#### Section 2: The Red Rucker Story
- Two-column layout (image left, text right)
- Left: Image of a tactical backpack (rucksack) — close-up, moody lighting
- Right: 
  - Heading: **"THE RED RUCKER STORY"**
  - Multiple paragraphs of narrative text about the origin story
  - Editorial serif font for body text

#### Section 3: Timeline
- Horizontal timeline with 5 milestones:
  - **2020:** Founded
  - **2021:** First Ruck
  - **2022:** Red Rucker Initiative
  - **2023:** Community Growth
  - **2024:** Global Movement
- Each milestone has a year in large bold text and a label below
- Connected by a horizontal line/bar
- Maroon accent color for active/highlighted markers

#### Section 4: Meet the Leaders
- Heading: **"MEET THE LEADERS"**
- 3-column grid of team member cards:
  - **Founder** — Title: "Founder", description of role
  - **Lead Trainer** — Title: "Lead Trainer", description of role
  - **Community Manager** — Title: "Community Manager", description of role
- Each card has:
  - Circular or square photo at top
  - Name/Role heading
  - Title in smaller text
  - Description paragraph
- Below the grid: A "FIND OUT MORE" or similar CTA link

#### Section 5: Newsletter CTA
- Same "JOIN THE MOVEMENT" pattern as other pages
- Dark background, newsletter signup embed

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
    description: "Rucking Revolution is a new initiative, founded for its creation to spread about perspectives, build communication through, minerals and opportunities.",
    image: "/images/leader-founder.webp"
  },
  {
    name: "Lead Trainer",
    title: "Lead Trainer",
    description: "Rucking Revolution for a community growth. A road that serves strength daily balance, and communication like communities towards creative development.",
    image: "/images/leader-trainer.webp"
  },
  {
    name: "Community Manager",
    title: "Community Manager",
    description: "Rucking Revolution is a content that's and wellness construction, to an interest eventually with thanks, healthy shows matter to the community leadership and skills.",
    image: "/images/leader-community.webp"
  }
];
---
<Layout
  title="About - Rucking Revolution"
  description="Our mission, the Red Rucker story, leadership team, and the movement behind Rucking Revolution."
  currentPage="/about"
>
  <!-- SECTION 1: Hero Banner -->
  <!--
    Full-width hero with mountain/sunset background
    - Background image: public/images/hero-about.webp
    - Dark overlay gradient
    - H1: "OUR MISSION: RUCKING REVOLUTION" — text-4xl md:text-6xl, white, uppercase, font-heading
    - Subtitle: "More than fitness. A call to leadership and community." — text-xl, white/80
    - Left-aligned or centered
    - py-24 md:py-36, min-h-[450px]
  -->

  <!-- SECTION 2: The Red Rucker Story -->
  <!--
    White/light background
    Container: max-w-6xl mx-auto px-4 py-12 md:py-20
    Two-column grid: grid md:grid-cols-2 gap-8 lg:gap-12 items-center
    
    LEFT COLUMN:
    - Image of tactical rucksack/backpack, moody lighting
    - Rounded corners, shadow
    - aspect-[3/4] or auto height
    
    RIGHT COLUMN:
    - H2: "THE RED RUCKER STORY" — text-3xl md:text-4xl font-heading text-secondary
    - Multiple <p> tags with prose/editorial text
    - Use font-serif for body text (prose-editorial class)
    - Content: The origin story of Rucking Revolution
    
    USE EXISTING CONTENT from the about page (adapted):
    - "We have at origins and past of the climbed..."
    - The Red Rucker Story narrative
    - Mission and vision content from current about page
  -->

  <!-- SECTION 3: Timeline -->
  <!--
    Background: bg-background or a subtle dark strip (bg-secondary for contrast)
    Container: max-w-5xl mx-auto px-4 py-8 md:py-12
    
    Horizontal timeline implementation:
    - Container: flex justify-between items-start relative
    - Horizontal line: absolute top-4 left-0 right-0 h-1 bg-primary (behind the markers)
    - Each milestone:
      - flex flex-col items-center, relative z-10
      - Marker dot: w-4 h-4 rounded-full bg-primary border-2 border-white
      - Year: text-xl md:text-2xl font-heading font-bold text-secondary (or text-white if on dark bg)
      - Label: text-sm text-muted-foreground (or text-white/70)
    
    Responsive: On mobile, switch to vertical timeline
    @media (max-width: 640px) — use flex-col with left border instead
    
    The screenshot shows the timeline on a light background with maroon accents.
    Each milestone block has:
    - Year in large bold
    - Colon separator
    - Label text below
    - Connected by a maroon/dark horizontal bar
  -->

  <!-- SECTION 4: Meet the Leaders -->
  <!--
    White background
    Container: max-w-6xl mx-auto px-4 py-12 md:py-20
    
    H2: "MEET THE LEADERS" — text-3xl md:text-4xl font-heading text-secondary text-center mb-10
    
    Grid: grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8
    
    Each leader card:
    - Background: bg-surface, rounded-lg, border border-border, p-6, text-center
    - Image: w-32 h-32 md:w-40 md:h-40 mx-auto rounded-full overflow-hidden mb-4
      - object-cover for the photo
      - Border: 3px solid var(--rr-color-primary)
    - Name: H3, text-xl font-heading text-secondary
    - Title: text-sm text-primary uppercase tracking-wider mb-3
    - Description: text-sm text-muted-foreground
    
    Below grid:
    - Optional "FIND OUT MORE" link → /about or /contact
    - Centered, btn btn-secondary btn-sm, mt-8
  -->

  <!-- SECTION 5: Newsletter CTA -->
  <!--
    Same "JOIN THE MOVEMENT" section as Module 1 (Learn page)
    Exact same implementation — dark bg, stamp, heading, beehiiv iframe
  -->

  <!-- SECTION 6: Preserve Existing Content -->
  <!--
    The current About page has rich content sections:
    - Our Mission (keep — integrated into hero + story)
    - Our Philosophy (Discipline First, Leadership in Motion, Community Sustains)
    - The Movement (For Individuals, For Crews)
    - What We Offer (Knowledge Base, Training Programs, Leadership & Crews)
    - Join the Revolution (CTAs)
    
    The new design consolidates some of this. Ensure the philosophy cards
    and "What We Offer" section are either:
    a) Integrated into the new sections naturally, OR
    b) Added as additional sections below "Meet the Leaders" in a style
       consistent with the new design
    
    DO NOT lose the existing textual content about mission and philosophy.
    Adapt it into the new visual structure.
  -->
</Layout>
```

### Required Image Assets for About Page
| Filename | Description | Dimensions | Max Size |
|----------|-------------|------------|----------|
| `public/images/hero-about.webp` | Mountain sunset with rucker silhouette, dramatic sky | 1920×800 | 200KB |
| `public/images/story-rucksack.webp` | Close-up of tactical rucksack, moody lighting | 800×1000 | 150KB |
| `public/images/leader-founder.webp` | Founder portrait/photo | 400×400 | 80KB |
| `public/images/leader-trainer.webp` | Lead Trainer portrait/photo | 400×400 | 80KB |
| `public/images/leader-community.webp` | Community Manager portrait/photo | 400×400 | 80KB |

---

## Cross-Cutting Concerns

### Dark Mode Support

The existing Layout.astro includes a theme toggle (dark/light mode). The current tokens.css only defines `:root` (light mode). If dark mode is needed, you would add `[data-theme="dark"]` overrides. For now:

- Ensure all new sections use CSS custom properties (not hardcoded colors)
- Use `bg-secondary` and `text-white` for intentionally dark sections (these work in both modes)
- Light sections should use `bg-surface`, `bg-background`, `text-foreground`, `text-muted-foreground`
- This ensures dark mode compatibility if/when dark tokens are added

### WCAG 2.1 AA Compliance Checklist

For every section in every module, verify:

- [ ] **Color contrast**: Text on backgrounds ≥ 4.5:1 ratio (use [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/))
- [ ] **White text on maroon** (`#ffffff` on `#8a1e1e`): Ratio = 6.26:1 ✅ PASSES AA
- [ ] **White text on dark** (`#ffffff` on `#11161a`): Ratio = 17.71:1 ✅ PASSES AAA
- [ ] **Muted text on surface** (`#4f5a63` on `#f7f9fa`): Ratio = 5.63:1 ✅ PASSES AA
- [ ] **No white text on orange** — the existing rule forbids `#fff` on `#c44c28` (ratio = 3.28:1, FAILS)
- [ ] **Heading hierarchy**: Single `<h1>` per page, proper `<h2>` → `<h3>` nesting
- [ ] **Image alt text**: Every `<img>` has descriptive `alt` attribute
- [ ] **Keyboard navigation**: All interactive elements focusable and operable
- [ ] **Skip link**: Already provided by Layout.astro
- [ ] **ARIA labels**: Landmark regions, form inputs, buttons all labeled

### GDPR / Norwegian Compliance

Already handled by the existing Layout.astro (CookieConsent component) and Footer (Privacy Policy, Terms, Cookie Preferences links). No additional work needed unless adding new data collection points.

If adding the newsletter signup (Beehiiv embed) to new pages, the existing cookie consent mechanism covers this as the embed is from a third-party service already in use on the homepage.

### OWASP Top 10 Considerations

- **XSS**: All dynamic content uses Astro's built-in escaping. No `set:html` on user input.
- **CSP**: Already enforced via `vercel.json`. Any new external resources (CDNs, embeds) must be added to the CSP headers.
- **CSRF**: No forms on these pages (newsletter is a third-party iframe)
- **Injection**: No database queries on these pages

### SEO Requirements

Each page must have:
- Unique, descriptive `<title>` tag (handled by Layout prop)
- Unique `<meta name="description">` (handled by Layout prop)
- Single `<h1>` tag per page
- Semantic HTML5 elements (`<section>`, `<article>`, `<nav>`, `<figure>`, `<figcaption>`)
- Proper heading hierarchy
- Structured data (optional enhancement — add `Article` schema for Learn, `Organization` for About)

---

## Verification Protocol

### Per-Module Verification (run 3 times consecutively, all must pass)

#### Build Verification
```bash
cd "C:\00 Prosjekter\Digital Content Creation\RuckingRevolution\website-rucking-revolution"
npm run build
```
- ✅ Zero build errors
- ✅ Zero build warnings (or only pre-existing warnings)
- ✅ Generated pages exist in `dist/`

#### Dev Server Verification
```bash
npm run dev
```
- ✅ Page loads without console errors
- ✅ All images render (no broken images)
- ✅ All links work (no 404s for internal links)
- ✅ Responsive layout works at 375px, 768px, 1024px, 1440px viewports
- ✅ Dark/light mode toggle works (if applicable)
- ✅ Mobile menu works
- ✅ Newsletter embed loads (if present)
- ✅ Cookie consent banner appears on first visit

#### Accessibility Verification
```bash
npx axe-cli http://localhost:4321/learn --exit
npx axe-cli http://localhost:4321/train --exit
npx axe-cli http://localhost:4321/lead --exit
npx axe-cli http://localhost:4321/about --exit
```
- ✅ Zero critical or serious accessibility violations
- ✅ All images have alt text
- ✅ Color contrast passes AA

#### Visual Comparison
- ✅ Screenshot comparison against target design images
- ✅ Layout matches the reference screenshots
- ✅ Typography, spacing, and color usage match
- ✅ Hero images render correctly with overlays
- ✅ Cards, grids, and timelines render correctly

### Final Integration Verification (after all 4 modules complete)

1. Full build: `npm run build` — zero errors
2. Preview: `npm run preview` — all pages load correctly
3. Existing pages unaffected: Homepage, Red Rucker, Privacy, Terms, FAQ, Contact all render correctly
4. Navigation works: clicking Learn, Train, Lead, About in nav goes to correct pages
5. Footer links all work
6. Cookie consent works on every page
7. Mobile responsive on all pages

---

## Deployment Checklist

1. **Git**: Stage only the modified/new files
   ```bash
   git add src/pages/learn/index.astro
   git add src/pages/train/index.astro
   git add src/pages/lead/index.astro
   git add src/pages/about/index.astro
   git add public/images/hero-*.webp
   git add public/images/workout-*.webp
   git add public/images/club-*.webp
   git add public/images/leader-*.webp
   git add public/images/map-*.webp
   git add public/images/story-*.webp
   git add public/images/video-thumb-*.webp
   ```
2. **Commit**: `git commit -m "feat: redesign Learn, Train, Lead, About pages with rich editorial layout"`
3. **Push**: `git push origin main` (or your deployment branch)
4. **Vercel**: Automatic deployment triggers. Verify preview URL before production.
5. **Post-deploy verification**: Check all four pages on the live production URL

---

## Image Asset Generation Strategy

Since you need real photography assets and cannot use placeholder images:

1. **Option A — AI Image Generation**: Use an AI image generation tool (Stable Diffusion, Midjourney, etc.) to create:
   - Mountain/sunset landscapes with rucker silhouettes
   - Close-up tactical rucksack photos
   - Group rucking photos (diverse groups, outdoor settings)
   - Individual rucker portraits for team/workout cards
   
2. **Option B — Stock Photography**: Source from royalty-free platforms:
   - Unsplash, Pexels, Pixabay (search: "rucking", "hiking with backpack", "military ruck march", "group hiking")
   - Ensure license allows commercial use
   
3. **Option C — Brand Photography**: If the brand has existing photography assets, use those. Check the existing `public/images/` and `public/assets/` directories.

4. **Processing**: All images should be:
   - Converted to `.webp` format
   - Compressed using `sharp` (already in project dependencies)
   - Sized appropriately (see dimension specifications per image above)

---

## Summary of Files Modified/Created

### Modified Files (4)
| File | Action |
|------|--------|
| `src/pages/learn/index.astro` | Complete rewrite |
| `src/pages/train/index.astro` | Complete rewrite |
| `src/pages/lead/index.astro` | Complete rewrite |
| `src/pages/about/index.astro` | Complete rewrite |

### New Files (est. 15-20)
| File | Type |
|------|------|
| `public/images/hero-learn.webp` | Image |
| `public/images/hero-train.webp` | Image |
| `public/images/hero-lead.webp` | Image |
| `public/images/hero-about.webp` | Image |
| `public/images/wod-rucker.webp` | Image |
| `public/images/workout-beginners.webp` | Image |
| `public/images/workout-endurance.webp` | Image |
| `public/images/workout-strength.webp` | Image |
| `public/images/workout-community.webp` | Image |
| `public/images/map-ruck-clubs.webp` | Image |
| `public/images/club-boston.webp` | Image |
| `public/images/club-mantiss.webp` | Image |
| `public/images/club-boston-2.webp` | Image |
| `public/images/story-rucksack.webp` | Image |
| `public/images/leader-founder.webp` | Image |
| `public/images/leader-trainer.webp` | Image |
| `public/images/leader-community.webp` | Image |
| `public/images/video-thumb-rucking-form.webp` | Image |

### Unmodified Files (all others)
Every other file in the repo stays exactly as-is. Do not touch Layout, Header, Footer, CookieConsent, global.css, tokens.css, site.ts, astro.config, vercel.json, package.json, or any sub-page files.
