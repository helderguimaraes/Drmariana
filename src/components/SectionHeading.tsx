interface SectionHeadingProps {
  eyebrow: string
  title: string
  subtitle?: string
}

export default function SectionHeading({ eyebrow, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <p className="mb-3 text-xs font-bold tracking-[0.25em] text-mint-700 uppercase">
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl font-semibold text-cacau-900 sm:text-4xl">{title}</h2>
      {subtitle ? <p className="mt-4 text-base leading-relaxed text-cacau-500">{subtitle}</p> : null}
    </div>
  )
}
