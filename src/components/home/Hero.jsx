import { Link } from 'react-router'
import { ArrowRight, CalendarDays, Flag, Gauge, Thermometer, Trophy } from 'lucide-react'
import { Badge, Button, SmartImage } from '../common'

const LIVE_STATS = [
  { icon: Thermometer, label: 'Suv harorati: 28.2°C' },
  { icon: Gauge, label: 'pH balansi: 7.2 (Ideal)' },
  { icon: Flag, label: "10 ta ochiq yo'lak" },
]

// Matn bloklari birin-ketin paydo bo'ladi. Animatsiya faqat `motion-safe:` bilan, ya'ni
// foydalanuvchi "harakatni kamaytirish"ni yoqmagan bo'lsa ishlaydi.
const RISE = 'motion-safe:animate-fade-up'
const delay = (ms) => ({ animationDelay: `${ms}ms` })

// Hero: Figma o'lchamlari. Matn ustuni 699px, rasm ustuni 493px (5:4), oralig'i 24px.
// Fon (gradient) Hero, bron paneli va raqamlar chizig'i uchun umumiy, shuning uchun u HomePage da.
export default function Hero() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-8 pt-6 sm:px-8 sm:pt-10 lg:pb-0">
      <div className="grid items-center gap-10 lg:grid-cols-[699fr_493fr] lg:gap-6">
        <div className="min-w-0">
          <div className={RISE}>
            <Badge variant="ocean" dot className="whitespace-normal! text-left leading-snug">
              TOSHKENTDAGI ENG ZAMONAVIY SPORT MAJMUASI
            </Badge>
          </div>
          <h1
            className={`mt-4 text-[1.75rem] font-extrabold leading-[1.2] tracking-tight sm:text-5xl lg:text-[3.5rem] ${RISE}`}
            style={delay(100)}
          >
            Sog'lom hayot va suzish zavqi bir joyda — <span className="block text-ocean-600">AquaPool markazi</span>
          </h1>
          <p
            className={`mt-3 max-w-[604px] text-[15px] leading-6 text-navy-500 sm:mt-4 sm:text-lg sm:leading-7 ${RISE}`}
            style={delay(220)}
          >
            Zamonaviy 50 metrlik olimpiya standartidagi basseyn, xalqaro toifadagi murabbiylar va 5 bosqichli xavfsiz
            suv tozalash tizimi bilan professional tajribani his eting.
          </p>

          <div className={`mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4 ${RISE}`} style={delay(340)}>
            <Button
              as={Link}
              to="/jadval"
              size="xl"
              className="w-full sm:w-auto"
              leftIcon={<CalendarDays className="size-4" aria-hidden="true" />}
            >
              Mashg'ulotni bron qilish
            </Button>
            <Button
              as={Link}
              to="/xizmatlar"
              variant="soft"
              size="xl"
              className="w-full sm:w-auto"
              rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}
            >
              Xizmatlar bilan tanishish
            </Button>
          </div>

          {/* Telefonda belgilar bitta qatorda yonga suriladi (3 qator joy egallamasligi uchun) */}
          <ul
            className={`-mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-1 text-xs font-medium text-navy-700 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:gap-3 sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden ${RISE}`}
            style={delay(460)}
          >
            {LIVE_STATS.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-aqua-300 bg-white px-3 shadow-sm sm:h-7"
              >
                <Icon className="size-3.5 text-ocean-600" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative motion-safe:animate-hero-in" style={delay(150)}>
          {/* Rasm sekin yaqinlashadi, ustidan vaqti-vaqti bilan suv yaltirashi o'tadi */}
          <div className="relative overflow-hidden rounded-2xl shadow-pop">
            <SmartImage
              src="/images/hero-swimmer.jpg"
              alt="Suv ostida erkin uslubda suzayotgan suzuvchi"
              loading="eager"
              className="aspect-[5/4]"
              imgClassName="object-[center_62%] motion-safe:animate-ken-burns"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/35 via-transparent to-transparent"
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute inset-y-0 -left-1/3 w-1/4 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/30 to-transparent motion-safe:animate-shine" />
            </div>
          </div>

          {/* Figma: kartochka rasmdan chapga 24px va pastga 24px chiqib turadi */}
          <div
            className={`absolute -bottom-6 left-4 w-[16rem] max-w-[calc(100%-2rem)] sm:w-[18.25rem] lg:-left-6 ${RISE}`}
            style={delay(700)}
          >
            <div className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-pop motion-safe:animate-float sm:gap-4 sm:p-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-ocean-100 text-ocean-700 sm:size-12">
                <Trophy className="size-5" aria-hidden="true" />
              </span>
              <p className="text-xs leading-snug text-navy-500">
                <span className="block font-display text-lg font-extrabold text-navy-900 sm:text-xl">5000+</span>
                Yillik muvaffaqiyatli darslar va sertifikatlangan bitiruvchilar
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
