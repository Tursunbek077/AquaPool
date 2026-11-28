import { useEffect, useRef } from 'react'
import { Crown, Heart, Sparkle } from 'lucide-react'
import { formatPrice } from '../../utils/formatters'
import { FX_THEMES } from './tariffFxThemes'

// Bosh sahifadagi tarif kartalarining mavzuli effektlari (TariffCard `fx` parametri):
//  starter - Basic: kunduzgi quyosh nuri va suv to'lqini
//  vip     - Premium VIP: oltin yaltirash, miltillovchi yulduzchalar, toj, oltin changlar
//  family  - Family: ko'tariluvchi yurakchalar va sakrab chiqadigan oila a'zolari
// Animatsiyalar `motion-safe:` bilan: "harakatni kamaytirish" yoqilganda faqat rang o'zgaradi.

// Hover paytida narx pastroqdan ko'tarilib sanaladi. DOM matni to'g'ridan-to'g'ri yangilanadi (React holati yo'q).
export function AnimatedPrice({ value, active, className }) {
  const ref = useRef(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined
    const final = formatPrice(value)
    if (!active || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      node.textContent = final
      return undefined
    }
    const from = value * 0.3
    const start = performance.now()
    let frame = 0
    function tick(now) {
      const t = Math.min((now - start) / 800, 1)
      const eased = 1 - (1 - t) ** 3
      node.textContent = t < 1 ? formatPrice(Math.round((from + (value - from) * eased) / 1000) * 1000) : final
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active, value])

  return (
    <span ref={ref} className={`tabular-nums ${className ?? ''}`}>
      {formatPrice(value)}
    </span>
  )
}

