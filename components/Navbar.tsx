'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { ShoppingCart, Menu, X } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { useApp } from '@/context/AppContext'
import { motion, AnimatePresence } from 'framer-motion'

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/menu', label: 'Menu' },
  { href: '/loyalty', label: 'Loyalty' },
  { href: '/locations', label: 'Locations' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const { count } = useCart()
  const { setCartOpen } = useApp()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16 md:h-20">
        <Link href="/" className="flex-shrink-0">
          <Image src="/assets/fresh_blend_logo.png" alt="Fresh Blend" width={120} height={40} className="h-10 w-auto object-contain" />
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(l => (
            <Link key={l.href} href={l.href} className="text-sm font-semibold text-[#1A1A2E] hover:text-[#1B8A3E] transition-colors">
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button onClick={() => setCartOpen(true)} className="relative p-2 rounded-full hover:bg-[#E8F5EE] transition-colors">
            <ShoppingCart size={22} className="text-[#1B8A3E]" />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#F2456A] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                {count}
              </span>
            )}
          </button>
          <Link href="/order" className="hidden md:block btn-primary py-2 px-5 text-xs">
            Order Now
          </Link>
          <button className="md:hidden p-2" onClick={() => setMobileOpen(v => !v)}>
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-[#E8F5EE] overflow-hidden"
          >
            <div className="flex flex-col px-4 py-4 gap-4">
              {NAV_LINKS.map(l => (
                <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)}
                  className="text-sm font-semibold text-[#1A1A2E] hover:text-[#1B8A3E] py-2 border-b border-[#E8F5EE]">
                  {l.label}
                </Link>
              ))}
              <Link href="/order" onClick={() => setMobileOpen(false)} className="btn-primary text-center">
                Order Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
