import { Percent } from 'lucide-react'
import { useInView } from '../../hooks/useInView'
import { createTiltHandlers } from '../../utils/cardEffects'
import { Badge, Section } from '../common'
import BannerAmbient from './BannerAmbient'
import CallbackForm from './CallbackForm'

// Faqat --mx/--my (kursor ortidan yorug'lik) kerak, katta bannerni egmaymiz.
// `ref` (sensorli ekrandagi data-active kuzatuvchisi) olinmaydi: banner ref'i useInView uchun band.
const { onPointerMove, onPointerLeave } = createTiltHandlers(0)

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
        <BannerAmbient tone="navy" />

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
