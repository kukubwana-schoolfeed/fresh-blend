import type { Metadata } from 'next'
import '../styles/globals.css'
import { CartProvider } from '@/context/CartContext'
import { AuthProvider } from '@/context/AuthContext'
import { AppProvider } from '@/context/AppContext'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import CartSidebar from '@/components/CartSidebar'

export const metadata: Metadata = {
  title: 'Fresh Blend — Lusaka\'s Freshest Juice Bar',
  description: 'Fresh. Blended. Yours. 100+ blends made fresh every day. No preservatives. No shortcuts. Pure goodness. Order online from Arcades, Manda Hill, and Levy Junction.',
  keywords: 'smoothies lusaka zambia fresh juice bar blends milkshakes wellness shots',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <CartProvider>
            <AppProvider>
              <Navbar />
              <main>{children}</main>
              <Footer />
              <WhatsAppButton />
              <CartSidebar />
            </AppProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
