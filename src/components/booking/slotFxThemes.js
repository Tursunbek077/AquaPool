// Slot kartasi effektlarining mavzulari (SlotFx.jsx va TimeSlotGrid.jsx ishlatadi): jinsga qarab.
// Alohida faylda: komponent fayllaridan faqat komponent eksport qilinsin (Fast Refresh uchun).

export const SLOT_THEMES = {
  // Umumiy / Oila: suv, pufakchalar
  mixed: {
    fx: 'water',
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(34_211_238)_22%,rgb(8_126_139)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_18px_44px_rgb(8_126_139/0.35)]',
    spot: 'bg-[radial-gradient(280px_circle_at_var(--mx,50%)_var(--my,50%),rgb(34_211_238/0.18),transparent_70%)]',
    bar: 'bg-ocean-600',
    chip: 'group-hover:bg-ocean-600 group-hover:text-white',
    halo: 'border-ocean-500',
    btn: 'group-hover:shadow-[0_8px_20px_rgb(8_126_139/0.4)]',
  },
  // Faqat ayollar: pushti, yurakchalar va yulduzchalar
  women: {
    fx: 'petals',
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(244_114_182)_22%,rgb(167_139_250)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_18px_44px_rgb(224_85_154/0.32)]',
    spot: 'bg-[radial-gradient(280px_circle_at_var(--mx,50%)_var(--my,50%),rgb(236_72_153/0.16),transparent_70%)]',
    bar: 'bg-pink-400',
    chip: 'group-hover:bg-pink-500 group-hover:text-white',
    halo: 'border-pink-400',
    btn: 'group-hover:shadow-[0_8px_20px_rgb(224_85_154/0.4)]',
  },
  // Faqat erkaklar: to'q ko'k, tezlik chiziqlari
  men: {
    fx: 'speed',
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(7_31_48)_22%,rgb(56_189_248)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_18px_44px_rgb(7_31_48/0.35)]',
    spot: 'bg-[radial-gradient(280px_circle_at_var(--mx,50%)_var(--my,50%),rgb(14_165_233/0.14),transparent_70%)]',
    bar: 'bg-navy-800',
    chip: 'group-hover:bg-navy-800 group-hover:text-white',
    halo: 'border-navy-700',
    btn: 'group-hover:shadow-[0_8px_20px_rgb(7_31_48/0.4)]',
  },
}
