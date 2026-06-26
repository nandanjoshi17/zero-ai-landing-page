# Frontend Battle Phase 1: Design & Rules Document

## Core Objective
Build a premium, high-converting, responsive landing page for an advanced AI-driven data automation platform with strict architectural constraints and motion choreography.

---

## CRITICAL CONSTRAINTS & RULES

### ❌ BANNED LIBRARIES (Automatic Disqualification)
- NO Shadcn UI components
- NO Radix UI components
- NO HeadlessUI
- NO Framer Motion
- NO pre-built animation libraries
- NO external UI component libraries
- All structures and transitions must be written from scratch

### ✅ ALLOWED TECHNOLOGIES
- React 19
- Tailwind CSS 4
- Vanilla CSS Transitions & Animations
- Web Animations API (WAAPI)
- Three.js (optional for 3D enhancements)
- Custom HTML/CSS only

---

## FEATURE 1: Matrix-Driven Pricing & Currency Switcher

### Requirements
1. **Dynamic Multi-Currency Pricing Matrix**
   - Three currencies: INR (₹), USD ($), EUR (€)
   - Base tier rates computed from configuration matrix
   - 20% annual discount multiplier for yearly billing
   - Regional tariff variables

2. **Billing Toggle**: Monthly ↔ Annual
3. **Currency Switcher**: INR, USD, EUR
4. **State Isolation Requirement**
   - Changing currency/billing cycle MUST NOT trigger global re-renders
   - Updates must be isolated to targeted text nodes only
   - Chrome DevTools must show zero parent component reflows

### Performance Constraints
- Micro-interactions: 150ms–200ms (ease-out)
- No global component reflows allowed
- Initial load TTI must not be delayed

---

## FEATURE 2: Bento-to-Accordion with Context Lock

### Requirements
1. **Desktop (Bento Grid)**
   - Modern bento-grid layout for core features
   - Hover states and interactions
   - Track active index

2. **Mobile (Accordion)**
   - Fluid, touch-optimized accordion list
   - Smooth transitions between states

3. **Context Lock Constraint (CRITICAL)**
   - If user hovers over bento-node on desktop
   - Then resizes browser past mobile breakpoint
   - The accordion must automatically open the corresponding panel
   - Active index context must transfer seamlessly

4. **State Persistence**
   - No external state management libraries
   - Pure React state or Context API only

### Performance Constraints
- Structural layout reflows: 300ms–400ms (ease-in-out)
- No banned libraries allowed
- All transitions via CSS or WAAPI

---

## DESIGN SYSTEM

### Color Palette (From colorPallet.pdf)
| Name | Hex | Usage |
|------|-----|-------|
| Forsythia | #FFC801 | Primary accent, CTAs |
| Nocturnal Expedition | #114C5A | Dark teal, backgrounds |
| Arctic Powder | #F1F6F4 | Light neutral |
| Deep Saffron | #FF9932 | Secondary accent |
| Mystic Mint | #D9E8E2 | Soft teal |
| Oceanic Noir | #172B36 | Dark navy |

**Contrast Ratios (WCAG AA minimum)**
- Light text on dark: 19.23:1
- Dark text on light: 16.59:1
- Orange on dark: 9.85:1
- Teal on dark: 14.63:1

### Typography (From fonts.pdf)
1. **JetBrains Mono** (Headers, Code Blocks, Titles)
   - Use for: H1, H2, H3, countdown timers, technical labels
   - Aesthetic: "Built by coders" tech feel
   - Source: Google Fonts

2. **Inter** (Body Text, UI Elements)
   - Use for: Paragraphs, descriptions, FAQs, forms
   - Aesthetic: Clean, geometric, screen-optimized
   - Legibility: Exceptional at small sizes
   - Source: Google Fonts

### Visual Hierarchy
- **H1**: JetBrains Mono, bold, 48px+ (desktop)
- **H2**: JetBrains Mono, 32px+ (desktop)
- **H3**: JetBrains Mono, 24px (desktop)
- **Body**: Inter, 16px, 1.6 line-height
- **Small**: Inter, 14px (UI labels, captions)

---

## LAYOUT STRUCTURE (From demo.mp4 Analysis)

### Page Sections (in order)
1. **Hero Section**
   - Minimalist navigation bar
   - Bold typography ("Power your future with AI")
   - Dynamic 3D background (optional three.js)
   - CTA button

2. **Core Capabilities (Bento Grid → Accordion)**
   - Desktop: 4-column bento grid
   - Mobile: Accordion list
   - Features: Secure Guard, Agent Build, Cloud Scale, Data Mining
   - Icons: From SVG pack

3. **Case Studies / Social Proof**
   - Enterprise partner logos
   - Horizontal layout for project details

4. **Interactive Logic Builder**
   - "Build logic at scale" section
   - Visual workflow editor with nodes

5. **Performance Dashboard**
   - Real-time system metrics
   - Graphs and gauges
   - Data visualization

6. **Tabbed Feature Breakdown**
   - Tabs: Discovery, Analysis, Training, Deploy
   - Horizontal tab system

7. **Trust & Resources**
   - Logo grid (integrations)
   - Star-rated testimonial cards
   - Blog/article section
   - FAQ Accordion

---

## MOTION & ANIMATIONS

### Entrance Animations
- Initial loader: ≤500ms total
- Entry animations: Smooth, staggered (30–80ms per item)
- No layout shift during load

