import { MapPin, Phone } from 'lucide-react'
import { cafeDetails, navItems, socialLinks } from '../data/site'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-[#e4d5bf] bg-[#2e2118] text-[#f9f0df]">
      <div className="container-shell grid gap-10 py-10 sm:py-12 lg:grid-cols-[1.3fr_0.8fr_0.9fr]">
        <div>
          <h2 className="text-2xl font-bold">Verdant Cup Cafe</h2>
          <p className="mt-4 max-w-md text-sm leading-6 text-[#d8c5ab]">
            Specialty coffee, seasonal plates, and warm service in a refined neighborhood setting.
          </p>
          <div className="mt-6 flex gap-3">
            {socialLinks.map((social) => {
              const Icon = social.icon
              return (
                <a
                  key={social.label}
                  className="focus-ring grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition hover:bg-[#315c43]"
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon size={18} />
                </a>
              )
            })}
          </div>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-[#caa876]">Explore</h3>
          <div className="mt-4 grid gap-3">
            {navItems.map((item) => (
              <Link className="text-sm text-[#eadcc8] transition hover:text-white" key={item.path} to={item.path}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-[#caa876]">Visit</h3>
          <p className="mt-4 flex min-w-0 gap-3 text-sm leading-6 text-[#eadcc8]">
            <MapPin className="mt-1 shrink-0" size={18} />
            <span>{cafeDetails.address}</span>
          </p>
          <p className="mt-3 flex gap-3 text-sm text-[#eadcc8]">
            <Phone size={18} />
            {cafeDetails.phone}
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-[#d8c5ab]">
        &copy; 2026 Verdant Cup Cafe. Crafted for modern hospitality.
      </div>
    </footer>
  )
}
