import { Paperclip, Receipt } from 'lucide-react'
import { PAYMENT_METHOD_LABELS, PAYMENT_STATUS_UI } from '../../data/bookingStatuses'
import { useInView } from '../../hooks/useInView'
import { createTiltHandlers } from '../../utils/cardEffects'
import { cn } from '../../utils/cn'
import { isoDateOfTimestamp, longDate } from '../../utils/dates'
import { formatPrice } from '../../utils/formatters'
import { Badge, Button, Card, EmptyState } from '../common'

// Telefonda qator ekran markaziga kelganda `data-active` qo'yiladi va hover effekti ishlaydi.
// Qatorlar past, shuning uchun ingichka markaz chizig'i: bir vaqtda faqat bitta qator jonlanadi.
const { ref: activeRef } = createTiltHandlers(0, { line: true })

// To'lov holatiga qarab chap chiziq va nur rangi (statusKey -> klasslar)
const ACCENTS = {
  paid: { bar: 'bg-emerald-500', shadow: 'group-hover:shadow-[0_10px_28px_rgb(16_185_129/0.2)]' },
  review: { bar: 'bg-amber-500', shadow: 'group-hover:shadow-[0_10px_28px_rgb(245_158_11/0.22)]' },
  'need-receipt': { bar: 'bg-red-500', shadow: 'group-hover:shadow-[0_10px_28px_rgb(220_38_38/0.2)]' },
  onsite: { bar: 'bg-ocean-600', shadow: 'group-hover:shadow-[0_10px_28px_rgb(8_126_139/0.2)]' },
}

// To'lovlar tarixi. Karta cheki usulidagi, hali to'lanmagan to'lovlarda "Chek yuklash" tugmasi bor.
export default function PaymentsList({ items, onUpload }) {
  const [ref, inView] = useInView()

  if (items.length === 0) {
    return (
      <EmptyState
        icon={Receipt}
        title="To'lovlar tarixi bo'sh"
        text="Bron qilganingizda yoki a'zolik so'rovi yuborganingizda to'lovlar shu yerda ko'rinadi."
      />
    )
  }

  return (
    <ul ref={ref} className="flex flex-col gap-2.5 sm:gap-3">
      {items.map((item, index) => {
        const status = PAYMENT_STATUS_UI[item.statusKey]
        const accent = ACCENTS[item.statusKey] ?? ACCENTS.onsite
        const canUpload = item.method === 'receipt' && item.statusKey !== 'paid'
        return (
          <li
            key={item.key}
            style={{ animationDelay: `${Math.min(index, 5) * 100}ms` }}
            className={inView ? 'motion-safe:animate-fade-up' : 'motion-safe:opacity-0'}
          >
            <div
              ref={activeRef}
              className="group transition-[translate] duration-300 motion-safe:hover:-translate-y-0.5"
            >
              <Card
                padding="none"
                className={cn(
                  'relative flex flex-col gap-2.5 overflow-hidden p-3 pl-4 transition-shadow duration-300 sm:flex-row sm:items-center sm:gap-3 sm:p-4 sm:pl-5',
                  accent.shadow,
                )}
              >
                {/* Holat rangidagi chap chiziq: hoverda kengayadi */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-y-0 left-0 w-1 transition-[width] duration-300 group-hover:w-1.5 ${accent.bar}`}
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold transition-colors duration-300 group-hover:text-ocean-700">{item.title}</p>
                  <p className="mt-0.5 text-xs text-navy-500">
                    {longDate(isoDateOfTimestamp(item.createdAt))} · {PAYMENT_METHOD_LABELS[item.method]}
                  </p>
                </div>
                <p className="whitespace-nowrap font-display text-base font-extrabold transition-[scale] duration-300 sm:origin-right sm:text-lg sm:group-hover:scale-105">
                  {item.amount === null ? '—' : item.amount === 0 ? 'Bepul' : `${formatPrice(item.amount)} `}
                  {item.amount !== 0 && <span className="text-xs font-medium text-navy-500">{item.amountSuffix}</span>}
                </p>
                <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                  <Badge variant={status.variant} size="sm">
                    {status.label}
                  </Badge>
                  {item.receipt && (
                    <span className="inline-flex items-center gap-1 text-xs text-navy-500">
                      <Paperclip className="size-3" aria-hidden="true" /> chek
                    </span>
                  )}
                  {canUpload && (
                    <Button size="sm" variant={item.receipt ? 'soft' : 'primary'} onClick={() => onUpload(item)}>
                      {item.receipt ? 'Chekni almashtirish' : 'Chek yuklash'}
                    </Button>
                  )}
                </div>
              </Card>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
