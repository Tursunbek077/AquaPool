import { ArrowRight, Clock, Lock } from 'lucide-react'
import { GENDER_OPTIONS } from '../../data/initialSchedule'
import { useInView } from '../../hooks/useInView'
import { createTiltHandlers } from '../../utils/cardEffects'
import { cn } from '../../utils/cn'
import { Badge, Button, Card, SmartImage } from '../common'
import CapacityPill from './CapacityPill'
import { SlotCardFx, SlotRing } from './SlotFx'
import { SLOT_THEMES } from './slotFxThemes'

const tilt = createTiltHandlers(7)

// Bo'sh joyi bor slotda hover/tegish effektlari (jinsga mos mavzu); to'lgan va o'tib ketgan slotlar sokin qoladi.
// Kompyuterda sichqoncha, telefonda tegish yoki karta ekran markaziga kelganda (`data-active`) ishlaydi.
function SlotCard({ slot, onBook, index }) {
  const [viewRef, inView] = useInView({ threshold: 0.1 })
  const full = slot.state === 'full'
  const unavailable = full || slot.isPast
  const gender = GENDER_OPTIONS[slot.gender]
  const theme = SLOT_THEMES[slot.gender] ?? SLOT_THEMES.mixed

  const card = (
    <Card
      padding="none"
      className={cn(
        'relative flex h-full flex-col overflow-hidden p-4 transition-shadow duration-300 sm:p-5',
        unavailable ? 'bg-white/70' : `group-hover:border-transparent ${theme.shadow}`,
      )}
    >
      {!unavailable && (
        <>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
            <SlotCardFx gender={slot.gender} />
          </div>
          <span
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100',
              theme.spot,
            )}
          />
        </>
      )}

      <div className="relative flex items-center justify-between gap-2">
        <span
          className={cn(
            'inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold transition-[background-color,color,scale] duration-300',
            unavailable ? 'bg-aqua-200 text-navy-500' : cn('bg-aqua-300 text-navy-900 group-hover:scale-105', theme.chip),
          )}
        >
          <Clock className={cn('size-3.5', !unavailable && 'group-hover:motion-safe:animate-wiggle')} aria-hidden="true" />
          {slot.start} - {slot.end}
        </span>
        {full ? (
          <Badge variant="danger" size="sm">
            Joy to'lgan
          </Badge>
        ) : (
          <Badge variant={slot.gender === 'mixed' ? 'neutral' : 'ocean'} size="sm">
            {gender.label}
          </Badge>
        )}
      </div>

      <h3 className={cn('relative mt-3 text-base font-bold leading-snug sm:mt-4 sm:text-lg', unavailable && 'text-navy-500')}>
        {slot.title}
        {!unavailable && (
          <span
            aria-hidden="true"
            className={cn(
              'absolute -bottom-0.5 left-0 h-0.5 w-0 rounded-full transition-[width] duration-500 ease-out group-hover:w-16',
              theme.bar,
            )}
          />
        )}
      </h3>
      <p className="relative mt-0.5 text-xs font-semibold text-ocean-700">
        {slot.lane}
        {full && ` · ${gender.label}`}
      </p>
      <p className="relative mt-2 hidden text-sm leading-relaxed text-navy-500 sm:block">{slot.description}</p>

      {slot.coach && (
        <div
          className={cn(
            'relative mt-3 flex items-center gap-3 rounded-xl bg-aqua-100 p-2 transition-colors duration-300 sm:mt-4 sm:p-2.5',
            !unavailable && 'group-hover:bg-aqua-200/70',
          )}
        >
          <span className="relative shrink-0">
            {!unavailable && (
              <span
                aria-hidden="true"
                className={cn(
                  'absolute inset-0 rounded-full border-2 opacity-0 group-hover:motion-safe:animate-ripple',
                  theme.halo,
                )}
              />
            )}
            <SmartImage src={slot.coach.image} alt="" className="relative size-9 rounded-full sm:size-10" />
          </span>
          <p className="min-w-0 text-sm">
            <span className="block truncate font-bold">{slot.coach.name}</span>
            <span className="block truncate text-xs text-navy-500">{slot.coach.title}</span>
          </p>
        </div>
      )}

      <div className="relative mt-3 sm:mt-4">
        <CapacityPill capacity={slot} reveal={inView} />
      </div>

      <div className="relative mt-auto pt-3 sm:pt-4">
        {full ? (
          <Button disabled variant="soft" fullWidth leftIcon={<Lock className="size-4" />}>
            Bo'sh joy qolmagan
          </Button>
        ) : slot.isPast ? (
          <Button disabled variant="soft" fullWidth>
            Vaqt o'tib ketgan
          </Button>
        ) : (
          <Button
            fullWidth
            onClick={() => onBook(slot)}
            className={cn('relative overflow-hidden', theme.btn)}
            rightIcon={
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            }
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/45 to-transparent opacity-0 group-hover:motion-safe:animate-sweep"
            />
            <span className="relative">Bron qilish</span>
          </Button>
        )}
      </div>
    </Card>
  )

  return (
    <div
      ref={viewRef}
      style={{ animationDelay: `${Math.min(index, 5) * 70}ms` }}
      className={inView ? 'motion-safe:animate-fade-up' : 'motion-safe:opacity-0'}
    >
      {unavailable ? (
        <div className="h-full">{card}</div>
      ) : (
        <div
          {...tilt}
          className="group relative h-full rounded-2xl transition-[translate,transform] duration-300 will-change-transform motion-safe:hover:-translate-y-2"
        >
          <SlotRing gender={slot.gender} />
          {card}
        </div>
      )}
    </div>
  )
}

// Tanlangan kun slotlari. onBook(slot) bron oynasini ochadi.
export default function TimeSlotGrid({ slots, onBook }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
      {slots.map((slot, index) => (
        <SlotCard key={slot.slotId} slot={slot} onBook={onBook} index={index} />
      ))}
    </div>
  )
}
