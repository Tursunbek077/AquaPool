// Murabbiy kartalari effektlarining mavzulari (CoachFx.jsx komponentlari ishlatadi).
// Alohida faylda: komponent fayllaridan faqat komponent eksport qilinsin (Fast Refresh uchun).

export const FX_BY_COACH = {
  'farrux-rahimov': 'license',
  'dilnoza-karimova': 'wellness',
  'sardor-yoldoshev': 'champion',
  'malika-alimova': 'rescue',
}

export const COACH_THEMES = {
  // FINA litsenziyali bosh murabbiy: rasmiy, oltin va to'q ko'k
  license: {
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(7_31_48)_22%,rgb(251_191_36)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_20px_48px_rgb(7_31_48/0.35)]',
    spot: 'bg-[radial-gradient(300px_circle_at_var(--mx,50%)_var(--my,50%),rgb(251_191_36/0.16),transparent_70%)]',
    bar: 'bg-amber-500',
    fill: 'bg-amber-100',
    accent: 'group-hover:text-amber-600',
  },
  // Aqua Wellness: sokin, yashil va ko'k-yashil
  wellness: {
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(16_185_129)_22%,rgb(8_126_139)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_20px_48px_rgb(16_185_129/0.3)]',
    spot: 'bg-[radial-gradient(300px_circle_at_var(--mx,50%)_var(--my,50%),rgb(16_185_129/0.16),transparent_70%)]',
    bar: 'bg-emerald-500',
    fill: 'bg-emerald-100',
    accent: 'group-hover:text-emerald-600',
  },
  // Qutqaruvchi instruktor (Red Cross): ishonch va xavfsizlik, qizil va oq
  rescue: {
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(220_38_38)_22%,rgb(254_202_202)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_20px_48px_rgb(220_38_38/0.32)]',
    spot: 'bg-[radial-gradient(300px_circle_at_var(--mx,50%)_var(--my,50%),rgb(239_68_68/0.16),transparent_70%)]',
    bar: 'bg-red-500',
    fill: 'bg-red-100',
    accent: 'group-hover:text-red-600',
  },
  // Yoshlar chempioni: tez, oltin va to'q sariq
  champion: {
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(251_191_36)_22%,rgb(249_115_22)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_20px_48px_rgb(249_115_22/0.35)]',
    spot: 'bg-[radial-gradient(300px_circle_at_var(--mx,50%)_var(--my,50%),rgb(249_115_22/0.16),transparent_70%)]',
    bar: 'bg-orange-500',
    fill: 'bg-orange-100',
    accent: 'group-hover:text-orange-600',
  },
}
