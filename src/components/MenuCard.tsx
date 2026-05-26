import { motion } from 'framer-motion'
import type { MenuItem } from '../data/menu'

interface MenuCardProps {
  item: MenuItem
}

export default function MenuCard({ item }: MenuCardProps) {
  return (
    <motion.article
      className="group overflow-hidden rounded-[8px] border border-[#e4d5bf] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-[#6c4a2f]/10"
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 240, damping: 20 }}
    >
      <div className="aspect-[4/3] overflow-hidden bg-[#eadcc8]">
        <img
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          src={item.image}
          alt={item.name}
          loading="lazy"
        />
      </div>
      <div className="space-y-3 p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#315c43]">{item.category}</p>
            <h3 className="mt-1 text-xl font-semibold text-[#2e2118]">{item.name}</h3>
          </div>
          <span className="rounded-full bg-[#f4ead8] px-3 py-1 text-sm font-bold text-[#6c4a2f]">{item.price}</span>
        </div>
        <p className="text-sm leading-6 text-[#6f6254]">{item.description}</p>
      </div>
    </motion.article>
  )
}
