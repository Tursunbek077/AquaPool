import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router'
import { ArrowRight, CircleCheck, UserPlus } from 'lucide-react'
import { Button, Card, Input, Section } from '../components/common'
import BannerAmbient from '../components/home/BannerAmbient'
import { useAuth } from '../hooks/useAuth'
import { createTiltHandlers } from '../utils/cardEffects'
import { formatPhoneInput } from '../utils/formatters'
import { isFilled, isValidEmail, isValidUzPhone } from '../utils/validators'

const { onPointerMove, onPointerLeave } = createTiltHandlers(0)
const FOCUS_GLOW = 'focus:shadow-[0_0_0_4px_rgb(8_126_139/0.15)]'
const MIN_PASSWORD_LENGTH = 8

export default function RegisterPage() {
  const { isAuthenticated, register } = useAuth()
  const navigate = useNavigate()
  const [values, setValues] = useState({ name: '', phone: '', email: '', password: '', repeat: '' })
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [confirmNotice, setConfirmNotice] = useState(false)
  const [busy, setBusy] = useState(false)

  if (isAuthenticated) return <Navigate to="/kabinet/bronlar" replace />

  function setField(field, value) {
    setValues((prev) => ({ ...prev, [field]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const next = {}
    if (!isFilled(values.name, 2)) next.name = 'Ism va familiyangizni kiriting'
    if (!isValidUzPhone(values.phone)) next.phone = "Telefon raqamni to'liq kiriting: +998 90 123-45-67"
    if (!isValidEmail(values.email)) next.email = "Email manzilni to'g'ri kiriting"
    if (values.password.length < MIN_PASSWORD_LENGTH) {
      next.password = `Parol kamida ${MIN_PASSWORD_LENGTH} ta belgidan iborat bo'lsin`
    }
    if (values.repeat !== values.password) next.repeat = 'Parollar bir xil emas'
    setErrors(next)
    setSubmitError('')
    if (Object.keys(next).length > 0) return

    setBusy(true)
    try {
      const res = await register({
        name: values.name.trim(),
        phone: values.phone,
        email: values.email.trim(),
        password: values.password,
      })
      if (res.needsEmailConfirm) {
        setConfirmNotice(true)
      } else {
        navigate('/kabinet/bronlar', { replace: true })
      }
    } catch (err) {
      setSubmitError(err?.message || "Ro'yxatdan o'tishda xatolik yuz berdi")
    } finally {
      setBusy(false)
    }
  }

  return (
    <Section tone="aqua" className="py-6 sm:py-16">
      <div
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className="group/banner relative isolate overflow-hidden rounded-3xl bg-ocean-600 px-3 py-6 sm:px-10 sm:py-14"
      >
        <BannerAmbient tone="ocean" />

        <div className="group/form relative mx-auto max-w-md">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-0.5 overflow-hidden rounded-[18px] opacity-0 transition-opacity duration-300 group-focus-within/form:opacity-100 group-hover/form:opacity-100"
          >
            <span className="absolute left-1/2 top-1/2 aspect-square w-[220%] -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(from_0deg,transparent_0%,rgb(8_126_139)_22%,rgb(34_211_238)_38%,transparent_55%)] motion-safe:animate-orbit" />
          </span>
          <Card padding="none" className="relative p-5 sm:p-8">
            <span className="relative inline-flex motion-safe:animate-float">
              <span aria-hidden="true" className="absolute inset-0 rounded-xl bg-ocean-600/30 motion-safe:animate-ripple" />
              <span className="relative flex size-11 items-center justify-center rounded-xl bg-aqua-200 text-ocean-600 sm:size-12">
                <UserPlus className="size-5 sm:size-6" aria-hidden="true" />
              </span>
            </span>

            <h1 className="mt-3 text-xl font-extrabold tracking-tight sm:mt-4 sm:text-2xl">Ro&apos;yxatdan o&apos;tish</h1>
            <p className="mb-4 mt-1 text-[13px] text-navy-500 sm:mb-5 sm:text-sm">
              Shaxsiy kabinet ochib, bronlar va a&apos;zolik holatini istalgan qurilmadan kuzatib boring.
            </p>

            {confirmNotice ? (
              <div className="rounded-xl bg-success-50 p-4 text-sm text-success-600">
                <p className="flex items-center gap-2 font-bold">
                  <CircleCheck className="size-5 shrink-0" aria-hidden="true" />
                  Tasdiqlash xati yuborildi!
                </p>
                <p className="mt-1 text-xs leading-relaxed">
                  Email pochtangizga yuborilgan havola orqali akkauntni tasdiqlang, so&apos;ng tizimga kiring.
                </p>
                <Button as={Link} to="/kirish" size="sm" className="mt-4">
                  Kirish sahifasiga o&apos;tish
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3 sm:gap-4">
                <Input
                  label="Ism va familiyangiz"
                  autoComplete="name"
                  value={values.name}
                  onChange={(e) => setField('name', e.target.value)}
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
                  onChange={(e) => setField('phone', formatPhoneInput(e.target.value))}
                  error={errors.phone}
                  inputClassName={FOCUS_GLOW}
                />
                <Input
                  label="Email manzilingiz"
                  type="email"
                  autoComplete="email"
                  placeholder="ism@example.com"
                  value={values.email}
                  onChange={(e) => setField('email', e.target.value)}
                  error={errors.email}
                  inputClassName={FOCUS_GLOW}
                />
                <Input
                  label="Parol"
                  type="password"
                  autoComplete="new-password"
                  value={values.password}
                  onChange={(e) => setField('password', e.target.value)}
                  error={errors.password}
                  hint={`Kamida ${MIN_PASSWORD_LENGTH} ta belgi`}
                  inputClassName={FOCUS_GLOW}
                />
                <Input
                  label="Parolni takrorlang"
                  type="password"
                  autoComplete="new-password"
                  value={values.repeat}
                  onChange={(e) => setField('repeat', e.target.value)}
                  error={errors.repeat}
                  inputClassName={FOCUS_GLOW}
                />

                {submitError && (
                  <p role="alert" className="text-sm font-semibold text-danger-600">
                    {submitError}
                  </p>
                )}

                <Button
                  type="submit"
                  size="lg"
                  loading={busy}
                  rightIcon={<ArrowRight className="size-4" />}
                  className="group/btn relative overflow-hidden"
                >
                  Ro&apos;yxatdan o&apos;tish
                </Button>
              </form>
            )}

            <p className="mt-4 text-center text-xs text-navy-500 sm:text-sm">
              Akkauntingiz bormi?{' '}
              <Link to="/kirish" className="font-bold text-ocean-700 hover:underline">
                Kirish
              </Link>
            </p>
          </Card>
        </div>
      </div>
    </Section>
  )
}
