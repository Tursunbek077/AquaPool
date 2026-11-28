import { Link } from 'react-router'
import { ArrowRight, Sparkle } from 'lucide-react'
import { createTiltHandlers } from '../../utils/cardEffects'
import { cn } from '../../utils/cn'
import { formatPrice } from '../../utils/formatters'
import { Button, Card, SmartImage } from '../common'

// Rasm ustidagi yorliq ranglari (Figma: oq, to'q va havorang).
const BADGE_TONES = {
  white: 'bg-white/95 text-navy-900',
  dark: 'bg-navy-800/80 text-white backdrop-blur',
  soft: 'bg-aqua-200 text-ocean-700',
}

// Har bir xizmatning hover effekti o'z mavzusiga mos (preview.fx).
// Hamma kartaga umumiy: 3D egilish, aylanuvchi rangli chegara, sichqoncha bilan siljuvchi rasm (parallaks),
// yaltiroq nur, kursor ortidan yuruvchi yorug'lik.
//  wave    - Erkin suzish: to'lqinli suv, suv ostidagi yorug' dog'lar, yaltirash
//  bubbles - Bolalar akademiyasi: pufakchalar, tushuvchi konfetti, yulduzchalar, silkinuvchi yorliq
//  focus   - Individual darslar: kursor atrofida fokus, nishon chiziqlari, kamera ramkasi
//  pulse   - Ayollar akvaaerobikasi: ritmik urish, tarqaluvchi halqalar, ekvalayzer
// Hammasi `motion-safe:` bilan: "harakatni kamaytirish" yoqilganda faqat rang va zoom qoladi.
const THEMES = {
  wave: {
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(8_126_139)_22%,rgb(103_232_249)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_18px_44px_rgb(8_126_139/0.35)]',
    spot: 'bg-[radial-gradient(280px_circle_at_var(--mx,50%)_var(--my,50%),rgb(8_126_139/0.16),transparent_70%)]',
    bar: 'bg-ocean-600',
    accent: 'group-hover:text-ocean-600',
  },
  bubbles: {
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(251_191_36)_22%,rgb(244_114_182)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_18px_44px_rgb(245_158_11/0.35)]',
    spot: 'bg-[radial-gradient(280px_circle_at_var(--mx,50%)_var(--my,50%),rgb(251_191_36/0.22),transparent_70%)]',
    bar: 'bg-warning-600',
    accent: 'group-hover:text-warning-600',
  },
  focus: {
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(7_31_48)_22%,rgb(148_163_184)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_18px_44px_rgb(7_31_48/0.4)]',
    spot: 'bg-[radial-gradient(280px_circle_at_var(--mx,50%)_var(--my,50%),rgb(7_31_48/0.1),transparent_70%)]',
    bar: 'bg-navy-900',
    accent: 'group-hover:text-navy-900',
  },
  pulse: {
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(224_85_154)_22%,rgb(167_139_250)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_18px_44px_rgb(224_85_154/0.35)]',
    spot: 'bg-[radial-gradient(280px_circle_at_var(--mx,50%)_var(--my,50%),rgb(236_72_153/0.16),transparent_70%)]',
    bar: 'bg-[#e0559a]',
    accent: 'group-hover:text-[#c2417f]',
  },
}

// Rasm: hoverda kattalashadi va kursorga qarama-qarshi siljiydi (parallaks); --rx/--ry -1..1
const IMG_BASE =
  'transition-transform duration-500 ease-out [translate:calc(var(--rx,0)*-14px)_calc(var(--ry,0)*-10px)]'
const IMG_ZOOM = {
  wave: 'group-hover:scale-[1.18]',
  bubbles: 'group-hover:scale-[1.18]',
  focus: 'group-hover:scale-[1.22]',
  pulse: 'group-hover:scale-[1.16] group-hover:motion-safe:animate-beat',
}

const BUBBLES = [
  { left: '12%', size: 9, dx: 10, delay: 0 },
  { left: '34%', size: 6, dx: -12, delay: 600 },
  { left: '56%', size: 11, dx: 8, delay: 250 },
  { left: '78%', size: 7, dx: -8, delay: 900 },
  { left: '92%', size: 6, dx: -6, delay: 1200 },
]

