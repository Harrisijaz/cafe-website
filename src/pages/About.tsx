import { HeartHandshake, Sprout, Users } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import SectionHeading from '../components/SectionHeading'
import { usePageTitle } from '../hooks/usePageTitle'

export default function About() {
  usePageTitle('About')

  return (
    <main>
      <section className="container-shell grid gap-10 py-12 sm:py-16 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#315c43]">Our story</p>
          <h1 className="mt-4 text-3xl font-bold leading-tight text-[#2e2118] sm:text-4xl lg:text-5xl">
            Built for slow mornings, good conversations, and beautifully made coffee.
          </h1>
          <p className="mt-6 text-base leading-7 text-[#6f6254] sm:text-lg sm:leading-8">
            Verdant Cup began as a small espresso counter and grew into a warm, design-minded cafe where every detail feels intentional.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <img
            className="h-64 w-full rounded-[8px] object-cover shadow-xl shadow-[#6c4a2f]/10 transition duration-500 hover:scale-[1.02] sm:h-80"
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80"
            alt="Elegant cafe dining room"
          />
          <img
            className="h-64 w-full rounded-[8px] object-cover shadow-xl shadow-[#6c4a2f]/10 transition duration-500 hover:scale-[1.02] sm:mt-10 sm:h-80"
            src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=900&q=80"
            alt="Barista preparing coffee"
          />
        </div>
      </section>

      <AnimatedSection className="bg-white py-12 sm:py-16">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <SectionHeading
            eyebrow="Mission and values"
            title="Hospitality with craft at the center"
            description="We pair specialty coffee standards with an approachable food menu, careful sourcing, and a team trained to make every visit feel effortless."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { icon: Sprout, title: 'Source well', text: 'Seasonal produce, responsible roasters, and low-waste preparation.' },
              { icon: Users, title: 'Serve warmly', text: 'Professional service that stays friendly, attentive, and unforced.' },
              { icon: HeartHandshake, title: 'Build community', text: 'A welcoming room for neighbors, makers, and visiting friends.' },
            ].map((value) => {
              const Icon = value.icon
              return (
                <article className="rounded-[8px] border border-[#e4d5bf] bg-[#fbf6ec] p-6 transition hover:-translate-y-1 hover:shadow-lg" key={value.title}>
                  <Icon className="text-[#315c43]" size={30} />
                  <h2 className="mt-5 text-xl font-semibold text-[#2e2118]">{value.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-[#6f6254]">{value.text}</p>
                </article>
              )
            })}
          </div>
        </div>
      </AnimatedSection>
    </main>
  )
}
