import { Link } from 'react-router'
import { Waves } from 'lucide-react'
import { cn } from '../../utils/cn'

// AquaPool logotipi: bosh sahifaga olib boradi.
export default function Logo({ tone = 'light', className, onClick }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="AquaPool, bosh sahifa"
      className={cn('inline-flex min-h-11 items-center gap-2 sm:gap-2.5', className)}
    >
      <span className="flex size-8 items-center justify-center rounded-lg bg-ocean-600 text-white sm:size-9 sm:rounded-xl">
        <Waves className="size-4 sm:size-5" aria-hidden="true" />
      </span>
      <span
        className={cn(
          'font-display text-lg font-extrabold tracking-tight sm:text-xl',
          tone === 'dark' ? 'text-white' : 'text-navy-900',
        )}
      >
        AquaPool
      </span>
    </Link>
  )
}
