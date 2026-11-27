import { Link } from 'react-router'
import { ArrowRight, CalendarDays, Flag, Gauge, Thermometer, Trophy } from 'lucide-react'
import { Badge, Button, SmartImage } from '../common'

const LIVE_STATS = [
  { icon: Thermometer, label: 'Suv harorati: 28.2°C' },
  { icon: Gauge, label: 'pH balansi: 7.2 (Ideal)' },
  { icon: Flag, label: "10 ta ochiq yo'lak" },
]

// Hero: Figma o'lchamlari. Matn ustuni 699px, rasm ustuni 493px (5:4), oralig'i 24px.
// Fon (gradient) Hero, bron paneli va raqamlar chizig'i uchun umumiy, shuning uchun u HomePage da.
export default function Hero() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-8 pt-10 sm:px-8 lg:pb-0">
      <div className="grid items-center gap-10 lg:grid-cols-[699fr_493fr] lg:gap-6">
        <div className="min-w-0">
          <Badge variant="ocean" dot className="whitespace-normal! text-left leading-snug">
            TOSHKENTDAGI ENG ZAMONAVIY SPORT MAJMUASI
          </Badge>
          <h1 className="mt-4 text-4xl font-extrabold leading-[1.2] tracking-tight sm:text-5xl lg:text-[3.5rem]">
            Sog'lom hayot va suzish zavqi bir joyda — <span className="block text-ocean-600">AquaPool markazi</span>
          </h1>
          <p className="mt-4 max-w-[604px] text-base leading-7 text-navy-500 sm:text-lg">
            Zamonaviy 50 metrlik olimpiya standartidagi basseyn, xalqaro toifadagi murabbiylar va 5 bosqichli xavfsiz
            suv tozalash tizimi bilan professional tajribani his eting.
          </p>

          <div className="mt-6 flex flex-wrap gap-4">
            <Button
              as={Link}
              to="/jadval"
              size="xl"
              leftIcon={<CalendarDays className="size-4" aria-hidden="true" />}
            >
              Mashg'ulotni bron qilish
            </Button>
            <Button
              as={Link}
              to="/xizmatlar"
              variant="soft"
              size="xl"
              rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}
            >
              Xizmatlar bilan tanishish
            </Button>
          </div>

          <ul className="mt-6 flex flex-wrap gap-3 text-xs font-medium text-navy-700">
            {LIVE_STATS.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex h-7 items-center gap-1.5 rounded-full border border-aqua-300 bg-white px-3 shadow-sm"
              >
                <Icon className="size-3.5 text-ocean-600" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <SmartImage
            src="/images/pool-hero.webp"
            alt="AquaPool olimpiya standartidagi yopiq basseyn"
            loading="eager"
            className="aspect-[5/4] rounded-2xl shadow-pop"
          />
          {/* Figma: kartochka rasmdan chapga 24px va pastga 24px chiqib turadi */}
          <div className="absolute -bottom-6 left-4 flex w-[18.25rem] max-w-[calc(100%-2rem)] items-center gap-4 rounded-2xl bg-white p-4 shadow-pop lg:-left-6">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-ocean-100 text-ocean-700">
              <Trophy className="size-5" aria-hidden="true" />
            </span>
            <p className="text-xs leading-snug text-navy-500">
              <span className="block font-display text-xl font-extrabold text-navy-900">5000+</span>
              Yillik muvaffaqiyatli darslar va sertifikatlangan bitiruvchilar
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