// Konfetti (chap %, rang, yon og'ish px, kechikish ms)
const CONFETTI = [
  { left: '8%', color: '#f472b6', dx: 14, delay: 0 },
  { left: '19%', color: '#fbbf24', dx: -10, delay: 500 },
  { left: '30%', color: '#38bdf8', dx: 12, delay: 1100 },
  { left: '41%', color: '#34d399', dx: -14, delay: 250 },
  { left: '52%', color: '#f472b6', dx: 10, delay: 800 },
  { left: '63%', color: '#fbbf24', dx: -12, delay: 1400 },
  { left: '74%', color: '#38bdf8', dx: 16, delay: 350 },
  { left: '85%', color: '#34d399', dx: -10, delay: 950 },
  { left: '95%', color: '#f472b6', dx: 8, delay: 1700 },
]

const KID_STARS = [
  { top: '16%', left: '80%', px: 16, py: -20, delay: 0, size: 16 },
  { top: '42%', left: '90%', px: 22, py: 4, delay: 500, size: 12 },
  { top: '24%', left: '16%', px: -20, py: -14, delay: 900, size: 14 },
]

const FOCUS_CORNERS = [
  'left-3 top-3 border-l-2 border-t-2 rounded-tl-md',
  'right-3 top-3 border-r-2 border-t-2 rounded-tr-md',
  'bottom-3 left-3 border-b-2 border-l-2 rounded-bl-md',
  'bottom-3 right-3 border-b-2 border-r-2 rounded-br-md',
]

const EQ_BARS = [
  { duration: 700, delay: 0 },
  { duration: 1000, delay: 150 },
  { duration: 800, delay: 300 },
  { duration: 1100, delay: 100 },
  { duration: 750, delay: 400 },
  { duration: 950, delay: 250 },
]

