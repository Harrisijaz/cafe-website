import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { navItems } from '../data/site'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-4 py-2 text-sm font-semibold transition ${
      isActive ? 'bg-[#315c43] text-white' : 'text-[#3b2a1c] hover:bg-[#f1e4cf] hover:text-[#315c43]'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-[#e4d5bf]/80 bg-[#fbf6ec]/90 backdrop-blur-xl">
      <nav className="container-shell flex h-18 items-center justify-between gap-3 sm:h-20" aria-label="Primary navigation">
        <NavLink className="focus-ring flex min-w-0 items-center gap-2 rounded-full sm:gap-3" to="/" onClick={() => setIsOpen(false)}>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#315c43] text-base font-bold text-white sm:h-11 sm:w-11 sm:text-lg">VC</span>
          <span className="min-w-0">
            <span className="block truncate text-base font-bold leading-5 text-[#2e2118] sm:text-lg">Verdant Cup</span>
            <span className="hidden text-xs font-semibold uppercase tracking-[0.18em] text-[#7a5838] min-[360px]:block">Cafe & bakery</span>
          </span>
        </NavLink>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <NavLink key={item.path} className={linkClass} to={item.path}>
              {item.label}
            </NavLink>
          ))}
        </div>

        <button
          className="focus-ring inline-grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#d8c5ab] bg-white text-[#2e2118] lg:hidden"
          type="button"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {isOpen ? (
        <div className="border-t border-[#e4d5bf] bg-[#fbf6ec] px-4 py-4 lg:hidden">
          <div className="container-shell grid gap-2">
            {navItems.map((item) => (
              <NavLink key={item.path} className={linkClass} to={item.path} onClick={() => setIsOpen(false)}>
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  )
}
