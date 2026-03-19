# FRESH-MASTER-INSTRUCTIONS.md
# Fresh Blend — Complete Website Build Guide
---

## OVERVIEW

Build the website for **Fresh Blend** — Lusaka's most vibrant juice bar and smoothie shop. This is a multi-page frontend with full cart/order simulation, loyalty points, and the most important feature: **floating 3D smoothie cups in the hero section** that make visitors feel like the products are jumping off the screen.

**The vibe:** Think Joe & The Juice meets Tropical Smoothie Cafe — bright, energetic, product-forward. Every page should feel like fresh fruit exploding with color.

---

## DESIGN SYSTEM

### Colors
```css
:root {
  --green:          #1B8A3E;
  --green-dark:     #0D5C26;
  --green-light:    #2DB055;
  --green-pale:     #E8F5EE;
  --pink:           #F2456A;
  --pink-light:     #FF6B8A;
  --pink-pale:      #FFF0F3;
  --yellow:         #FFD166;
  --orange:         #FF8C42;
  --bg:             #FAFAF5;
  --bg-card:        #FFFFFF;
  --text-dark:      #1A1A2E;
  --text-muted:     #666666;
  --border:         rgba(27,138,62,0.15);
  --white:          #FFFFFF;
}
```

### Typography
```css
/* Clash Display — headlines */
/* Plus Jakarta Sans — body */

h1 { font-family: 'Clash Display', sans-serif; font-weight: 700; letter-spacing: -0.03em; }
h2 { font-family: 'Clash Display', sans-serif; font-weight: 600; letter-spacing: -0.02em; }
body { font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 400; line-height: 1.7; }

/* Load Clash Display */
@import url('https://api.fontshare.com/v2/css?f[]=clash-display@700,600,500&display=swap');
```

### Buttons
```css
.btn-primary {
  background: var(--pink);
  color: white;
  font-weight: 700;
  font-size: 14px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  padding: 16px 36px;
  border-radius: 100px;
  position: relative;
  overflow: hidden;
}
/* Liquid fill on hover */
.btn-primary::before {
  content: '';
  position: absolute;
  bottom: 0; left: 0;
  width: 100%; height: 0;
  background: var(--green);
  transition: height 0.3s ease;
  z-index: -1;
}
.btn-primary:hover::before { height: 100%; }
.btn-primary:hover { box-shadow: 0 0 30px rgba(242,69,106,0.4); }

.btn-secondary {
  background: transparent;
  border: 2px solid var(--green);
  color: var(--green);
  padding: 14px 32px;
  border-radius: 100px;
  font-weight: 600;
}
.btn-secondary:hover {
  background: var(--green);
  color: white;
}
```

---

## KEYFRAME ANIMATIONS

```css
/* Floating smoothie cups */
@keyframes floatUp {
  0%, 100% { transform: translateY(0px) rotate(-3deg); }
  50% { transform: translateY(-20px) rotate(3deg); }
}
@keyframes floatUpAlt {
  0%, 100% { transform: translateY(0px) rotate(2deg); }
  50% { transform: translateY(-15px) rotate(-2deg); }
}
@keyframes floatUpSlow {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-25px) rotate(5deg); }
}

/* Fruit particles orbiting */
@keyframes fruitOrbit1 {
  0% { transform: translate(0,0) rotate(0deg); }
  25% { transform: translate(30px,-40px) rotate(90deg); }
  50% { transform: translate(60px,0) rotate(180deg); }
  75% { transform: translate(30px,40px) rotate(270deg); }
  100% { transform: translate(0,0) rotate(360deg); }
}
@keyframes fruitOrbit2 {
  0% { transform: translate(0,0) rotate(0deg); }
  100% { transform: translate(0,0) rotate(-360deg); }
}

/* Scroll-triggered fruits floating upward */
@keyframes fruitRise {
  0% { opacity: 0; transform: translateY(60px) rotate(-10deg); }
  100% { opacity: 1; transform: translateY(0) rotate(10deg); }
}

/* Marquee for ticker */
@keyframes marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
```