// Rasm ustidagi mavzuli qatlamlar (rasm chegarasidan chiqmaydi)
function ImageFx({ fx }) {
  if (fx === 'wave') {
    return (
      <>
        {/* Suv ostidagi yorug' dog'lar */}
        <span
          aria-hidden="true"
          className="absolute -left-10 top-2 size-36 rounded-full bg-cyan-200/50 opacity-0 blur-2xl group-hover:motion-safe:animate-caustic"
        />
        <span
          aria-hidden="true"
          style={{ animationDelay: '1600ms', animationDirection: 'reverse' }}
          className="absolute -right-8 bottom-6 size-32 rounded-full bg-white/40 opacity-0 blur-2xl group-hover:motion-safe:animate-caustic"
        />
        {/* Ikki qavat to'lqin: rasm pastidan oq kartaga "suv urilib turgandek" */}
        <span className="absolute inset-x-0 bottom-0 h-9 overflow-hidden opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <svg
            viewBox="0 0 120 12"
            preserveAspectRatio="none"
            fill="currentColor"
            style={{ animationDirection: 'reverse', animationDuration: '4.5s' }}
            className="absolute bottom-0 h-9 w-[200%] text-white/45 motion-safe:animate-wave"
          >
            <path d="M0 6 Q15 0 30 6 T60 6 T90 6 T120 6 V12 H0 Z" />
          </svg>
          <svg
            viewBox="0 0 120 12"
            preserveAspectRatio="none"
            fill="currentColor"
            className="absolute bottom-0 h-7 w-[200%] text-white motion-safe:animate-wave"
          >
            <path d="M0 6 Q15 0 30 6 T60 6 T90 6 T120 6 V12 H0 Z" />
          </svg>
        </span>
        <span className="absolute inset-y-0 -left-1/3 w-1/4 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/45 to-transparent opacity-0 group-hover:motion-safe:animate-sweep" />
      </>
    )
  }

  if (fx === 'bubbles') {
    return (
      <>
        {BUBBLES.map(({ left, size, dx, delay }) => (
          <span
            key={left}
            style={{ left, width: size, height: size, '--dx': `${dx}px`, animationDelay: `${delay}ms` }}
            className="absolute -bottom-3 rounded-full border border-white/80 bg-white/30 opacity-0 group-hover:motion-safe:animate-bubble"
          />
        ))}
        {/* Tushayotgan konfetti */}
        {CONFETTI.map(({ left, color, dx, delay }) => (
          <span
            key={left}
            style={{ left, backgroundColor: color, '--dx': `${dx}px`, animationDelay: `${delay}ms` }}
            className="absolute top-0 h-2 w-1.5 rounded-[1px] opacity-0 group-hover:motion-safe:animate-confetti"
          />
        ))}
        {KID_STARS.map(({ top, left, px, py, delay, size }) => (
          <Sparkle
            key={left}
            style={{ top, left, width: size, height: size, '--px': `${px}px`, '--py': `${py}px`, animationDelay: `${delay}ms` }}
            className="absolute fill-warning-600 text-warning-600 opacity-0 group-hover:motion-safe:animate-pop"
          />
        ))}
      </>
    )
  }

  if (fx === 'focus') {
    return (
      <>
        {/* Kursor atrofi ravshan, qolgani qorayadi: "fokus" */}
        <span className="absolute inset-0 bg-[radial-gradient(170px_circle_at_var(--mx,50%)_var(--my,50%),transparent_30%,rgb(7_31_48/0.6)_100%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        {/* Nishon chiziqlari va halqa kursorni kuzatadi */}
        <span className="absolute inset-y-0 w-px bg-white/50 opacity-0 transition-opacity duration-300 [left:var(--mx,50%)] group-hover:opacity-100" />
        <span className="absolute inset-x-0 h-px bg-white/50 opacity-0 transition-opacity duration-300 [top:var(--my,50%)] group-hover:opacity-100" />
        <span className="absolute -ml-6 -mt-6 size-12 rounded-full border-2 border-white/90 opacity-0 transition-opacity duration-300 [left:var(--mx,50%)] [top:var(--my,50%)] group-hover:opacity-100" />
        {/* Kamera ramkasi burchaklari */}
        {FOCUS_CORNERS.map((pos) => (
          <span
            key={pos}
            className={`absolute size-5 scale-150 border-white opacity-0 transition-[opacity,scale] duration-500 ease-out group-hover:scale-100 group-hover:opacity-90 ${pos}`}
          />
        ))}
      </>
    )
  }

  return (
    <>
      <span className="absolute inset-0 bg-gradient-to-t from-[#e0559a]/30 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      {/* Markazdan tarqaluvchi halqalar (ritm) */}
      {[0, 500, 1000].map((ms) => (
        <span
          key={ms}
          style={{ animationDelay: `${ms}ms` }}
          className="absolute left-1/2 top-1/2 -ml-14 -mt-14 size-28 rounded-full border-2 border-white/90 opacity-0 group-hover:motion-safe:animate-ripple"
        />
      ))}
      {/* Ekvalayzer ustunlari */}
      <span className="absolute bottom-3 right-3 flex h-8 items-end gap-1 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        {EQ_BARS.map(({ duration, delay }, i) => (
          <span
            key={i}
            style={{ animationDuration: `${duration}ms`, animationDelay: `${delay}ms` }}
            className="h-full w-1 origin-bottom rounded-full bg-white/90 group-hover:motion-safe:animate-eq"
          />
        ))}
      </span>
    </>
  )
}

const tilt = createTiltHandlers(10)

