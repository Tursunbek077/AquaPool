import { Crown, Heart, Sparkle } from 'lucide-react'
import { REVIEW_THEMES } from './reviewFxThemes'

// Bosh sahifadagi mijoz fikri kartalarining mavzuli effektlari (ReviewCard `fx` parametri):
//  clean - Shahnoza (toza suv): ko'tarilayotgan pufakchalar va pastda sokin to'lqin
//  vip   - Azizbek (VIP a'zo): oltin yaltirash, miltillovchi yulduzchalar, toj
//  care  - Dilnoza (shifokor): kardiogramma chizig'i yuguradi, yuraklar ko'tariladi
// Animatsiyalar `motion-safe:` bilan: "harakatni kamaytirish" yoqilganda faqat rang va soya qoladi.

const WAVE_PATH = 'M0 6 Q15 0 30 6 T60 6 T90 6 T120 6 V12 H0 Z'
// Kardiogramma: tekis chiziq va ikki marta "urish" (karta pastki chetida, matn ustiga chiqmaydi), pathLength=100 bilan ishlatiladi
const ECG_PATH = 'M0 6 H52 L62 6 L70 1.2 L80 10.8 L88 3 L94 6 H144 L154 6 L162 0.6 L172 11.4 L180 3.6 L186 6 H240'

// Aylanuvchi rangli chegara nuri (karta orqasida)
export function ReviewRing({ fx }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -inset-0.5 overflow-hidden rounded-[18px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
    >
      <span
        className={`absolute left-1/2 top-1/2 aspect-square w-[220%] -translate-x-1/2 -translate-y-1/2 motion-safe:animate-orbit ${REVIEW_THEMES[fx].ring}`}
      />
    </span>
  )
}

const BUBBLES = [
  { left: '8%', size: 10, dx: 8, delay: 0 },
  { left: '24%', size: 16, dx: -10, delay: 700 },
  { left: '42%', size: 8, dx: 6, delay: 300 },
  { left: '60%', size: 14, dx: -8, delay: 1100 },
  { left: '78%', size: 10, dx: 10, delay: 500 },
  { left: '92%', size: 12, dx: -6, delay: 1400 },
]

const SPARKLES = [
  { top: '10%', left: '62%', size: 14, delay: 0 },
  { top: '34%', left: '90%', size: 10, delay: 600 },
  { top: '70%', left: '6%', size: 12, delay: 1000 },
  { top: '82%', left: '70%', size: 14, delay: 300 },
]

const HEARTS = [
  { left: '12%', size: 14, dx: 10, delay: 0 },
  { left: '36%', size: 10, dx: -12, delay: 800 },
  { left: '64%', size: 16, dx: 12, delay: 400 },
  { left: '88%', size: 12, dx: -8, delay: 1200 },
]

// Karta ustidagi mavzuli qatlamlar. Ota konteyner: `absolute inset-0 overflow-hidden rounded-2xl`.
export function ReviewCardFx({ fx }) {
  if (fx === 'clean') {
    return (
      <>
        <span className="absolute inset-0 bg-gradient-to-t from-cyan-400/20 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
        {BUBBLES.map(({ left, size, dx, delay }) => (
          <span
            key={left}
            style={{ left, width: size, height: size, '--dx': `${dx}px`, animationDelay: `${delay}ms` }}
            className="absolute -bottom-3 rounded-full border border-cyan-400/80 bg-white/50 opacity-0 group-hover:motion-safe:animate-bubble"
          />
        ))}
        {/* Pastda sokin to'lqin */}
        <span className="absolute inset-x-0 bottom-0 h-8 overflow-hidden opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <svg
            viewBox="0 0 120 12"
            preserveAspectRatio="none"
            fill="currentColor"
            style={{ animationDuration: '6s' }}
            className="absolute bottom-0 h-8 w-[200%] text-cyan-400/25 motion-safe:animate-wave"
          >
            <path d={WAVE_PATH} />
          </svg>
        </span>
      </>
    )
  }

  if (fx === 'vip') {
    return (
      <>
        <span className="absolute inset-0 bg-gradient-to-br from-amber-300/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span className="absolute inset-y-0 -left-1/3 w-1/4 skew-x-[-18deg] bg-gradient-to-r from-transparent via-amber-200/60 to-transparent opacity-0 group-hover:motion-safe:animate-sweep" />
        {SPARKLES.map(({ top, left, size, delay }) => (
          <Sparkle
            key={`${top}-${left}`}
            style={{ top, left, width: size, height: size, animationDelay: `${delay}ms` }}
            className="absolute fill-amber-400 text-amber-400 opacity-0 group-hover:motion-safe:animate-twinkle"
          />
        ))}
        {/* VIP toji sakrab paydo bo'ladi */}
        <span
          style={{ animationDelay: '150ms' }}
          className="absolute bottom-4 right-4 opacity-0 group-hover:motion-safe:animate-pop-in"
        >
          <span className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-amber-300 to-amber-600 text-white shadow-[0_0_18px_4px_rgb(251_191_36/0.5)]">
            <Crown className="size-4.5" aria-hidden="true" />
          </span>
        </span>
      </>
    )
  }

  return (
    <>
      <span className="absolute inset-0 bg-gradient-to-t from-rose-300/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      {HEARTS.map(({ left, size, dx, delay }) => (
        <Heart
          key={left}
          style={{ left, width: size, height: size, '--dx': `${dx}px`, animationDelay: `${delay}ms` }}
          className="absolute -bottom-3 fill-rose-400 text-rose-400 opacity-0 group-hover:motion-safe:animate-bubble"
        />
      ))}
      {/* Kardiogramma: sust chiziq ustida yorqin nur yuguradi */}
      <svg
        viewBox="0 0 240 12"
        className="absolute inset-x-0 bottom-1 h-6 w-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      >
        <path d={ECG_PATH} pathLength="100" fill="none" strokeWidth="0.7" className="stroke-rose-200" />
        <path
          d={ECG_PATH}
          pathLength="100"
          fill="none"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeDasharray="22 78"
          className="stroke-rose-500 [filter:drop-shadow(0_0_4px_rgb(244_63_94))] motion-safe:animate-trace"
        />
      </svg>
    </>
  )
}
