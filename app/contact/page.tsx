'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ScrollReveal from '@/components/ScrollReveal'
import { LOCATIONS } from '@/lib/constants'
import { CheckCircle } from 'lucide-react'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSent(false), 5000)
  }

  return (
    <div className="min-h-screen bg-[#FAFAF5] pt-28 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
          <p className="text-[#1B8A3E] text-xs font-bold tracking-[0.2em] uppercase mb-3">— Get In Touch</p>
          <h1 className="font-clash font-bold text-5xl md:text-6xl text-[#1A1A2E]">
            Say <em className="not-italic text-[#F2456A]">Hello</em>
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Contact Form */}
          <ScrollReveal>
            <div className="bg-white rounded-3xl p-8 shadow-sm">
              <h2 className="font-clash font-semibold text-2xl text-[#1A1A2E] mb-6">Send a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-sm font-semibold text-[#1A1A2E] block mb-1">Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    placeholder="Your name"
                    className="w-full border-2 border-[#E8E8E8] rounded-xl px-4 py-3 text-sm focus:border-[#1B8A3E] outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold text-[#1A1A2E] block mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    placeholder="your@email.com"
                    className="w-full border-2 border-[#E8E8E8] rounded-xl px-4 py-3 text-sm focus:border-[#1B8A3E] outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold text-[#1A1A2E] block mb-1">Message</label>
                  <textarea
                    required
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    placeholder="How can we help you?"
                    rows={5}
                    className="w-full border-2 border-[#E8E8E8] rounded-xl px-4 py-3 text-sm focus:border-[#1B8A3E] outline-none resize-none transition-colors"
                  />
                </div>
                <button type="submit" className="btn-primary w-full justify-center">
                  Send Message →
                </button>
              </form>

              <AnimatePresence>
                {sent && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                    className="mt-4 flex items-center gap-3 bg-[#E8F5EE] rounded-2xl p-4"
                  >
                    <CheckCircle className="text-[#1B8A3E] flex-shrink-0" size={20} />
                    <p className="text-[#1B8A3E] font-semibold text-sm">Message sent! We'll get back to you soon.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </ScrollReveal>

          {/* Contact Info */}
          <ScrollReveal delay={0.2}>
            <div className="space-y-5">
              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/260976808299"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-3xl p-6 text-white transition-transform hover:scale-[1.02]"
                style={{ background: '#25D366' }}
              >
                <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0">💬</div>
                <div>
                  <p className="font-clash font-bold text-xl">Chat on WhatsApp</p>
                  <p className="text-white/80 text-sm">Fastest response — usually within minutes!</p>
                </div>
              </a>

              {/* Phone */}
              <a
                href="tel:0976808299"
                className="flex items-center gap-4 bg-white rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-14 h-14 bg-[#E8F5EE] rounded-2xl flex items-center justify-center text-3xl flex-shrink-0">📞</div>
                <div>
                  <p className="font-semibold text-[#666] text-sm">Call Us</p>
                  <p className="font-clash font-bold text-2xl text-[#1B8A3E]">0976808299</p>
                </div>
              </a>

              {/* Locations */}
              <div className="bg-white rounded-3xl p-6 shadow-sm">
                <h3 className="font-clash font-semibold text-lg text-[#1A1A2E] mb-4">Our Locations</h3>
                <div className="space-y-4">
                  {LOCATIONS.map(loc => (
                    <div key={loc.name} className="flex items-start gap-3">
                      <span className="text-lg mt-0.5">📍</span>
                      <div>
                        <p className="font-semibold text-sm text-[#1A1A2E]">{loc.name}</p>
                        <p className="text-xs text-[#666]">{loc.address}</p>
                        <p className="text-xs text-[#1B8A3E] font-medium">{loc.hours}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  )
}
