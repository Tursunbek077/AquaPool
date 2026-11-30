import { useState } from 'react'
import { Banknote, CircleAlert, CircleCheck, ImageUp, Receipt, Send } from 'lucide-react'
import { YEARLY_DISCOUNT } from '../../data/initialServices'
import { requestMembership, tariffTotal } from '../../services/membershipService'
import { cn } from '../../utils/cn'
import { formatPrice } from '../../utils/formatters'
import { readImageAsDataURL } from '../../utils/image'
import { Badge, Button, Card } from '../common'

const METHODS = [
  { value: 'onsite', icon: Banknote, title: "Joyida to'lash", text: "Resepsiyada naqd yoki karta orqali." },
  { value: 'receipt', icon: Receipt, title: 'Karta chekini yuklash', text: "Kartaga o'tkazib, chek rasmini yuklaysiz." },
]

// Tanlangan tarif uchun a'zolik so'rovi. Tarif Narxlar sahifasidan ?tarif=<id> orqali keladi.
export default function MembershipRequestForm({ tariff, profile, onDone, onCancel }) {
  const [billing, setBilling] = useState('monthly')
  const [method, setMethod] = useState('onsite')
  const [receipt, setReceipt] = useState(null) // { dataUrl, name }
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleFile(event) {
    const file = event.target.files?.[0]
    if (!file) return
    setError('')
    try {
      setReceipt({ dataUrl: await readImageAsDataURL(file, { maxSize: 1000, quality: 0.72 }), name: file.name })
    } catch (err) {
      setReceipt(null)
      setError(err.message)
    } finally {
      event.target.value = ''
    }
  }

  async function handleSubmit() {
    setError('')
    setSubmitting(true)
    try {
      const created = await requestMembership({
        tariffId: tariff.id,
        billing,
        method,
        name: profile.name,
        phone: profile.phone,
        receiptDataUrl: method === 'receipt' ? receipt?.dataUrl : undefined,
        receiptName: receipt?.name,
      })
      onDone(created)
    } catch (err) {
      setError(err?.message || "So'rovni yuborib bo'lmadi, qayta urinib ko'ring.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Card tone="featured" padding="none" className="relative overflow-hidden p-4 sm:p-8">
      {/* Yuqori burchakda sekin nafas oluvchi nur */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-ocean-300/30 blur-3xl motion-safe:animate-caustic"
      />
      <p className="relative text-[11px] font-bold uppercase tracking-widest text-ocean-600 sm:text-xs">A'zolik so'rovi</p>
      <h2 className="relative mt-1 text-xl font-extrabold sm:text-2xl">
        {tariff.name} <span className="text-sm font-medium text-navy-500 sm:text-base">— {tariff.label}</span>
      </h2>
      <p className="relative mt-1 text-[13px] text-navy-500 sm:text-sm">{tariff.description}</p>

      <fieldset className="relative mt-4 sm:mt-5">
        <legend className="mb-2 text-sm font-bold">To'lov davri</legend>
        <div className="flex w-full rounded-xl bg-aqua-200 p-1 sm:inline-flex sm:w-auto">
          {[
            { value: 'monthly', label: "Oylik to'lov" },
            { value: 'yearly', label: "Yillik to'lov" },
          ].map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={billing === option.value}
              onClick={() => setBilling(option.value)}
              className={cn(
                'flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-[13px] font-semibold transition-[background-color,color,box-shadow] duration-300 sm:flex-none sm:gap-2 sm:px-4 sm:py-2 sm:text-sm',
                billing === option.value ? 'bg-white shadow-sm' : 'text-navy-700 hover:bg-white/50',
              )}
            >
              {option.label}
              {option.value === 'yearly' && (
                <Badge variant="ocean" size="sm">
                  -{YEARLY_DISCOUNT * 100}%
                </Badge>
              )}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="relative mt-4 sm:mt-5">
        <legend className="mb-2 text-sm font-bold">To'lov usuli</legend>
        <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-3">
          {METHODS.map(({ value, icon: Icon, title, text }) => (
            <label
              key={value}
              className={cn(
                'group relative flex cursor-pointer gap-3 rounded-xl border-2 p-3 transition-[border-color,background-color,box-shadow,translate] duration-300 hover:-translate-y-0.5 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ocean-600/40 sm:p-3.5',
                method === value
                  ? 'border-ocean-600 bg-ocean-100/50 shadow-[0_6px_18px_rgb(8_126_139/0.18)]'
                  : 'border-aqua-300 hover:border-ocean-300 hover:bg-aqua-50',
              )}
            >
              <input
                type="radio"
                name="membership-method"
                value={value}
                checked={method === value}
                onChange={() => setMethod(value)}
                className="sr-only"
              />
              <Icon className="mt-0.5 size-5 shrink-0 text-ocean-600 group-hover:motion-safe:animate-wiggle" aria-hidden="true" />
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold">{title}</span>
                <span className="mt-0.5 block text-xs text-navy-500">{text}</span>
              </span>
              {method === value && (
                <CircleCheck className="size-5 shrink-0 text-ocean-600 motion-safe:animate-pop-in" aria-hidden="true" />
              )}
            </label>
          ))}
        </div>

        {method === 'receipt' && (
          <label className="group mt-3 flex cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed border-aqua-400 bg-aqua-100 p-3 text-[13px] transition-[border-color,background-color] duration-300 hover:border-ocean-400 hover:bg-white motion-safe:animate-fade-up sm:text-sm">
            <ImageUp className="size-5 shrink-0 text-ocean-600 group-hover:motion-safe:animate-hop" aria-hidden="true" />
            <span className="flex-1 font-semibold">
              {receipt ? receipt.name : 'Chek rasmini hozir yuklash (keyinroq ham yuklash mumkin)'}
            </span>
            <input type="file" accept="image/*" onChange={handleFile} className="sr-only" aria-label="Chek rasmini tanlash" />
          </label>
        )}
      </fieldset>

      <div className="relative mt-4 flex items-center justify-between gap-3 rounded-xl bg-aqua-100 p-3 sm:mt-5 sm:p-4">
        <span className="text-[13px] text-navy-500 sm:text-sm">Jami to'lov ({billing === 'yearly' ? '12 oy' : '1 oy'})</span>
        {/* Davr almashganda summa qayta "sakrab" chiqadi */}
        <span
          key={billing}
          className="font-display text-lg font-extrabold text-ocean-700 motion-safe:animate-pop-in sm:text-xl"
        >
          {formatPrice(tariffTotal(tariff, billing))} so'm
        </span>
      </div>

      {error && (
        <p role="alert" className="relative mt-4 flex gap-2 rounded-xl bg-danger-50 p-3 text-sm font-semibold text-danger-600">
          <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}

      <div className="relative mt-4 flex flex-wrap justify-end gap-2.5 sm:mt-5 sm:gap-3">
        <Button variant="soft" onClick={onCancel} disabled={submitting}>
          Bekor qilish
        </Button>
        <Button
          onClick={handleSubmit}
          loading={submitting}
          rightIcon={<Send className="size-4 transition-transform duration-300 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-0.5" />}
          className="group/btn relative overflow-hidden motion-safe:animate-glow-pulse active:not-disabled:scale-95"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover/btn:motion-safe:animate-sweep"
          />
          <span className="relative">So'rov yuborish</span>
        </Button>
      </div>
    </Card>
  )
}
