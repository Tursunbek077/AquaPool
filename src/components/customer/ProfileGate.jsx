import { useState } from 'react'
import { LogIn, UserRound } from 'lucide-react'
import { useProfile } from '../../hooks/useProfile'
import { formatPhoneInput } from '../../utils/formatters'
import { isFilled, isValidUzPhone } from '../../utils/validators'
import { Button, Card, Input } from '../common'

// Kabinetga kirish: hozircha faqat ism va telefon (bronlar telefon bo'yicha topiladi).
// Haqiqiy akkaunt (login/parol) 6-bosqichda qo'shiladi.
const FOCUS_GLOW = 'focus:shadow-[0_0_0_4px_rgb(8_126_139/0.15)]'

export default function ProfileGate() {
  const { save } = useProfile()
  const [values, setValues] = useState({ name: '', phone: '' })
  const [errors, setErrors] = useState({})
  const [saveError, setSaveError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const next = {}
    if (!isFilled(values.name, 2)) next.name = 'Ismingizni kiriting'
    if (!isValidUzPhone(values.phone)) next.phone = "Telefon raqamni to'liq kiriting: +998 90 123-45-67"
    setErrors(next)
    if (Object.keys(next).length > 0) return
    try {
      save({ name: values.name.trim(), phone: values.phone })
    } catch (error) {
      setSaveError(error.message)
    }
  }

  return (
    // Maydonga fokus berilganda yoki ustiga kelinganda aylanuvchi nur chegarasi
    <div className="group/form relative mx-auto max-w-md">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-0.5 overflow-hidden rounded-[18px] opacity-0 transition-opacity duration-300 group-focus-within/form:opacity-100 group-hover/form:opacity-100"
      >
        <span className="absolute left-1/2 top-1/2 aspect-square w-[220%] -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(from_0deg,transparent_0%,rgb(8_126_139)_22%,rgb(34_211_238)_38%,transparent_55%)] motion-safe:animate-orbit" />
      </span>
      <Card padding="none" className="relative p-5 sm:p-8">
        {/* Ikonka suzib turadi, atrofida halqa tarqaladi */}
        <span className="relative inline-flex motion-safe:animate-float">
          <span aria-hidden="true" className="absolute inset-0 rounded-xl bg-ocean-600/30 motion-safe:animate-ripple" />
          <span className="relative flex size-11 items-center justify-center rounded-xl bg-aqua-200 text-ocean-600 transition-[background-color,color,scale,box-shadow] duration-300 group-hover/form:scale-110 group-hover/form:bg-ocean-600 group-hover/form:text-white group-hover/form:shadow-[0_0_18px_rgb(8_126_139/0.45)] sm:size-12">
            <UserRound className="size-5 sm:size-6" aria-hidden="true" />
          </span>
        </span>
        <h2 className="mt-3 text-xl font-extrabold tracking-tight sm:mt-4 sm:text-2xl">Kabinetga kirish</h2>
        <p className="mb-4 mt-1 text-[13px] leading-snug text-navy-500 sm:mb-5 sm:text-sm sm:leading-normal">
          Bronlaringizni ko'rish uchun bron qilgan ism va telefon raqamingizni kiriting. Bronlar telefon raqami bo'yicha
          topiladi. Login va parol tizimi keyinroq qo'shiladi.
        </p>
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3 sm:gap-4">
          <Input
            label="Ism va familiyangiz"
            autoComplete="name"
            value={values.name}
            onChange={(e) => setValues((prev) => ({ ...prev, name: e.target.value }))}
            error={errors.name}
            inputClassName={FOCUS_GLOW}
          />
          <Input
            label="Telefon raqamingiz"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+998 90 123-45-67"
            value={values.phone}
            onChange={(e) => setValues((prev) => ({ ...prev, phone: formatPhoneInput(e.target.value) }))}
            error={errors.phone}
            inputClassName={FOCUS_GLOW}
          />
          {saveError && (
            <p role="alert" className="text-sm font-semibold text-danger-600">
              {saveError}
            </p>
          )}
          <Button
            type="submit"
            size="lg"
            rightIcon={<LogIn className="size-4 transition-transform duration-300 group-hover/btn:translate-x-1" />}
            className="group/btn relative overflow-hidden motion-safe:animate-glow-pulse active:not-disabled:scale-95"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover/btn:motion-safe:animate-sweep"
            />
            <span className="relative">Kabinetga kirish</span>
          </Button>
        </form>
      </Card>
    </div>
  )
}
