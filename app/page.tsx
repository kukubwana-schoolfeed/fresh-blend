'use client'
import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import FloatingSmoothies from '@/components/FloatingSmoothies'
import FruitParticles from '@/components/FruitParticles'
import ScrollReveal from '@/components/ScrollReveal'
import MenuCard from '@/components/MenuCard'
import { STATS, LOCATIONS, LOYALTY_TIERS, FEATURED } from '@/lib/constants'

function StatCounter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        let start = 0
        const step = value / 60
        const timer = setInterval(() => {
          start += step
          if (start >= value) { setCount(value); clearInterval(timer) }
          else setCount(Math.floor(start))
        }, 16)
      }
    })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [value])

  return (
    <div ref={ref} className="text-center text-white">
      <p className="font-clash font-bold text-4xl md:text-5xl">{count.toLocaleString()}{suffix}</p>
      <p className="text-white/70 text-sm mt-1 font-medium">{label}</p>
    </div>
  )
}

const CATEGORIES = [
  { icon: '🥤', title: 'Surprise Menu', desc: '50+ signature blends', href: '/menu?tab=surprise', color: '#F2456A' },
  { icon: '🥦', title: 'Non-Dairy', desc: 'Clean. Pure. Plant-based.', href: '/menu?tab=nondairy', color: '#1B8A3E' },
  { icon: '🍦', title: 'Milkshakes', desc: '5 flavours of happiness', href: '/menu?tab=surprise', color: '#FFD166' },
  { icon: '💊', title: 'Wellness Shots', desc: 'Immunity in a bottle', href: '/menu?tab=nondairy', color: '#FF8C42' },
]

const PHOTO_WALL = [
  '/assets/download__5_.png',
  '/assets/download__6_.png',
  '/assets/download__7_.png',
  '/assets/download__8_.png',
  '/assets/download__2_.png',
  '/assets/download__3_.png',
]

