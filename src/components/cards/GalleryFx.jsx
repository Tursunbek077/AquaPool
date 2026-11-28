import { Citrus, Leaf, Sparkle } from 'lucide-react'
import { GALLERY_THEMES } from './galleryFxThemes'

// Bosh sahifadagi galereya kartalarining mavzuli effektlari (GalleryCard `fx` parametri):
//  pool  - basseyn: suv yaltirashi, kengayuvchi halqalar, pastda to'lqin
//  sauna - sauna: iliq nur, ko'tarilayotgan bug', uchqunlar
//  gym   - trenajyor: tezlik chiziqlari, ritmik ekvalayzer
//  bar   - fito-bar: tushayotgan barglar va limonlar, yangi yashil nur
// Animatsiyalar `motion-safe:` bilan: "harakatni kamaytirish" yoqilganda faqat rang, soya va zoom qoladi.

const WAVE_PATH = 'M0 6 Q15 0 30 6 T60 6 T90 6 T120 6 V12 H0 Z'

// Aylanuvchi rangli chegara nuri (karta orqasida)
export function GalleryRing({ fx }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -inset-0.5 overflow-hidden rounded-[18px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
    >
      <span
        className={`absolute left-1/2 top-1/2 aspect-square w-[220%] -translate-x-1/2 -translate-y-1/2 motion-safe:animate-orbit ${GALLERY_THEMES[fx].ring}`}
      />
    </span>
  )
}

const STEAM = [
  { left: '16%', delay: 0 },
  { left: '34%', delay: 700 },
  { left: '52%', delay: 300 },
  { left: '70%', delay: 1100 },
  { left: '86%', delay: 500 },
]

const SPARKS = [
  { top: '22%', left: '14%', size: 12, delay: 0 },
  { top: '40%', left: '84%', size: 10, delay: 600 },
  { top: '62%', left: '10%', size: 14, delay: 1100 },
]

const SPEED_LINES = [
  { top: '16%', width: '55%', delay: 0 },
  { top: '32%', width: '38%', delay: 300 },
  { top: '48%', width: '62%', delay: 550 },
  { top: '64%', width: '44%', delay: 150 },
]

const EQ_BARS = [
  { duration: 700, delay: 0 },
  { duration: 950, delay: 120 },
  { duration: 800, delay: 260 },
  { duration: 1050, delay: 60 },
  { duration: 750, delay: 200 },
]

const FALLING = [
  { left: '10%', dx: 16, delay: 0, size: 18, citrus: false },
  { left: '30%', dx: -20, delay: 800, size: 20, citrus: true },
  { left: '50%', dx: 18, delay: 400, size: 16, citrus: false },
  { left: '70%', dx: -16, delay: 1200, size: 20, citrus: true },
  { left: '88%', dx: 20, delay: 600, size: 16, citrus: false },
]

// Rasm ustidagi mavzuli qatlamlar. Ota konteyner: `absolute inset-0 overflow-hidden`.
export default function GalleryFx({ fx }) {
  if (fx === 'pool') {
    return (
      <>
        <span className="absolute inset-0 bg-gradient-to-t from-cyan-400/35 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
        {/* Suv ostidagi yorug' dog'lar */}
        <span className="absolute -left-10 top-6 size-40 rounded-full bg-cyan-200/50 opacity-0 blur-2xl group-hover:motion-safe:animate-caustic" />
        <span
          style={{ animationDelay: '1600ms', animationDirection: 'reverse' }}
          className="absolute -right-8 top-1/2 size-36 rounded-full bg-white/40 opacity-0 blur-2xl group-hover:motion-safe:animate-caustic"
        />
        {/* Kengayuvchi halqalar */}
        {[0, 900, 1800].map((ms) => (
          <span
            key={ms}
            style={{ animationDelay: `${ms}ms`, animationDuration: '2.7s' }}
            className="absolute left-1/2 top-[38%] -ml-16 -mt-16 size-32 rounded-full border-2 border-white/80 opacity-0 group-hover:motion-safe:animate-ripple"
          />
        ))}
        <span className="absolute inset-y-0 -left-1/3 w-1/4 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover:motion-safe:animate-sweep" />
        <span className="absolute inset-x-0 bottom-0 h-12 overflow-hidden opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <svg
            viewBox="0 0 120 12"
            preserveAspectRatio="none"
            fill="currentColor"
            style={{ animationDuration: '5s' }}
            className="absolute bottom-0 h-12 w-[200%] text-white/35 motion-safe:animate-wave"
          >
            <path d={WAVE_PATH} />
          </svg>
        </span>
      </>
    )
  }

  if (fx === 'sauna') {
    return (
      <>
        <span className="absolute inset-0 bg-gradient-to-t from-orange-500/45 via-amber-300/10 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
        {/* Bug' ko'tariladi */}
        {STEAM.map(({ left, delay }) => (
          <span
            key={left}
            style={{ left, animationDelay: `${delay}ms`, animationDuration: '2.8s' }}
            className="absolute bottom-24 h-20 w-2 rounded-full bg-white/60 opacity-0 blur-[3px] group-hover:motion-safe:animate-steam"
          />
        ))}
        {SPARKS.map(({ top, left, size, delay }) => (
          <Sparkle
            key={`${top}-${left}`}
            style={{ top, left, width: size, height: size, animationDelay: `${delay}ms` }}
            className="absolute fill-amber-300 text-amber-300 opacity-0 group-hover:motion-safe:animate-twinkle"
          />
        ))}
      </>
    )
  }

  if (fx === 'gym') {
    return (
      <>
        <span className="absolute inset-0 bg-gradient-to-t from-red-500/35 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        {SPEED_LINES.map(({ top, width, delay }) => (
          <span
            key={top}
            style={{ top, width, animationDelay: `${delay}ms` }}
            className="absolute left-0 h-0.5 rounded-full bg-gradient-to-r from-transparent via-white/90 to-transparent opacity-0 group-hover:motion-safe:animate-speed"
          />
        ))}
        {/* Ritmik ekvalayzer */}
        <span className="absolute right-3 top-3 flex h-9 items-end gap-1 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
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

  return (
    <>
      <span className="absolute inset-0 bg-gradient-to-t from-lime-400/35 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
      {FALLING.map(({ left, dx, delay, size, citrus }) => {
        const Icon = citrus ? Citrus : Leaf
        return (
          <Icon
            key={left}
            style={{ left, width: size, height: size, '--dx': `${dx}px`, animationDelay: `${delay}ms`, animationDuration: '4.6s' }}
            className={`absolute top-0 opacity-0 group-hover:motion-safe:animate-confetti ${citrus ? 'fill-amber-300 text-amber-100' : 'fill-lime-300/90 text-lime-100'}`}
          />
        )
      })}
      <Sparkle
        style={{ top: '30%', left: '78%', width: 14, height: 14 }}
        className="absolute fill-white text-white opacity-0 group-hover:motion-safe:animate-twinkle"
      />
    </>
  )
}
