# CLAUDE.md — Fresh Blend Website
> Read this fully at the start of every session. Update checkboxes as work completes.

---

## PROJECT IDENTITY

- **Business:** Fresh Blend
- **Tagline:** "Fresh. Blended. Yours."
- **Phone:** 0976808299
- **WhatsApp:** https://wa.me/260976808299
- **Stack:** Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion · canvas-confetti · GSAP
- **Data:** localStorage only — no backend
- **Deploy:** Vercel

---

## CRITICAL SETUP — DO THIS BEFORE ANYTHING ELSE

### Step 1 — WSL2 memory
```bash
echo "[wsl2]
memory=4GB
processors=2" > /mnt/c/Users/kusambo/.wslconfig
```

### Step 2 — ESLint
Create `.eslintrc.json`:
```json
{
  "extends": "next/core-web-vitals",
  "rules": {
    "@typescript-eslint/no-unused-vars": "off",
    "@typescript-eslint/no-explicit-any": "off",
    "react/no-unescaped-entities": "off",
    "react-hooks/exhaustive-deps": "warn"
  }
}
```

### Step 3 — next.config.js
```js
const nextConfig = {
  images: { unoptimized: true },
  eslint: { ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: true }
}
module.exports = nextConfig
```

### Step 4 — Install
```bash
npx create-next-app@latest fresh-blend --typescript --tailwind --app --src-dir
cd fresh-blend
npm install framer-motion canvas-confetti gsap @gsap/react lenis lucide-react
```

---

## CRITICAL DESIGN RULES — NEVER DEVIATE

1. **Green is the soul.** Primary: `#1B8A3E`. Backgrounds: warm white `#FAFAF5`.
2. **Pink is the pop.** Accent: `#F2456A` — CTAs, price tags, highlights, "Fresh" in logo.
3. **Clash Display for ALL headlines.** Never substitute. Load via @fontsource or CDN.
4. **Plus Jakarta Sans for body.** Clean, modern, readable.
5. **Every button has liquid fill hover.** CSS `::before` pseudo-element expands from bottom on hover.
6. **Every section reveals on scroll** — Framer Motion InView, y: 60 → 0, opacity 0 → 1.
7. **Hero has floating 3D smoothie cups** — product images with CSS float animation.
8. **Fruit particles orbit hero headline** — CSS keyframe animation, emoji fruit icons.
9. **WhatsApp button always visible** — fixed bottom-right, green circle.
10. **Warm white backgrounds everywhere** — never pure white, never dark except footer.
11. **Footer is dark green** `#0D5C26` — creates visual bookend.
12. **Cards use colored drop shadows** — `box-shadow: 0 8px 30px rgba(27,138,62,0.15)` on hover.
13. **Menu tabs switch with Framer Motion** — smooth slide transition between categories.
14. **Confetti on order confirmation** — green + pink canvas-confetti.

---

## BUILD ORDER

### PHASE 0 — Setup
- [ ] Create Next.js app
- [ ] Install all packages
- [ ] Create `.eslintrc.json`
- [ ] Create `next.config.js`
- [ ] Load Clash Display + Plus Jakarta Sans fonts
- [ ] Create `styles/globals.css` with CSS variables
- [ ] Verify `npm run dev` starts

### PHASE 1 — Foundation
- [ ] `styles/globals.css` — variables, keyframes (float, fruitOrbit, liquidFill, fruitFloat)
- [ ] `lib/constants.ts` — full menu data, locations, loyalty tiers, stats
- [ ] `lib/storage.ts` — localStorage helpers
- [ ] `lib/confetti.ts` — fireGreenConfetti()
- [ ] `lib/utils.ts` — generateOrderId(), formatPrice()
- [ ] `context/CartContext.tsx`
- [ ] `context/AuthContext.tsx`
- [ ] `context/AppContext.tsx`

### PHASE 2 — Components
- [ ] `components/Navbar.tsx`
- [ ] `components/Footer.tsx`
- [ ] `components/WhatsAppButton.tsx`
- [ ] `components/ScrollReveal.tsx`
- [ ] `components/FruitParticles.tsx` — floating emoji fruits
- [ ] `components/FloatingSmoothies.tsx` — 3D hero cups
- [ ] `components/MenuCard.tsx`
- [ ] `components/CartSidebar.tsx`
- [ ] `components/PaymentModal.tsx`

### PHASE 3 — Pages
- [ ] Home (`app/page.tsx`)
- [ ] Menu (`app/menu/page.tsx`)
- [ ] Order (`app/order/page.tsx`)
- [ ] Order Confirmation (`app/order/confirm/page.tsx`)
- [ ] Loyalty (`app/loyalty/page.tsx`)
- [ ] Locations (`app/locations/page.tsx`)
- [ ] About (`app/about/page.tsx`)
- [ ] Contact (`app/contact/page.tsx`)

### PHASE 4 — Polish + Build
- [ ] All animations working
- [ ] Cart flow complete (add → checkout → confirm → confetti)
- [ ] Loyalty points accumulating
- [ ] Mobile responsive at 375px
- [ ] `npm run build` passes

### PHASE 5 — Deploy
- [ ] Push to GitHub
- [ ] Deploy to Vercel

---

## SESSION HANDOFF

```
Read CLAUDE.md and FRESH-MASTER-INSTRUCTIONS.md fully. List existing files to check progress. Continue from first incomplete phase. Do not stop for anything.
```

---

## BUG LOG
| # | Issue | Status |
|---|---|---|
| — | None yet | — |

---
*Fresh Blend · Lusaka, Zambia · 0976808299*
