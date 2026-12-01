import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { CircleCheck, KeyRound, LogOut, Save, Trash2, Upload } from 'lucide-react'
import { Button, Card, Input } from '../components/common'
import { useAuth } from '../hooks/useAuth'
import { useInView } from '../hooks/useInView'
import { useProfile } from '../hooks/useProfile'
import { cn } from '../utils/cn'
import { formatPhoneInput, initialsOf } from '../utils/formatters'
import { readImageAsDataURL } from '../utils/image'
import { isFilled, isValidUzPhone } from '../utils/validators'

const MIN_PASSWORD_LENGTH = 8
const FOCUS_GLOW = 'focus:shadow-[0_0_0_4px_rgb(8_126_139/0.15)]'

// Profil kartasi: maydonga fokus berilganda yoki ustiga kelinganda aylanuvchi nur chegarasi.
function ProfileCard({ tone = 'light', children }) {
  return (
    <div className="group/form relative">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-0.5 overflow-hidden rounded-[18px] opacity-0 transition-opacity duration-300 group-focus-within/form:opacity-100 group-hover/form:opacity-100"
      >
        <span className="absolute left-1/2 top-1/2 aspect-square w-[220%] -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(from_0deg,transparent_0%,rgb(8_126_139)_22%,rgb(34_211_238)_38%,transparent_55%)] motion-safe:animate-orbit" />
      </span>
      <Card tone={tone} padding="none" className="relative h-full p-4 sm:p-8">
        {children}
      </Card>
    </div>
  )
}

// Saqlash tugmasi uchun umumiy: nur va yaltirash, ustiga kelganda ikonka siljiydi
function SweepButton({ children, icon: Icon, variant, className, ...rest }) {
  return (
    <Button
      variant={variant}
      leftIcon={<Icon className="size-4 transition-transform duration-300 group-hover/btn:scale-110" />}
      className={cn('group/btn relative overflow-hidden active:not-disabled:scale-95', className)}
      {...rest}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover/btn:motion-safe:animate-sweep"
      />
      <span className="relative">{children}</span>
    </Button>
  )
}

