import { Coffee, Leaf, Star } from 'lucide-react'
import { motion } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'
import ButtonLink from '../components/ButtonLink'
import MenuCard from '../components/MenuCard'
import SectionHeading from '../components/SectionHeading'
import { popularItems } from '../data/menu'
import { usePageTitle } from '../hooks/usePageTitle'

export default function Home() {
  usePageTitle('Home')

  return (
    <main>
      <section className="relative min-h-[calc(100svh-5rem)] overflow-hidden">
        <img
          className="absolute inset-0 h-full w-full object-cover"
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1800&q=85"
          alt="Warm modern cafe interior with coffee bar"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#21160f]/85 via-[#21160f]/55 to-[#315c43]/20" />
        <div className="container-shell relative flex min-h-[calc(100svh-5rem)] items-center py-14 sm:py-20">
          <motion.div
            className="max-w-3xl text-white"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
          >
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#e7c48c] sm:text-sm">Welcome to Verdant Cup</p>
            <h1 className="mt-5 text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-6xl xl:text-7xl">
              Refined coffee, fresh plates, and calm city mornings.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-[#f6ead6] sm:text-lg sm:leading-8">
              A modern neighborhood cafe serving specialty espresso, seasonal breakfast, nourishing lunches, and delicate desserts.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink to="/menu">Explore Menu</ButtonLink>
              <ButtonLink to="/contact" variant="secondary">Reserve a Table</ButtonLink>
            </div>
          </motion.div>
        </div>
      </section>

      <AnimatedSection className="container-shell grid gap-4 py-10 sm:py-12 md:grid-cols-3">
        {[
          { icon: Coffee, title: 'Single-origin coffee', text: 'Carefully dialed espresso and slow brews from ethical roasters.' },
          { icon: Leaf, title: 'Seasonal kitchen', text: 'A fresh menu built around local produce and balanced flavors.' },
          { icon: Star, title: 'Premium service', text: 'A thoughtful space for breakfast meetings, dates, and quiet work.' },
        ].map((feature) => {
          const Icon = feature.icon
          return (
            <article className="rounded-[8px] border border-[#e4d5bf] bg-white p-6 shadow-sm" key={feature.title}>
              <Icon className="text-[#315c43]" size={28} />
              <h2 className="mt-4 text-xl font-semibold text-[#2e2118]">{feature.title}</h2>
              <p className="mt-2 text-sm leading-6 text-[#6f6254]">{feature.text}</p>
            </article>
          )
        })}
      </AnimatedSection>

      <AnimatedSection className="bg-[#f4ead8] py-16">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Guest favorites"
            title="Popular food and drinks"
            description="House signatures made with polished technique, quality ingredients, and a warm cafe spirit."
            align="center"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {popularItems.map((item) => <MenuCard key={item.id} item={item} />)}
          </div>
        </div>
      </AnimatedSection>
    </main>
  )
}
