// To'q bannerlar (Chegirma, Narxlar konsultatsiyasi) uchun fon animatsiyasi: suv ostidagi nur dog'lari, pufakchalar,
// to'lqin, vaqti-vaqti bilan o'tuvchi yaltirash va kursor ortidan yuruvchi yorug'lik.
// Ota banner: `group/banner relative isolate overflow-hidden` va createTiltHandlers(0) dan onPointerMove/onPointerLeave bo'lishi kerak.
// tone: "navy" (to'q ko'k fon) | "ocean" (havorang-yashil fon). Animatsiyalar `motion-safe:` bilan.

const WAVE_PATH = 'M0 6 Q15 0 30 6 T60 6 T90 6 T120 6 V12 H0 Z'

const BUBBLES = [
  { left: '6%', size: 10, dx: 8, delay: 0, duration: 7 },
  { left: '18%', size: 16, dx: -10, delay: 2.2, duration: 9 },
  { left: '34%', size: 8, dx: 6, delay: 4.1, duration: 6.5 },
  { left: '52%', size: 14, dx: -8, delay: 1.1, duration: 8.5 },
  { left: '68%', size: 10, dx: 10, delay: 3.3, duration: 7.5 },
  { left: '82%', size: 18, dx: -6, delay: 0.6, duration: 10 },
  { left: '94%', size: 12, dx: 8, delay: 5, duration: 8 },
]

const TONES = {
  navy: {
    blobA: 'bg-ocean-600/35',
    blobB: 'bg-cyan-400/20',
    spot: 'rgb(34_211_238/0.14)',
    bubble: 'border-cyan-300/50 bg-white/10',
    wave: 'text-ocean-600/20',
  },
  ocean: {
    blobA: 'bg-cyan-300/25',
    blobB: 'bg-white/15',
    spot: 'rgb(255_255_255/0.16)',
    bubble: 'border-white/50 bg-white/10',
    wave: 'text-white/10',
  },
}

export default function BannerAmbient({ tone = 'navy' }) {
  const t = TONES[tone]
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <span className={`absolute -left-24 -top-24 size-80 rounded-full ${t.blobA} blur-3xl motion-safe:animate-caustic`} />
      <span
        style={{ animationDelay: '2s', animationDirection: 'reverse' }}
        className={`absolute -bottom-28 right-10 size-72 rounded-full ${t.blobB} blur-3xl motion-safe:animate-caustic`}
      />
      <span
        style={{ backgroundImage: `radial-gradient(360px circle at var(--mx,50%) var(--my,50%), ${t.spot.replaceAll('_', ' ')}, transparent 70%)` }}
        className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/banner:opacity-100"
      />
      {BUBBLES.map(({ left, size, dx, delay, duration }) => (
        <span
          key={left}
          style={{ left, width: size, height: size, '--dx': `${dx}px`, animationDelay: `${delay}s`, animationDuration: `${duration}s` }}
          className={`absolute -bottom-4 rounded-full border ${t.bubble} opacity-0 motion-safe:animate-bubble`}
        />
      ))}
      <span className="absolute inset-y-0 -left-1/3 w-1/5 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/[0.06] to-transparent motion-safe:animate-shine" />
      <svg
        viewBox="0 0 120 12"
        preserveAspectRatio="none"
        fill="currentColor"
        style={{ animationDuration: '9s' }}
        className={`absolute bottom-0 h-12 w-[200%] ${t.wave} motion-safe:animate-wave`}
      >
        <path d={WAVE_PATH} />
      </svg>
    </div>
  )
}
