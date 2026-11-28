import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { sendCallbackRequest } from '../../services/contactService'
import { formatPhoneInput } from '../../utils/formatters'
import { isValidUzPhone } from '../../utils/validators'
import { Button, Input } from '../common'

// Muvaffaqiyat konfettisi (faqat fx rejimida)
const CONFETTI = [
  { left: '8%', color: '#fbbf24', dx: 14, delay: 0 },
  { left: '22%', color: '#22d3ee', dx: -10, delay: 200 },
  { left: '36%', color: '#ffffff', dx: 12, delay: 450 },
  { left: '50%', color: '#fbbf24', dx: -14, delay: 100 },
  { left: '64%', color: '#22d3ee', dx: 10, delay: 350 },
  { left: '78%', color: '#ffffff', dx: -12, delay: 550 },
  { left: '92%', color: '#fbbf24', dx: 8, delay: 250 },
]

// Telefon qoldirish formasi (bosh sahifa va Narxlar sahifasidagi to'q bannerlar uchun).
// layout="stacked": ustma-ust (bosh sahifa), "inline": yonma-yon (Narxlar).
// fx: ixtiyoriy effektlar (tugma nuri va yaltirashi, maydon nuri, muvaffaqiyat konfettisi). Bermasangiz oddiy forma.
export default function CallbackForm({ source, buttonLabel, layout = 'stacked', note, fx = false }) {
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const [status, setStatus] = useState('idle') // idle | sending | done

  async function handleSubmit(event) {
    event.preventDefault()
    if (!isValidUzPhone(phone)) {
      setError("Telefon raqamni to'liq kiriting: +998 90 123-45-67")
      return
    }
    setError('')
    setStatus('sending')
    await sendCallbackRequest({ phone, source })
    setStatus('done')
    setPhone('')
  }

  if (status === 'done') {
    return (
      <p
        role="status"
        className={
          fx
            ? 'relative flex items-center gap-3 overflow-hidden rounded-xl bg-white/10 p-4 text-sm font-semibold text-white'
            : 'rounded-xl bg-white/10 p-4 text-sm font-semibold text-white'
        }
      >
        {fx && (
          <>
            <span aria-hidden="true" className="relative shrink-0">
              <span className="absolute inset-0 rounded-full border-2 border-cyan-300 motion-safe:animate-ripple" />
              <CheckCircle2 className="relative size-8 text-cyan-300 motion-safe:animate-pop-in" />
            </span>
            <span aria-hidden="true" className="pointer-events-none absolute inset-0">
              {CONFETTI.map(({ left, color, dx, delay }) => (
                <span
                  key={left}
                  style={{ left, backgroundColor: color, '--dx': `${dx}px`, animationDelay: `${delay}ms`, animationIterationCount: 2 }}
                  className="absolute top-0 h-2 w-1.5 rounded-[1px] opacity-0 motion-safe:animate-confetti"
                />
              ))}
            </span>
          </>
        )}
        <span className="relative">Rahmat! Operatorimiz 10 daqiqa ichida siz bilan bog'lanadi.</span>
      </p>
    )
  }

  const inline = layout === 'inline'

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3">
      <div className={inline ? 'flex flex-col gap-3 sm:flex-row sm:items-start' : 'flex flex-col gap-3'}>
        <Input
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          aria-label="Telefon raqamingiz"
          label={inline ? undefined : 'Telefon raqamingiz'}
          placeholder="+998 (__) ___-__-__"
          value={phone}
          onChange={(e) => setPhone(formatPhoneInput(e.target.value))}
          error={error}
          className="flex-1 [&_label]:text-white"
          inputClassName={fx ? 'focus:shadow-[0_0_0_4px_rgb(34_211_238/0.25)]' : undefined}
        />
        <Button
          type="submit"
          variant={inline ? 'dark' : 'primary'}
          loading={status === 'sending'}
          size="md"
          className={fx ? 'group/btn relative overflow-hidden motion-safe:animate-glow-pulse active:not-disabled:scale-95' : undefined}
        >
          {fx && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover/btn:motion-safe:animate-sweep"
            />
          )}
          {fx ? <span className="relative">{buttonLabel}</span> : buttonLabel}
        </Button>
      </div>
      {note && <p className="text-xs text-aqua-400">{note}</p>}
    </form>
  )
}
