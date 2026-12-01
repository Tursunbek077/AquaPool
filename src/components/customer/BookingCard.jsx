import { CalendarDays, Clock, Info, Sparkle, User, Users } from 'lucide-react'
import { BOOKING_STATUS_UI, PAYMENT_METHOD_LABELS } from '../../data/bookingStatuses'
import { initialCoaches } from '../../data/initialCoaches'
import { FREE_CANCEL_HOURS } from '../../data/initialSchedule'
import { canCancel } from '../../services/bookingService'
import { createTiltHandlers } from '../../utils/cardEffects'
import { cn } from '../../utils/cn'
import { longDate, weekdayName } from '../../utils/dates'
import { Badge, Button, Card } from '../common'
import BookingQrCode from '../booking/BookingQrCode'
import { BOOKING_FX, bookingFxKey } from './bookingFxThemes'

const tilt = createTiltHandlers(4)

const STARS = [
  { top: '8%', left: '88%', size: 12, delay: 0 },
  { top: '34%', left: '94%', size: 9, delay: 500 },
  { top: '76%', left: '6%', size: 10, delay: 900 },
]

// Holat bo'yicha mavzuli qatlam (ota: `absolute inset-0 overflow-hidden rounded-2xl`)
function BookingFxLayer({ fxKey, theme }) {
  if (fxKey === 'confirmed') {
    return (
      <>
        <span className="absolute inset-y-0 -left-1/3 w-1/4 skew-x-[-18deg] bg-gradient-to-r from-transparent via-emerald-300/30 to-transparent opacity-0 group-hover:motion-safe:animate-sweep" />
        {STARS.map(({ top, left, size, delay }) => (
          <Sparkle
            key={`${top}-${left}`}
            style={{ top, left, width: size, height: size, animationDelay: `${delay}ms` }}
            className={`absolute opacity-0 group-hover:motion-safe:animate-twinkle ${theme.star}`}
          />
        ))}
      </>
    )
  }
  if (fxKey === 'pending') {
    // Kutish: holat yorlig'i atrofidan sekin tarqaluvchi halqalar
    return (
      <span className="absolute left-6 top-8 sm:left-9 sm:top-10">
        {[0, 700, 1400].map((ms) => (
          <span
            key={ms}
            style={{ animationDelay: `${ms}ms`, animationDuration: '2.4s' }}
            className={`absolute -ml-4 -mt-4 size-8 rounded-full border-2 opacity-0 group-hover:motion-safe:animate-ripple ${theme.wave}`}
          />
        ))}
      </span>
    )
  }
  return null
}

function Info2({ icon: Icon, label, iconClass, children }) {
  return (
    <div className="flex items-start gap-2 text-[13px] sm:gap-2.5 sm:text-sm">
      <Icon
        className={cn('mt-0.5 size-4 shrink-0 text-ocean-600 transition-[color,scale] duration-300 group-hover:scale-110', iconClass)}
        aria-hidden="true"
      />
      <div>
        <p className="text-[11px] text-navy-500 sm:text-xs">{label}</p>
        <p className="font-semibold">{children}</p>
      </div>
    </div>
  )
}

