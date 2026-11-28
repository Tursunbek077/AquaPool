// Galereya kartalari effektlarining mavzulari (GalleryFx.jsx va GalleryCard.jsx ishlatadi).
// Alohida faylda: komponent fayllaridan faqat komponent eksport qilinsin (Fast Refresh uchun).
import { Citrus, Dumbbell, Flame, Waves } from 'lucide-react'

export const GALLERY_THEMES = {
  // Olimpiya basseyni: havorang, suv yaltirashi
  pool: {
    icon: Waves,
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(34_211_238)_22%,rgb(8_126_139)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_20px_48px_rgb(8_126_139/0.4)]',
    spot: 'bg-[radial-gradient(260px_circle_at_var(--mx,50%)_var(--my,50%),rgb(34_211_238/0.3),transparent_70%)]',
    chip: 'from-cyan-300 to-ocean-600',
    glow: 'shadow-[0_0_18px_4px_rgb(34_211_238/0.5)]',
    bar: 'bg-cyan-300',
  },
  // Fin saunasi: iliq to'q sariq, bug'
  sauna: {
    icon: Flame,
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(251_191_36)_22%,rgb(234_88_12)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_20px_48px_rgb(234_88_12/0.4)]',
    spot: 'bg-[radial-gradient(260px_circle_at_var(--mx,50%)_var(--my,50%),rgb(251_146_60/0.32),transparent_70%)]',
    chip: 'from-amber-300 to-orange-600',
    glow: 'shadow-[0_0_18px_4px_rgb(251_146_60/0.55)]',
    bar: 'bg-amber-300',
  },
  // Trenajyor zali: kuchli, qizil-to'q sariq
  gym: {
    icon: Dumbbell,
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(248_113_113)_22%,rgb(249_115_22)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_20px_48px_rgb(239_68_68/0.38)]',
    spot: 'bg-[radial-gradient(260px_circle_at_var(--mx,50%)_var(--my,50%),rgb(248_113_113/0.3),transparent_70%)]',
    chip: 'from-red-400 to-orange-600',
    glow: 'shadow-[0_0_18px_4px_rgb(248_113_113/0.5)]',
    bar: 'bg-red-300',
  },
  // Fito-bar: yashil, yangi mevalar
  bar: {
    icon: Citrus,
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(163_230_53)_22%,rgb(16_185_129)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_20px_48px_rgb(101_163_13/0.4)]',
    spot: 'bg-[radial-gradient(260px_circle_at_var(--mx,50%)_var(--my,50%),rgb(163_230_53/0.3),transparent_70%)]',
    chip: 'from-lime-300 to-emerald-600',
    glow: 'shadow-[0_0_18px_4px_rgb(163_230_53/0.5)]',
    bar: 'bg-lime-300',
  },
}
