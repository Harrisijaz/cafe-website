import { Plus, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import AnimatedSection from '../components/AnimatedSection'
import MenuCard from '../components/MenuCard'
import SectionHeading from '../components/SectionHeading'
import { categories, menuItems } from '../data/menu'
import type { MenuCategory } from '../data/menu'
import { useCustomMenuItems } from '../hooks/useCustomMenuItems'
import { usePageTitle } from '../hooks/usePageTitle'

interface MenuFormValues {
  name: string
  category: MenuCategory
  description: string
  price: string
  image: string
}

const defaultFormValues: MenuFormValues = {
  name: '',
  category: 'Breakfast',
  description: '',
  price: '',
  image: '',
}

const defaultMenuImage =
  'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80'

export default function Menu() {
  usePageTitle('Menu')
  const { customItems, addCustomItem } = useCustomMenuItems()
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [formValues, setFormValues] = useState<MenuFormValues>(defaultFormValues)
  const [formError, setFormError] = useState('')
  const allMenuItems = useMemo(() => [...menuItems, ...customItems], [customItems])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!formValues.name.trim() || !formValues.description.trim() || !formValues.price.trim()) {
      setFormError('Please add a name, description, and price.')
      return
    }

    addCustomItem({
      category: formValues.category,
      name: formValues.name.trim(),
      description: formValues.description.trim(),
      price: formValues.price.trim().startsWith('$') ? formValues.price.trim() : `$${formValues.price.trim()}`,
      image: formValues.image.trim() || defaultMenuImage,
      popular: false,
    })
    setFormValues(defaultFormValues)
    setFormError('')
    setIsFormOpen(false)
  }

  return (
    <main className="py-12 sm:py-16">
      <div className="container-shell">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
          <SectionHeading
            eyebrow="Seasonal menu"
            title="Breakfast, lunch, drinks, and desserts"
            description="A focused cafe menu with satisfying plates, crafted beverages, and elegant sweets for every part of the day."
            align="center"
          />
          <button
            className="focus-ring inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#315c43] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#315c43]/20 transition hover:bg-[#254934] sm:w-auto"
            type="button"
            onClick={() => setIsFormOpen((open) => !open)}
            aria-expanded={isFormOpen}
            aria-controls="custom-menu-form"
          >
            {isFormOpen ? <X size={18} aria-hidden="true" /> : <Plus size={18} aria-hidden="true" />}
            {isFormOpen ? 'Close Form' : 'Add Your Own Menu Item'}
          </button>
        </div>

        {isFormOpen ? (
          <form
            className="mx-auto mt-8 grid max-w-3xl gap-4 rounded-[8px] border border-[#e4d5bf] bg-white p-5 shadow-xl shadow-[#6c4a2f]/10 sm:grid-cols-2 sm:p-6"
            id="custom-menu-form"
            onSubmit={handleSubmit}
          >
            <div>
              <label className="text-sm font-semibold text-[#2e2118]" htmlFor="item-name">Item name</label>
              <input
                className="focus-ring mt-2 w-full rounded-[8px] border border-[#d8c5ab] bg-[#fffaf1] px-4 py-3"
                id="item-name"
                value={formValues.name}
                onChange={(event) => setFormValues((current) => ({ ...current, name: event.target.value }))}
                placeholder="Caramel Latte"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-[#2e2118]" htmlFor="item-category">Category</label>
              <select
                className="focus-ring mt-2 w-full rounded-[8px] border border-[#d8c5ab] bg-[#fffaf1] px-4 py-3"
                id="item-category"
                value={formValues.category}
                onChange={(event) =>
                  setFormValues((current) => ({ ...current, category: event.target.value as MenuCategory }))
                }
              >
                {categories.map((category) => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-semibold text-[#2e2118]" htmlFor="item-price">Price</label>
              <input
                className="focus-ring mt-2 w-full rounded-[8px] border border-[#d8c5ab] bg-[#fffaf1] px-4 py-3"
                id="item-price"
                value={formValues.price}
                onChange={(event) => setFormValues((current) => ({ ...current, price: event.target.value }))}
                placeholder="7"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-[#2e2118]" htmlFor="item-image">Image URL optional</label>
              <input
                className="focus-ring mt-2 w-full rounded-[8px] border border-[#d8c5ab] bg-[#fffaf1] px-4 py-3"
                id="item-image"
                value={formValues.image}
                onChange={(event) => setFormValues((current) => ({ ...current, image: event.target.value }))}
                placeholder="https://example.com/image.jpg"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="text-sm font-semibold text-[#2e2118]" htmlFor="item-description">Description</label>
              <textarea
                className="focus-ring mt-2 min-h-28 w-full resize-y rounded-[8px] border border-[#d8c5ab] bg-[#fffaf1] px-4 py-3"
                id="item-description"
                value={formValues.description}
                onChange={(event) => setFormValues((current) => ({ ...current, description: event.target.value }))}
                placeholder="Short description of ingredients or flavor."
              />
            </div>
            {formError ? <p className="text-sm font-semibold text-red-700 sm:col-span-2">{formError}</p> : null}
            <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:justify-end">
              <button
                className="focus-ring rounded-full border border-[#d8c5ab] px-5 py-3 text-sm font-semibold text-[#3b2a1c] transition hover:border-[#315c43] hover:text-[#315c43]"
                type="button"
                onClick={() => {
                  setFormValues(defaultFormValues)
                  setFormError('')
                  setIsFormOpen(false)
                }}
              >
                Cancel
              </button>
              <button
                className="focus-ring rounded-full bg-[#315c43] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#254934]"
                type="submit"
              >
                Add Item
              </button>
            </div>
          </form>
        ) : null}

        <div className="mt-10 space-y-14">
          {categories.map((category) => (
            <AnimatedSection key={category} className="scroll-mt-28">
              <div className="mb-6 flex flex-col items-start justify-between gap-2 border-b border-[#e4d5bf] pb-4 sm:flex-row sm:items-end sm:gap-4">
                <h2 className="text-2xl font-bold text-[#2e2118]">{category}</h2>
                <span className="text-sm font-semibold text-[#7a5838]">
                  {allMenuItems.filter((item) => item.category === category).length} items
                </span>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
                {allMenuItems.filter((item) => item.category === category).map((item) => (
                  <MenuCard key={item.id} item={item} />
                ))}
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </main>
  )
}
