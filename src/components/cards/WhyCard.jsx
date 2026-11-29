import { CircleCheck } from 'lucide-react'
import { createTiltHandlers } from '../../utils/cardEffects'
import { cn } from '../../utils/cn'
import { Card } from '../common'
import { FxRing, WhyCardFx } from './PricingFx'
import { WHY_THEMES } from './pricingFxThemes'

const tilt = createTiltHandlers(7)

// "Nega bizning a'zolarimiz AquaPoolni tanlaydi?" kartasi (Narxlar sahifasi). item.fx: freeze | lab | pay.
// Kompyuterda sichqoncha, telefonda tegish yoki karta ekran markaziga kelganda (`data-active`) ishlaydi.
export default function WhyCard({ item }) {
  const { icon: Icon, title, text, note, fx } = item
  const theme = WHY_THEMES[fx] ?? WHY_THEMES.lab

  return (
    <div
      {...tilt}
      className="group relative h-full rounded-2xl transition-[translate,transform] duration-300 will-change-transform motion-safe:hover:-translate-y-2"
    >
      <FxRing ring={theme.ring} />
      <Card
        tone="soft"
        className={cn(
          'relative flex h-full flex-col overflow-hidden transition-[box-shadow,background-color] duration-300 group-hover:border-transparent group-hover:bg-white',
          theme.shadow,
        )}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
          <WhyCardFx fx={fx} />
        </div>
        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100',
            theme.spot,
          )}
        />
        <span
          className={cn(
            'relative flex size-10 items-center justify-center rounded-xl bg-white text-ocean-600 transition-[background-color,color,box-shadow,scale] duration-300 group-hover:scale-110 sm:size-11',
            theme.iconBox,
          )}
        >
          <Icon className={cn('size-5', theme.iconAnim)} aria-hidden="true" />
        </span>
        <h3 className="relative mt-3 text-base font-bold sm:mt-4 sm:text-lg">
          {title}
          <span
            aria-hidden="true"
            className={cn(
              'absolute -bottom-0.5 left-0 h-0.5 w-0 rounded-full transition-[width] duration-500 ease-out group-hover:w-16',
              theme.bar,
            )}
          />
        </h3>
        <p className="relative mt-1.5 flex-1 text-[13px] leading-snug text-navy-500 sm:mt-2 sm:text-sm sm:leading-relaxed">
          {text}
        </p>
        <p
          className={cn(
            'relative mt-3 flex items-center gap-1.5 text-xs font-bold text-ocean-700 transition-colors duration-300 sm:mt-4',
            theme.note,
          )}
        >
          <CircleCheck className="size-4 shrink-0 group-hover:motion-safe:animate-hop" aria-hidden="true" /> {note}
        </p>
      </Card>
    </div>
  )
}
