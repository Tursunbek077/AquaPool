import { Coins, Snowflake, Sparkle } from 'lucide-react'

// Narxlar sahifasi kartalarining mavzuli effektlari.
//  Bir martalik tashrif (VisitCard `fx`): sunrise (quyosh ko'tariladi) | cool (pufakchalar va to'lqin) |
//    kids (konfetti va yulduzchalar) | relax (bug' va iliq nur)
//  "Nega biz" (WhyCard `fx`): freeze (qor parchalari) | lab (toza suv pufakchalari) | pay (tangalar va yaltirash)
// Animatsiyalar `motion-safe:` bilan: "harakatni kamaytirish" yoqilganda faqat rang va soya qoladi.

const WAVE_PATH = 'M0 6 Q15 0 30 6 T60 6 T90 6 T120 6 V12 H0 Z'

// Aylanuvchi rangli chegara nuri (karta orqasida). ring: mavzu (pricingFxThemes.js) dagi `ring` klassi
export function FxRing({ ring }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -inset-0.5 overflow-hidden rounded-[18px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
    >
      <span
        className={`absolute left-1/2 top-1/2 aspect-square w-[220%] -translate-x-1/2 -translate-y-1/2 motion-safe:animate-orbit ${ring}`}
      />
    </span>
  )
}

const BUBBLES = [
  { left: '10%', size: 8, dx: 8, delay: 0 },
  { left: '30%', size: 12, dx: -10, delay: 600 },
  { left: '52%', size: 7, dx: 6, delay: 300 },
  { left: '72%', size: 11, dx: -8, delay: 1000 },
  { left: '90%', size: 9, dx: 8, delay: 450 },
]

const CONFETTI = [
  { left: '8%', color: '#f472b6', dx: 12, delay: 0 },
  { left: '24%', color: '#fbbf24', dx: -10, delay: 450 },
  { left: '40%', color: '#38bdf8', dx: 12, delay: 1000 },
  { left: '56%', color: '#34d399', dx: -12, delay: 250 },
  { left: '72%', color: '#f472b6', dx: 10, delay: 800 },
  { left: '88%', color: '#fbbf24', dx: -8, delay: 1300 },
]

const STARS = [
  { top: '14%', left: '78%', size: 12, delay: 0 },
  { top: '40%', left: '90%', size: 9, delay: 600 },
  { top: '60%', left: '10%', size: 11, delay: 1000 },
]

const STEAM = [
  { left: '18%', delay: 0 },
  { left: '40%', delay: 700 },
  { left: '62%', delay: 300 },
  { left: '82%', delay: 1000 },
]

const SNOW = [
  { left: '10%', size: 12, dx: 10, delay: 0 },
  { left: '28%', size: 9, dx: -12, delay: 600 },
  { left: '46%', size: 14, dx: 8, delay: 250 },
  { left: '64%', size: 10, dx: -10, delay: 900 },
  { left: '82%', size: 13, dx: 12, delay: 450 },
]

const COINS = [
  { right: '14%', top: '14%', size: 18, delay: 0 },
  { right: '26%', top: '30%', size: 13, delay: 220 },
]