---

## FULL MENU DATA

```typescript
// lib/constants.ts

export const MENU = {
  surprise: {
    label: 'Surprise Menu',
    note: 'All Large Cups K100',
    color: '#F2456A',
    categories: [
      {
        name: 'Eden Blends',
        items: [
          { name: 'Vanilla Creamy Eden', ingredients: 'pineapple, apple, banana, watermelon, avocado, yoghurt, vanilla ice cream', price: 100 },
          { name: 'Raspberry Creamy Eden', ingredients: 'pineapple, apple, banana, watermelon, avocado, yoghurt, ice cream, raspberry syrup', price: 100 },
          { name: 'Ginger Creamy Eden', ingredients: 'pineapple, apple, banana, watermelon, small ginger, avocado, yoghurt, ice cream', price: 100 },
        ]
      },
      {
        name: 'Beauty And Brains',
        items: [
          { name: 'Beauty And Brains', ingredients: 'avocado, banana, ice cream, yoghurt', price: 100 },
          { name: 'Strawberry Beauty And Brains', ingredients: 'avocado, banana, ice cream, yoghurt, strawberry sauce', price: 100 },
        ]
      },
      {
        name: 'Yummy Orange',
        items: [
          { name: 'Orange Smiles', ingredients: 'orange, banana, ice cream, yoghurt', price: 100 },
          { name: 'Creamy Orange', ingredients: 'orange, avocado, banana, ice cream, yoghurt', price: 100 },
          { name: 'Orange Glow', ingredients: 'orange, strawberries, avocado, yoghurt', price: 100 },
        ]
      },
      {
        name: 'Yummy Melons',
        items: [
          { name: 'Passion Melon', ingredients: 'ice-cream, banana, red apple, watermelon, yoghurt', price: 100 },
          { name: 'Creamy Melon', ingredients: 'watermelon, avocado, banana, ice cream', price: 100 },
        ]
      },
      {
        name: 'Mango Suprise',
        items: [
          { name: 'Party Punch', ingredients: 'mango, ice cream, strawberries, yoghurt', price: 100 },
          { name: 'Merry Mango', ingredients: 'mango, pineapple, apple, yoghurt', price: 100 },
          { name: 'Pure Magic', ingredients: 'mango, banana, pineapple, yoghurt', price: 100 },
          { name: 'Arizona', ingredients: 'mango, banana, pineapple, apple, yoghurt', price: 100 },
          { name: 'Tears Of Joy', ingredients: 'mango, banana, yoghurt, ice cream', price: 100 },
          { name: 'Ginger Tears Of Joy', ingredients: 'mango, banana, small ginger, yoghurt, ice cream', price: 100 },
        ]
      },
      {
        name: 'Yummy Pineapple',
        items: [
          { name: 'Passion Pine', ingredients: 'pineapple, banana, ice cream, yoghurt', price: 100 },
          { name: 'Creamy Pine', ingredients: 'pineapple, avocado, banana, ice cream, yoghurt', price: 100 },
          { name: 'Pretty Pink', ingredients: 'pineapple, apple, banana, ice cream, yoghurt, strawberry sauce', price: 100 },
          { name: 'Vanilla Love', ingredients: 'pineapple, apple, banana, ice cream, small ginger, vanilla essence', price: 100 },
        ]
      },
      {
        name: 'Protein Blends',
        items: [
          { name: 'Protein Plus', ingredients: 'granola, peanut butter, banana, ice cream (optional: add avocado)', price: 100 },
          { name: 'Protein Gain', ingredients: 'banana, peanut butter, ice cream, yoghurt', price: 100 },
        ]
      },
      {
        name: 'Greek Cups',
        items: [
          { name: 'Greek Cup', ingredients: 'granola, greek yoghurt, available fruits', price: 100 },
          { name: 'Strawberry Greek Cup', ingredients: 'granola, strawberry yoghurt, fresh blend special, available fruits', price: 100 },
          { name: 'Green Cup', ingredients: 'granola, avocado, banana, available fruits', price: 100 },
        ]
      },
      {
        name: 'Stay Cool Blends',
        note: 'Non-Alcoholic',
        items: [
          { name: 'Caramel Vanilla Iced Coffee', ingredients: 'caramel, ice cream, coffee, ice', price: 100 },
          { name: 'Strawberry Daiquiri', ingredients: 'strawberries, sprite, ice, daiquiri syrup', price: 100 },
          { name: 'Iced Vanilla Chai Tea', ingredients: 'vanilla chai tea, ice cream, ice', price: 100 },
        ]
      },
      {
        name: 'Milkshakes',
        items: [
          { name: 'Cookies & Cream Milkshake', ingredients: 'cookies and cream blend', price: 100 },
          { name: 'Strawberry Milkshake', ingredients: 'fresh strawberry blend', price: 100 },
          { name: 'Bubblegum Milkshake', ingredients: 'bubblegum flavour blend', price: 100 },
          { name: 'Vanilla Milkshake', ingredients: 'vanilla blend', price: 100 },
          { name: 'Chocolate Milkshake', ingredients: 'chocolate blend', price: 100 },
        ]
      },
      {
        name: 'Good Behaviors',
        items: [
          { name: 'Peach Good Behavior', ingredients: 'Strawberry, Peach Sauce, Banana, Ice Cream, Yoghurt', price: 100 },
          { name: 'Standard Good Behavior', ingredients: 'Strawberry, Banana, Ice Cream, Yoghurt', price: 100 },
        ]
      },
    ]
  },
  nondairy: {
    label: 'Non-Dairy Menu',
    note: 'All Large Cups K100',
    color: '#1B8A3E',
    categories: [
      {
        name: 'Wellness Shots',
        items: [
          { name: 'Flu Shot', ingredients: 'ginger, tumeric, lemon, black pepper', price: 30 },
          { name: 'Clove Shot', ingredients: 'cloves, ginger, lemon, cinnamon', price: 30 },
          { name: 'Ginger Shot', ingredients: 'ginger, lemon', price: 30 },
        ]
      },
      { name: 'Mount Everest', items: [{ name: 'Mount Everest', ingredients: 'cloves, ginger, cinnamon, watermelon, banana, lemon, apple juice', price: 100 }] },
      { name: 'Shine On', items: [{ name: 'Shine On', ingredients: 'pineapple, cinnamon, ginger, banana, apple juice', price: 100 }] },
      {
        name: 'Beetroot Blends',
        items: [
          { name: 'ABC Blend', ingredients: 'apple, beetroot, carrot', price: 100 },
          { name: 'Power Beetroot', ingredients: 'beetroot, apple, banana, small ginger', price: 100 },
          { name: 'Pine Beet', ingredients: 'pineapple, beetroot, banana, apple juice', price: 100 },
          { name: 'Super Blend', ingredients: 'carrot, apple, cucumber, lemon, beetrot, ginger', price: 100 },
        ]
      },
      { name: 'Flu Cup', items: [{ name: 'Flu Cup', ingredients: 'tumeric, ginger, lemon, honey, garlic', price: 100 }] },
      {
        name: 'Manage Weight Blends',
        items: [
          { name: 'Slim Fit', ingredients: 'lemon, cucumber, pineapple, small ginger', price: 100 },
          { name: 'Fat Fighter', ingredients: 'ginger, apple, lemon, banana', price: 100 },
          { name: 'Green Queen', ingredients: 'pineapple, apple, ginger, cucumber, avocado', price: 100 },
        ]
      },
      {
        name: 'Be Well Blends',
        items: [
          { name: 'Refresher', ingredients: 'pineapple, mango, apple, banana', price: 100 },
          { name: 'Hydration', ingredients: 'pineapple, mango, watermelon', price: 100 },
          { name: 'Cinnamon Heat', ingredients: 'cinnamon, tumeric, ginger, honey, lemon', price: 100 },
        ]
      },
      { name: 'Hangover Cure', items: [{ name: 'Hangover Cure', ingredients: 'cucumber, pineapple, lemon, apple juice', price: 100 }] },
      { name: 'Hot Tropic', items: [{ name: 'Hot Tropic', ingredients: 'cloves, ginger, cinnamon, pineapple, banana, apple juice', price: 100 }] },
      { name: 'Lemon Lift', items: [{ name: 'Lemon Lift', ingredients: 'lemon, apple juice, pineapple, cucumber, small ginger, banana', price: 100 }] },
      { name: 'Serenity', items: [{ name: 'Serenity', ingredients: 'mango, pineapple, apple juice, avocado, banana', price: 100 }] },
      {
        name: 'Immune Boosting Blends',
        items: [
          { name: 'Uncle Fresh', ingredients: 'ginger, watermelon, banana, apple juice', price: 100 },
          { name: 'Vitamin C Boost', ingredients: 'orange, carrot, pineapple, apple juice', price: 100 },
          { name: 'Forever Glowing', ingredients: 'avocado, banana, apple juice, apple', price: 100 },
          { name: 'Tropical Ginger', ingredients: 'ginger, banana, orange, watermelon, apple juice', price: 100 },
        ]
      },
      {
        name: 'All In One Blends',
        items: [
          { name: 'Ginger All In One', ingredients: 'small ginger, apple, pineapple, banana, watermelon, avocado', price: 100 },
          { name: 'Standard All In One', ingredients: 'apple, pineapple, banana, watermelon, avocado', price: 100 },
        ]
      },
      { name: 'DETOX Blend', items: [{ name: 'DETOX Blend', ingredients: 'activated charcoal, lemon', price: 100 }] },
    ]
  },
  snacks: {
    label: 'Snacks & More',
    color: '#FFD166',
    categories: [
      {
        name: 'Snacks',
        items: [
          { name: 'Vanilla Granola', ingredients: 'rolled oats, French vanilla, desiccated coconut, cane syrup — 2300g bag', price: 25 },
          { name: 'Oat Cookies', ingredients: 'freshly baked oat cookies', price: 25 },
        ]
      },
      {
        name: 'Lemonades',
        items: [
          { name: 'Ginger Lemonade', ingredients: 'fresh ginger, lemon', price: 30 },
          { name: 'Strawberry Lemonade', ingredients: 'fresh strawberry, lemon', price: 30 },
          { name: 'Raspberry Lemonade', ingredients: 'fresh raspberry, lemon', price: 30 },
          { name: 'Regular Lemonade', ingredients: 'fresh lemon', price: 30 },
        ]
      },
    ]
  }
}

export const STATS = [
  { value: 10000, suffix: '+', label: 'Blends Made' },
  { value: 5000, suffix: '+', label: 'Happy Customers' },
  { value: 50, suffix: '+', label: 'Menu Items' },
  { value: 3, suffix: '', label: 'Locations' },
]

export const LOCATIONS = [
  { name: 'Fresh Blend Arcades', address: 'Arcades Shopping Mall, Great East Road, Lusaka', hours: 'Mon–Sun: 8AM–8PM', phone: '0976808299' },
  { name: 'Fresh Blend Manda Hill', address: 'Manda Hill Shopping Centre, Lusaka', hours: 'Mon–Sun: 8AM–9PM', phone: '0976808299' },
  { name: 'Fresh Blend Levy', address: 'Levy Junction Mall, Lusaka', hours: 'Mon–Sun: 8AM–8PM', phone: '0976808299' },
]

export const LOYALTY_TIERS = [
  { name: 'Sipper', min: 0, max: 99, color: '#FFD166', perks: ['Earn 1 point per K10 spent', 'Birthday double points'] },
  { name: 'Blender', min: 100, max: 299, color: '#1B8A3E', perks: ['Earn 1.5 points per K10', 'Birthday double points', 'Monthly surprise offer'] },
  { name: 'Superfresh', min: 300, max: 999999, color: '#F2456A', perks: ['Earn 2 points per K10', 'Birthday free blend', 'Priority ordering', 'Exclusive new flavour previews'] },
]
```

