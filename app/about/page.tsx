'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'
import ScrollReveal from '@/components/ScrollReveal'
import Link from 'next/link'

const VALUES = [
  { icon: '🌿', title: 'Fresh Ingredients', desc: 'Every blend uses only the freshest fruits and ingredients sourced locally in Lusaka.' },
  { icon: '🚫', title: 'No Preservatives', desc: 'Zero additives. Zero preservatives. Just pure, natural goodness in every cup.' },
  { icon: '❤️', title: 'Made with Love', desc: 'Every blend is crafted with care and passion. We treat every cup like it\'s for family.' },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FAFAF5]">
      {/* Hero */}
      <div className="relative h-[60vh] min-h-[400px] flex items-end overflow-hidden">
        <Image src="/assets/download.png" alt="Fresh Blend" fill className="object-cover" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(13,92,38,0.9) 0%, rgba(13,92,38,0.3) 60%, transparent 100%)' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full pb-16">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-[#FFD166] text-xs font-bold tracking-[0.2em] uppercase mb-3">
            — Our Story
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="font-clash font-bold text-5xl md:text-6xl text-white">
            Built in Lusaka.<br /><em className="not-italic text-[#F2456A]">Blended with Love.</em>
          </motion.h1>
        </div>
      </div>

      {/* Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <p className="text-[#1B8A3E] text-xs font-bold tracking-[0.2em] uppercase mb-4">— How It Started</p>
              <h2 className="font-clash font-semibold text-4xl text-[#1A1A2E] mb-6">
                One blender. One dream. <em className="not-italic text-[#F2456A]">Pure fruit.</em>
              </h2>
              <p className="text-[#666] text-base leading-relaxed mb-4">
                Fresh Blend started with one blender and a dream to bring real, fresh, natural drinks to Lusaka. No preservatives. No shortcuts. Just pure fruit, blended fresh every single day.
              </p>
              <p className="text-[#666] text-base leading-relaxed mb-4">
                What started as a small stand at Arcades has grown into Lusaka's most loved juice bar, with 3 locations, 10,000+ blends made, and thousands of happy customers who come back every week.
              </p>
              <p className="text-[#666] text-base leading-relaxed mb-8">
                We believe that what you put in your body matters. That's why every ingredient is fresh, every blend is made to order, and every cup is made with love.
              </p>
              <Link href="/menu" className="btn-primary">Explore Our Menu →</Link>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="relative">
                <Image src="/assets/download__6_.png" alt="Fresh Blend Story" width={600} height={500} className="rounded-3xl object-cover w-full" />
                <div className="absolute -bottom-6 -left-6 bg-[#F2456A] rounded-2xl p-5 text-white max-w-[200px] hidden md:block">
                  <p className="font-clash font-bold text-3xl">10K+</p>
                  <p className="text-white/80 text-sm">Blends Made</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal className="text-center mb-12">
            <p className="text-[#1B8A3E] text-xs font-bold tracking-[0.2em] uppercase mb-3">— Our Values</p>
            <h2 className="font-clash font-semibold text-4xl text-[#1A1A2E]">What We Stand For</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {VALUES.map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 0.1}>
                <div className="text-center">
                  <div className="text-6xl mb-5">{v.icon}</div>
                  <h3 className="font-clash font-semibold text-xl text-[#1A1A2E] mb-3">{v.title}</h3>
                  <p className="text-[#666] text-sm leading-relaxed">{v.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#FAFAF5]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <ScrollReveal>
            <Image src="/assets/download__8_.png" alt="Wellness Shots" width={400} height={300} className="rounded-3xl mx-auto mb-8 object-cover" />
            <h2 className="font-clash font-semibold text-4xl text-[#1A1A2E] mb-4">
              Ready to experience <em className="not-italic text-[#F2456A]">Fresh?</em>
            </h2>
            <p className="text-[#666] mb-8">Visit us at any of our 3 Lusaka locations or order via WhatsApp.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/order" className="btn-primary">Order Now →</Link>
              <a href="https://wa.me/260976808299" target="_blank" rel="noreferrer" className="btn-secondary">
                💬 WhatsApp
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