// Bir martalik tashrif kartasi ustidagi qatlamlar. Ota konteyner: `absolute inset-0 overflow-hidden rounded-2xl`.
export function VisitCardFx({ fx }) {
  if (fx === 'sunrise') {
    return (
      <>
        <span className="absolute inset-0 bg-gradient-to-b from-amber-200/35 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span className="absolute -right-8 -top-8 size-32 opacity-0 group-hover:motion-safe:animate-sunrise">
          <span className="absolute inset-0 rounded-full bg-amber-300/40 blur-2xl" />
          <span
            style={{ animationDuration: '16s' }}
            className="absolute inset-0 rounded-full [background-image:repeating-conic-gradient(from_0deg,rgb(251_191_36/0.45)_0deg_7deg,transparent_7deg_22deg)] [mask-image:radial-gradient(circle,transparent_20%,black_26%,transparent_72%)] motion-safe:animate-orbit"
          />
          <span className="absolute left-1/2 top-1/2 size-9 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-amber-200 to-amber-400 shadow-[0_0_24px_6px_rgb(251_191_36/0.5)]" />
        </span>
      </>
    )
  }

  if (fx === 'cool') {
    return (
      <>
        <span className="absolute inset-0 bg-gradient-to-t from-cyan-300/30 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        {BUBBLES.map(({ left, size, dx, delay }) => (
          <span
            key={left}
            style={{ left, width: size, height: size, '--dx': `${dx}px`, animationDelay: `${delay}ms` }}
            className="absolute -bottom-3 rounded-full border border-cyan-400/80 bg-white/50 opacity-0 group-hover:motion-safe:animate-bubble"
          />
        ))}
        <span className="absolute inset-x-0 bottom-0 h-8 overflow-hidden opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <svg
            viewBox="0 0 120 12"
            preserveAspectRatio="none"
            fill="currentColor"
            style={{ animationDuration: '5s' }}
            className="absolute bottom-0 h-8 w-[200%] text-cyan-400/25 motion-safe:animate-wave"
          >
            <path d={WAVE_PATH} />
          </svg>
        </span>
      </>
    )
  }

  if (fx === 'kids') {
    return (
      <>
        <span className="absolute inset-0 bg-gradient-to-t from-pink-300/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        {CONFETTI.map(({ left, color, dx, delay }) => (
          <span
            key={left}
            style={{ left, backgroundColor: color, '--dx': `${dx}px`, animationDelay: `${delay}ms` }}
            className="absolute top-0 h-2 w-1.5 rounded-[1px] opacity-0 group-hover:motion-safe:animate-confetti"
          />
        ))}
        {STARS.map(({ top, left, size, delay }) => (
          <Sparkle
            key={left}
            style={{ top, left, width: size, height: size, animationDelay: `${delay}ms` }}
            className="absolute fill-amber-400 text-amber-400 opacity-0 group-hover:motion-safe:animate-twinkle"
          />
        ))}
      </>
    )
  }

  return (
    <>
      <span className="absolute inset-0 bg-gradient-to-t from-orange-300/30 via-rose-200/10 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
      {STEAM.map(({ left, delay }) => (
        <span
          key={left}
          style={{ left, animationDelay: `${delay}ms`, animationDuration: '2.8s' }}
          className="absolute bottom-16 h-14 w-2 rounded-full bg-white/70 opacity-0 blur-[3px] group-hover:motion-safe:animate-steam"
        />
      ))}
      {STARS.map(({ top, left, size, delay }) => (
        <Sparkle
          key={left}
          style={{ top, left, width: size, height: size, animationDelay: `${delay}ms` }}
          className="absolute fill-rose-400 text-rose-400 opacity-0 group-hover:motion-safe:animate-twinkle"
        />
      ))}
    </>
  )
}

// "Nega biz" kartasi ustidagi qatlamlar
export function WhyCardFx({ fx }) {
  if (fx === 'freeze') {
    return (
      <>
        <span className="absolute inset-0 bg-gradient-to-b from-sky-200/40 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
        {SNOW.map(({ left, size, dx, delay }) => (
          <Snowflake
            key={left}
            style={{ left, width: size, height: size, '--dx': `${dx}px`, animationDelay: `${delay}ms`, animationDuration: '4.2s' }}
            className="absolute top-0 text-sky-400 opacity-0 group-hover:motion-safe:animate-confetti"
          />
        ))}
      </>
    )
  }

  if (fx === 'lab') {
    return (
      <>
        <span className="absolute inset-0 bg-gradient-to-t from-emerald-300/30 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
        {BUBBLES.map(({ left, size, dx, delay }) => (
          <span
            key={left}
            style={{ left, width: size, height: size, '--dx': `${dx}px`, animationDelay: `${delay}ms` }}
            className="absolute -bottom-3 rounded-full border border-emerald-400/80 bg-white/50 opacity-0 group-hover:motion-safe:animate-bubble"
          />
        ))}
        <span className="absolute inset-x-0 bottom-0 h-8 overflow-hidden opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <svg
            viewBox="0 0 120 12"
            preserveAspectRatio="none"
            fill="currentColor"
            style={{ animationDuration: '6s' }}
            className="absolute bottom-0 h-8 w-[200%] text-emerald-400/25 motion-safe:animate-wave"
          >
            <path d={WAVE_PATH} />
          </svg>
        </span>
      </>
    )
  }

  return (
    <>
      <span className="absolute inset-0 bg-gradient-to-br from-amber-200/35 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <span className="absolute inset-y-0 -left-1/3 w-1/4 skew-x-[-18deg] bg-gradient-to-r from-transparent via-amber-200/60 to-transparent opacity-0 group-hover:motion-safe:animate-sweep" />
      {COINS.map(({ right, top, size, delay }) => (
        <span
          key={right}
          style={{ right, top, animationDelay: `${delay}ms` }}
          className="absolute opacity-0 group-hover:motion-safe:animate-pop-in"
        >
          <Coins style={{ width: size, height: size }} className="text-amber-500 group-hover:motion-safe:animate-hop" />
        </span>
      ))}
    </>
  )
}