// Bitta bron: holat, vaqt, tasdiq kodi va (mumkin bo'lsa) bekor qilish.
// upcoming=true bo'lsa bekor qilish tugmasi yoki muddat o'tgani haqida eslatma ko'rsatiladi.
// Effektlar bron holatiga qarab o'zgaradi (bookingFxThemes.js).
export default function BookingCard({ booking, upcoming = false, onCancel }) {
  const status = BOOKING_STATUS_UI[booking.status] ?? BOOKING_STATUS_UI.pending
  const coach = initialCoaches.find((item) => item.id === booking.coachId)
  const active = booking.status === 'pending' || booking.status === 'confirmed'
  const cancellable = upcoming && canCancel(booking)
  const fxKey = bookingFxKey(booking.status)
  const theme = BOOKING_FX[fxKey]

  return (
    <div
      {...tilt}
      className="group relative h-full rounded-2xl transition-[translate,transform] duration-300 will-change-transform motion-safe:hover:-translate-y-1.5"
    >
      {/* Aylanuvchi rangli chegara nuri (bekor qilingan bronda yo'q) */}
      {theme.ring && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-0.5 overflow-hidden rounded-[18px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        >
          <span
            className={`absolute left-1/2 top-1/2 aspect-square w-[220%] -translate-x-1/2 -translate-y-1/2 motion-safe:animate-orbit ${theme.ring}`}
          />
        </span>
      )}

      <Card
        padding="none"
        className={cn(
          'relative flex h-full flex-col p-4 transition-shadow duration-300 group-hover:border-transparent sm:p-6',
          theme.shadow,
        )}
      >
        {/* Sichqoncha ortidan yuruvchi yorug'lik */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${theme.spot}`}
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
          <BookingFxLayer fxKey={fxKey} theme={theme} />
        </div>

        <div className="relative flex items-center justify-between gap-3">
          <Badge variant={status.variant} dot>
            {status.label}
          </Badge>
          <span className="text-xs font-semibold text-navy-500">Bron #{booking.number}</span>
        </div>

        <h3 className="relative mt-2.5 text-base font-bold leading-snug sm:mt-3 sm:text-lg">{booking.title}</h3>

        <div className="relative mt-3 grid grid-cols-2 gap-2.5 sm:mt-4 sm:gap-3">
          <Info2 icon={CalendarDays} label="Sana" iconClass={theme.icon}>
            {weekdayName(booking.date)}, {longDate(booking.date)}
          </Info2>
          <Info2 icon={Clock} label="Vaqt" iconClass={theme.icon}>
            {booking.start} - {booking.end}
          </Info2>
          {coach && (
            <Info2 icon={User} label="Murabbiy" iconClass={theme.icon}>
              {coach.name}
            </Info2>
          )}
          <Info2 icon={Users} label="Kishilar soni" iconClass={theme.icon}>
            {booking.people} kishi
          </Info2>
        </div>

        {active && (
          <div
            className={cn(
              'relative mt-3 flex items-center justify-between gap-3 overflow-hidden rounded-xl border-2 border-dashed border-ocean-300 bg-aqua-100 px-3.5 py-2.5 transition-[border-color,background-color,color,box-shadow] duration-300 sm:mt-4 sm:px-4 sm:py-3',
              theme.code,
            )}
          >
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-widest text-navy-500 sm:text-[11px]">Tasdiq kodi</p>
              <p
                className="font-mono text-xl font-extrabold tracking-[0.2em] text-ocean-700 transition-colors duration-300 group-hover:text-current sm:text-2xl"
                aria-label={`Kod: ${booking.code.split('').join(' ')}`}
              >
                {booking.code}
              </p>
            </div>
            <BookingQrCode bookingNumber={booking.number} code={booking.code} size={64} className="p-1.5" />
          </div>
        )}

        <p className="relative mt-2.5 text-xs text-navy-500 sm:mt-3">
          To'lov usuli: {PAYMENT_METHOD_LABELS[booking.payment]}
        </p>

        {upcoming && active && (
          <div className="relative mt-3 sm:mt-4">
            {cancellable ? (
              <Button variant="soft" size="sm" fullWidth onClick={() => onCancel(booking)}>
                Bronni bekor qilish
              </Button>
            ) : (
              <p className="flex gap-2 rounded-lg bg-aqua-100 p-2.5 text-xs text-navy-700">
                <Info className="mt-0.5 size-3.5 shrink-0 text-ocean-600" aria-hidden="true" />
                Mashg'ulotga {FREE_CANCEL_HOURS} soatdan kam vaqt qoldi, bronni endi onlayn bekor qilib bo'lmaydi.
                Iltimos, markazga qo'ng'iroq qiling.
              </p>
            )}
          </div>
        )}
      </Card>
    </div>
  )
}
