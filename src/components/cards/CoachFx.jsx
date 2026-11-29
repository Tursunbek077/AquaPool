import { Leaf, LifeBuoy, Sparkle, Trophy } from 'lucide-react'
import { COACH_THEMES } from './coachFxThemes'

// Bosh sahifadagi murabbiy kartalarining mavzuli effektlari (CoachCard `fx` parametri):
//  license  - Farrux (FINA litsenziyasi): rasmiy muhr bosiladi, gologramma nuri, oltin yulduzchalar
//  wellness - Dilnoza (Aqua Wellness): nafas oluvchi halqalar, tushuvchi barglar, sokin to'lqin
//  rescue   - Malika (Red Cross qutqaruvchi): aylanuvchi qutqaruv halqasi, qizil to'lqin halqalari, tinch nur
//  champion - Sardor (chempion): tezlik chiziqlari, kubok sakrab chiqadi, oltin konfetti
// Animatsiyalar `motion-safe:` bilan: "harakatni kamaytirish" yoqilganda faqat rang va zoom qoladi.

const WAVE_PATH = 'M0 6 Q15 0 30 6 T60 6 T90 6 T120 6 V12 H0 Z'

// Aylanuvchi rangli chegara nuri (karta orqasida)
export function CoachRing({ fx }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -inset-0.5 overflow-hidden rounded-[18px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
    >
      <span
        className={`absolute left-1/2 top-1/2 aspect-square w-[220%] -translate-x-1/2 -translate-y-1/2 motion-safe:animate-orbit ${COACH_THEMES[fx].ring}`}
      />
    </span>
  )
}

const LICENSE_STARS = [
  { top: '12%', left: '12%', size: 14, delay: 0 },
  { top: '30%', left: '86%', size: 10, delay: 500 },
  { top: '58%', left: '8%', size: 12, delay: 900 },
  { top: '72%', left: '90%', size: 14, delay: 300 },
]

const PETALS = [
  { left: '10%', dx: 18, delay: 0, size: 16 },
  { left: '28%', dx: -22, delay: 900, size: 12 },
  { left: '48%', dx: 20, delay: 400, size: 18 },
  { left: '66%', dx: -16, delay: 1300, size: 13 },
  { left: '84%', dx: 22, delay: 700, size: 16 },
]

const SPEED_LINES = [
  { top: '14%', width: '55%', delay: 0 },
  { top: '30%', width: '38%', delay: 300 },
  { top: '46%', width: '62%', delay: 550 },
  { top: '62%', width: '44%', delay: 150 },
  { top: '78%', width: '58%', delay: 700 },
]

const CONFETTI = [
  { left: '10%', color: '#fbbf24', dx: 14, delay: 0 },
  { left: '24%', color: '#f97316', dx: -10, delay: 500 },
  { left: '38%', color: '#ffffff', dx: 12, delay: 1100 },
  { left: '52%', color: '#fbbf24', dx: -14, delay: 250 },
  { left: '66%', color: '#f97316', dx: 10, delay: 800 },
  { left: '80%', color: '#ffffff', dx: -12, delay: 1400 },
  { left: '92%', color: '#fbbf24', dx: 8, delay: 350 },
]

