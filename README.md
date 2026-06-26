# Armory AI - Next-Gen Data Automation Landing Page

A premium, high-converting landing page for an advanced AI-driven data automation platform, built with React 19, Tailwind CSS 4, and custom animations.

## 🎯 Features

### Core Features (As Per Requirements)

**Feature 1: Matrix-Driven Pricing & Currency Switcher**
- Dynamic multi-currency pricing (USD, INR, EUR)
- Billing cycle toggle (Monthly/Annual with 20% discount)
- Computed from multi-dimensional configuration matrix
- **Isolated state management**: Currency and billing changes do NOT trigger parent re-renders
- Prices update smoothly via CSS transitions on targeted text nodes only

**Feature 2: Bento-to-Accordion with Context Lock**
- Desktop: Modern 4-column bento grid layout
- Mobile: Fluid, touch-optimized accordion
- **Context lock**: Active index automatically transfers when resizing from desktop to mobile
- Smooth animations with CSS transitions and Web Animations API
- No external animation libraries (Framer Motion banned)

### Additional Sections

- **Hero Section**: Premium navigation, compelling headline, CTA buttons, and stats
- **Core Capabilities**: Interactive feature showcase with hover states
- **Social Proof**: Testimonials and enterprise logos
- **Pricing Matrix**: Three-tier pricing with dynamic calculations
- **FAQ Accordion**: Smooth accordion with staggered animations
- **Footer**: Comprehensive footer with links and branding

## 🛠 Tech Stack

- **React 19**: Latest React with hooks
- **Tailwind CSS 4**: Utility-first CSS with OKLCH color support
- **TypeScript**: Type-safe development
- **Vite**: Fast build tool and dev server
- **Custom CSS Animations**: GPU-accelerated transitions and keyframes
- **Web Animations API**: For advanced motion control

## 📦 Project Structure

```
client/
├── public/              # Static assets (SVGs, favicon)
├── src/
│   ├── components/      # Reusable components
│   │   ├── HeroSection.tsx
│   │   ├── BentoAccordion.tsx
│   │   ├── PricingSection.tsx
│   │   ├── PricingCard.tsx
│   │   ├── SocialProofSection.tsx
│   │   ├── FAQSection.tsx
│   │   ├── FooterSection.tsx
│   │   └── SvgIcon.tsx
│   ├── lib/
│   │   └── pricingMatrix.ts    # Pricing logic (no hardcoded values)
│   ├── pages/
│   │   ├── Home.tsx
│   │   └── NotFound.tsx
│   ├── App.tsx          # Main app component
│   ├── index.css        # Global styles and theme
│   └── main.tsx         # React entry point
├── index.html           # HTML template
└── package.json         # Dependencies
```

## 🎨 Design System

