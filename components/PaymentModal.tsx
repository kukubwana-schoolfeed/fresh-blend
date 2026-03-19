'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle, Loader2 } from 'lucide-react'

type Props = { total: number; onSuccess: () => void; onClose: () => void }

const METHODS = [
  { id: 'airtel', label: 'Airtel Money', color: '#E40000', icon: '📱' },
  { id: 'mtn', label: 'MTN MoMo', color: '#FFC300', icon: '📲' },
  { id: 'card', label: 'Card Payment', color: '#1B8A3E', icon: '💳' },
]

export default function PaymentModal({ total, onSuccess, onClose }: Props) {
  const [method, setMethod] = useState('')
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)

  const handlePay = () => {
    if (!method) return
    setLoading(true)
    setTimeout(() => { setLoading(false); onSuccess() }, 2500)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-clash font-bold text-xl text-[#1A1A2E]">Payment</h2>
          <button onClick={onClose} className="p-2 hover:bg-[#E8F5EE] rounded-full">
            <X size={20} />
          </button>
        </div>

        <p className="text-[#666] text-sm mb-1">Amount due</p>
        <p className="font-clash font-bold text-3xl text-[#F2456A] mb-6">K{total}</p>

        <p className="text-sm font-semibold text-[#1A1A2E] mb-3">Select payment method</p>
        <div className="space-y-3 mb-6">
          {METHODS.map(m => (
            <button
              key={m.id}
              onClick={() => setMethod(m.id)}
              className={`w-full flex items-center gap-3 p-4 rounded-2xl border-2 transition-all text-left ${method === m.id ? 'border-[#1B8A3E] bg-[#E8F5EE]' : 'border-[#E8E8E8] hover:border-[#1B8A3E]/40'}`}
            >
              <span className="text-2xl">{m.icon}</span>
              <span className="font-semibold text-sm" style={{ color: m.color }}>{m.label}</span>
              {method === m.id && <CheckCircle size={18} className="ml-auto text-[#1B8A3E]" />}
            </button>
          ))}
        </div>

        {method && method !== 'card' && (
          <input
            type="tel"
            placeholder={`Enter ${method === 'airtel' ? 'Airtel' : 'MTN'} number`}
            value={phone}
            onChange={e => setPhone(e.target.value)}
            className="w-full border-2 border-[#E8E8E8] rounded-2xl px-4 py-3 text-sm focus:border-[#1B8A3E] outline-none mb-4"
          />
        )}
        {method === 'card' && (
          <input
            type="text"
            placeholder="Card number (demo)"
            className="w-full border-2 border-[#E8E8E8] rounded-2xl px-4 py-3 text-sm focus:border-[#1B8A3E] outline-none mb-4"
          />
        )}

        <button
          onClick={handlePay}
          disabled={!method || loading}
          className="btn-primary w-full justify-center disabled:opacity-50"
        >
          {loading ? <Loader2 size={18} className="animate-spin" /> : `Pay K${total} →`}
        </button>
      </motion.div>
    </motion.div>
  )
}
