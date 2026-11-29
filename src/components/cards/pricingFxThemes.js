// Narxlar sahifasi kartalarining mavzulari (PricingFx.jsx, VisitCard.jsx, WhyCard.jsx ishlatadi).
// Alohida faylda: komponent fayllaridan faqat komponent eksport qilinsin (Fast Refresh uchun).
import { Baby, Heart, Sun, Thermometer } from 'lucide-react'

// Bir martalik tashrif kartalari
export const FX_BY_VISIT = {
  'erta-seans': 'sunrise',
  'standart-seans': 'cool',
  'bolalar-chipta': 'kids',
  'sauna-basseyn': 'relax',
}

export const VISIT_THEMES = {
  // Ertalabki seans: quyosh ko'tariladi
  sunrise: {
    icon: Sun,
    iconAnim: 'group-hover:motion-safe:animate-orbit',
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(251_191_36)_22%,rgb(249_115_22)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_18px_44px_rgb(245_158_11/0.35)]',
    spot: 'bg-[radial-gradient(260px_circle_at_var(--mx,50%)_var(--my,50%),rgb(251_191_36/0.22),transparent_70%)]',
    bar: 'bg-amber-500',
    iconBox: 'group-hover:bg-amber-500 group-hover:text-white group-hover:shadow-[0_0_18px_rgb(245_158_11/0.55)]',
    price: 'group-hover:text-amber-600',
  },
  // Standart seans: suv va harorat
  cool: {
    icon: Thermometer,
    iconAnim: 'group-hover:motion-safe:animate-hop',
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(34_211_238)_22%,rgb(8_126_139)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_18px_44px_rgb(8_126_139/0.35)]',
    spot: 'bg-[radial-gradient(260px_circle_at_var(--mx,50%)_var(--my,50%),rgb(34_211_238/0.2),transparent_70%)]',
    bar: 'bg-cyan-500',
    iconBox: 'group-hover:bg-ocean-600 group-hover:text-white group-hover:shadow-[0_0_18px_rgb(8_126_139/0.5)]',
    price: 'group-hover:text-ocean-600',
  },
  // Bolalar chiptasi: konfetti va yulduzchalar
  kids: {
    icon: Baby,
    iconAnim: 'group-hover:motion-safe:animate-wiggle',
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(251_191_36)_22%,rgb(244_114_182)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_18px_44px_rgb(244_114_182/0.32)]',
    spot: 'bg-[radial-gradient(260px_circle_at_var(--mx,50%)_var(--my,50%),rgb(244_114_182/0.18),transparent_70%)]',
    bar: 'bg-pink-400',
    iconBox: 'group-hover:bg-pink-500 group-hover:text-white group-hover:shadow-[0_0_18px_rgb(236_72_153/0.5)]',
    price: 'group-hover:text-pink-600',
  },
  // Sauna + basseyn: iliq bug' va yurak urishi
  relax: {
    icon: Heart,
    iconAnim: 'group-hover:motion-safe:animate-beat',
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(251_146_60)_22%,rgb(244_63_94)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_18px_44px_rgb(244_63_94/0.3)]',
    spot: 'bg-[radial-gradient(260px_circle_at_var(--mx,50%)_var(--my,50%),rgb(251_146_60/0.2),transparent_70%)]',
    bar: 'bg-rose-500',
    iconBox: 'group-hover:bg-rose-500 group-hover:text-white group-hover:shadow-[0_0_18px_rgb(244_63_94/0.5)]',
    price: 'group-hover:text-rose-600',
  },
}

// "Nega bizning a'zolarimiz AquaPoolni tanlaydi?" kartalari: mavzu kaliti sahifadagi WHY_US ma'lumotida (fx)
export const WHY_THEMES = {
  // Muzlatish: muzdek havorang, qor parchalari
  freeze: {
    iconAnim: 'group-hover:motion-safe:animate-hop',
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(125_211_252)_22%,rgb(56_189_248)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_18px_44px_rgb(56_189_248/0.35)]',
    spot: 'bg-[radial-gradient(280px_circle_at_var(--mx,50%)_var(--my,50%),rgb(125_211_252/0.25),transparent_70%)]',
    bar: 'bg-sky-400',
    iconBox: 'group-hover:bg-sky-500 group-hover:text-white group-hover:shadow-[0_0_18px_rgb(14_165_233/0.5)]',
    note: 'group-hover:text-sky-700',
  },
  // Toza suv: yashil-ko'k, pufakchalar
  lab: {
    iconAnim: 'group-hover:motion-safe:animate-wiggle',
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(16_185_129)_22%,rgb(8_126_139)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_18px_44px_rgb(16_185_129/0.32)]',
    spot: 'bg-[radial-gradient(280px_circle_at_var(--mx,50%)_var(--my,50%),rgb(16_185_129/0.18),transparent_70%)]',
    bar: 'bg-emerald-500',
    iconBox: 'group-hover:bg-emerald-500 group-hover:text-white group-hover:shadow-[0_0_18px_rgb(16_185_129/0.5)]',
    note: 'group-hover:text-emerald-700',
  },
  // To'lov: oltin, tangalar va yaltirash
  pay: {
    iconAnim: 'group-hover:motion-safe:animate-tap',
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(251_191_36)_22%,rgb(16_185_129)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_18px_44px_rgb(245_158_11/0.32)]',
    spot: 'bg-[radial-gradient(280px_circle_at_var(--mx,50%)_var(--my,50%),rgb(251_191_36/0.2),transparent_70%)]',
    bar: 'bg-amber-500',
    iconBox: 'group-hover:bg-amber-500 group-hover:text-white group-hover:shadow-[0_0_18px_rgb(245_158_11/0.5)]',
    note: 'group-hover:text-amber-700',
  },
}