---

## PAGE SPECS

### HOME PAGE

#### Hero Section
```
[NAVBAR]

Background: radial gradient blobs — green (#1B8A3E at 5% opacity) and pink (#F2456A at 5% opacity), animated slowly

[FLOATING SMOOTHIES — RIGHT SIDE]
  - download__4_.png (milkshakes lineup) — largest, behind others, floatUpSlow 6s
  - download__5_.png (strawberry greek cup) — medium, front right, floatUp 4s
  - download__7_.png (green cup) — medium, front left, floatUpAlt 5s
  - All cups: filter: drop-shadow(0 20px 40px rgba(0,0,0,0.15))
  - Apply mix-blend-mode: multiply to remove white backgrounds OR
    use CSS: background removed via clip-path if images have solid white bg

[FRUIT PARTICLES — scattered around headline]
  🍓 🍌 🥭 🍋 🍍 🥑 — 6 fruit emojis, each with unique fruitOrbit animation
  Sizes: 20px–35px, opacity 0.7, slow 8–12s rotation orbits

[LEFT SIDE — HEADLINE]
  — LUSAKA'S FRESHEST JUICE BAR

  Fresh.
  Blended.
  *Yours.*

  "100+ blends made fresh every day.
  No preservatives. No shortcuts. Pure goodness."

  [ORDER NOW →]  [VIEW MENU ↓]
  Both pill-shaped buttons
```

