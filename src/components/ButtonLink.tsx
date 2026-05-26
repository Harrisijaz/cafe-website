import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

interface ButtonLinkProps {
  to: string
  children: ReactNode
  variant?: 'primary' | 'secondary'
}

export default function ButtonLink({ to, children, variant = 'primary' }: ButtonLinkProps) {
  const styles =
    variant === 'primary'
      ? 'bg-[#315c43] text-white hover:bg-[#254934] shadow-lg shadow-[#315c43]/20'
      : 'border border-[#7a5838]/30 bg-white/80 text-[#3b2a1c] hover:border-[#315c43] hover:text-[#315c43]'

  return (
    <Link
      className={`focus-ring inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition sm:w-auto ${styles}`}
      to={to}
    >
      {children}
      <ArrowRight aria-hidden="true" size={18} />
    </Link>
  )
}
