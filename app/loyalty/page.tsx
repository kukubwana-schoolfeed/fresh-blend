'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '@/context/AuthContext'
import { LOYALTY_TIERS } from '@/lib/constants'
import ScrollReveal from '@/components/ScrollReveal'
import { getStorage } from '@/lib/storage'

export default function LoyaltyPage() {
  const { user, login, updateBirthday } = useAuth()
  const [name, setName] = useState(user?.name || '')
  const [birthday, setBirthday] = useState(user?.birthday || '')
  const history = getStorage<any[]>('fb_order_history', [])

  const currentTier = LOYALTY_TIERS.find(t => t.name === user?.tier) || LOYALTY_TIERS[0]
  const nextTier = LOYALTY_TIERS[LOYALTY_TIERS.indexOf(currentTier) + 1]
  const progress = nextTier ? ((user?.points || 0) - currentTier.min) / (nextTier.min - currentTier.min) * 100 : 100

  return (
    <div className="min-h-screen bg-[#FAFAF5] pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Hero Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl overflow-hidden mb-10"
          style={{ background: 'linear-gradient(135deg, #1B8A3E 0%, #F2456A 100%)' }}
        >
          <div className="p-8 md:p-12">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <p className="text-white/60 text-sm mb-1">Welcome back,</p>
                <h1 className="font-clash font-bold text-4xl text-white mb-2">{user?.name || 'Fresh Friend'}</h1>
                <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-2">
                  <div className="w-3 h-3 rounded-full" style={{ background: currentTier.color }} />
                  <span className="text-white font-semibold text-sm">{currentTier.name} Member</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-white/60 text-sm">Blend Points</p>
                <p className="font-clash font-bold text-6xl text-white">{user?.points || 0}</p>
              </div>
            </div>

            {nextTier && (
              <div className="mt-8">
                <div className="flex justify-between text-white/70 text-sm mb-2">
                  <span>{currentTier.name}</span>
                  <span>{nextTier.name} ({nextTier.min} pts)</span>
                </div>
                <div className="bg-white/20 rounded-full h-3 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(100, progress)}%` }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="h-full rounded-full bg-[#FFD166]"
                  />
                </div>
                <p className="text-white/60 text-xs mt-2">{nextTier.min - (user?.points || 0)} points to {nextTier.name}</p>
              </div>
            )}
          </div>
        </motion.div>

        {/* Tiers */}
        <ScrollReveal>
          <h2 className="font-clash font-semibold text-2xl text-[#1A1A2E] mb-6">Membership Tiers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
            {LOYALTY_TIERS.map((tier, i) => (
              <div
                key={tier.name}
                className={`rounded-2xl p-6 border-2 ${user?.tier === tier.name ? 'shadow-lg scale-105' : ''}`}
                style={{ borderColor: tier.color, background: user?.tier === tier.name ? `${tier.color}10` : 'white' }}
              >
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 text-xl font-bold text-white" style={{ background: tier.color }}>
                  {i === 0 ? '🥤' : i === 1 ? '🥝' : '⭐'}
                </div>
                <h3 className="font-clash font-bold text-xl mb-1" style={{ color: tier.color }}>{tier.name}</h3>
                <p className="text-[#666] text-xs mb-4">{tier.min}+ points</p>
                <ul className="space-y-2">
                  {tier.perks.map(perk => (
                    <li key={perk} className="flex items-start gap-2 text-sm text-[#1A1A2E]">
                      <span className="text-[#1B8A3E] mt-0.5">✓</span>{perk}
                    </li>
                  ))}
                </ul>
                {user?.tier === tier.name && (
                  <div className="mt-4 bg-white rounded-full px-3 py-1 text-center text-xs font-bold" style={{ color: tier.color }}>
                    Current Tier ✓
                  </div>
                )}
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Birthday */}
        <ScrollReveal>
          <div className="bg-[#FFF0F3] rounded-2xl p-6 mb-10 flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="text-5xl">🎂</div>
            <div className="flex-1">
              <h3 className="font-clash font-semibold text-xl text-[#F2456A] mb-1">Birthday Reward</h3>
              <p className="text-[#666] text-sm mb-3">In your birthday month, earn double points on every order!</p>
              <select
                value={birthday}
                onChange={e => { setBirthday(e.target.value); updateBirthday(e.target.value) }}
                className="border-2 border-[#F2456A]/30 rounded-xl px-3 py-2 text-sm focus:border-[#F2456A] outline-none bg-white"
              >
                <option value="">Select your birth month</option>
                {['January','February','March','April','May','June','July','August','September','October','November','December'].map(m => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>
          </div>
        </ScrollReveal>

        {/* Name update */}
        <ScrollReveal>
          <div className="bg-white rounded-2xl p-6 mb-10">
            <h3 className="font-clash font-semibold text-xl text-[#1A1A2E] mb-4">Your Profile</h3>
            <div className="flex gap-3">
              <input
                type="text"
                placeholder="Your name"
                value={name}
                onChange={e => setName(e.target.value)}
                className="flex-1 border-2 border-[#E8E8E8] rounded-xl px-4 py-3 text-sm focus:border-[#1B8A3E] outline-none"
              />
              <button
                onClick={() => login({ ...(user as any), name })}
                className="btn-primary py-3 px-6 text-xs"
              >
                Save
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* History */}
        {history.length > 0 && (
          <ScrollReveal>
            <h2 className="font-clash font-semibold text-2xl text-[#1A1A2E] mb-4">Order History</h2>
            <div className="space-y-3">
              {history.slice(0, 5).map((o: any) => (
                <div key={o.id} className="bg-white rounded-2xl p-4 flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-[#1A1A2E] text-sm">{o.id}</p>
                    <p className="text-xs text-[#666]">{new Date(o.date).toLocaleDateString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-[#F2456A]">K{o.total}</p>
                    <p className="text-xs text-[#1B8A3E]">+{o.earned} pts</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        )}
      </div>
    </div>
  )
}