#### Stats Bar
Full-width green stripe `#1B8A3E`. 4 counters in white text. Counter animation on scroll.

#### Category Teaser
4 cards side by side:
- 🥤 Surprise Menu — "50+ signature blends"
- 🥦 Non-Dairy — "Clean. Pure. Plant-based."
- 🍦 Milkshakes — "5 flavours of happiness"
- 💊 Wellness Shots — "Immunity in a bottle"

Each card: colored top border, icon, title, description, `[EXPLORE →]`

#### Featured Blends
Label: `— CUSTOMER FAVOURITES`
Headline: `Most Loved *Blends*`

6 product cards:
1. Strawberry Greek Cup — `download__5_.png` — K100
2. Green Cup — `download__7_.png` — K100
3. Passion Melon — use download__2_.png — K100
4. Ginger Shot — `download__1_.png` — K30
5. Vanilla Granola — `granola_k25.png` — K25
6. Caramel Vanilla Iced Coffee — use lifestyle shot — K100

Each card: image (aspect-square, object-cover), category badge, name, ingredients preview, price in pink, `[+ ADD]` button.

#### Wellness Shots Section
Dark green background `#0D5C26`. White text.
Feature image: `download__8_.png` (wellness shots trio)
Headline: `Boost Your *Immunity*`
3 shot cards: Flu Shot K30, Clove Shot K30, Ginger Shot K30