function PersonalCard() {
  const { profile, save } = useProfile()
  const [values, setValues] = useState({ name: profile.name, phone: profile.phone })
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState({ type: '', text: '' })

  async function handleAvatar(event) {
    const file = event.target.files?.[0]
    if (!file) return
    try {
      const avatar = await readImageAsDataURL(file, { maxSize: 256, quality: 0.8 })
      save({ avatar })
      setMessage({ type: 'ok', text: 'Rasm yangilandi' })
    } catch (error) {
      setMessage({ type: 'error', text: error.message })
    } finally {
      event.target.value = ''
    }
  }

  function removeAvatar() {
    try {
      save({ avatar: '' })
      setMessage({ type: 'ok', text: "Rasm o'chirildi" })
    } catch (error) {
      setMessage({ type: 'error', text: error.message })
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    const next = {}
    if (!isFilled(values.name, 2)) next.name = 'Ismingizni kiriting'
    if (!isValidUzPhone(values.phone)) next.phone = "Telefon raqamni to'liq kiriting: +998 90 123-45-67"
    setErrors(next)
    if (Object.keys(next).length > 0) return
    try {
      save({ name: values.name.trim(), phone: values.phone })
      setMessage({ type: 'ok', text: "Ma'lumotlar saqlandi" })
    } catch (error) {
      setMessage({ type: 'error', text: error.message })
    }
  }

  return (
    <ProfileCard>
      <h2 className="text-lg font-extrabold tracking-tight sm:text-xl">Shaxsiy ma'lumotlar</h2>

      <div className="mt-4 flex flex-wrap items-center gap-4 sm:mt-5">
        {/* Rasm: atrofida halqa tarqaladi, ustiga kelganda aylanuvchi nur chegarasi */}
        <div className="group/avatar relative size-16 shrink-0 sm:size-20">
          <span aria-hidden="true" className="absolute inset-0 rounded-full bg-ocean-600/30 motion-safe:animate-ripple" />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1 overflow-hidden rounded-full opacity-0 transition-opacity duration-300 group-hover/avatar:opacity-100"
          >
            <span className="absolute left-1/2 top-1/2 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(from_0deg,transparent_0%,rgb(8_126_139)_30%,rgb(34_211_238)_50%,transparent_70%)] motion-safe:animate-orbit" />
          </span>
          {profile.avatar ? (
            <img
              key={profile.avatar.length}
              src={profile.avatar}
              alt="Profil rasmi"
              className="relative size-full rounded-full border-2 border-white object-cover shadow-card motion-safe:animate-pop-in"
            />
          ) : (
            <span
              aria-hidden="true"
              className="relative flex size-full items-center justify-center rounded-full border-2 border-white bg-ocean-600 font-display text-xl font-extrabold text-white shadow-card sm:text-2xl"
            >
              {initialsOf(profile.name)}
            </span>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          <label className="group inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-lg bg-aqua-300 px-3 text-sm font-semibold transition-[background-color,box-shadow,translate] duration-300 hover:-translate-y-0.5 hover:bg-aqua-400 hover:shadow-card has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ocean-600/40 sm:h-9">
            <Upload className="size-4 group-hover:motion-safe:animate-hop" aria-hidden="true" />
            Rasm tanlash
            <input type="file" accept="image/*" onChange={handleAvatar} className="sr-only" aria-label="Profil rasmini tanlash" />
          </label>
          {profile.avatar && (
            <Button variant="ghost" size="sm" onClick={removeAvatar} leftIcon={<Trash2 className="size-4" />}>
              O'chirish
            </Button>
          )}
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-5 flex flex-col gap-3 sm:mt-6 sm:gap-4">
        <Input
          label="Ism va familiyangiz (F.I.Sh.)"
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
          value={values.phone}
          onChange={(e) => setValues((prev) => ({ ...prev, phone: formatPhoneInput(e.target.value) }))}
          error={errors.phone}
          hint="Bronlaringiz shu raqam bo'yicha topiladi. O'zgartirsangiz, eski raqamdagi bronlar ko'rinmay qoladi."
          inputClassName={FOCUS_GLOW}
        />
        {message.text && (
          <p
            key={message.text}
            role={message.type === 'error' ? 'alert' : 'status'}
            className={`flex items-center gap-2 text-sm font-semibold motion-safe:animate-fade-up ${message.type === 'error' ? 'text-danger-600' : 'text-success-600'}`}
          >
            {message.type === 'ok' && <CircleCheck className="size-4 motion-safe:animate-pop-in" aria-hidden="true" />}
            {message.text}
          </p>
        )}
        <SweepButton type="submit" icon={Save} className="self-start">
          Saqlash
        </SweepButton>
      </form>
    </ProfileCard>
  )
}

// Parol uzunligi shkalasi: 8 ta belgiga to'lganda yashil bo'ladi (faqat ko'rsatma, qoida o'zgarmagan)
function LengthMeter({ length }) {
  const ratio = Math.min(length / MIN_PASSWORD_LENGTH, 1)
  const color = ratio >= 1 ? 'bg-emerald-500' : ratio >= 0.5 ? 'bg-amber-500' : 'bg-red-400'
  return (
    <div aria-hidden="true" className="-mt-1.5 h-1 overflow-hidden rounded-full bg-aqua-200">
      <div style={{ width: `${ratio * 100}%` }} className={`h-full rounded-full transition-[width,background-color] duration-300 ${color}`} />
    </div>
  )
}

function SecurityCard() {
  const { isAuthenticated, changePassword } = useAuth()
  const [values, setValues] = useState({ current: '', next: '', repeat: '' })
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [busy, setBusy] = useState(false)
  const [sent, setSent] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    const next = {}
    if (!values.current) next.current = 'Joriy parolni kiriting'
    if (values.next.length < MIN_PASSWORD_LENGTH) next.next = `Yangi parol kamida ${MIN_PASSWORD_LENGTH} ta belgidan iborat bo'lsin`
    else if (values.next === values.current) next.next = 'Yangi parol joriy paroldan farq qilishi kerak'
    if (values.repeat !== values.next) next.repeat = 'Parollar bir xil emas'
    setErrors(next)
    setSubmitError('')
    setSent(false)
    if (Object.keys(next).length > 0) return

    setBusy(true)
    try {
      await changePassword(values.current, values.next)
      setValues({ current: '', next: '', repeat: '' })
      setSent(true)
    } catch (err) {
      setSubmitError(err?.message || "Parolni o'zgartirib bo'lmadi")
    } finally {
      setBusy(false)
    }
  }

  return (
    <ProfileCard>
      <h2 className="group flex items-center gap-2 text-lg font-extrabold tracking-tight sm:text-xl">
        <KeyRound
          className="size-5 text-ocean-600 transition-transform duration-300 group-hover/form:rotate-12 group-hover/form:motion-safe:animate-wiggle"
          aria-hidden="true"
        />
        Xavfsizlik
      </h2>
      <p className="mt-1 text-[13px] text-navy-500 sm:text-sm">Parolni o&apos;zgartirish.</p>

      {!isAuthenticated ? (
        <div className="mt-4 rounded-xl bg-aqua-100 p-4 text-sm text-navy-700">
          <p>
            Siz hozir mehmon sifatida (faqat telefon orqali) kirgansiz. Parol o&apos;rnatish uchun akkauntga kiring yoki
            ro&apos;yxatdan o&apos;ting.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button as={Link} to="/kirish" size="sm">
              Kirish
            </Button>
            <Button as={Link} to="/royxatdan-otish" variant="soft" size="sm">
              Ro&apos;yxatdan o&apos;tish
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-4 flex flex-col gap-3 sm:mt-5 sm:gap-4">
          <Input
            label="Joriy parol"
            type="password"
            autoComplete="current-password"
            value={values.current}
            onChange={(e) => setValues((prev) => ({ ...prev, current: e.target.value }))}
            error={errors.current}
            inputClassName={FOCUS_GLOW}
          />
          <Input
            label="Yangi parol"
            type="password"
            autoComplete="new-password"
            value={values.next}
            onChange={(e) => setValues((prev) => ({ ...prev, next: e.target.value }))}
            error={errors.next}
            inputClassName={FOCUS_GLOW}
          />
          {values.next && <LengthMeter length={values.next.length} />}
          <Input
            label="Yangi parolni takrorlang"
            type="password"
            autoComplete="new-password"
            value={values.repeat}
            onChange={(e) => setValues((prev) => ({ ...prev, repeat: e.target.value }))}
            error={errors.repeat}
            inputClassName={FOCUS_GLOW}
          />
          {submitError && (
            <p role="alert" className="text-sm font-semibold text-danger-600">
              {submitError}
            </p>
          )}
          {sent && (
            <p role="status" className="flex items-center gap-2 rounded-xl bg-success-50 p-3 text-[13px] font-semibold text-success-600 motion-safe:animate-fade-up sm:text-sm">
              <CircleCheck className="size-4 shrink-0" aria-hidden="true" />
              Parolingiz muvaffaqiyatli yangilandi.
            </p>
          )}
          <SweepButton type="submit" variant="dark" icon={KeyRound} loading={busy} className="self-start">
            Parolni o&apos;zgartirish
          </SweepButton>
        </form>
      )}
    </ProfileCard>
  )
}

export default function ProfilePage() {
  const { clear } = useProfile()
  const navigate = useNavigate()
  // Kartalar ekranga kirganda birin-ketin chiqadi (harakatni kamaytirish yoqilgan bo'lsa yo'q)
  const [ref, inView] = useInView()
  const reveal = (ms) => ({
    style: { animationDelay: `${ms}ms` },
    className: inView ? 'motion-safe:animate-fade-up' : 'motion-safe:opacity-0',
  })

  function handleSignOut() {
    clear()
    navigate('/')
  }

  return (
    <div ref={ref} className="grid gap-4 sm:gap-6 lg:grid-cols-2">
      <div {...reveal(0)}>
        <PersonalCard />
      </div>
      <div className="flex flex-col gap-4 sm:gap-6">
        <div {...reveal(150)}>
          <SecurityCard />
        </div>
        <div {...reveal(300)}>
          <ProfileCard tone="soft">
            <h2 className="text-lg font-extrabold tracking-tight sm:text-xl">Profildan chiqish</h2>
            <p className="mb-4 mt-1 text-[13px] text-navy-500 sm:text-sm">
              Bu qurilmadan ism va telefoningiz o'chiriladi. Bronlaringiz saqlanib qoladi: qayta kirganingizda ko'rasiz.
            </p>
            <Button
              variant="soft"
              onClick={handleSignOut}
              leftIcon={<LogOut className="size-4 transition-transform duration-300 group-hover/btn:translate-x-1" />}
              className="group/btn"
            >
              Chiqish
            </Button>
          </ProfileCard>
        </div>
      </div>
    </div>
  )
}
