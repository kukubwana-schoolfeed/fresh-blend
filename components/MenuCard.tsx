'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useCart } from '@/context/CartContext'

type Props = {
  name: string
  ingredients: string
  price: number
  category: string
  image?: string
}

export default function MenuCard({ name, ingredients, price, category, image }: Props) {
  const { add } = useCart()

  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="product-card bg-white rounded-2xl overflow-hidden border border-[rgba(27,138,62,0.1)] flex flex-col"
    >
      {image && (
        <div className="relative aspect-square bg-[#FAFAF5] overflow-hidden">
          <Image src={image} alt={name} fill className="object-cover" />
        </div>
      )}
      <div className="p-4 flex flex-col flex-1">
        <span className="text-[10px] font-semibold uppercase tracking-widest text-[#1B8A3E] mb-1">{category}</span>
        <h3 className="font-clash font-semibold text-[#1A1A2E] text-sm mb-1 leading-tight">{name}</h3>
        <p className="text-[11px] text-[#666] line-clamp-2 flex-1 mb-3">{ingredients}</p>
        <div className="flex items-center justify-between">
          <span className="font-bold text-[#F2456A] text-base">K{price}</span>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => add({ name, price, category })}
            className="flex items-center gap-1 bg-[#1B8A3E] text-white text-xs font-bold px-3 py-2 rounded-full hover:bg-[#0D5C26] transition-colors"
          >
            <Plus size={12} /> ADD
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}
