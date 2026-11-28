import { cn } from '../../utils/cn'

// Bo'lim sarlavhasi: kichik yorliq (eyebrow), katta sarlavha va izoh.
export default function SectionHeading({ eyebrow, title, description, align = 'center', action, className }) {
  const centered = align === 'center'
  return (
    <div
      className={cn(
        'mb-6 flex flex-col gap-3 sm:mb-10 sm:gap-4',
        centered ? 'items-center text-center' : 'sm:flex-row sm:items-end sm:justify-between',
        className,
      )}
    >
      <div className={cn(centered ? 'mx-auto max-w-2xl' : 'max-w-4xl')}>
        {eyebrow && (
          <p className="mb-1 text-xs font-bold uppercase tracking-widest text-ocean-600">{eyebrow}</p>
        )}
        <h2 className="text-2xl font-extrabold leading-[1.2] tracking-tight sm:text-[2.5rem]">{title}</h2>
        {description && (
          <p className={cn('mt-2 text-sm text-navy-500 sm:text-base', !centered && 'max-w-2xl')}>{description}</p>
        )}
      </div>
      {action}
    </div>
  )
}
