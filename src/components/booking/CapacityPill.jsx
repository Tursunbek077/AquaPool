import { cn } from '../../utils/cn'

const TEXT_COLORS = {
  available: 'text-ocean-700',
  low: 'text-warning-600',
  full: 'text-danger-600',
}

const BAR_COLORS = {
  available: 'bg-ocean-600',
  low: 'bg-warning-600',
  full: 'bg-danger-600',
}

// Slot bandligi: yozuv va rangli chiziq. state: available | low | full (utils/capacity.js)
// reveal: false bo'lsa chiziq bo'sh turadi, true bo'lganda to'lib chiqadi (karta ekranga kirganda). "Shoshiling" holatida
// yozuv yonida urib turuvchi nuqta; ota karta `group` bo'lsa hoverda chiziq ustidan yaltirash o'tadi.
export default function CapacityPill({ capacity, reveal = true }) {
  const { spotsLeft, total, percent, state } = capacity

  const label =
    state === 'full'
      ? "0 ta bo'sh joy (100% to'la)"
      : `${spotsLeft} / ${total} ta bo'sh joy qoldi${state === 'low' ? ' (Shoshiling)' : ''}`

  return (
    <div>
      <div className="flex items-center justify-between gap-2 text-[11px] sm:text-xs">
        <span className="font-semibold text-navy-700">Bandlik holati</span>
        <span className={cn('flex items-center gap-1.5 font-bold', TEXT_COLORS[state])}>
          {state === 'low' && (
            <span aria-hidden="true" className="relative inline-flex size-2 shrink-0">
              <span className="absolute inset-0 rounded-full bg-warning-600 motion-safe:animate-ripple" />
              <span className="relative size-2 rounded-full bg-warning-600" />
            </span>
          )}
          {label}
        </span>
      </div>
      <div
        role="progressbar"
        aria-label="Bandlik"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        className="relative mt-1.5 h-2 overflow-hidden rounded-full bg-aqua-300"
      >
        <div
          className={cn('h-full rounded-full transition-[width] duration-1000 ease-out', BAR_COLORS[state])}
          style={{ width: `${reveal ? percent : 0}%` }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/70 to-transparent opacity-0 group-hover:motion-safe:animate-sweep"
        />
      </div>
    </div>
  )
}
