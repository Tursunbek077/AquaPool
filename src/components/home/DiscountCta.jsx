import { Percent } from 'lucide-react'
import { useInView } from '../../hooks/useInView'
import { createTiltHandlers } from '../../utils/cardEffects'
import { Badge, Section } from '../common'
import CallbackForm from './CallbackForm'

// Faqat --mx/--my (kursor ortidan yorug'lik) kerak, katta bannerni egmaymiz.
// `ref` (sensorli ekrandagi data-active kuzatuvchisi) olinmaydi: banner ref'i useInView uchun band.
const { onPointerMove, onPointerLeave } = createTiltHandlers(0)

const WAVE_PATH = 'M0 6 Q15 0 30 6 T60 6 T90 6 T120 6 V12 H0 Z'

const BUBBLES = [
  { left: '6%', size: 10, dx: 8, delay: 0, duration: 7 },
  { left: '18%', size: 16, dx: -10, delay: 2.2, duration: 9 },
  { left: '34%', size: 8, dx: 6, delay: 4.1, duration: 6.5 },
  { left: '52%', size: 14, dx: -8, delay: 1.1, duration: 8.5 },
  { left: '68%', size: 10, dx: 10, delay: 3.3, duration: 7.5 },
  { left: '82%', size: 18, dx: -6, delay: 0.6, duration: 10 },
  { left: '94%', size: 12, dx: 8, delay: 5, duration: 8 },
]

// Fadeup kechikishlari: matn bloklari ketma-ket chiqadi
const delay = (ms) => ({ animationDelay: `${ms}ms` })

export default function DiscountCta() {
  // Banner ekranga kirganda matn va forma ketma-ket chiqadi (harakatni kamaytirish yoqilgan bo'lsa yo'q)
  const [bannerRef, inView] = useInView()
  const reveal = (extra = '') => `${extra} ${inView ? 'motion-safe:animate-fade-up' : 'motion-safe:opacity-0'}`

  return (
    <Section tone="white" compact>
      <div
        ref={bannerRef}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className="group/banner relative isolate grid gap-8 overflow-hidden rounded-3xl bg-navy-900 p-5 text-white sm:p-10 lg:grid-cols-[1.3fr_1fr] lg:items-center"
      >
        {/* Fon: suv ostidagi nur, pufakchalar, to'lqin, yaltirash va kursor ortidan yorug'lik */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <span className="absolute -left-24 -top-24 size-80 rounded-full bg-ocean-600/35 blur-3xl motion-safe:animate-caustic" />
          <span
            style={{ animationDelay: '2s', animationDirection: 'reverse' }}
            className="absolute -bottom-28 right-10 size-72 rounded-full bg-cyan-400/20 blur-3xl motion-safe:animate-caustic"
          />
          <span className="absolute inset-0 opacity-0 transition-opacity duration-500 [background-image:radial-gradient(360px_circle_at_var(--mx,50%)_var(--my,50%),rgb(34_211_238/0.14),transparent_70%)] group-hover/banner:opacity-100" />
          {BUBBLES.map(({ left, size, dx, delay: d, duration }) => (
            <span
              key={left}
              style={{ left, width: size, height: size, '--dx': `${dx}px`, animationDelay: `${d}s`, animationDuration: `${duration}s` }}
              className="absolute -bottom-4 rounded-full border border-cyan-300/50 bg-white/10 opacity-0 motion-safe:animate-bubble"
            />
          ))}
          <span className="absolute inset-y-0 -left-1/3 w-1/5 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/[0.06] to-transparent motion-safe:animate-shine" />
          <svg
            viewBox="0 0 120 12"
            preserveAspectRatio="none"
            fill="currentColor"
            style={{ animationDuration: '9s' }}
            className="absolute bottom-0 h-12 w-[200%] text-ocean-600/20 motion-safe:animate-wave"
          >
            <path d={WAVE_PATH} />
          </svg>
        </div>

        <div>
          <div style={delay(0)} className={reveal()}>
            <Badge variant="ocean">
              <span aria-hidden="true" className="relative mr-1.5 inline-flex size-2">
                <span className="absolute inset-0 rounded-full bg-ocean-600 motion-safe:animate-ripple" />
                <span className="relative size-2 rounded-full bg-ocean-600" />
              </span>
              Maxsus chegirma
            </Badge>
          </div>
          <h2
            style={delay(120)}
            className={reveal('mt-3 text-2xl font-extrabold leading-tight text-white sm:mt-4 sm:text-4xl')}
          >
            Bugun birinchi mashg'ulotga yoziling va{' '}
            <span className="bg-gradient-to-r from-cyan-300 via-white to-cyan-300 bg-[length:200%_100%] bg-clip-text text-transparent motion-safe:animate-shimmer">
              10% chegirmaga
            </span>{' '}
            ega bo'ling!
          </h2>
          <p style={delay(240)} className={reveal('mt-3 max-w-xl text-sm leading-relaxed text-aqua-400')}>
            Raqamingizni qoldiring, administratorimiz 10 daqiqa ichida qo'ng'iroq qilib, o'zingizga qulay vaqtni
            belgilab beradi.
          </p>
        </div>

        <div style={delay(360)} className={reveal('group/form relative')}>
          {/* Maydonga fokus berilganda yoki ustiga kelinganda aylanuvchi nur chegarasi */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-0.5 overflow-hidden rounded-[18px] opacity-0 transition-opacity duration-300 group-focus-within/form:opacity-100 group-hover/form:opacity-100"
          >
            <span className="absolute left-1/2 top-1/2 aspect-square w-[220%] -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(from_0deg,transparent_0%,rgb(34_211_238)_22%,rgb(251_191_36)_38%,transparent_55%)] motion-safe:animate-orbit" />
          </span>
          <div className="relative rounded-2xl bg-navy-800 p-5">
            <CallbackForm
              fx
              source="bosh-sahifa-chegirma"
              buttonLabel="10% chegirma bilan yozilish"
              note="Operatorimiz 10 daqiqa ichida siz bilan bog'lanadi."
            />
          </div>
          {/* Suzib yuruvchi chegirma nishoni */}
          <span aria-hidden="true" className="absolute -right-3 -top-4 motion-safe:animate-float">
            <span className="grid size-14 -rotate-12 place-items-center rounded-full bg-gradient-to-br from-amber-300 to-orange-500 text-navy-900 shadow-[0_0_24px_6px_rgb(251_146_60/0.45)]">
              <span className="flex items-center text-base font-extrabold leading-none">
                -10
                <Percent className="size-3.5" strokeWidth={3} />
              </span>
            </span>
          </span>
        </div>
      </div>
    </Section>
  )
}
