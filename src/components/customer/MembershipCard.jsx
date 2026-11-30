import { Link } from 'react-router'
import { Hourglass, ShieldCheck } from 'lucide-react'
import { useInView } from '../../hooks/useInView'
import { createTiltHandlers } from '../../utils/cardEffects'
import { longDate } from '../../utils/dates'
import { formatPrice } from '../../utils/formatters'
import { Badge, Button, Card } from '../common'
import BannerAmbient from '../home/BannerAmbient'

// Faqat --mx/--my (kursor ortidan yorug'lik) va telefonda `data-active` kerak, karta egilmaydi.
const { onPointerMove, onPointerLeave, ref: activeRef } = createTiltHandlers(0)

const WAVE_PATH = 'M0 6 Q15 0 30 6 T60 6 T90 6 T120 6 V12 H0 Z'

// Fadeup kechikishlari: bloklar ketma-ket chiqadi
const delay = (ms) => ({ animationDelay: `${ms}ms` })

// Joriy a'zolik: tarif, tugash sanasi, qolgan tashriflar. membership.state: 'active' | 'pending'.
// Faol: to'q jonli karta (suv nurlari, pufakchalar), shkala ekranga kirganda to'lib boradi.
// Kutilmoqda: sariq to'lqinli karta, soat belgisi atrofida "kutish" halqalari.
export default function MembershipCard({ membership, state, visits }) {
  const active = state === 'active'
  const percentUsed = visits.unlimited || !visits.total ? 0 : Math.min(Math.round((visits.used / visits.total) * 100), 100)
  const [viewRef, inView] = useInView()
  const reveal = (extra = '') => `${extra} ${inView ? 'motion-safe:animate-fade-up' : 'motion-safe:opacity-0'}`

  return (
    <div ref={viewRef}>
      <Card
        ref={activeRef}
        tone={active ? 'dark' : 'soft'}
        padding="none"
        onPointerMove={active ? onPointerMove : undefined}
        onPointerLeave={active ? onPointerLeave : undefined}
        className={`group group/banner relative isolate overflow-hidden p-4 transition-[box-shadow,translate] duration-300 hover:-translate-y-1 sm:p-8 ${
          active ? 'hover:shadow-[0_20px_48px_rgb(7_31_48/0.4)]' : 'hover:shadow-[0_20px_48px_rgb(245_158_11/0.25)]'
        }`}
      >
        {active ? (
          <BannerAmbient tone="navy" />
        ) : (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <span className="absolute -right-16 -top-16 size-64 rounded-full bg-amber-300/25 blur-3xl motion-safe:animate-caustic" />
            <svg
              viewBox="0 0 120 12"
              preserveAspectRatio="none"
              fill="currentColor"
              style={{ animationDuration: '8s' }}
              className="absolute bottom-0 h-10 w-[200%] text-amber-300/30 motion-safe:animate-wave"
            >
              <path d={WAVE_PATH} />
            </svg>
          </div>
        )}

        <div style={delay(0)} className={reveal('flex flex-wrap items-start justify-between gap-3')}>
          <div className="flex items-center gap-3">
            <span className="relative inline-flex motion-safe:animate-float">
              {/* Faol: tinch halqa; kutilmoqda: tarqaluvchi "kutish" halqalari */}
              <span
                aria-hidden="true"
                className={`absolute inset-0 rounded-xl motion-safe:animate-ripple ${active ? 'bg-ocean-500/40' : 'bg-amber-400/40'}`}
              />
              <span
                className={`relative flex size-11 items-center justify-center rounded-xl transition-[scale,box-shadow] duration-300 group-hover:scale-110 sm:size-12 ${
                  active
                    ? 'bg-ocean-600 text-white group-hover:shadow-[0_0_22px_rgb(34_211_238/0.55)]'
                    : 'bg-white text-amber-600 group-hover:shadow-[0_0_22px_rgb(245_158_11/0.5)]'
                }`}
              >
                {active ? (
                  <ShieldCheck className="size-5 sm:size-6" aria-hidden="true" />
                ) : (
                  <Hourglass className="size-5 group-hover:motion-safe:animate-wiggle sm:size-6" aria-hidden="true" />
                )}
              </span>
            </span>
            <div>
              <p className={`text-[11px] font-bold uppercase tracking-widest sm:text-xs ${active ? 'text-ocean-300' : 'text-ocean-600'}`}>
                Joriy a'zolik
              </p>
              <h2 className={`text-xl font-extrabold sm:text-2xl ${active ? 'text-white' : ''}`}>{membership.tariffName}</h2>
            </div>
          </div>
          <Badge variant={active ? 'ocean' : 'warning'} dot>
            {active ? 'Faol' : "To'lov tasdig'i kutilmoqda"}
          </Badge>
        </div>

        {active ? (
          <div className="mt-4 grid gap-4 sm:mt-6 sm:grid-cols-2 sm:gap-5">
            <div style={delay(120)} className={reveal()}>
              <p className="text-xs text-aqua-400">Amal qilish muddati</p>
              <p className="mt-0.5 font-display text-base font-bold sm:text-lg">
                {longDate(membership.startDate)} — {longDate(membership.endDate)}
              </p>
            </div>
            <div style={delay(240)} className={reveal()}>
              <p className="text-xs text-aqua-400">Qolgan tashriflar</p>
              {visits.unlimited ? (
                <p className="mt-0.5 font-display text-base font-bold sm:text-lg">Cheksiz tashriflar</p>
              ) : (
                <>
                  <p className="mt-0.5 font-display text-base font-bold sm:text-lg">
                    {visits.total} tadan {visits.left} ta qoldi
                  </p>
                  <div
                    role="progressbar"
                    aria-label="Sarflangan tashriflar"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={percentUsed}
                    className="mt-2 h-2 overflow-hidden rounded-full bg-navy-700"
                  >
                    {/* Shkala ekranga kirganda to'lib boradi, ustida yaltirash yuguradi */}
                    <div
                      style={{ width: inView ? `${percentUsed}%` : '0%' }}
                      className="relative h-full overflow-hidden rounded-full bg-ocean-500 transition-[width] duration-[1200ms] ease-out"
                    >
                      <span className="absolute inset-y-0 -left-1/3 w-1/3 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/50 to-transparent motion-safe:animate-sweep" />
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        ) : (
          <p style={delay(120)} className={reveal('mt-3 text-[13px] leading-snug text-navy-700 sm:mt-4 sm:text-sm sm:leading-relaxed')}>
            {membership.billing === 'yearly' ? 'Yillik' : 'Oylik'} to'lov, {formatPrice(membership.amount)} so'm.
            Administrator to'lovni tasdiqlagach a'zolik faollashadi va tashriflar limiti shu yerda ko'rinadi.
          </p>
        )}

        <div style={delay(360)} className={reveal('mt-4 sm:mt-5')}>
          <Button
            as={Link}
            to="/jadval"
            variant={active ? 'primary' : 'soft'}
            size="sm"
            className="group/btn relative overflow-hidden"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover/btn:motion-safe:animate-sweep"
            />
            <span className="relative">Mashg'ulotga yozilish</span>
          </Button>
        </div>
      </Card>
    </div>
  )
}
