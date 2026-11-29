import { Sparkle } from 'lucide-react'
import { LEVEL_THEMES } from './levelFxThemes'

// Akademiya daraja kartalarining mavzuli effektlari (LevelCard `fx` parametri):
//  start    - AquaStart: ko'tarilayotgan pufakchalar va oltin yulduzchalar
//  pro      - AquaPro: tezlik chiziqlari va pastda oqayotgan to'lqin
//  champion - AquaChampion: oltin konfetti, miltillovchi yulduzchalar, yaltirash
// Animatsiyalar `motion-safe:` bilan: "harakatni kamaytirish" yoqilganda faqat rang va soya qoladi.

const WAVE_PATH = 'M0 6 Q15 0 30 6 T60 6 T90 6 T120 6 V12 H0 Z'

// Aylanuvchi rangli chegara nuri (karta orqasida)
export function LevelRing({ fx }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -inset-0.5 overflow-hidden rounded-[18px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
    >
      <span
        className={`absolute left-1/2 top-1/2 aspect-square w-[220%] -translate-x-1/2 -translate-y-1/2 motion-safe:animate-orbit ${LEVEL_THEMES[fx].ring}`}
      />
    </span>
  )
}

const BUBBLES = [
  { left: '8%', size: 10, dx: 8, delay: 0 },
  { left: '22%', size: 16, dx: -10, delay: 700 },
  { left: '40%', size: 8, dx: 6, delay: 300 },
  { left: '58%', size: 14, dx: -8, delay: 1100 },
  { left: '76%', size: 10, dx: 10, delay: 500 },
  { left: '92%', size: 12, dx: -6, delay: 1400 },
]

const KID_STARS = [
  { top: '14%', left: '62%', size: 14, delay: 0 },
  { top: '38%', left: '90%', size: 10, delay: 600 },
  { top: '66%', left: '8%', size: 12, delay: 1000 },
]

const SPEED_LINES = [
  { top: '16%', width: '50%', delay: 0 },
  { top: '34%', width: '36%', delay: 300 },
  { top: '52%', width: '58%', delay: 550 },
  { top: '70%', width: '42%', delay: 150 },
]

const CONFETTI = [
  { left: '8%', color: '#fbbf24', dx: 14, delay: 0 },
  { left: '22%', color: '#f97316', dx: -10, delay: 500 },
  { left: '36%', color: '#fde68a', dx: 12, delay: 1100 },
  { left: '50%', color: '#fbbf24', dx: -14, delay: 250 },
  { left: '64%', color: '#f97316', dx: 10, delay: 800 },
  { left: '78%', color: '#fde68a', dx: -12, delay: 1400 },
  { left: '92%', color: '#fbbf24', dx: 8, delay: 350 },
]

const GOLD_STARS = [
  { top: '12%', left: '70%', size: 14, delay: 0 },
  { top: '46%', left: '88%', size: 10, delay: 500 },
  { top: '74%', left: '10%', size: 14, delay: 900 },
]

// Karta ustidagi mavzuli qatlamlar. Ota konteyner: `absolute inset-0 overflow-hidden rounded-2xl`.
export function LevelCardFx({ fx }) {
  if (fx === 'start') {
    return (
      <>
        <span className="absolute inset-0 bg-gradient-to-t from-sky-300/30 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
        {BUBBLES.map(({ left, size, dx, delay }) => (
          <span
            key={left}
            style={{ left, width: size, height: size, '--dx': `${dx}px`, animationDelay: `${delay}ms` }}
            className="absolute -bottom-3 rounded-full border border-sky-400/80 bg-white/50 opacity-0 group-hover:motion-safe:animate-bubble"
          />
        ))}
        {KID_STARS.map(({ top, left, size, delay }) => (
          <Sparkle
            key={left}
            style={{ top, left, width: size, height: size, animationDelay: `${delay}ms` }}
            className="absolute fill-amber-400 text-amber-400 opacity-0 group-hover:motion-safe:animate-twinkle"
          />
        ))}
      </>
    )
  }

  if (fx === 'pro') {
    return (
      <>
        <span className="absolute inset-0 bg-gradient-to-t from-ocean-600/20 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        {SPEED_LINES.map(({ top, width, delay }) => (
          <span
            key={top}
            style={{ top, width, animationDelay: `${delay}ms` }}
            className="absolute left-0 h-0.5 rounded-full bg-gradient-to-r from-transparent via-ocean-600/70 to-transparent opacity-0 group-hover:motion-safe:animate-speed"
          />
        ))}
        <span className="absolute inset-x-0 bottom-0 h-10 overflow-hidden opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <svg
            viewBox="0 0 120 12"
            preserveAspectRatio="none"
            fill="currentColor"
            style={{ animationDuration: '5s' }}
            className="absolute bottom-0 h-10 w-[200%] text-ocean-600/20 motion-safe:animate-wave"
          >
            <path d={WAVE_PATH} />
          </svg>
        </span>
      </>
    )
  }

  return (
    <>
      <span className="absolute inset-0 bg-gradient-to-br from-amber-300/30 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <span className="absolute inset-y-0 -left-1/3 w-1/4 skew-x-[-18deg] bg-gradient-to-r from-transparent via-amber-200/60 to-transparent opacity-0 group-hover:motion-safe:animate-sweep" />
      {CONFETTI.map(({ left, color, dx, delay }) => (
        <span
          key={left}
          style={{ left, backgroundColor: color, '--dx': `${dx}px`, animationDelay: `${delay}ms` }}
          className="absolute top-0 h-2 w-1.5 rounded-[1px] opacity-0 group-hover:motion-safe:animate-confetti"
        />
      ))}
      {GOLD_STARS.map(({ top, left, size, delay }) => (
        <Sparkle
          key={left}
          style={{ top, left, width: size, height: size, animationDelay: `${delay}ms` }}
          className="absolute fill-amber-400 text-amber-400 opacity-0 group-hover:motion-safe:animate-twinkle"
        />
      ))}
    </>
  )
}