export default function HomePage() {
  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center bg-[#FAFAF5] pt-20 overflow-hidden">
        {/* Animated blobs */}
        <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full opacity-[0.06] animate-blob" style={{ background: '#1B8A3E' }} />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-[0.06] animate-blob animation-delay-2000" style={{ background: '#F2456A' }} />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 rounded-full opacity-[0.04] animate-blob animation-delay-4000" style={{ background: '#FFD166' }} />

        <FruitParticles />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-16">
          {/* Left */}
          <div className="relative z-10">
            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
              className="text-[#1B8A3E] text-xs font-bold tracking-[0.2em] uppercase mb-4"
            >
              — Lusaka&apos;s Freshest Juice Bar
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
              className="text-6xl md:text-7xl lg:text-8xl leading-[0.9] mb-6 text-[#1A1A2E]"
            >
              Fresh.<br />
              Blended.<br />
              <em className="not-italic text-[#F2456A]">Yours.</em>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
              className="text-[#666] text-lg max-w-md mb-8 leading-relaxed"
            >
              100+ blends made fresh every day. No preservatives. No shortcuts. Pure goodness.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-4"
            >
              <Link href="/order" className="btn-primary">Order Now →</Link>
              <Link href="/menu" className="btn-secondary">View Menu ↓</Link>
            </motion.div>
          </div>

          {/* Right — Floating Smoothies */}
          <motion.div
            initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block h-[550px]"
          >
            <FloatingSmoothies />
          </motion.div>
        </div>
      </section>

      {/* STATS BAR */}
      <section style={{ background: '#1B8A3E' }} className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map(s => <StatCounter key={s.label} {...s} />)}
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="bg-[#F2456A] py-3 overflow-hidden">
        <div className="marquee-track">
          {Array(10).fill(['Fresh. Blended. Yours. 🍹', 'No Preservatives. Pure Goodness. 🌿', '100+ Blends Daily. 🥭', 'Lusaka\'s Freshest. 🍓']).flat().map((t, i) => (
            <span key={i} className="text-white font-bold text-sm mx-6 whitespace-nowrap">{t}</span>
          ))}
        </div>
      </div>

      {/* CATEGORY TEASER */}
      <section className="py-20 bg-[#FAFAF5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal className="text-center mb-12">
            <p className="text-[#1B8A3E] text-xs font-bold tracking-[0.2em] uppercase mb-3">— Our Menu</p>
            <h2 className="text-4xl md:text-5xl text-[#1A1A2E]">Something for <em className="not-italic text-[#F2456A]">Everyone</em></h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CATEGORIES.map((cat, i) => (
              <ScrollReveal key={cat.title} delay={i * 0.1}>
                <Link href={cat.href}>
                  <div className="product-card bg-white rounded-2xl p-6 text-center border-t-4 cursor-pointer" style={{ borderTopColor: cat.color }}>
                    <span className="text-5xl block mb-4">{cat.icon}</span>
                    <h3 className="font-clash font-semibold text-lg text-[#1A1A2E] mb-2">{cat.title}</h3>
                    <p className="text-[#666] text-sm mb-4">{cat.desc}</p>
                    <span className="text-xs font-bold uppercase tracking-wider" style={{ color: cat.color }}>Explore →</span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED BLENDS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal className="mb-12">
            <p className="text-[#1B8A3E] text-xs font-bold tracking-[0.2em] uppercase mb-3">— Customer Favourites</p>
            <h2 className="text-4xl md:text-5xl text-[#1A1A2E]">Most Loved <em className="not-italic text-[#F2456A]">Blends</em></h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURED.map((item, i) => (
              <ScrollReveal key={item.name} delay={i * 0.08}>
                <MenuCard {...item} />
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal className="mt-10 text-center">
            <Link href="/menu" className="btn-secondary">View Full Menu →</Link>
          </ScrollReveal>
        </div>
      </section>

      {/* WELLNESS SHOTS */}
      <section style={{ background: '#0D5C26' }} className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <Image src="/assets/download__8_.png" alt="Wellness Shots" width={500} height={400} className="rounded-3xl object-cover w-full" />
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="text-[#FFD166] text-xs font-bold tracking-[0.2em] uppercase mb-3">— Immunity Boosters</p>
              <h2 className="text-4xl md:text-5xl text-white mb-6">Boost Your <em className="not-italic text-[#F2456A]">Immunity</em></h2>
              <p className="text-white/70 text-base mb-8">Concentrated wellness in every sip. Our shots are packed with ginger, turmeric, lemon, and more — made fresh every morning.</p>
              <div className="grid grid-cols-3 gap-4 mb-8">
                {[{ name: 'Flu Shot', ing: 'ginger, turmeric, lemon', price: 30 },
                  { name: 'Clove Shot', ing: 'cloves, ginger, cinnamon', price: 30 },
                  { name: 'Ginger Shot', ing: 'ginger, lemon', price: 30 }].map(s => (
                  <div key={s.name} className="bg-white/10 rounded-2xl p-4 text-center">
                    <p className="text-white font-semibold text-sm mb-1">{s.name}</p>
                    <p className="text-white/50 text-xs mb-2">{s.ing}</p>
                    <p className="text-[#FFD166] font-bold">K{s.price}</p>
                  </div>
                ))}
              </div>
              <Link href="/menu?tab=nondairy" className="btn-primary">Order Shots →</Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* LOYALTY TEASER */}
      <section className="py-20" style={{ background: 'linear-gradient(135deg, #1B8A3E 0%, #F2456A 100%)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <ScrollReveal>
            <p className="text-white/70 text-xs font-bold tracking-[0.2em] uppercase mb-4">— Rewards Program</p>
            <h2 className="text-4xl md:text-5xl text-white mb-6">
              Earn <em className="not-italic text-[#FFD166]">Blend Points</em> with every sip.
            </h2>
            <p className="text-white/80 text-base max-w-lg mx-auto mb-10">
              Join our loyalty program and earn points with every order. Level up from Sipper to Superfresh!
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-10">
              {LOYALTY_TIERS.map(t => (
                <div key={t.name} className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ background: t.color }} />
                  <span className="text-white font-semibold text-sm">{t.name}</span>
                </div>
              ))}
            </div>
            <Link href="/loyalty" className="bg-white text-[#1B8A3E] font-bold text-sm uppercase tracking-wider px-10 py-4 rounded-full hover:bg-[#FFD166] hover:text-[#1A1A2E] transition-all inline-block">
              Join Now →
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* LOCATIONS */}
      <section className="py-20 bg-[#FAFAF5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal className="text-center mb-12">
            <p className="text-[#1B8A3E] text-xs font-bold tracking-[0.2em] uppercase mb-3">— Find Us</p>
            <h2 className="text-4xl md:text-5xl text-[#1A1A2E]">3 Locations in <em className="not-italic text-[#F2456A]">Lusaka</em></h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {LOCATIONS.map((loc, i) => (
              <ScrollReveal key={loc.name} delay={i * 0.1}>
                <div className="bg-white rounded-2xl p-6 product-card">
                  <div className="w-12 h-12 rounded-2xl bg-[#E8F5EE] flex items-center justify-center text-2xl mb-4">📍</div>
                  <h3 className="font-clash font-semibold text-[#1A1A2E] mb-2">{loc.name}</h3>
                  <p className="text-[#666] text-sm mb-1">{loc.address}</p>
                  <p className="text-[#1B8A3E] text-sm font-medium mb-4">{loc.hours}</p>
                  <a href={`tel:${loc.phone}`} className="btn-secondary py-2 px-4 text-xs inline-flex">📞 Call</a>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* PHOTO WALL */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal className="text-center mb-12">
            <p className="text-[#1B8A3E] text-xs font-bold tracking-[0.2em] uppercase mb-3">— Fresh Gallery</p>
            <h2 className="text-4xl md:text-5xl text-[#1A1A2E]">Made Fresh, <em className="not-italic text-[#F2456A]">Every Day</em></h2>
          </ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {PHOTO_WALL.map((src, i) => (
              <ScrollReveal key={src} delay={i * 0.05}>
                <div className={`relative overflow-hidden rounded-2xl group cursor-pointer ${i === 0 || i === 3 ? 'aspect-square' : 'aspect-[4/3]'}`}>
                  <Image src={src} alt="Fresh Blend" fill className="object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-[#1B8A3E]/0 group-hover:bg-[#1B8A3E]/60 transition-all duration-300 flex items-center justify-center">
                    <span className="text-white font-clash font-bold text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      Fresh Blend 🍹
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
