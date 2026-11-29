// Tarif kartalari effektlarining mavzu ranglari (TariffFx.jsx komponentlari ishlatadi).
// Alohida faylda: komponent fayllaridan faqat komponent eksport qilinsin (Fast Refresh uchun).

export const FX_BY_TARIFF = { basic: 'starter', 'standard-pro': 'pro', 'premium-vip': 'vip', family: 'family' }

export const FX_THEMES = {
  starter: {
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(251_191_36)_22%,rgb(56_189_248)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_20px_48px_rgb(56_189_248/0.35)]',
    spot: 'bg-[radial-gradient(300px_circle_at_var(--mx,50%)_var(--my,50%),rgb(251_191_36/0.2),transparent_70%)]',
    check: 'group-hover:text-amber-500',
    ringAlways: false,
  },
  // Standard Pro: bug' (sauna), tezlik va chuqur ko'k-yashil to'lqin
  pro: {
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(8_126_139)_22%,rgb(103_232_249)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_20px_48px_rgb(8_126_139/0.35)]',
    spot: 'bg-[radial-gradient(300px_circle_at_var(--mx,50%)_var(--my,50%),rgb(8_126_139/0.16),transparent_70%)]',
    check: 'group-hover:text-ocean-700',
    ringAlways: false,
  },
  vip: {
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(180_83_9)_18%,rgb(251_191_36)_30%,rgb(253_230_138)_38%,transparent_55%)]',
    shadow: 'shadow-[0_14px_40px_rgb(245_158_11/0.22)] group-hover:shadow-[0_24px_60px_rgb(245_158_11/0.5)]',
    spot: 'bg-[radial-gradient(300px_circle_at_var(--mx,50%)_var(--my,50%),rgb(251_191_36/0.24),transparent_70%)]',
    check: 'group-hover:text-amber-500',
    ringAlways: true,
  },
  family: {
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(251_113_133)_22%,rgb(251_191_36)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_20px_48px_rgb(251_113_133/0.35)]',
    spot: 'bg-[radial-gradient(300px_circle_at_var(--mx,50%)_var(--my,50%),rgb(251_113_133/0.18),transparent_70%)]',
    check: 'group-hover:text-rose-500',
    ringAlways: false,
  },
}
