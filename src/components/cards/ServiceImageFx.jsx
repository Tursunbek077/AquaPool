import { Sparkle } from 'lucide-react'
import GalleryFx from './GalleryFx'

// Xizmat kartasi rasmi ustidagi mavzuli qatlamlar (ota konteyner: `absolute inset-0 overflow-hidden`, ajdodda `group`).
// fx: wave | bubbles | focus | pulse | sauna | gym (mavzular: serviceFxThemes.js)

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
export default function ServiceImageFx({ fx }) {
  // Sauna va trenajyor qatlamlari galereyadagi effektlar bilan bir xil
  if (fx === 'sauna' || fx === 'gym') return <GalleryFx fx={fx} />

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
