'use client'
import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Suspense } from 'react'
import MenuCard from '@/components/MenuCard'
import ScrollReveal from '@/components/ScrollReveal'
import { useCart } from '@/context/CartContext'
import { MENU } from '@/lib/constants'

const TABS = [
  { id: 'surprise', label: 'Surprise Menu', emoji: '🥤' },
  { id: 'nondairy', label: 'Non-Dairy', emoji: '🌿' },
  { id: 'snacks', label: 'Snacks & More', emoji: '🍋' },
]

const FRUIT_FLOATERS = ['🍓', '🥭', '🍌', '🍍']

function MenuContent() {
  const searchParams = useSearchParams()
  const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'surprise')
  const { add } = useCart()

  useEffect(() => {
    const t = searchParams.get('tab')
    if (t) setActiveTab(t)
  }, [searchParams])

  const menu = MENU[activeTab as keyof typeof MENU]

  return (
    <div>
      {/* Hero */}
      <div className="bg-[#FAFAF5] pt-28 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-[#1B8A3E] text-xs font-bold tracking-[0.2em] uppercase mb-3">
            — Full Menu
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl text-[#1A1A2E] mb-4">
            Our <em className="not-italic text-[#F2456A]">Blends</em>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            className="text-[#666] max-w-xl mx-auto">
            100+ blends made fresh every day. Find your perfect blend.
          </motion.p>
        </div>
      </div>

      {/* Tabs */}
      <div className="sticky top-16 md:top-20 z-30 bg-white border-b border-[#E8F5EE] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex gap-2 py-3 overflow-x-auto scrollbar-hide">
            {TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all flex-shrink-0 ${
                  activeTab === tab.id
                    ? 'bg-[#F2456A] text-white'
                    : 'border-2 border-[#1B8A3E] text-[#1B8A3E] hover:bg-[#E8F5EE]'
                }`}
              >
                <span>{tab.emoji}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 relative">
        {/* Floating fruits on scroll */}
        <div className="fixed bottom-24 left-4 pointer-events-none z-10 hidden lg:flex flex-col gap-6">
          {FRUIT_FLOATERS.map((f, i) => (
            <span key={i} className="text-2xl opacity-40" style={{ animation: `fruitRise ${3 + i}s ease-out forwards`, animationDelay: `${i * 0.3}s` }}>{f}</span>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.3 }}
          >
            {menu && 'note' in menu && menu.note && (
              <div className="mb-8 inline-flex items-center gap-2 bg-[#E8F5EE] text-[#1B8A3E] px-4 py-2 rounded-full text-sm font-semibold">
                ℹ️ {(menu as any).note}
              </div>
            )}

            {menu?.categories.map((cat: any) => (
              <div key={cat.name} className="mb-12">
                <ScrollReveal>
                  <div className="flex items-center gap-3 mb-6">
                    <h2 className="font-clash font-semibold text-2xl text-[#1B8A3E]">{cat.name}</h2>
                    {cat.note && <span className="text-xs bg-[#F2456A]/10 text-[#F2456A] px-3 py-1 rounded-full font-medium">{cat.note}</span>}
                    <div className="flex-1 h-px bg-[#E8F5EE]" />
                  </div>
                </ScrollReveal>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {cat.items.map((item: any, i: number) => (
                    <ScrollReveal key={item.name} delay={i * 0.05}>
                      <div className="product-card bg-white rounded-2xl p-5 border border-[rgba(27,138,62,0.1)] hover:border-[#1B8A3E]/30 transition-colors flex flex-col gap-2">
                        <div>
                          <h3 className="font-clash font-semibold text-[#1A1A2E]">{item.name}</h3>
                          <p className="text-[#666] text-xs mt-1 line-clamp-2">{item.ingredients}</p>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <span className="font-bold text-[#F2456A] text-lg">K{item.price}</span>
                          <motion.button
                            whileTap={{ scale: 0.9 }}
                            onClick={() => add({ name: item.name, price: item.price, category: cat.name })}
                            className="bg-[#1B8A3E] text-white text-xs font-bold px-4 py-2 rounded-full hover:bg-[#0D5C26] transition-colors"
                          >
                            + Add to Order
                          </motion.button>
                        </div>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

export default function MenuPage() {
  return (
    <Suspense fallback={<div className="pt-32 text-center text-[#1B8A3E]">Loading menu...</div>}>
      <MenuContent />
    </Suspense>
  )
}