#### Loyalty Teaser
Gradient background: green → pink.
`Earn *Blend Points* with every sip.`
3 tier chips: Sipper / Blender / Superfresh
`[JOIN NOW →]`

#### Locations Strip
`3 Locations in *Lusaka*`
3 location cards side by side.

#### Photo Wall
Instagram-style grid — 6 product images in masonry layout.
Images: all downloaded photos in a flowing grid.
Hover: slight scale + green overlay with "Fresh Blend 🍹"

---

### MENU PAGE (`app/menu/page.tsx`)

Tab navigation at top:
`[Surprise Menu] [Non-Dairy] [Milkshakes] [Wellness Shots] [Snacks]`
Active tab: pink background, white text. Inactive: green border, green text.
Framer Motion `AnimatePresence` — tab content slides in from right on switch.

Each tab shows categories with:
- Category name as section header (Clash Display, green color)
- Items in a 3-column grid on desktop, 1-column on mobile
- Each item: name, ingredients in muted text, price badge (pink pill)
- `[+ ADD TO ORDER]` button on each

**Scroll-triggered fruit animation on menu page:**
As user scrolls through menu, fruit emoji icons float upward from the bottom of the screen. 🍓🥭🍌🍍 — staggered, CSS animation triggered by Framer Motion InView.

