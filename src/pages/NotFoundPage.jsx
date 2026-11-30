import { Link } from 'react-router'
import { ArrowRight, CalendarDays, LifeBuoy } from 'lucide-react'
import { Button, Section } from '../components/common'
import BannerAmbient from '../components/home/BannerAmbient'
import { useInView } from '../hooks/useInView'
import { createTiltHandlers } from '../utils/cardEffects'

// Faqat --mx/--my (kursor ortidan yorug'lik) kerak, banner egilmaydi.
const { onPointerMove, onPointerLeave } = createTiltHandlers(0)

// Fadeup kechikishlari: matn bloklari ketma-ket chiqadi
const delay = (ms) => ({ animationDelay: `${ms}ms` })

// 404: raqamlar suvda tebranib turadi, "0" o'rnida qutqaruv halqasi sekin aylanadi.
export default function NotFoundPage() {
  const [ref, inView] = useInView()
  const reveal = (extra = '') => `${extra} ${inView ? 'motion-safe:animate-fade-up' : 'motion-safe:opacity-0'}`

  return (
    <Section tone="aqua" className="py-6 sm:py-16">
      <div
        ref={ref}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className="group/banner relative isolate overflow-hidden rounded-3xl bg-ocean-600 px-4 py-10 text-center text-white sm:px-10 sm:py-20"
      >
        <BannerAmbient tone="ocean" />

        <div aria-hidden="true" className="flex items-center justify-center gap-1 font-display text-7xl font-extrabold leading-none sm:gap-3 sm:text-9xl">
          <span className="motion-safe:animate-float">4</span>
          <span style={delay(700)} className="motion-safe:animate-float">
            <span className="group/buoy relative inline-flex">
              <span className="absolute inset-0 rounded-full bg-white/25 motion-safe:animate-ripple" />
              <LifeBuoy
                className="relative size-[4.25rem] text-amber-300 drop-shadow-[0_0_18px_rgb(251_191_36/0.55)] motion-safe:animate-orbit sm:size-28"
                strokeWidth={2.2}
                style={{ animationDuration: '14s' }}
              />
            </span>
          </span>
          <span style={delay(1400)} className="motion-safe:animate-float">
            4
          </span>
        </div>
        <p className="sr-only">404</p>

        <h1 style={delay(100)} className={reveal('mt-4 text-2xl font-extrabold tracking-tight text-white sm:mt-6 sm:text-4xl')}>
          Sahifa topilmadi
        </h1>
        <p style={delay(220)} className={reveal('mx-auto mt-2 max-w-md text-[13px] leading-snug text-white/85 sm:text-sm sm:leading-relaxed')}>
          Siz izlagan sahifa mavjud emas yoki ko'chirilgan. Xavotir olmang, quyidagi havolalar orqali yo'lingizni topasiz.
        </p>

        <div style={delay(340)} className={reveal('mt-5 flex flex-col items-center justify-center gap-2.5 sm:mt-7 sm:flex-row sm:gap-3')}>
          <Button
            as={Link}
            to="/"
            size="lg"
            variant="dark"
            className="group/btn relative overflow-hidden"
            rightIcon={<ArrowRight className="size-4 transition-transform duration-300 group-hover/btn:translate-x-1" />}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 group-hover/btn:motion-safe:animate-sweep"
            />
            <span className="relative">Bosh sahifaga qaytish</span>
          </Button>
          <Button
            as={Link}
            to="/jadval"
            size="lg"
            variant="soft"
            leftIcon={<CalendarDays className="size-4 transition-transform duration-300 group-hover/cal:scale-110" />}
            className="group/cal"
          >
            Jadvalni ko'rish
          </Button>
        </div>
      </div>
    </Section>
  )
}
