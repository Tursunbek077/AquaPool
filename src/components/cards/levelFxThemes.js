// Akademiya daraja kartalarining mavzulari (LevelFx.jsx va LevelCard.jsx ishlatadi).
// Alohida faylda: komponent fayllaridan faqat komponent eksport qilinsin (Fast Refresh uchun).

export const FX_BY_LEVEL = {
  'aqua-start': 'start',
  'aqua-pro': 'pro',
  'aqua-champion': 'champion',
}

export const LEVEL_THEMES = {
  // AquaStart: yangi boshlovchi bolalar. Och havorang, pufakchalar, mayin harakat
  start: {
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(56_189_248)_22%,rgb(251_191_36)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_20px_48px_rgb(14_165_233/0.32)]',
    spot: 'bg-[radial-gradient(300px_circle_at_var(--mx,50%)_var(--my,50%),rgb(56_189_248/0.2),transparent_70%)]',
    bar: 'bg-sky-400',
    icon: 'group-hover:bg-sky-500 group-hover:text-white group-hover:shadow-[0_0_20px_rgb(14_165_233/0.5)]',
    iconAnim: 'group-hover:motion-safe:animate-wiggle',
    check: 'group-hover:text-sky-500',
    fill: 'bg-sky-100',
  },
  // AquaPro: o'rta daraja. Chuqur ko'k, tezlik chiziqlari va to'lqin
  pro: {
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(8_126_139)_22%,rgb(103_232_249)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_20px_48px_rgb(8_126_139/0.35)]',
    spot: 'bg-[radial-gradient(300px_circle_at_var(--mx,50%)_var(--my,50%),rgb(8_126_139/0.16),transparent_70%)]',
    bar: 'bg-ocean-600',
    icon: 'group-hover:bg-ocean-600 group-hover:text-white group-hover:shadow-[0_0_20px_rgb(8_126_139/0.5)]',
    iconAnim: 'group-hover:motion-safe:animate-hop',
    check: 'group-hover:text-ocean-700',
    fill: 'bg-cyan-100',
  },
  // AquaChampion: eng yuqori daraja. Oltin, konfetti va yulduzchalar
  champion: {
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(251_191_36)_22%,rgb(249_115_22)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_20px_48px_rgb(249_115_22/0.35)]',
    spot: 'bg-[radial-gradient(300px_circle_at_var(--mx,50%)_var(--my,50%),rgb(251_191_36/0.22),transparent_70%)]',
    bar: 'bg-amber-500',
    icon: 'group-hover:bg-amber-500 group-hover:text-white group-hover:shadow-[0_0_20px_rgb(245_158_11/0.55)]',
    iconAnim: 'group-hover:motion-safe:animate-swing',
    check: 'group-hover:text-amber-600',
    fill: 'bg-amber-100',
  },
}
