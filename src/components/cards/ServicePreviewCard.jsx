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

// Har bir xizmatning hover effekti o'z mavzusiga mos (preview.fx):
//  wave    - Erkin suzish: rasm pastida suv to'lqini chayqaladi, yorug'lik o'tadi
//  bubbles - Bolalar akademiyasi: pufakchalar va yulduzchalar, yorliq silkinadi
//  focus   - Individual darslar: kursor atrofida "fokus" (qolgan joy qorayadi), ramka
//  pulse   - Ayollar akvaaerobikasi: rasm ritm bilan "urib" turadi, halqalar tarqaladi
// Hammasi `motion-safe:` bilan: "harakatni kamaytirish" yoqilganda faqat rang va zoom qoladi.
const THEMES = {
  wave: {
    card: 'hover:border-ocean-300',
    spot: 'bg-[radial-gradient(280px_circle_at_var(--mx,50%)_var(--my,50%),rgb(8_126_139/0.14),transparent_70%)]',
    bar: 'bg-ocean-600',
    accent: 'group-hover:text-ocean-600',
    img: 'group-hover:scale-110',
  },
  bubbles: {
    card: 'hover:border-warning-600/40',
    spot: 'bg-[radial-gradient(280px_circle_at_var(--mx,50%)_var(--my,50%),rgb(251_191_36/0.2),transparent_70%)]',
    bar: 'bg-warning-600',
    accent: 'group-hover:text-warning-600',
    img: 'group-hover:scale-110',
  },
  focus: {
    card: 'hover:border-navy-700/40',
    spot: 'bg-[radial-gradient(280px_circle_at_var(--mx,50%)_var(--my,50%),rgb(7_31_48/0.1),transparent_70%)]',
    bar: 'bg-navy-900',
    accent: 'group-hover:text-navy-900',
    img: 'group-hover:scale-[1.15]',
  },
  pulse: {
    card: 'hover:border-[#f0a6cb]',
    spot: 'bg-[radial-gradient(280px_circle_at_var(--mx,50%)_var(--my,50%),rgb(236_72_153/0.14),transparent_70%)]',
    bar: 'bg-[#e0559a]',
    accent: 'group-hover:text-[#c2417f]',
    img: 'group-hover:scale-110 group-hover:motion-safe:animate-beat',
  },
}

const BUBBLES = [
  { left: '10%', size: 9, dx: 10, delay: 0 },
  { left: '24%', size: 6, dx: -12, delay: 600 },
  { left: '41%', size: 11, dx: 8, delay: 250 },
  { left: '58%', size: 7, dx: -8, delay: 900 },
  { left: '74%', size: 10, dx: 12, delay: 450 },
  { left: '88%', size: 6, dx: -6, delay: 1200 },
]

const KID_STARS = [
  { top: '14%', left: '78%', px: 16, py: -20, delay: 0, size: 16 },
  { top: '38%', left: '88%', px: 22, py: 4, delay: 500, size: 12 },
  { top: '22%', left: '14%', px: -20, py: -14, delay: 900, size: 14 },
]

const FOCUS_CORNERS = [
  'left-3 top-3 border-l-2 border-t-2 rounded-tl-md',
  'right-3 top-3 border-r-2 border-t-2 rounded-tr-md',
  'bottom-3 left-3 border-b-2 border-l-2 rounded-bl-md',
  'bottom-3 right-3 border-b-2 border-r-2 rounded-br-md',
]

