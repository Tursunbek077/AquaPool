// Mijoz fikri kartalari effektlarining mavzulari (ReviewFx.jsx va ReviewCard.jsx ishlatadi).
// Alohida faylda: komponent fayllaridan faqat komponent eksport qilinsin (Fast Refresh uchun).

export const FX_BY_REVIEW = {
  shahnoza: 'clean',
  azizbek: 'vip',
  dilnoza: 'care',
}

export const REVIEW_THEMES = {
  // Ona va toza suv: havorang, pufakchalar va to'lqin
  clean: {
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(34_211_238)_22%,rgb(8_126_139)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_20px_48px_rgb(8_126_139/0.32)]',
    spot: 'bg-[radial-gradient(300px_circle_at_var(--mx,50%)_var(--my,50%),rgb(34_211_238/0.18),transparent_70%)]',
    bar: 'bg-cyan-500',
    quote: 'group-hover:text-cyan-500',
    star: 'group-hover:[filter:drop-shadow(0_0_5px_rgb(34_211_238/0.9))]',
    halo: 'border-cyan-500',
    avatar: 'group-hover:bg-cyan-600',
  },
  // VIP a'zo: oltin va to'q ko'k, yaltirash
  vip: {
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(7_31_48)_22%,rgb(251_191_36)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_20px_48px_rgb(7_31_48/0.35)]',
    spot: 'bg-[radial-gradient(300px_circle_at_var(--mx,50%)_var(--my,50%),rgb(251_191_36/0.2),transparent_70%)]',
    bar: 'bg-amber-500',
    quote: 'group-hover:text-amber-500',
    star: 'group-hover:[filter:drop-shadow(0_0_6px_rgb(251_191_36))]',
    halo: 'border-amber-500',
    avatar: 'group-hover:bg-navy-800',
  },
  // Shifokor: yurak urishi (kardiogramma) va yumshoq pushti
  care: {
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(251_113_133)_22%,rgb(16_185_129)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_20px_48px_rgb(244_63_94/0.28)]',
    spot: 'bg-[radial-gradient(300px_circle_at_var(--mx,50%)_var(--my,50%),rgb(251_113_133/0.16),transparent_70%)]',
    bar: 'bg-rose-500',
    quote: 'group-hover:text-rose-500',
    star: 'group-hover:[filter:drop-shadow(0_0_5px_rgb(251_113_133/0.9))]',
    halo: 'border-rose-500',
    avatar: 'group-hover:bg-rose-500',
  },
}
