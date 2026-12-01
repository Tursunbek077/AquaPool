import { useState } from 'react'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router'
import { LogIn, ShieldCheck } from 'lucide-react'
import { Button, Card, Input, Section, Spinner } from '../components/common'
import BannerAmbient from '../components/home/BannerAmbient'
import { useAuth } from '../hooks/useAuth'
import { LOCAL_DEMO_ADMIN } from '../services/authService'
import { createTiltHandlers } from '../utils/cardEffects'
import { isValidEmail } from '../utils/validators'

const { onPointerMove, onPointerLeave } = createTiltHandlers(0)
const FOCUS_GLOW = 'focus:shadow-[0_0_0_4px_rgb(8_126_139/0.15)]'

export default function SignInPage() {
  const { isAuthenticated, isAdmin, isRemote, loading, signIn } = useAuth()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [values, setValues] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [busy, setBusy] = useState(false)

  const nextParam = searchParams.get('next')
  const safeNext = nextParam && nextParam.startsWith('/') ? nextParam : null

  if (loading) {
    return (
      <Section tone="aqua" className="flex justify-center py-20">
        <Spinner size="lg" />
      </Section>
    )
  }

  if (isAuthenticated) {
    return <Navigate to={safeNext || (isAdmin ? '/admin' : '/kabinet/bronlar')} replace />
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const next = {}
    if (!isValidEmail(values.email)) next.email = "Email manzilni to'g'ri kiriting"
    if (!values.password) next.password = 'Parolni kiriting'
    setErrors(next)
    setSubmitError('')
    if (Object.keys(next).length > 0) return

    setBusy(true)
    try {
      const signed = await signIn({ email: values.email.trim(), password: values.password })
      const dest = safeNext || (signed?.role === 'admin' ? '/admin' : '/kabinet/bronlar')
      navigate(dest, { replace: true })
    } catch (err) {
      setSubmitError(err?.message || 'Kirishda xatolik yuz berdi')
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
                <LogIn className="size-5 sm:size-6" aria-hidden="true" />
              </span>
            </span>

            <h1 className="mt-3 text-xl font-extrabold tracking-tight sm:mt-4 sm:text-2xl">Tizimga kirish</h1>
            <p className="mb-4 mt-1 text-[13px] leading-snug text-navy-500 sm:mb-5 sm:text-sm">
              Shaxsiy kabinetingizga yoki ma&apos;muriyat paneliga kirish uchun email va parolingizni kiriting.
            </p>

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3 sm:gap-4">
              <Input
                label="Email manzilingiz"
                type="email"
                autoComplete="email"
                placeholder="ism@example.com"
                value={values.email}
                onChange={(e) => setValues((prev) => ({ ...prev, email: e.target.value }))}
                error={errors.email}
                inputClassName={FOCUS_GLOW}
              />
              <Input
                label="Parol"
                type="password"
                autoComplete="current-password"
                value={values.password}
                onChange={(e) => setValues((prev) => ({ ...prev, password: e.target.value }))}
                error={errors.password}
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
                rightIcon={<LogIn className="size-4 transition-transform duration-300 group-hover/btn:translate-x-1" />}
                className="group/btn relative overflow-hidden motion-safe:animate-glow-pulse active:not-disabled:scale-95"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover/btn:motion-safe:animate-sweep"
                />
                <span className="relative">Kirish</span>
              </Button>
            </form>

            {!isRemote && (
              <div className="mt-4 flex items-start gap-2 rounded-xl bg-aqua-100 p-3 text-xs text-navy-700">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-ocean-600" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Lokal demo admin (Supabase ulanmaguncha):</p>
                  <p className="font-mono text-[11px] text-navy-600">
                    {LOCAL_DEMO_ADMIN.email} / {LOCAL_DEMO_ADMIN.password}
                  </p>
                </div>
              </div>
            )}

            <p className="mt-4 text-center text-xs text-navy-500 sm:text-sm">
              Hali akkauntingiz yo&apos;qmi?{' '}
              <Link to="/royxatdan-otish" className="font-bold text-ocean-700 hover:underline">
                Ro&apos;yxatdan o&apos;tish
              </Link>
            </p>
          </Card>
        </div>
      </div>
    </Section>
  )
}