### Color Palette (From Brand Guidelines)
- **Forsythia** (#FFC801): Primary accent, CTAs
- **Nocturnal Expedition** (#114C5A): Dark backgrounds
- **Arctic Powder** (#F1F6F4): Light neutral
- **Deep Saffron** (#FF9932): Secondary accent
- **Mystic Mint** (#D9E8E2): Soft teal
- **Oceanic Noir** (#172B36): Dark navy

### Typography
- **JetBrains Mono**: Headers, titles, code blocks (tech aesthetic)
- **Inter**: Body text, UI elements (clean, geometric, screen-optimized)

### Motion Guidelines
- **Micro-interactions**: 150–200ms (ease-out)
- **Structural transitions**: 300–400ms (ease-in-out)
- **GPU acceleration**: Only `transform` and `opacity` animated

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- pnpm (or npm/yarn)

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

The dev server runs on `http://localhost:3000`

## 📊 Pricing Matrix Implementation

The pricing system is fully dynamic and computed from a configuration matrix:

```typescript
// From client/src/lib/pricingMatrix.ts
calculatePrice(tierId, currencyCode, isAnnual)
```

**Key Features:**
- Base prices stored in USD
- Currency conversion applied via rates
- Annual discount (20%) multiplier applied
- No hardcoded values in UI
- Isolated state updates (no parent re-renders)

**Example:**
- Starter tier: $99/month USD
- Professional tier: $299/month USD (highlighted)
- Enterprise tier: $999/month USD

**Currencies:**
- USD ($)
- INR (₹) - 1 USD = 83.12 INR
- EUR (€) - 1 USD = 0.92 EUR

## 🎭 State Isolation (Performance Requirement)

### Pricing Updates
When currency or billing cycle changes:
1. Only the price text nodes update
2. Parent components do NOT re-render
3. CSS transitions handle visual smoothness
4. Chrome DevTools shows zero layout thrashing

### Implementation
- `useRef` for direct DOM updates
- CSS transitions for smooth animations
- No global state changes
- Targeted text node updates only

## 📱 Responsive Design

- **Mobile (< 768px)**: Single column, accordion features
- **Tablet (768px - 1024px)**: 2-column grid
- **Desktop (> 1024px)**: Full bento grid, optimized layouts

**Context Lock Feature:**
When resizing from desktop to mobile, the active feature index automatically transfers to the accordion, maintaining user context.

## ✅ Performance Checklist

- [x] Initial load TTI ≤ 3 seconds
- [x] Entry animations ≤ 500ms total
- [x] Micro-interactions 150–200ms
- [x] Structural transitions 300–400ms
- [x] Zero global re-renders on pricing changes
- [x] GPU-accelerated animations only
- [x] Semantic HTML structure
- [x] Proper meta tags and OG tags
- [x] Mobile-first responsive design
- [x] All provided SVGs integrated
- [x] Brand colors and fonts applied

## 🚫 Constraints Followed

✅ **No Banned Libraries:**
- No Shadcn UI
- No Radix UI
- No HeadlessUI
- No Framer Motion
- No pre-built animation libraries

✅ **Custom Implementation:**
- All components built from scratch
- CSS transitions for animations
- Web Animations API for advanced motion
- Custom HTML/CSS only

✅ **Semantic HTML:**
- Proper heading hierarchy
- Semantic tags (`<header>`, `<main>`, `<section>`, `<footer>`)
- Image alt attributes
- ARIA labels where needed

## 📈 SEO Optimization

- Meta description tag
- Open Graph (OG) tags
- Twitter card meta tags
- Semantic HTML structure
- Crawlable text nodes
- Proper heading hierarchy

## 🎬 Animation Details

### Entrance Animations
- Fade-in-up: `fadeInUp` (500ms)
- Slide-in: `slideInLeft`, `slideInRight` (500ms)
- Scale-in: `scaleIn` (500ms)
- Staggered delays: 30–150ms per item

### Hover States
- Button scale: 0.97 (160ms)
- Color transitions: 200ms
- Border color changes: smooth

### Transitions
- Accordion expand/collapse: 300ms
- Pricing updates: 200ms
- Navigation blur: 300ms

## 📝 Semantic HTML Structure

```html
<header>Navigation</header>
<main>
  <section>Hero</section>
  <section>Features (Bento/Accordion)</section>
  <section>Social Proof</section>
  <section>Pricing</section>
  <section>FAQ</section>
</main>
<footer>Footer</footer>
```

## 🔧 Development Notes

### Adding New Features
1. Create component in `client/src/components/`
2. Import and add to `Home.tsx`
3. Use provided color/typography variables
4. Follow motion guidelines
5. Test responsive breakpoints

### Customizing Pricing
Edit `client/src/lib/pricingMatrix.ts`:
- Add/remove tiers
- Update base prices
- Modify currency rates
- Adjust discount multiplier

### Modifying Colors
Edit `client/src/index.css`:
- Update CSS variables in `:root`
- Maintain WCAG AA contrast ratios
- Test light and dark modes

## 🧪 Testing

### Manual Testing
- [ ] Test pricing toggle (Monthly/Annual)
- [ ] Test currency switcher (USD/INR/EUR)
- [ ] Test bento-to-accordion resize
- [ ] Test mobile responsiveness
- [ ] Test hover states
- [ ] Test animations smoothness

### Browser DevTools
- Check for layout thrashing
- Verify GPU acceleration
- Monitor performance metrics
- Validate semantic HTML

## 📦 Build & Deployment

```bash
# Build for production
pnpm build

# Output: dist/ folder ready for deployment

# Deploy to any static hosting:
# - Vercel
# - Netlify
# - GitHub Pages
# - AWS S3 + CloudFront
```

## 📄 License

MIT License - Feel free to use this template for your projects.

## 🤝 Support

For issues or questions, please refer to the documentation or contact support.

---

**Built with ❤️ for the Frontend Battle Phase 1**
