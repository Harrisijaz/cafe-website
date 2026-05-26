interface SectionHeadingProps {
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
}

export default function SectionHeading({ eyebrow, title, description, align = 'left' }: SectionHeadingProps) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#315c43]">{eyebrow}</p>
      <h2 className="mt-3 text-2xl font-bold leading-tight text-[#2e2118] sm:text-3xl lg:text-4xl">{title}</h2>
      {description ? <p className="mt-4 text-base leading-7 text-[#6f6254]">{description}</p> : null}
    </div>
  )
}