// Bosh sahifadagi xizmat kartasi (Figma): rasm, sarlavha, tavsif, 2 ta belgi, narx va tugma.
// `preview`: kartaga xos matnlar (sarlavha, tavsif, belgilar). Narx esa xizmat ma'lumotidan olinadi.
export default function ServicePreviewCard({ service, preview }) {
  const { badge, badgeTone = 'white', title, description, meta, priceLabel, action, fx = 'wave' } = preview
  const theme = THEMES[fx]
  const arrow = (
    <ArrowRight
      className="-ml-1.5 size-3.5 w-0 opacity-0 transition-all duration-300 group-hover:ml-0 group-hover:w-3.5 group-hover:opacity-100"
      aria-hidden="true"
    />
  )

  return (
    // Tashqi o'ram: egilish va ko'tarilish shu yerda, ichida aylanuvchi chegara va karta
    <div
      {...tilt}
      className="group relative rounded-2xl transition-[translate,transform] duration-300 will-change-transform motion-safe:hover:-translate-y-2"
    >
      {/* Aylanuvchi rangli chegara nuri */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-0.5 overflow-hidden rounded-[18px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      >
        <span
          className={cn(
            'absolute left-1/2 top-1/2 aspect-square w-[220%] -translate-x-1/2 -translate-y-1/2 motion-safe:animate-orbit',
            theme.ring,
          )}
        />
      </span>

      <Card
        padding="none"
        className={cn(
          'relative flex h-full flex-col overflow-hidden transition-shadow duration-300 group-hover:border-transparent',
          theme.shadow,
        )}
      >
        <div className="relative">
          <SmartImage
            src={`/images/facilities/${service.id}.jpg`}
            alt={title}
            className="h-32 sm:h-48"
            imgClassName={cn(IMG_BASE, IMG_ZOOM[fx])}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/45 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <ImageFx fx={fx} />
          </div>
          {/* Yaltiroq nur: kursor bilan siljiydi */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 [background-position:calc(50%_+_var(--rx,0)*55%)_0] [background-size:260%_100%] [background-image:linear-gradient(115deg,transparent_38%,rgb(255_255_255/0.4)_50%,transparent_62%)] group-hover:opacity-100"
          />
          <span
            className={cn(
              'absolute left-3 top-3 origin-center rounded-full px-3 py-1 text-xs font-semibold shadow-sm transition-shadow duration-300 group-hover:shadow-md',
              fx === 'bubbles' && 'group-hover:motion-safe:animate-wiggle',
              BADGE_TONES[badgeTone],
            )}
          >
            {badge}
          </span>
        </div>

        {/* Sichqoncha ortidan yuruvchi yorug'lik */}
        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100',
            theme.spot,
          )}
        />

        <div className="relative flex flex-1 flex-col p-3.5 sm:p-4">
          <h3 className="relative text-base font-bold leading-6 sm:text-xl sm:leading-7">
            {title}
            <span
              aria-hidden="true"
              className={cn(
                'absolute -bottom-0.5 left-0 h-0.5 w-0 rounded-full transition-[width] duration-500 ease-out group-hover:w-16',
                theme.bar,
              )}
            />
          </h3>
          <p className="mt-1.5 text-[13px] leading-[18px] text-navy-500 sm:mt-2 sm:text-sm sm:leading-5">{description}</p>

          <ul className="mt-2.5 flex items-center justify-between gap-2 border-t border-aqua-300 pt-2.5 text-[11px] font-semibold text-navy-700 sm:mt-3 sm:pt-3 sm:text-xs">
            {meta.map(({ icon: Icon, text }, i) => (
              <li key={text} className="flex items-center gap-1.5">
                <Icon
                  style={{ animationDelay: `${i * 150}ms` }}
                  className={cn(
                    'size-3 text-navy-500 transition-colors duration-300 group-hover:motion-safe:animate-hop sm:size-3.5',
                    theme.accent,
                  )}
                  aria-hidden="true"
                />
                {text}
              </li>
            ))}
          </ul>

          <div className="mt-auto flex items-end justify-between gap-2 pt-3 sm:gap-3 sm:pt-4">
            <p>
              <span className="block text-[11px] text-navy-500 sm:text-xs">{priceLabel}</span>
              <span className="block origin-left whitespace-nowrap font-display text-base font-extrabold text-ocean-700 transition-transform duration-300 group-hover:scale-110 sm:text-xl">
                {formatPrice(service.price)} {service.priceNote}
              </span>
            </p>
            {action === 'book' ? (
              <Button
                as={Link}
                to={`/jadval?xizmat=${service.id}`}
                size="xs"
                className="shrink-0 whitespace-nowrap group-hover:shadow-[0_6px_16px_rgb(8_126_139/0.45)]"
                rightIcon={arrow}
              >
                Bron qilish
              </Button>
            ) : (
              <Button
                as={Link}
                to="/aloqa"
                variant="soft"
                size="xs"
                className="shrink-0 whitespace-nowrap"
                rightIcon={arrow}
              >
                Batafsil
              </Button>
            )}
          </div>
        </div>
      </Card>
    </div>
  )
}
