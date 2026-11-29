import { Heart, Sparkle } from 'lucide-react'
import { SLOT_THEMES } from './slotFxThemes'

// Slot kartasi mavzuli effektlari (jins bo'yicha): water (umumiy), petals (ayollar), speed (erkaklar).
// Faqat bo'sh joyi bor slotlarda. Animatsiyalar `motion-safe:` bilan.

const WAVE_PATH = 'M0 6 Q15 0 30 6 T60 6 T90 6 T120 6 V12 H0 Z'

// Aylanuvchi rangli chegara nuri (karta orqasida)
export function SlotRing({ gender }) {
  const theme = SLOT_THEMES[gender] ?? SLOT_THEMES.mixed
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -inset-0.5 overflow-hidden rounded-[18px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
    >
      <span
        className={`absolute left-1/2 top-1/2 aspect-square w-[220%] -translate-x-1/2 -translate-y-1/2 motion-safe:animate-orbit ${theme.ring}`}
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

const HEARTS = [
  { left: '12%', size: 12, dx: 10, delay: 0 },
  { left: '36%', size: 9, dx: -12, delay: 700 },
  { left: '60%', size: 14, dx: 8, delay: 350 },
  { left: '84%', size: 10, dx: -10, delay: 1000 },
]

const STARS = [
  { top: '12%', left: '72%', size: 12, delay: 0 },
  { top: '44%', left: '90%', size: 9, delay: 600 },
]

const SPEED_LINES = [
  { top: '14%', width: '46%', delay: 0 },
  { top: '34%', width: '32%', delay: 300 },
  { top: '56%', width: '54%', delay: 550 },
  { top: '76%', width: '38%', delay: 150 },
]

// Karta ustidagi qatlamlar. Ota konteyner: `absolute inset-0 overflow-hidden rounded-2xl`.
export function SlotCardFx({ gender }) {
  const fx = (SLOT_THEMES[gender] ?? SLOT_THEMES.mixed).fx

  if (fx === 'petals') {
    return (
      <>
        <span className="absolute inset-0 bg-gradient-to-t from-pink-300/25 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
        {HEARTS.map(({ left, size, dx, delay }) => (
          <Heart
            key={left}
            style={{ left, width: size, height: size, '--dx': `${dx}px`, animationDelay: `${delay}ms` }}
            className="absolute -bottom-4 fill-pink-400 text-pink-400 opacity-0 group-hover:motion-safe:animate-bubble"
          />
        ))}
        {STARS.map(({ top, left, size, delay }) => (
          <Sparkle
            key={left}
            style={{ top, left, width: size, height: size, animationDelay: `${delay}ms` }}
            className="absolute fill-violet-400 text-violet-400 opacity-0 group-hover:motion-safe:animate-twinkle"
          />
        ))}
      </>
    )
  }

  if (fx === 'speed') {
    return (
      <>
        <span className="absolute inset-0 bg-gradient-to-t from-sky-400/20 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        {SPEED_LINES.map(({ top, width, delay }) => (
          <span
            key={top}
            style={{ top, width, animationDelay: `${delay}ms` }}
            className="absolute left-0 h-0.5 rounded-full bg-gradient-to-r from-transparent via-navy-700/60 to-transparent opacity-0 group-hover:motion-safe:animate-speed"
          />
        ))}
      </>
    )
  }

  return (
    <>
      <span className="absolute inset-0 bg-gradient-to-t from-cyan-300/25 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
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
          className="absolute bottom-0 h-8 w-[200%] text-cyan-400/20 motion-safe:animate-wave"
        >
          <path d={WAVE_PATH} />
        </svg>
      </span>
    </>
  )
}