// Rasm ustidagi mavzuli qatlamlar
function ImageFx({ fx }) {
  if (fx === 'wave') {
    return (
      <>
        {/* Ikki qavat to'lqin: rasm pastidan oq kartaga "suv urilib turgandek" */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-8 overflow-hidden opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        >
          <svg
            viewBox="0 0 120 12"
            preserveAspectRatio="none"
            fill="currentColor"
            className="absolute bottom-0 h-8 w-[200%] text-white/45 [animation-direction:reverse] [animation-duration:4.5s] motion-safe:animate-wave"
          >
            <path d="M0 6 Q15 0 30 6 T60 6 T90 6 T120 6 V12 H0 Z" />
          </svg>
          <svg
            viewBox="0 0 120 12"
            preserveAspectRatio="none"
            fill="currentColor"
            className="absolute bottom-0 h-6 w-[200%] text-white motion-safe:animate-wave"
          >
            <path d="M0 6 Q15 0 30 6 T60 6 T90 6 T120 6 V12 H0 Z" />
          </svg>
        </span>
        {/* Suv yaltirashi */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover:motion-safe:animate-sweep"
        />
      </>
    )
  }

  if (fx === 'bubbles') {
    return (
      <>
        <span aria-hidden="true" className="pointer-events-none absolute inset-0">
          {BUBBLES.map(({ left, size, dx, delay }) => (
            <span
              key={left}
              style={{ left, width: size, height: size, '--dx': `${dx}px`, animationDelay: `${delay}ms` }}
              className="absolute -bottom-3 rounded-full border border-white/80 bg-white/30 opacity-0 group-hover:motion-safe:animate-bubble"
            />
          ))}
        </span>
        {KID_STARS.map(({ top, left, px, py, delay, size }) => (
          <Sparkle
            key={left}
            aria-hidden="true"
            style={{ top, left, width: size, height: size, '--px': `${px}px`, '--py': `${py}px`, animationDelay: `${delay}ms` }}
            className="pointer-events-none absolute fill-warning-600 text-warning-600 opacity-0 group-hover:motion-safe:animate-pop"
          />
        ))}
      </>
    )
  }

  if (fx === 'focus') {
    return (
      <>
        {/* Kursor atrofi ravshan, qolgani qorayadi: "fokus" */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(170px_circle_at_var(--mx,50%)_var(--my,50%),transparent_30%,rgb(7_31_48/0.55)_100%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        {/* Kamera ramkasi burchaklari */}
        {FOCUS_CORNERS.map((pos) => (
          <span
            key={pos}
            aria-hidden="true"
            className={`pointer-events-none absolute size-5 scale-150 border-white opacity-0 transition-[opacity,scale] duration-500 ease-out group-hover:scale-100 group-hover:opacity-90 ${pos}`}
          />
        ))}
      </>
    )
  }

  return (
    <>
      {/* Markazdan tarqaluvchi halqalar (ritm) */}
      {[0, 500, 1000].map((ms) => (
        <span
          key={ms}
          aria-hidden="true"
          style={{ animationDelay: `${ms}ms` }}
          className="pointer-events-none absolute left-1/2 top-1/2 -ml-14 -mt-14 size-28 rounded-full border-2 border-white/90 opacity-0 group-hover:motion-safe:animate-ripple"
        />
      ))}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#e0559a]/25 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
    </>
  )
}

const tilt = createTiltHandlers(7)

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
    <Card
      padding="none"
      {...tilt}
      className={cn(
        'group relative flex flex-col overflow-hidden transition-[translate,box-shadow,border-color,transform] duration-300 will-change-transform hover:shadow-pop motion-safe:hover:-translate-y-1.5',
        theme.card,
      )}
    >
      <div className="relative">
        <SmartImage
          src={`/images/facilities/${service.id}.jpg`}
          alt={title}
          className="h-48"
          imgClassName={cn('transition-transform duration-700 ease-out', theme.img)}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/45 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        <ImageFx fx={fx} />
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

      <div className="relative flex flex-1 flex-col p-4">
        <h3 className="relative text-xl font-bold leading-7">
          {title}
          <span
            aria-hidden="true"
            className={cn(
              'absolute -bottom-0.5 left-0 h-0.5 w-0 rounded-full transition-[width] duration-500 ease-out group-hover:w-14',
              theme.bar,
            )}
          />
        </h3>
        <p className="mt-2 text-sm leading-5 text-navy-500">{description}</p>

        <ul className="mt-3 flex items-center justify-between gap-2 border-t border-aqua-300 pt-3 text-xs font-semibold text-navy-700">
          {meta.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-1.5">
              <Icon
                className={cn(
                  'size-3.5 text-navy-500 transition-colors duration-300 group-hover:motion-safe:animate-hop',
                  theme.accent,
                )}
                aria-hidden="true"
              />
              {text}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <p>
            <span className="block text-xs text-navy-500">{priceLabel}</span>
            <span className="block origin-left whitespace-nowrap font-display text-xl font-extrabold text-ocean-700 transition-transform duration-300 group-hover:scale-105">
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
  )
}
