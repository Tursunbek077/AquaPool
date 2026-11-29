import { useEffect, useRef } from 'react'
import { Crown, Heart, Sparkle } from 'lucide-react'
import { formatPrice } from '../../utils/formatters'
import { FX_THEMES } from './tariffFxThemes'

// Bosh sahifadagi tarif kartalarining mavzuli effektlari (TariffCard `fx` parametri):
//  starter - Basic: ufqdan ko'tariluvchi quyosh, bulutlar, suv to'lqini; 12 ta tashrif nuqtalari yonadi
//  pro     - Standard Pro: ko'tariluvchi bug', tezlik chiziqlari, to'lqin; 16 ta tashrif halqasi to'ladi
//  vip     - Premium VIP: oltin chegara, gologramma nuri, miltillovchi yulduzchalar, toj, ∞ belgisi
//  family  - Family: yurakchalar, sharlar, sakrovchi oila a'zolari; 20 tashrif halqasi to'ladi
// Elementlar kursorga qarama-qarshi turli tezlikda siljiydi (parallaks): chuqurlik hissi.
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
        theme.ringAlways ? 'opacity-70' : 'opacity-0'
      }`}
    >
      <span
        style={{ animationDuration: theme.ringAlways ? '4s' : undefined }}
        className={`absolute left-1/2 top-1/2 aspect-square w-[220%] -translate-x-1/2 -translate-y-1/2 motion-safe:animate-orbit ${theme.ring}`}
      />
    </span>
  )
}

// Parallaks qatlami: ichidagilar kursorga qarama-qarshi tomonga `depth` px gacha siljiydi
function Parallax({ depth, children }) {
  return (
    <span
      style={{ translate: `calc(var(--rx, 0) * ${-depth}px) calc(var(--ry, 0) * ${-depth * 0.7}px)` }}
      className="absolute inset-0 transition-[translate] duration-300 ease-out"
    >
      {children}
    </span>
  )
}

const WAVE_PATH = 'M0 6 Q15 0 30 6 T60 6 T90 6 T120 6 V12 H0 Z'
// Cheksizlik belgisi (lemniscate), pathLength=100 bilan ishlatiladi
const INFINITY_PATH = 'M10 25 C10 8 35 8 50 25 S90 42 90 25 S65 8 50 25 S10 42 10 25 Z'

const CLOUDS = [
  { top: '8%', w: 90, h: 26, duration: 16, delay: 0 },
  { top: '26%', w: 60, h: 18, duration: 22, delay: -9 },
]

const TWINKLES = [
  { top: '3%', left: '72%', size: 12, delay: 0 },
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

// Standard Pro: bug' tolalari (chap %, kechikish ms) va tezlik chiziqlari
const STEAM = [
  { left: '14%', delay: 0 },
  { left: '32%', delay: 700 },
  { left: '50%', delay: 300 },
  { left: '68%', delay: 1100 },
  { left: '86%', delay: 500 },
]

const PRO_LINES = [
  { top: '18%', width: '48%', delay: 0 },
  { top: '34%', width: '34%', delay: 300 },
  { top: '50%', width: '56%', delay: 550 },
]

const HEARTS = [
  { left: '10%', size: 14, dx: 10, delay: 0 },
  { left: '27%', size: 10, dx: -12, delay: 700 },
  { left: '45%', size: 16, dx: 8, delay: 300 },
  { left: '62%', size: 11, dx: -10, delay: 1000 },
  { left: '78%', size: 14, dx: 12, delay: 500 },
  { left: '92%', size: 10, dx: -8, delay: 1400 },
]

// Sharlar (chap %, rang, yon og'ish px, kechikish ms)
const BALLOONS = [
  { left: '18%', color: 'bg-sky-400', dx: 12, delay: 200 },
  { left: '52%', color: 'bg-amber-400', dx: -14, delay: 900 },
  { left: '84%', color: 'bg-rose-400', dx: 10, delay: 500 },
]

// Oila: 2 ta katta (ota-ona) va 2 ta kichik (bola)
const FAMILY = [
  { size: 'size-5', color: 'bg-ocean-500', delay: 0 },
  { size: 'size-5', color: 'bg-rose-400', delay: 120 },
  { size: 'size-3.5', color: 'bg-amber-400', delay: 240 },
  { size: 'size-3.5', color: 'bg-sky-400', delay: 360 },
]

// Narx yonidagi jonli element: tarifning o'z ma'lumotiga bog'langan (ichida pointer-events yo'q).
export function TariffBadgeFx({ fx, tariff }) {
  if (fx === 'starter') {
    // Oyiga necha tashrif bo'lsa, shuncha nuqta; hoverda birin-ketin yonadi
    const visits = tariff.visits ?? 12
    return (
      <span aria-hidden="true" className="mb-1 grid shrink-0 grid-cols-6 gap-1">
        {Array.from({ length: visits }, (_, i) => (
          <span
            key={i}
            style={{ transitionDelay: `${i * 70}ms` }}
            className="size-1.5 rounded-full bg-aqua-400 transition-[background-color,scale,box-shadow] duration-300 group-hover:scale-125 group-hover:bg-amber-400 group-hover:shadow-[0_0_6px_rgb(251_191_36/0.9)]"
          />
        ))}
      </span>
    )
  }

  if (fx === 'vip') {
    // Cheksizlik: sust chiziq ustida oltin nur doim yugurib turadi
    return (
      <svg aria-hidden="true" viewBox="0 0 100 50" className="mb-0.5 h-10 w-20 shrink-0 overflow-visible max-[420px]:hidden">
        <path d={INFINITY_PATH} pathLength="100" fill="none" strokeWidth="3" className="stroke-amber-200" />
        <path
          d={INFINITY_PATH}
          pathLength="100"
          fill="none"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray="26 74"
          className="stroke-amber-500 [filter:drop-shadow(0_0_5px_rgb(251_191_36))] motion-safe:animate-trace"
        />
      </svg>
    )
  }

  if (fx === 'pro') {
    // oyiga tashrif soni halqasi hoverda to'ladi (ocean rangida)
    return (
      <span aria-hidden="true" className="relative mb-0.5 flex size-12 shrink-0 items-center justify-center">
        <svg viewBox="0 0 44 44" className="absolute inset-0 -rotate-90">
          <circle cx="22" cy="22" r="19" fill="none" strokeWidth="4" className="stroke-cyan-100" />
          <circle
            cx="22"
            cy="22"
            r="19"
            fill="none"
            strokeWidth="4"
            strokeLinecap="round"
            pathLength="100"
            strokeDasharray="100"
            className="stroke-ocean-500 [stroke-dashoffset:100] transition-[stroke-dashoffset] duration-1000 ease-out group-hover:[stroke-dashoffset:12]"
          />
        </svg>
        <span className="font-display text-sm font-extrabold text-ocean-600">{tariff.visits}</span>
      </span>
    )
  }

  // family: oyiga tashrif soni halqasi hoverda to'ladi
  return (
    <span aria-hidden="true" className="relative mb-0.5 flex size-12 shrink-0 items-center justify-center">
      <svg viewBox="0 0 44 44" className="absolute inset-0 -rotate-90">
        <circle cx="22" cy="22" r="19" fill="none" strokeWidth="4" className="stroke-rose-100" />
        <circle
          cx="22"
          cy="22"
          r="19"
          fill="none"
          strokeWidth="4"
          strokeLinecap="round"
          pathLength="100"
          strokeDasharray="100"
          className="stroke-rose-400 [stroke-dashoffset:100] transition-[stroke-dashoffset] duration-1000 ease-out group-hover:[stroke-dashoffset:12]"
        />
      </svg>
      <span className="font-display text-sm font-extrabold text-rose-500">{tariff.visits}</span>
    </span>
  )
}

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
          {/* Bulutlar sekin suzadi */}
          <span className="absolute inset-x-0 top-0 h-24 overflow-hidden opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            {CLOUDS.map(({ top, w, h, duration, delay }) => (
              <span
                key={top}
                style={{ top, width: w, height: h, animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
                className="absolute left-0 rounded-full bg-sky-200/70 blur-md motion-safe:animate-drift"
              />
            ))}
          </span>
          {/* Quyosh ufqdan ko'tariladi, nurlari aylanadi */}
          <Parallax depth={14}>
            <span className="absolute -right-12 -top-12 size-44 opacity-0 group-hover:motion-safe:animate-sunrise">
              <span className="absolute inset-0 rounded-full bg-amber-300/40 blur-2xl" />
              <span
                style={{ animationDuration: '18s' }}
                className="absolute inset-0 rounded-full [background-image:repeating-conic-gradient(from_0deg,rgb(251_191_36/0.45)_0deg_7deg,transparent_7deg_22deg)] [mask-image:radial-gradient(circle,transparent_20%,black_26%,transparent_72%)] motion-safe:animate-orbit"
              />
              <span className="absolute left-1/2 top-1/2 size-12 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-amber-200 to-amber-400 shadow-[0_0_30px_8px_rgb(251_191_36/0.5)]" />
            </span>
          </Parallax>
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

      {fx === 'pro' && (
        <>
          <span className="absolute inset-0 bg-[radial-gradient(circle_at_50%_115%,rgb(8_126_139/0.28),transparent_62%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          {/* Bug' ko'tariladi */}
          {STEAM.map(({ left, delay }) => (
            <span
              key={left}
              style={{ left, animationDelay: `${delay}ms`, animationDuration: '2.8s' }}
              className="absolute bottom-24 h-16 w-2 rounded-full bg-cyan-200/70 opacity-0 blur-[3px] group-hover:motion-safe:animate-steam"
            />
          ))}
          {/* Tezlik chiziqlari */}
          {PRO_LINES.map(({ top, width, delay }) => (
            <span
              key={top}
              style={{ top, width, animationDelay: `${delay}ms` }}
              className="absolute left-0 h-0.5 rounded-full bg-gradient-to-r from-transparent via-ocean-500/70 to-transparent opacity-0 group-hover:motion-safe:animate-speed"
            />
          ))}
          <span className="absolute inset-x-0 bottom-0 h-14 overflow-hidden opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            <svg
              viewBox="0 0 120 12"
              preserveAspectRatio="none"
              fill="currentColor"
              style={{ animationDuration: '5s' }}
              className="absolute bottom-0 h-14 w-[200%] text-ocean-600/20 motion-safe:animate-wave"
            >
              <path d={WAVE_PATH} />
            </svg>
          </span>
        </>
      )}

      {fx === 'vip' && (
        <>
          {/* Gologramma: kamalak tusli nur kursor bilan siljiydi */}
          <span className="absolute inset-0 opacity-0 transition-opacity duration-500 [background-image:linear-gradient(115deg,rgb(255_0_128/0.07),rgb(255_196_0/0.08),rgb(0_220_160/0.07),rgb(0_140_255/0.07),rgb(160_80_255/0.08))] [background-position:calc(50%_+_var(--rx,0)*50%)_0] [background-size:300%_100%] group-hover:opacity-100" />
          {/* Oltin yorug'lik doim vaqti-vaqti bilan o'tadi */}
          <span className="absolute inset-y-0 -left-1/3 w-1/3 skew-x-[-18deg] bg-gradient-to-r from-transparent via-amber-300/25 to-transparent opacity-0 motion-safe:animate-sweep" />
          <Parallax depth={18}>
            {/* Miltillovchi yulduzchalar (doim) */}
            {TWINKLES.map(({ top, left, size, delay }) => (
              <Sparkle
                key={`${top}-${left}`}
                style={{ top, left, width: size, height: size, animationDelay: `${delay}ms` }}
                className="absolute fill-amber-400 text-amber-500 opacity-0 motion-safe:animate-twinkle"
              />
            ))}
          </Parallax>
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
          {/* Ko'tariluvchi sharlar (ipi bilan) */}
          {BALLOONS.map(({ left, color, dx, delay }) => (
            <span
              key={left}
              style={{ left, '--dx': `${dx}px`, animationDelay: `${delay}ms` }}
              className="absolute -bottom-10 flex flex-col items-center opacity-0 group-hover:motion-safe:animate-bubble"
            >
              <span className={`h-6 w-5 rounded-[50%_50%_50%_50%/58%_58%_42%_42%] ${color} shadow-inner`} />
              <span className="h-4 w-px bg-navy-400/60" />
            </span>
          ))}
          {/* Ko'tariluvchi yurakchalar */}
          {HEARTS.map(({ left, size, dx, delay }) => (
            <Heart
              key={left}
              style={{ left, width: size, height: size, '--dx': `${dx}px`, animationDelay: `${delay}ms` }}
              className="absolute -bottom-4 fill-rose-400 text-rose-400 opacity-0 group-hover:motion-safe:animate-bubble"
            />
          ))}
          {/* Oila a'zolari sakrab chiqadi va keyin o'ynab turadi */}
          <Parallax depth={12}>
            <span className="absolute right-5 top-5 flex items-end gap-1">
              {FAMILY.map(({ size, color, delay }) => (
                <span
                  key={delay}
                  style={{ animationDelay: `${delay}ms` }}
                  className="opacity-0 group-hover:motion-safe:animate-pop-in"
                >
                  <span
                    style={{ animationDelay: `${600 + delay}ms` }}
                    className={`block ${size} ${color} rounded-full group-hover:motion-safe:animate-hop`}
                  />
                </span>
              ))}
            </span>
          </Parallax>
        </>
      )}
    </>
  )
}
