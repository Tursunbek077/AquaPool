// Mening bronlarim kartalarining mavzulari (BookingCard bron holatiga qarab tanlaydi).
// Alohida faylda: komponent fayllaridan faqat komponent eksport qilinsin (Fast Refresh uchun).
//  confirmed - yashil: yaltirash va yulduzchalar, tasdiq kodi nur sochadi
//  pending   - sariq: kutish halqalari tarqaladi, kod yumshoq nurlanadi
//  closed    - bekor qilingan / rad etilgan: faqat yengil qizil soya (aylanuvchi nursiz)

export const BOOKING_FX = {
  confirmed: {
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(16_185_129)_22%,rgb(8_126_139)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_16px_40px_rgb(16_185_129/0.28)]',
    spot: 'bg-[radial-gradient(300px_circle_at_var(--mx,50%)_var(--my,50%),rgb(16_185_129/0.12),transparent_70%)]',
    code: 'group-hover:border-emerald-500 group-hover:bg-white group-hover:text-emerald-700 group-hover:shadow-[0_0_20px_rgb(16_185_129/0.35)]',
    icon: 'group-hover:text-emerald-600',
    star: 'fill-emerald-300 text-emerald-300',
    wave: 'border-emerald-400',
  },
  pending: {
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(245_158_11)_22%,rgb(251_191_36)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_16px_40px_rgb(245_158_11/0.28)]',
    spot: 'bg-[radial-gradient(300px_circle_at_var(--mx,50%)_var(--my,50%),rgb(245_158_11/0.13),transparent_70%)]',
    code: 'group-hover:border-amber-500 group-hover:bg-white group-hover:text-amber-700 group-hover:shadow-[0_0_20px_rgb(245_158_11/0.35)]',
    icon: 'group-hover:text-amber-600',
    star: 'fill-amber-300 text-amber-300',
    wave: 'border-amber-400',
  },
  closed: {
    ring: null,
    shadow: 'group-hover:shadow-[0_16px_36px_rgb(220_38_38/0.18)]',
    spot: 'bg-[radial-gradient(300px_circle_at_var(--mx,50%)_var(--my,50%),rgb(239_68_68/0.08),transparent_70%)]',
    code: '',
    icon: 'group-hover:text-red-500',
    star: '',
    wave: '',
  },
}

export function bookingFxKey(status) {
  if (status === 'confirmed') return 'confirmed'
  if (status === 'pending') return 'pending'
  return 'closed'
}
