'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { fireGreenConfetti } from '@/lib/confetti'
import { getStorage } from '@/lib/storage'

export default function ConfirmPage() {
  const [order, setOrder] = useState<any>(null)

  useEffect(() => {
    const data = getStorage<any>('fb_last_order', null)
    setOrder(data)
    // Extra confetti burst
    setTimeout(() => fireGreenConfetti(), 300)
    setTimeout(() => fireGreenConfetti(), 1200)
  }, [])

  return (
    <div className="min-h-screen bg-[#FAFAF5] flex items-center justify-center pt-20 pb-20 px-4">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-lg w-full bg-white rounded-3xl shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div style={{ background: 'linear-gradient(135deg, #1B8A3E, #2DB055)' }} className="p-8 text-center">
          <motion.div
            initial={{ scale: 0 }} animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
            className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4"
          >
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
              <motion.path
                d="M5 13l4 4L19 7"
                stroke="#1B8A3E"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              />
            </svg>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="font-clash font-bold text-3xl text-white mb-2">
            Order Confirmed!
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
            className="text-white/80">
            Your order is being prepared with love 🍹
          </motion.p>
        </div>

        {/* Body */}
        <div className="p-8">
          {order && (
            <>
              <div className="text-center mb-6">
                <p className="text-[#666] text-sm mb-1">Order Reference</p>
                <p className="font-clash font-bold text-3xl text-[#1A1A2E]">{order.id}</p>
              </div>

              <div className="bg-[#FAFAF5] rounded-2xl p-4 mb-6">
                <h3 className="font-semibold text-sm text-[#1A1A2E] mb-3">Order Summary</h3>
                <div className="space-y-2">
                  {order.items?.map((item: any) => (
                    <div key={item.name} className="flex justify-between text-sm">
                      <span className="text-[#666]">{item.name} × {item.quantity}</span>
                      <span className="font-medium text-[#1A1A2E]">K{item.price * item.quantity}</span>
                    </div>
                  ))}
                  <div className="border-t border-[#E8E8E8] pt-2 flex justify-between font-bold">
                    <span>Total</span>
                    <span className="text-[#F2456A]">K{order.total}</span>
                  </div>
                </div>
              </div>

              <div className="bg-[#E8F5EE] rounded-2xl p-4 mb-6 text-center">
                <p className="text-sm text-[#666] mb-1">Blend Points Earned</p>
                <p className="font-clash font-bold text-3xl text-[#1B8A3E]">+{order.earned} pts 🎉</p>
              </div>
            </>
          )}

          <div className="flex gap-3">
            <Link href="/menu" className="btn-secondary flex-1 justify-center text-xs py-3">
              Order Again
            </Link>
            <Link href="/loyalty" className="btn-primary flex-1 justify-center text-xs py-3">
              View Points →
            </Link>
          </div>

          <div className="mt-4 text-center">
            <p className="text-xs text-[#666]">Questions? </p>
            <a href="https://wa.me/260976808299" target="_blank" rel="noreferrer" className="text-[#1B8A3E] font-semibold text-sm hover:underline">
              💬 Chat on WhatsApp
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