// Aylanuvchi rangli chegara nuri (karta orqasida)
export function TariffRing({ fx }) {
  const theme = FX_THEMES[fx]
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute -inset-0.5 overflow-hidden rounded-[18px] transition-opacity duration-300 group-hover:opacity-100 ${
        theme.ringAlways ? 'opacity-60' : 'opacity-0'
      }`}
    >
      <span
        style={{ animationDuration: theme.ringAlways ? '4.5s' : undefined }}
        className={`absolute left-1/2 top-1/2 aspect-square w-[220%] -translate-x-1/2 -translate-y-1/2 motion-safe:animate-orbit ${theme.ring}`}
      />
    </span>
  )
}

const WAVE_PATH = 'M0 6 Q15 0 30 6 T60 6 T90 6 T120 6 V12 H0 Z'

const TWINKLES = [
  { top: '6%', left: '8%', size: 12, delay: 0 },
  { top: '14%', left: '88%', size: 16, delay: 700 },
  { top: '46%', left: '94%', size: 10, delay: 1300 },
  { top: '72%', left: '5%', size: 14, delay: 400 },
  { top: '90%', left: '82%', size: 12, delay: 1000 },
  { top: '34%', left: '3%', size: 9, delay: 1700 },
]

const GOLD_DUST = [
  { left: '12%', size: 4, dx: 8, delay: 0 },
  { left: '28%', size: 3, dx: -10, delay: 600 },
  { left: '46%', size: 5, dx: 12, delay: 250 },
  { left: '63%', size: 3, dx: -8, delay: 900 },
  { left: '80%', size: 4, dx: 10, delay: 450 },
  { left: '93%', size: 3, dx: -6, delay: 1200 },
]

const HEARTS = [
  { left: '10%', size: 14, dx: 10, delay: 0 },
  { left: '27%', size: 10, dx: -12, delay: 700 },
  { left: '45%', size: 16, dx: 8, delay: 300 },
  { left: '62%', size: 11, dx: -10, delay: 1000 },
  { left: '78%', size: 14, dx: 12, delay: 500 },
  { left: '92%', size: 10, dx: -8, delay: 1400 },
]

// Oila: 2 ta katta (ota-ona) va 2 ta kichik (bola)
const FAMILY = [
  { size: 'size-5', color: 'bg-ocean-500', delay: 0 },
  { size: 'size-5', color: 'bg-rose-400', delay: 120 },
  { size: 'size-3.5', color: 'bg-amber-400', delay: 240 },
  { size: 'size-3.5', color: 'bg-sky-400', delay: 360 },
]

// Karta ichidagi fon qatlamlari. Ota konteyner: `absolute inset-0 overflow-hidden rounded-2xl`.
export function TariffFxLayers({ fx }) {
  const theme = FX_THEMES[fx]

  return (
    <>
      {/* Kursor ortidan yuruvchi yorug'lik */}
      <span
        className={`absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${theme.spot}`}
      />

      {fx === 'starter' && (
        <>
          {/* Quyosh: nur sekin aylanadi */}
          <span className="absolute -right-12 -top-12 size-44 scale-50 opacity-0 transition-[opacity,scale] duration-700 group-hover:scale-100 group-hover:opacity-100">
            <span className="absolute inset-0 rounded-full bg-amber-300/40 blur-2xl" />
            <span
              style={{ animationDuration: '18s' }}
              className="absolute inset-0 rounded-full [background-image:repeating-conic-gradient(from_0deg,rgb(251_191_36/0.45)_0deg_7deg,transparent_7deg_22deg)] [mask-image:radial-gradient(circle,transparent_20%,black_26%,transparent_72%)] motion-safe:animate-orbit"
            />
            <span className="absolute left-1/2 top-1/2 size-12 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-amber-200 to-amber-400 shadow-[0_0_30px_8px_rgb(251_191_36/0.5)]" />
          </span>
          {/* Pastda suv to'lqini */}
          <span className="absolute inset-x-0 bottom-0 h-16 overflow-hidden opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            <svg
              viewBox="0 0 120 12"
              preserveAspectRatio="none"
              fill="currentColor"
              style={{ animationDirection: 'reverse', animationDuration: '5s' }}
              className="absolute bottom-0 h-16 w-[200%] text-sky-200/50 motion-safe:animate-wave"
            >
              <path d={WAVE_PATH} />
            </svg>
            <svg
              viewBox="0 0 120 12"
              preserveAspectRatio="none"
              fill="currentColor"
              className="absolute bottom-0 h-12 w-[200%] text-sky-300/40 motion-safe:animate-wave"
            >
              <path d={WAVE_PATH} />
            </svg>
          </span>
        </>
      )}

      {fx === 'vip' && (
        <>
          {/* Oltin yorug'lik doim vaqti-vaqti bilan o'tadi */}
          <span className="absolute inset-y-0 -left-1/3 w-1/3 skew-x-[-18deg] bg-gradient-to-r from-transparent via-amber-300/35 to-transparent opacity-0 motion-safe:animate-sweep" />
          {/* Miltillovchi yulduzchalar (doim) */}
          {TWINKLES.map(({ top, left, size, delay }) => (
            <Sparkle
              key={`${top}-${left}`}
              style={{ top, left, width: size, height: size, animationDelay: `${delay}ms` }}
              className="absolute fill-amber-400 text-amber-500 opacity-0 motion-safe:animate-twinkle"
            />
          ))}
          {/* Hoverda: oltin changlar ko'tariladi */}
          {GOLD_DUST.map(({ left, size, dx, delay }) => (
            <span
              key={left}
              style={{ left, width: size, height: size, '--dx': `${dx}px`, animationDelay: `${delay}ms` }}
              className="absolute -bottom-2 rounded-full bg-amber-400 opacity-0 shadow-[0_0_8px_2px_rgb(251_191_36/0.7)] group-hover:motion-safe:animate-bubble"
            />
          ))}
          <span className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,rgb(251_191_36/0.28),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <Crown className="absolute right-5 top-5 size-6 -rotate-12 scale-50 text-amber-500 opacity-0 drop-shadow transition-all duration-500 group-hover:rotate-12 group-hover:scale-100 group-hover:opacity-100" />
        </>
      )}

      {fx === 'family' && (
        <>
          <span className="absolute inset-0 bg-[radial-gradient(circle_at_50%_115%,rgb(251_113_133/0.3),transparent_62%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          {/* Ko'tariluvchi yurakchalar */}
          {HEARTS.map(({ left, size, dx, delay }) => (
            <Heart
              key={left}
              style={{ left, width: size, height: size, '--dx': `${dx}px`, animationDelay: `${delay}ms` }}
              className="absolute -bottom-4 fill-rose-400 text-rose-400 opacity-0 group-hover:motion-safe:animate-bubble"
            />
          ))}
          {/* Oila a'zolari birin-ketin paydo bo'ladi */}
          <span className="absolute right-5 top-5 flex items-end gap-1">
            {FAMILY.map(({ size, color, delay }) => (
              <span
                key={delay}
                style={{ animationDelay: `${delay}ms` }}
                className={`${size} ${color} rounded-full opacity-0 group-hover:motion-safe:animate-pop-in`}
              />
            ))}
          </span>
        </>
      )}
    </>
  )
}
