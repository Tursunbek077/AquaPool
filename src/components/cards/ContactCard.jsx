import { Sparkle } from 'lucide-react'
import { createTiltHandlers } from '../../utils/cardEffects'
import { cn } from '../../utils/cn'
import { Card } from '../common'

const tilt = createTiltHandlers(5)

// Aloqa kartalarining mavzuli effektlari (ContactCard `fx` parametri):
//  address - Manzil: nuqta sakraydi, qizil "joylashuv" halqalari tarqaladi
//  phone   - Telefon: ikonka jiringlaydi, yashil "qo'ng'iroq to'lqinlari" tarqaladi
//  email   - Email: ikonka silkinadi, atrofda ko'k yulduzchalar yaltiraydi
//  hours   - Ish vaqti: soat belgisi aylanadi, iliq (sariq) nur
// Animatsiyalar `motion-safe:` bilan: "harakatni kamaytirish" yoqilganda faqat rang va soya qoladi.
const THEMES = {
  address: {
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(220_38_38)_22%,rgb(251_146_60)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_16px_36px_rgb(220_38_38/0.28)]',
    spot: 'bg-[radial-gradient(260px_circle_at_var(--mx,50%)_var(--my,50%),rgb(239_68_68/0.14),transparent_70%)]',
    icon: 'group-hover:bg-red-500 group-hover:shadow-[0_0_18px_rgb(239_68_68/0.5)]',
    iconFx: 'group-hover:motion-safe:animate-hop',
    label: 'group-hover:text-red-600',
    wave: 'border-red-400',
  },
  phone: {
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(16_185_129)_22%,rgb(8_126_139)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_16px_36px_rgb(16_185_129/0.28)]',
    spot: 'bg-[radial-gradient(260px_circle_at_var(--mx,50%)_var(--my,50%),rgb(16_185_129/0.14),transparent_70%)]',
    icon: 'group-hover:bg-emerald-500 group-hover:shadow-[0_0_18px_rgb(16_185_129/0.5)]',
    iconFx: 'group-hover:motion-safe:animate-wiggle',
    label: 'group-hover:text-emerald-600',
    wave: 'border-emerald-400',
  },
  email: {
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(14_165_233)_22%,rgb(34_211_238)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_16px_36px_rgb(14_165_233/0.28)]',
    spot: 'bg-[radial-gradient(260px_circle_at_var(--mx,50%)_var(--my,50%),rgb(14_165_233/0.14),transparent_70%)]',
    icon: 'group-hover:bg-sky-500 group-hover:shadow-[0_0_18px_rgb(14_165_233/0.5)]',
    iconFx: 'group-hover:motion-safe:animate-wiggle',
    label: 'group-hover:text-sky-600',
    star: 'fill-sky-300 text-sky-300',
  },
  hours: {
    ring: 'bg-[conic-gradient(from_0deg,transparent_0%,rgb(245_158_11)_22%,rgb(251_191_36)_38%,transparent_55%)]',
    shadow: 'group-hover:shadow-[0_16px_36px_rgb(245_158_11/0.3)]',
    spot: 'bg-[radial-gradient(260px_circle_at_var(--mx,50%)_var(--my,50%),rgb(245_158_11/0.15),transparent_70%)]',
    icon: 'group-hover:bg-amber-500 group-hover:shadow-[0_0_18px_rgb(245_158_11/0.5)]',
    iconFx: 'group-hover:motion-safe:animate-orbit',
    label: 'group-hover:text-amber-600',
  },
}

const STARS = [
  { top: '18%', left: '14%', size: 10, delay: 0 },
  { top: '70%', left: '24%', size: 8, delay: 500 },
  { top: '24%', left: '92%', size: 9, delay: 250 },
]

// Kartadagi mavzuli qatlam (ota: `absolute inset-0 overflow-hidden rounded-2xl`).
// Tarqaluvchi halqalar ikonka markazidan chiqadi: `left-[30px]` (telefon) / `sm:left-9`.
function ContactFx({ fx, theme }) {
  if (fx === 'address' || fx === 'phone') {
    return (
      <span className="absolute left-[30px] top-1/2 sm:left-9">
        {[0, 500, 1000].map((ms) => (
          <span
            key={ms}
            style={{ animationDelay: `${ms}ms`, animationDuration: '2s' }}
            className={`absolute -ml-[18px] -mt-[18px] size-9 rounded-full border-2 opacity-0 group-hover:motion-safe:animate-ripple sm:-ml-5 sm:-mt-5 sm:size-10 ${theme.wave}`}
          />
        ))}
      </span>
    )
  }
  if (fx === 'email') {
    return STARS.map(({ top, left, size, delay }) => (
      <Sparkle
        key={`${top}-${left}`}
        style={{ top, left, width: size, height: size, animationDelay: `${delay}ms` }}
        className={`absolute opacity-0 group-hover:motion-safe:animate-twinkle ${theme.star}`}
      />
    ))
  }
  return null
}

// Aloqa kartasi: ikonka, yorliq va qiymat (telefon/email bo'lsa havola, butun karta bosiladi).
// item: { id: 'address' | 'phone' | 'email' | 'hours', icon, label, value, href }
export default function ContactCard({ item }) {
  const { id, icon: Icon, label, value, href } = item
  const theme = THEMES[id]

  return (
    <div
      {...tilt}
      className="group relative h-full rounded-2xl transition-[translate,transform] duration-300 will-change-transform motion-safe:hover:-translate-y-1"
    >
      {/* Aylanuvchi rangli chegara nuri (karta orqasida) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-0.5 overflow-hidden rounded-[18px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      >
        <span
          className={`absolute left-1/2 top-1/2 aspect-square w-[220%] -translate-x-1/2 -translate-y-1/2 motion-safe:animate-orbit ${theme.ring}`}
        />
      </span>

      <Card
        padding="sm"
        className={cn(
          'relative flex h-full items-center gap-3 transition-shadow duration-300 group-hover:border-transparent',
          theme.shadow,
        )}
      >
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${theme.spot}`}
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
          <ContactFx fx={id} theme={theme} />
        </div>

        <span
          className={cn(
            'relative flex size-9 shrink-0 items-center justify-center rounded-xl bg-aqua-200 text-ocean-600 transition-[background-color,color,scale,box-shadow] duration-300 group-hover:scale-110 group-hover:text-white sm:size-10',
            theme.icon,
          )}
        >
          <Icon
            className={cn('size-[18px] sm:size-5', theme.iconFx)}
            style={id === 'hours' ? { animationDuration: '4s', animationTimingFunction: 'linear' } : undefined}
            aria-hidden="true"
          />
        </span>
        <div className="relative min-w-0">
          <p
            className={cn(
              'text-[11px] font-bold uppercase tracking-wide text-navy-500 transition-colors duration-300 sm:text-xs',
              theme.label,
            )}
          >
            {label}
          </p>
          {href ? (
            <a
              href={href}
              className="mt-0.5 block break-words text-[13px] font-semibold leading-snug after:absolute after:inset-0 after:rounded-2xl sm:text-sm"
            >
              {value}
            </a>
          ) : (
            <p className="mt-0.5 break-words text-[13px] font-semibold leading-snug sm:text-sm">{value}</p>
          )}
        </div>
      </Card>
    </div>
  )
}
