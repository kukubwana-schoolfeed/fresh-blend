# FRESH-IMAGES-AND-CONTENT.md
# Fresh Blend — Images, Assets & Launch Guide
---

## PART 1 — START CLAUDE CODE

```bash
cd /mnt/c/Users/kusambo/Desktop/fresh\ blends && claude --dangerously-skip-permissions
```

First message every session:
```
Read CLAUDE.md, FRESH-MASTER-INSTRUCTIONS.md, and FRESH-IMAGES-AND-CONTENT.md fully. List existing files to check progress. Continue from first incomplete phase. Do not stop for anything. Do not ask permission for anything.
```

---

## PART 2 — IMAGE ASSIGNMENTS

All images are in `/public/assets/`. Use exactly as named — do NOT rename.

| File | What it is | Use on |
|---|---|---|
| `fresh_blend_logo.png` | Green logo — white cup, pink "Fresh", white "Blend" | Navbar, Footer, Order confirmation |
| `download.png` | Caramel smoothie held in car — lifestyle shot | Hero background overlay, About page |
| `download__1_.png` | Ginger Shot bottle with lemons on wooden board | Wellness shots section, Menu card |
| `download__2_.png` | Passion melon smoothie cup with passion fruit & banana | Menu card (Passion Melon) |
| `download__3_.png` | Berry Breeze purple smoothie with blueberries | Menu card (Berry blend) |
| `download__4_.png` | 5 milkshakes lineup (strawberry, chocolate, vanilla, bubblegum, cookies) | **HERO 3D element** — largest floating cup |
| `download__5_.png` | Strawberry Greek Cup with strawberries & granola | **HERO 3D element** — front floating cup, Menu card |
| `download__6_.png` | Greek cup layered close-up outdoors | About page, Photo wall |
| `download__7_.png` | Green Cup avocado blend with fruits | **HERO 3D element** — side floating cup, Menu card |
| `download__8_.png` | 3 wellness shots (Clove, Flu, Ginger) promotional | Wellness/Immunity section |
| `granola_k25.png` | Vanilla Granola yellow bag product shot | Snacks section, Menu card |
| `menu_with_price_all_k100_and_products_listed.png` | Surprise Menu board | Reference only — DO NOT display as image |
| `menu_with_real_prices.png` | Non-Dairy Menu board | Reference only — DO NOT display as image |

---

## PART 3 — HERO 3D SMOOTHIE CUPS IMPLEMENTATION

This is the most important visual feature. Implement exactly as described:

```tsx
// components/FloatingSmoothies.tsx
'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'

export function FloatingSmoothies() {
  return (
    <div className="relative w-full h-full">
      
      {/* BACK — Milkshakes lineup (largest) */}
      <motion.div
        className="absolute right-0 top-0 w-80 opacity-90"
        animate={{ y: [0, -25, 0], rotate: [-2, 2, -2] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.2))' }}
      >
        <Image
          src="/assets/download__4_.png"
          alt="Fresh Blend Milkshakes"
          width={320} height={400}
          className="object-contain"
          style={{ mixBlendMode: 'multiply' }}
        />
      </motion.div>

      {/* FRONT RIGHT — Strawberry Greek Cup */}
      <motion.div
        className="absolute right-16 bottom-0 w-52"
        animate={{ y: [0, -18, 0], rotate: [3, -3, 3] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        style={{ filter: 'drop-shadow(0 15px 30px rgba(242,69,106,0.3))' }}
      >
        <Image
          src="/assets/download__5_.png"
          alt="Strawberry Greek Cup"
          width={210} height={280}
          className="object-contain"
          style={{ mixBlendMode: 'multiply' }}
        />
      </motion.div>

      {/* FRONT LEFT — Green Cup */}
      <motion.div
        className="absolute right-48 bottom-8 w-44"
        animate={{ y: [0, -20, 0], rotate: [-4, 4, -4] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        style={{ filter: 'drop-shadow(0 15px 30px rgba(27,138,62,0.3))' }}
      >
        <Image
          src="/assets/download__7_.png"
          alt="Green Cup"
          width={175} height={230}
          className="object-contain"
          style={{ mixBlendMode: 'multiply' }}
        />
      </motion.div>

    </div>
  )
}
```

**IMPORTANT NOTE ON BACKGROUNDS:**
The product images have white/light backgrounds. Use `style={{ mixBlendMode: 'multiply' }}` — this makes white areas transparent on light backgrounds. The hero background must be light (white or cream) for this to work. If the hero has a dark overlay, use `mix-blend-mode: screen` instead.

---

## PART 4 — FRUIT PARTICLES

```tsx
// components/FruitParticles.tsx
const FRUITS = [
  { emoji: '🍓', size: 28, orbit: 'fruitOrbit1', duration: 8 },
  { emoji: '🍌', size: 24, orbit: 'fruitOrbit2', duration: 12 },
  { emoji: '🥭', size: 30, orbit: 'fruitOrbit1', duration: 10 },
  { emoji: '🍋', size: 22, orbit: 'fruitOrbit2', duration: 9 },
  { emoji: '🍍', size: 26, orbit: 'fruitOrbit1', duration: 11 },
  { emoji: '🥑', size: 24, orbit: 'fruitOrbit2', duration: 7 },
]
// Position each fruit at different absolute positions around the headline
// Use CSS animation names from globals.css
```

---

## PART 5 — GITHUB & VERCEL DEPLOY

### Create GitHub repo first
Go to github.com → New repo → name: `fresh-blend` → Create

### Push from Ubuntu
```bash
cd /mnt/c/Users/kusambo/Desktop/fresh\ blends/fresh-blend
git init
git add .
git commit -m "Fresh Blend website initial build"
git remote add origin https://github.com/kukubwana-schoolfeed/fresh-blend.git
git push -u origin main
```

### Push assets if missing
```bash
git add public/assets/
git commit -m "Add Fresh Blend product images"
git push origin main
```

### Vercel deploy
Go to vercel.com → Add New Project → Import `fresh-blend` → Deploy

---

## PART 6 — QUALITY CHECKLIST

- [ ] Floating smoothie cups animate in hero
- [ ] Fruit particles orbit headline
- [ ] Liquid fill on all primary buttons
- [ ] Menu tabs switch with animation
- [ ] Cart add/remove working
- [ ] Payment modal shows all 3 options
- [ ] Green + pink confetti fires on order confirm
- [ ] Loyalty points accumulate
- [ ] All 3 locations shown
- [ ] WhatsApp button on every page
- [ ] Mobile responsive at 375px
- [ ] No lorem ipsum — real menu data everywhere
- [ ] `npm run build` passes

---

*Fresh Blend · Lusaka, Zambia · 0976808299*
*"Fresh. Blended. Yours."*
