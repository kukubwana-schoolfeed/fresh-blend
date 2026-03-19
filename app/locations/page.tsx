'use client'
import { motion } from 'framer-motion'
import ScrollReveal from '@/components/ScrollReveal'
import { LOCATIONS } from '@/lib/constants'

export default function LocationsPage() {
  return (
    <div className="min-h-screen bg-[#FAFAF5] pt-28 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-14">
          <p className="text-[#1B8A3E] text-xs font-bold tracking-[0.2em] uppercase mb-3">— Find Us</p>
          <h1 className="font-clash font-bold text-5xl md:text-6xl text-[#1A1A2E] mb-4">
            Our <em className="not-italic text-[#F2456A]">Locations</em>
          </h1>
          <p className="text-[#666] max-w-md mx-auto">3 convenient locations across Lusaka. Fresh blends waiting for you.</p>
        </motion.div>

        <div className="space-y-8">
          {LOCATIONS.map((loc, i) => (
            <ScrollReveal key={loc.name} delay={i * 0.15}>
              <div className="bg-white rounded-3xl overflow-hidden shadow-sm" style={{ boxShadow: '0 8px 30px rgba(27,138,62,0.1)' }}>
                {/* Map Placeholder */}
                <div className="bg-[#E8F5EE] h-48 flex items-center justify-center relative overflow-hidden">
                  <iframe
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(loc.address)}&z=15&output=embed`}
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={loc.name}
                  />
                </div>

                <div className="p-6 md:p-8">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-xl bg-[#E8F5EE] flex items-center justify-center text-lg">📍</div>
                        <h2 className="font-clash font-bold text-2xl text-[#1A1A2E]">{loc.name}</h2>
                      </div>
                      <p className="text-[#666] mb-2">{loc.address}</p>
                      <div className="flex items-center gap-2">
                        <span className="text-[#1B8A3E] text-sm">🕐</span>
                        <span className="text-[#1B8A3E] font-medium text-sm">{loc.hours}</span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3 md:min-w-[200px]">
                      <a
                        href={`tel:${loc.phone}`}
                        className="btn-primary text-center py-3 px-6 text-xs"
                      >
                        📞 Call Now
                      </a>
                      <a
                        href={`https://maps.google.com/?q=${encodeURIComponent(loc.address)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-secondary text-center py-3 px-6 text-xs"
                      >
                        🗺️ Get Directions
                      </a>
                      <a
                        href="https://wa.me/260976808299"
                        target="_blank"
                        rel="noreferrer"
                        className="text-center py-3 px-6 text-xs font-bold rounded-full border-2 transition-all"
                        style={{ borderColor: '#25D366', color: '#25D366' }}
                        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#25D366'; (e.currentTarget as HTMLElement).style.color = 'white' }}
                        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.color = '#25D366' }}
                      >
                        💬 WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Hours Summary */}
        <ScrollReveal className="mt-12">
          <div style={{ background: '#1B8A3E' }} className="rounded-3xl p-8 text-center text-white">
            <h3 className="font-clash font-bold text-2xl mb-2">Opening Hours</h3>
            <p className="text-white/70 text-sm mb-6">All locations open 7 days a week</p>
            <div className="flex flex-col sm:flex-row justify-center gap-8">
              <div>
                <p className="text-[#FFD166] font-semibold">Arcades & Levy</p>
                <p className="text-white">8:00 AM — 8:00 PM</p>
              </div>
              <div className="hidden sm:block w-px bg-white/20" />
              <div>
                <p className="text-[#FFD166] font-semibold">Manda Hill</p>
                <p className="text-white">8:00 AM — 9:00 PM</p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  )
}
