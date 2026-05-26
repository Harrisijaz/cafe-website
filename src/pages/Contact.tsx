import { Mail, MapPin, Phone } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import AnimatedSection from '../components/AnimatedSection'
import SectionHeading from '../components/SectionHeading'
import { cafeDetails } from '../data/site'
import { usePageTitle } from '../hooks/usePageTitle'
import { validateContactForm } from '../utils/validation'
import type { ContactFormValues } from '../utils/validation'

const initialValues: ContactFormValues = { name: '', email: '', message: '' }

export default function Contact() {
  usePageTitle('Contact')
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({})
  const [isSubmitted, setIsSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validateContactForm(values)
    setErrors(nextErrors)
    setIsSubmitted(Object.keys(nextErrors).length === 0)

    if (Object.keys(nextErrors).length === 0) {
      setValues(initialValues)
    }
  }

  return (
    <main className="py-12 sm:py-16">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Contact"
          title="Plan your visit or send us a note"
          description="Reserve a table, ask about private events, or contact our team for catering and group orders."
          align="center"
        />

        <AnimatedSection className="mt-10 grid gap-8 lg:grid-cols-[1fr_0.9fr]">
          <form className="rounded-[8px] border border-[#e4d5bf] bg-white p-5 shadow-sm sm:p-8" onSubmit={handleSubmit} noValidate>
            <div className="grid gap-5">
              {[
                { id: 'name', label: 'Name', type: 'text', placeholder: 'Your name' },
                { id: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com' },
              ].map((field) => (
                <div key={field.id}>
                  <label className="text-sm font-semibold text-[#2e2118]" htmlFor={field.id}>{field.label}</label>
                  <input
                    className="focus-ring mt-2 w-full rounded-[8px] border border-[#d8c5ab] bg-[#fffaf1] px-4 py-3 text-[#2e2118] transition focus:border-[#315c43]"
                    id={field.id}
                    type={field.type}
                    placeholder={field.placeholder}
                    value={values[field.id as keyof ContactFormValues]}
                    aria-invalid={Boolean(errors[field.id as keyof ContactFormValues])}
                    aria-describedby={`${field.id}-error`}
                    onChange={(event) => setValues((current) => ({ ...current, [field.id]: event.target.value }))}
                  />
                  {errors[field.id as keyof ContactFormValues] ? (
                    <p className="mt-2 text-sm text-red-700" id={`${field.id}-error`}>{errors[field.id as keyof ContactFormValues]}</p>
                  ) : null}
                </div>
              ))}

              <div>
                <label className="text-sm font-semibold text-[#2e2118]" htmlFor="message">Message</label>
                <textarea
                  className="focus-ring mt-2 min-h-36 w-full resize-y rounded-[8px] border border-[#d8c5ab] bg-[#fffaf1] px-4 py-3 text-[#2e2118] transition focus:border-[#315c43]"
                  id="message"
                  placeholder="How can we help?"
                  value={values.message}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby="message-error"
                  onChange={(event) => setValues((current) => ({ ...current, message: event.target.value }))}
                />
                {errors.message ? <p className="mt-2 text-sm text-red-700" id="message-error">{errors.message}</p> : null}
              </div>

              <button className="focus-ring rounded-full bg-[#315c43] px-6 py-3 font-semibold text-white transition hover:bg-[#254934]" type="submit">
                Send Message
              </button>
              {isSubmitted ? <p className="text-sm font-semibold text-[#315c43]">Thanks. Your message has been prepared successfully.</p> : null}
            </div>
          </form>

          <aside className="space-y-5">
            {[
              { icon: Phone, label: 'Phone', value: cafeDetails.phone },
              { icon: Mail, label: 'Email', value: cafeDetails.email },
              { icon: MapPin, label: 'Address', value: cafeDetails.address },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div className="rounded-[8px] border border-[#e4d5bf] bg-white p-5 shadow-sm" key={item.label}>
                  <Icon className="text-[#315c43]" size={24} />
                  <h2 className="mt-3 text-lg font-semibold text-[#2e2118]">{item.label}</h2>
                  <p className="mt-1 text-[#6f6254]">{item.value}</p>
                </div>
              )
            })}
            <div className="grid min-h-72 place-items-center rounded-[8px] border border-dashed border-[#b99267] bg-[#f4ead8] p-6 text-center">
              <div>
                <MapPin className="mx-auto text-[#315c43]" size={34} />
                <h2 className="mt-4 text-xl font-bold text-[#2e2118]">Google Map Placeholder</h2>
                <p className="mt-2 text-sm leading-6 text-[#6f6254]">{cafeDetails.address}</p>
              </div>
            </div>
          </aside>
        </AnimatedSection>
      </div>
    </main>
  )
}
