import { cn } from '../../utils/cn'

const TONES = {
  white: 'bg-white',
  aqua: 'bg-aqua-50',
  soft: 'bg-aqua-100',
}

// Sahifa bo'limi: fon rangi, ichki oraliq va markazlashgan konteyner.
// compact: Bosh sahifa (Figma) uchun ixcham oraliq, tepa va pastdan 40px.
export default function Section({ tone = 'aqua', id, compact = false, className, containerClassName, children }) {
  return (
    <section id={id} className={cn('scroll-mt-14 sm:scroll-mt-24', compact ? 'py-8 sm:py-10' : 'py-10 sm:py-20', TONES[tone], className)}>
      <div className={cn('mx-auto max-w-7xl px-4 sm:px-8', containerClassName)}>{children}</div>
    </section>
  )
}