### Micro-interactions
- Hover states: 150–200ms ease-out
- Button press: 100–160ms ease-out with `scale(0.97)`
- Toggles: 150–200ms ease-out

### Structural Transitions
- Layout reflows: 300–400ms ease-in-out
- Tab switches: Smooth fade/slide (200–300ms)
- Modal/drawer: 200–500ms ease-out

### Easing Curves
- **Entrance/Exit**: `cubic-bezier(0.23, 1, 0.32, 1)` (ease-out)
- **Moving/Morphing**: `cubic-bezier(0.77, 0, 0.175, 1)` (ease-in-out)
- NEVER use `ease-in` (feels sluggish)

### Hardware Acceleration
- Animate ONLY `transform` and `opacity`
- Avoid animating `width`, `height`, `padding`, `margin`, `top/left`
- Use GPU-accelerated properties only

---

## SEMANTIC HTML & SEO

### Semantic Tags (Required)
- `<header>` for navigation
- `<main>` for primary content
- `<section>` for content blocks
- `<article>` for blog/case studies
- `<nav>` for navigation menus
- `<footer>` for footer content
- Avoid deep `<div>` nesting

### Meta Tags & OG
- `<meta name="description">` (155 chars)
- `<meta name="viewport">` (responsive)
- `<meta property="og:title">`
- `<meta property="og:description">`
- `<meta property="og:image">`
- `<meta property="og:type">` (website)
- `<meta name="twitter:card">`

### Accessibility
- Proper heading hierarchy (H1 → H2 → H3)
- Image `alt` attributes (descriptive)
- ARIA labels where needed
- Keyboard navigation support
- Focus rings visible

---

## SVG ASSETS (From Drive)

### Available SVGs
- arrow-path.svg
- chevron-down.svg
- chevron-up.svg
- chevron-left.svg
- chevron-right.svg
- link.svg
- link-solid.svg
- chart-pie.svg
- x-mark.svg
- cog-8-tooth.svg
- search.svg
- cube-16-solid.svg
- arrow-trending-up.svg
- chevron-up-solid.svg

### Usage Rules
- MUST use provided SVGs only
- NO external icon libraries
- Inline SVGs or import as components
- Style via CSS (fill, stroke, opacity)

---

## PERFORMANCE REQUIREMENTS

### Time to Interactive (TTI)
- Initial load: ≤3s (target)
- Entry animations: ≤500ms
- No layout thrashing
- No excessive re-renders

### Chrome DevTools Checklist
- ✅ Zero global component reflows on currency/billing change
- ✅ Smooth 60fps animations
- ✅ No layout shift (CLS < 0.1)
- ✅ Semantic HTML renders correctly

---

## SCORING MATRIX (100 Points)

### 1. Logic & Architecture (40 pts)
- Feature 1 Completion: 15 pts (dynamic pricing matrix)
- State Isolation: 15 pts (no global reflows)
- Feature 2 Completion: 10 pts (bento-accordion + context lock)

### 2. SEO & Semantic HTML (30 pts)
- Semantic DOM Layout: 15 pts
- SEO Hygiene & Metadata: 10 pts
- Loading Performance: 5 pts

### 3. UI/UX & Motion (30 pts)
- Asset Compliance: 15 pts (all SVGs, fonts, colors used)
- Breakpoint Fluidity: 10 pts (mobile/tablet/desktop)
- Motion Accuracy: 5 pts (matches demo.mp4)

---

## DISQUALIFICATION CRITERIA

❌ **AUTOMATIC DISQUALIFICATION IF:**
1. Invalid/broken GitHub repository
2. Deployment 404/500 errors
3. Plagiarism or code duplication
4. Empty/mock repository
5. Banned component libraries present
6. Hardcoded pricing values (not dynamic matrix)

---

## DELIVERABLES

1. **Public GitHub Repository**
   - Clean, well-organized code
   - Proper commit history
   - README with setup instructions

2. **Live Deployment Link**
   - Working, accessible URL
   - No 404/500 errors
   - Responsive across devices

3. **Demo Video**
   - Screen recording ≤100MB
   - Shows all features in action
   - Upload to Drive

---

## DEVELOPMENT CHECKLIST

- [ ] Setup React 19 + Tailwind 4 project
- [ ] Import Google Fonts (JetBrains Mono, Inter)
- [ ] Create color palette CSS variables
- [ ] Build Hero section with navigation
- [ ] Implement Bento-to-Accordion (Feature 2)
- [ ] Build pricing matrix (Feature 1)
- [ ] Add currency switcher (isolated state)
- [ ] Add billing toggle (isolated state)
- [ ] Implement all SVG icons
- [ ] Add motion/animations (CSS + WAAPI)
- [ ] Test semantic HTML
- [ ] Add meta tags & OG tags
- [ ] Test responsive breakpoints
- [ ] Chrome DevTools performance audit
- [ ] Deploy to live URL
- [ ] Create demo video
- [ ] Push to GitHub
- [ ] Submit links

---

## NOTES

- **No Shortcuts**: All components must be custom-built
- **Performance First**: Every animation must be GPU-accelerated
- **State Isolation**: Currency/billing changes must not cause parent reflows
- **Context Lock**: Bento-to-accordion transition must preserve active index
- **Assets Only**: Use ONLY provided SVGs, fonts, and colors
