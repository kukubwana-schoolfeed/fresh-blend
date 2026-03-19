import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  return (
    <footer style={{ background: '#0D5C26' }} className="text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <Image src="/assets/fresh_blend_logo.png" alt="Fresh Blend" width={130} height={45} className="h-12 w-auto object-contain mb-4" />
            <p className="text-white/70 text-sm leading-relaxed max-w-xs">
              Lusaka&apos;s freshest juice bar. Made fresh every day. No preservatives. No shortcuts. Pure goodness.
            </p>
            <p className="mt-4 text-white/50 text-sm">Fresh. Blended. Yours.</p>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-4 tracking-widest uppercase text-white/50">Pages</h4>
            <ul className="space-y-2">
              {[['/', 'Home'], ['/menu', 'Menu'], ['/order', 'Order'], ['/loyalty', 'Loyalty'], ['/locations', 'Locations'], ['/about', 'About'], ['/contact', 'Contact']].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="text-white/70 hover:text-white text-sm transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-4 tracking-widest uppercase text-white/50">Contact</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>📞 <a href="tel:0976808299" className="hover:text-white transition-colors">0976808299</a></li>
              <li>💬 <a href="https://wa.me/260976808299" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">WhatsApp Us</a></li>
              <li className="mt-4">
                <p className="text-white/50 text-xs">Arcades · Manda Hill · Levy Junction</p>
                <p className="text-white/50 text-xs">Lusaka, Zambia</p>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs">© 2024 Fresh Blend. All rights reserved.</p>
          <p className="text-white/40 text-xs">Made with 🍹 in Lusaka, Zambia</p>
        </div>
      </div>
    </footer>
  )
}
