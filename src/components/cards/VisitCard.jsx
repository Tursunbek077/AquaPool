import { Link } from 'react-router'
import { createTiltHandlers } from '../../utils/cardEffects'
import { cn } from '../../utils/cn'
import { formatPrice } from '../../utils/formatters'
import { Button, Card } from '../common'
import { FxRing, VisitCardFx } from './PricingFx'
import { FX_BY_VISIT, VISIT_THEMES } from './pricingFxThemes'

const tilt = createTiltHandlers(8)

// Bir martalik tashrif kartasi (Narxlar sahifasi). Har bir tashrif o'z mavzusiga ega:
// ertalabki seans - quyosh, standart - suv, bolalar - konfetti, sauna - bug'.
// Kompyuterda sichqoncha, telefonda tegish yoki karta ekran markaziga kelganda (`data-active`) ishlaydi.
export default function VisitCard({ visit }) {
  const fx = FX_BY_VISIT[visit.id] ?? 'cool'
  const theme = VISIT_THEMES[fx]
  const Icon = theme.icon

  return (
    <div
      {...tilt}
      className="group relative h-full rounded-2xl transition-[translate,transform] duration-300 will-change-transform motion-safe:hover:-translate-y-2"
    >
      <FxRing ring={theme.ring} />
      <Card
        padding="sm"
        className={cn(
          'relative flex h-full flex-col overflow-hidden p-4 transition-shadow duration-300 group-hover:border-transparent sm:p-5',
          theme.shadow,
        )}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
          <VisitCardFx fx={fx} />
        </div>
        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100',
            theme.spot,
          )}
        />

        <div className="relative flex items-start justify-between gap-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-ocean-600">{visit.label}</p>
          <span
            className={cn(
              'flex size-8 shrink-0 items-center justify-center rounded-full bg-aqua-200 text-ocean-600 transition-[background-color,color,box-shadow,scale] duration-300 group-hover:scale-110',
              theme.iconBox,
            )}
          >
            <Icon className={cn('size-4', theme.iconAnim)} aria-hidden="true" />
          </span>
        </div>
        <h3 className="relative mt-2 text-base font-bold sm:text-lg">
          {visit.title}
          <span
            aria-hidden="true"
            className={cn(
              'absolute -bottom-0.5 left-0 h-0.5 w-0 rounded-full transition-[width] duration-500 ease-out group-hover:w-14',
              theme.bar,
            )}
          />
        </h3>
        <p className="relative mt-1 flex-1 text-xs leading-relaxed text-navy-500">{visit.note}</p>
        <div className="relative mt-4 flex flex-wrap items-center justify-between gap-x-2 gap-y-2 sm:flex-nowrap">
          <p
            className={cn(
              'whitespace-nowrap font-display text-base font-extrabold text-ocean-700 transition-colors duration-300 sm:text-lg',
              theme.price,
            )}
          >
            {formatPrice(visit.price)} so'm
          </p>
          <Button
            as={Link}
            to={visit.bookTo ?? '/jadval?xizmat=erkin-suzish#slotlar'}
            variant="soft"
            size="sm"
            className="relative ml-auto shrink-0 overflow-hidden whitespace-nowrap group-hover:shadow-md"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/60 to-transparent opacity-0 group-hover:motion-safe:animate-sweep"
            />
            <span className="relative">Bron qilish</span>
          </Button>
        </div>
      </Card>
    </div>
  )
}
