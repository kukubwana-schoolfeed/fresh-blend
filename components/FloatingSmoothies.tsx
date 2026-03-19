'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'

export default function FloatingSmoothies() {
  return (
    <div className="relative w-full h-full min-h-[500px]">
      {/* BACK — Milkshakes lineup (largest) */}
      <motion.div
        className="absolute right-0 top-0 w-72 md:w-80"
        animate={{ y: [0, -25, 0], rotate: [-2, 2, -2] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.2))' }}
      >
        <Image
          src="/assets/download__4_.png"
          alt="Fresh Blend Milkshakes"
          width={320} height={400}
          className="object-contain w-full"
          style={{ mixBlendMode: 'multiply' }}
        />
      </motion.div>

      {/* FRONT RIGHT — Strawberry Greek Cup */}
      <motion.div
        className="absolute right-12 md:right-16 bottom-0 w-44 md:w-52"
        animate={{ y: [0, -18, 0], rotate: [3, -3, 3] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        style={{ filter: 'drop-shadow(0 15px 30px rgba(242,69,106,0.3))' }}
      >
        <Image
          src="/assets/download__5_.png"
          alt="Strawberry Greek Cup"
          width={210} height={280}
          className="object-contain w-full"
          style={{ mixBlendMode: 'multiply' }}
        />
      </motion.div>

      {/* FRONT LEFT — Green Cup */}
      <motion.div
        className="absolute right-40 md:right-48 bottom-8 w-36 md:w-44"
        animate={{ y: [0, -20, 0], rotate: [-4, 4, -4] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        style={{ filter: 'drop-shadow(0 15px 30px rgba(27,138,62,0.3))' }}
      >
        <Image
          src="/assets/download__7_.png"
          alt="Green Cup"
          width={175} height={230}
          className="object-contain w-full"
          style={{ mixBlendMode: 'multiply' }}
        />
      </motion.div>
    </div>
  )
}