---

### ORDER PAGE (`app/order/page.tsx`)

Left: cart items with quantities, remove buttons, subtotal
Right: order summary + Blend Points available to redeem + delivery/pickup toggle

Delivery address input (for delivery orders).

`[PROCEED TO PAYMENT →]`

**Payment Modal:**
- Airtel Money (red accent)
- MTN MoMo (yellow accent)
- Card (green accent)

Flow: select → enter details → `[PAY K[AMOUNT] →]` → 2.5s spinner → success

**Order Confirmation:**
- Green animated checkmark
- Order ref: FB-XXXXXX
- "Your order is being prepared with love 🍹"
- Blend Points earned (shown in green)
- **fire green + pink canvas-confetti**
- `[TRACK ORDER]` + `[ORDER AGAIN]`

---

### LOYALTY PAGE (`app/loyalty/page.tsx`)

Hero: gradient green → pink card UI
- Customer name
- Points balance (large number)
- Current tier badge

Progress bar to next tier.

3 tier cards: Sipper / Blender / Superfresh — each with color identity and perks list.

**Birthday Reward:**
- Birthday month input
- "In your birthday month, earn double points on every order"
- Pink birthday cake section

Points history table.

---

### LOCATIONS PAGE (`app/locations/page.tsx`)

3 location cards:
- Location name + address
- Opening hours
- `[CALL NOW]` + `[GET DIRECTIONS]` buttons
- Google Maps embed placeholder (iframe with Lusaka coordinates)

---

### ABOUT PAGE (`app/about/page.tsx`)

Hero: full-bleed image from lifestyle photos + overlay text
`Built in Lusaka. *Blended with Love.*`

Story section: 2 columns — text left, photo right
`Fresh Blend started with one blender and a dream to bring real, fresh, natural drinks to Lusaka. No preservatives. No shortcuts. Just pure fruit, blended fresh every single day.`

Values: 3 cards — Fresh Ingredients / No Preservatives / Made with Love

---

### CONTACT PAGE (`app/contact/page.tsx`)

Left: contact form (name, email, message, `[SEND MESSAGE →]`)
Right: 
- `[💬 CHAT ON WHATSAPP]` → `https://wa.me/260976808299`
- Phone: 0976808299
- 3 location addresses
- Hours

---

### WHATSAPP BUTTON (all pages via root layout)
```tsx
// Fixed bottom-right
// Green circle with WhatsApp icon
// Hover: slight scale + "Chat with us!" tooltip
// Link: https://wa.me/260976808299
```

---

## FILE STRUCTURE

```
fresh-blend/
├── app/
│   ├── layout.tsx
│   ├── page.tsx              ← Home
│   ├── menu/page.tsx
│   ├── order/
│   │   ├── page.tsx
│   │   └── confirm/page.tsx
│   ├── loyalty/page.tsx
│   ├── locations/page.tsx
│   ├── about/page.tsx
│   └── contact/page.tsx
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── WhatsAppButton.tsx
│   ├── ScrollReveal.tsx
│   ├── FloatingSmoothies.tsx
│   ├── FruitParticles.tsx
│   ├── MenuCard.tsx
│   ├── CartSidebar.tsx
│   └── PaymentModal.tsx
├── lib/
│   ├── constants.ts
│   ├── storage.ts
│   ├── confetti.ts
│   └── utils.ts
├── context/
│   ├── CartContext.tsx
│   ├── AuthContext.tsx
│   └── AppContext.tsx
├── public/
│   └── assets/
│       ├── fresh_blend_logo.png
│       ├── download.png
│       ├── download__1_.png ... download__8_.png
│       ├── menu_with_price_all_k100_and_products_listed.png
│       ├── menu_with_real_prices.png
│       └── granola_k25.png
├── styles/globals.css
├── .eslintrc.json
└── next.config.js
```

---

*Fresh Blend · Lusaka, Zambia · 0976808299*
*"Fresh. Blended. Yours."*