// Rasm ustidagi mavzuli qatlamlar. Ota konteyner: `absolute inset-0 overflow-hidden rounded-xl`.
export function CoachPhotoFx({ fx }) {
  if (fx === 'license') {
    return (
      <>
        {/* Gologramma: oltin-kumush nur kursor bilan siljiydi */}
        <span className="absolute inset-0 opacity-0 transition-opacity duration-500 [background-image:linear-gradient(115deg,transparent_30%,rgb(251_191_36/0.28)_45%,rgb(255_255_255/0.35)_52%,rgb(251_191_36/0.22)_58%,transparent_72%)] [background-position:calc(50%_+_var(--rx,0)*60%)_0] [background-size:280%_100%] group-hover:opacity-100" />
        <span className="absolute inset-y-0 -left-1/3 w-1/4 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover:motion-safe:animate-sweep" />
        {LICENSE_STARS.map(({ top, left, size, delay }) => (
          <Sparkle
            key={`${top}-${left}`}
            style={{ top, left, width: size, height: size, animationDelay: `${delay}ms` }}
            className="absolute fill-amber-300 text-amber-300 opacity-0 group-hover:motion-safe:animate-twinkle"
          />
        ))}
        {/* Rasmiy muhr "uriladi" */}
        <span className="absolute right-3 top-3 grid size-16 -rotate-12 place-items-center rounded-full border-2 border-amber-300 bg-navy-900/75 text-center font-display text-[9px] font-extrabold leading-tight tracking-wider text-amber-200 opacity-0 shadow-lg backdrop-blur group-hover:motion-safe:animate-stamp">
          <span>
            FINA
            <br />
            LEVEL 3
          </span>
        </span>
      </>
    )
  }

  if (fx === 'rescue') {
    return (
      <>
        <span className="absolute inset-0 bg-gradient-to-t from-red-500/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        {/* Pastdan tarqaluvchi qizil halqalar: "yordam signali" */}
        {[0, 700, 1400].map((ms) => (
          <span
            key={ms}
            style={{ animationDelay: `${ms}ms`, animationDuration: '2.4s' }}
            className="absolute bottom-0 left-1/2 -ml-16 -mb-16 size-32 rounded-full border-2 border-red-300/90 opacity-0 group-hover:motion-safe:animate-ripple"
          />
        ))}
        {/* Qutqaruv halqasi sakrab chiqadi va sekin aylanadi */}
        <span
          style={{ animationDelay: '150ms' }}
          className="absolute right-3 top-3 opacity-0 group-hover:motion-safe:animate-pop-in"
        >
          <span className="grid size-12 place-items-center rounded-full bg-white text-red-600 shadow-[0_0_24px_6px_rgb(239_68_68/0.45)]">
            <LifeBuoy className="size-8 group-hover:motion-safe:animate-orbit" style={{ animationDuration: '6s' }} aria-hidden="true" />
          </span>
        </span>
      </>
    )
  }

  if (fx === 'wellness') {
    return (
      <>
        <span className="absolute inset-0 bg-gradient-to-t from-emerald-400/35 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
        {/* Nafas oluvchi halqalar: sekin kengayib so'nadi */}
        {[0, 1200, 2400].map((ms) => (
          <span
            key={ms}
            style={{ animationDelay: `${ms}ms`, animationDuration: '3.6s' }}
            className="absolute left-1/2 top-1/2 -ml-20 -mt-20 size-40 rounded-full border-2 border-white/80 opacity-0 group-hover:motion-safe:animate-ripple"
          />
        ))}
        {/* Sekin tushayotgan barglar */}
        {PETALS.map(({ left, dx, delay, size }) => (
          <Leaf
            key={left}
            style={{
              left,
              width: size,
              height: size,
              '--dx': `${dx}px`,
              animationDelay: `${delay}ms`,
              animationDuration: '4.8s',
            }}
            className="absolute top-0 fill-emerald-300/80 text-emerald-100 opacity-0 group-hover:motion-safe:animate-confetti"
          />
        ))}
        {/* Pastda sokin to'lqin */}
        <span className="absolute inset-x-0 bottom-0 h-10 overflow-hidden opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <svg
            viewBox="0 0 120 12"
            preserveAspectRatio="none"
            fill="currentColor"
            style={{ animationDuration: '6s' }}
            className="absolute bottom-0 h-10 w-[200%] text-white/35 motion-safe:animate-wave"
          >
            <path d={WAVE_PATH} />
          </svg>
        </span>
      </>
    )
  }

  return (
    <>
      <span className="absolute inset-0 bg-gradient-to-t from-orange-500/30 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      {/* Tezlik chiziqlari */}
      {SPEED_LINES.map(({ top, width, delay }) => (
        <span
          key={top}
          style={{ top, width, animationDelay: `${delay}ms` }}
          className="absolute left-0 h-0.5 rounded-full bg-gradient-to-r from-transparent via-white/90 to-transparent opacity-0 group-hover:motion-safe:animate-speed"
        />
      ))}
      {/* Oltin konfetti */}
      {CONFETTI.map(({ left, color, dx, delay }) => (
        <span
          key={left}
          style={{ left, backgroundColor: color, '--dx': `${dx}px`, animationDelay: `${delay}ms` }}
          className="absolute top-0 h-2 w-1.5 rounded-[1px] opacity-0 group-hover:motion-safe:animate-confetti"
        />
      ))}
      {/* Kubok sakrab chiqadi va o'ynab turadi */}
      <span
        style={{ animationDelay: '150ms' }}
        className="absolute right-3 top-3 opacity-0 group-hover:motion-safe:animate-pop-in"
      >
        <span
          style={{ animationDelay: '800ms' }}
          className="grid size-12 place-items-center rounded-full bg-gradient-to-br from-amber-300 to-orange-500 text-white shadow-[0_0_24px_6px_rgb(251_146_60/0.55)] group-hover:motion-safe:animate-hop"
        >
          <Trophy className="size-6" aria-hidden="true" />
        </span>
      </span>
    </>
  )
}
