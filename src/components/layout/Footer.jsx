import { useState } from 'react'
import { Link } from 'react-router'
import { Camera, CheckCircle2, Clock, Globe, Mail, MapPin, Phone, Play, Send } from 'lucide-react'
import { footerInfo, footerServices } from '../../data/navigation'
import { siteInfo } from '../../data/siteInfo'
import { useInView } from '../../hooks/useInView'
import { subscribeNewsletter } from '../../services/contactService'
import { Button, Input } from '../common'
import Logo from './Logo'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const CURRENT_YEAR = new Date().getFullYear()

// hover: tarmoq rangi, ring: kengayuvchi halqa rangi
const SOCIALS = [
  { label: 'Telegram', icon: Send, href: siteInfo.socials.telegram, hover: 'hover:bg-sky-500', ring: 'border-sky-500' },
  {
    label: 'Instagram',
    icon: Camera,
    href: siteInfo.socials.instagram,
    hover: 'hover:bg-gradient-to-br hover:from-fuchsia-500 hover:via-rose-500 hover:to-amber-400',
    ring: 'border-rose-500',
  },
  { label: 'Veb-sayt', icon: Globe, to: '/', hover: 'hover:bg-ocean-600', ring: 'border-ocean-600' },
  { label: 'YouTube', icon: Play, href: siteInfo.socials.youtube, hover: 'hover:bg-red-600', ring: 'border-red-600' },
]

// anim: ikonka hoverda qanday "jonlanadi"
const CONTACTS = [
  { icon: MapPin, anim: 'group-hover/item:motion-safe:animate-hop' },
  { icon: Phone, anim: 'group-hover/item:motion-safe:animate-wiggle' },
  { icon: Mail, anim: 'group-hover/item:motion-safe:animate-hop' },
  { icon: Clock, anim: 'group-hover/item:motion-safe:animate-wiggle' },
]

const BUBBLES = [
  { left: '6%', size: 10, dx: 8, delay: 0, duration: 9 },
  { left: '24%', size: 14, dx: -10, delay: 3, duration: 11 },
  { left: '47%', size: 8, dx: 6, delay: 5.5, duration: 8 },
  { left: '71%', size: 12, dx: -8, delay: 1.5, duration: 10 },
  { left: '90%', size: 16, dx: 10, delay: 4, duration: 12 },
]

const WAVE_PATH = 'M0 6 Q15 0 30 6 T60 6 T90 6 T120 6 V12 H0 Z'

function FooterColumn({ title, links }) {
  return (
    <div>
      <h3 className="font-display text-[13px] font-bold sm:text-base">{title}</h3>
      <ul className="mt-0.5 flex flex-col sm:mt-4 sm:gap-2.5">
        {links.map((link) => (
          <li key={link.label}>
            {/* Hoverda chiziq o'sib chiqadi va havola o'ngga siljiydi */}
            <Link
              to={link.to}
              className="group/link inline-flex items-center py-1 text-[11px] leading-snug text-navy-700 transition-[color,translate] duration-300 hover:translate-x-1 hover:text-ocean-700 sm:py-0 sm:text-sm"
            >
              <span
                aria-hidden="true"
                className="h-0.5 w-0 rounded-full bg-ocean-600 transition-[width,margin] duration-300 group-hover/link:mr-2 group-hover/link:w-3"
              />
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

// Aloqa qatori: ikonka doirasi hoverda to'ladi va "jonlanadi"
function ContactItem({ icon: Icon, anim, children, className = '' }) {
  return (
    <li className={`group/item flex items-start gap-1.5 sm:gap-2.5 ${className}`}>
      <span className="grid size-3.5 shrink-0 place-items-center rounded-full text-ocean-600 sm:size-7 sm:bg-white sm:shadow-sm transition-[background-color,color,scale,box-shadow] duration-300 sm:group-hover/item:scale-110 sm:group-hover/item:bg-ocean-600 sm:group-hover/item:text-white sm:group-hover/item:shadow-md">
        <Icon className={`size-3 sm:size-3.5 ${anim}`} aria-hidden="true" />
      </span>
      <span className="min-w-0 pt-px [overflow-wrap:anywhere] sm:pt-1 sm:[overflow-wrap:normal]">{children}</span>
    </li>
  )
}

export default function Footer() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState(false)
  // Footer ekranga kirganda ustunlar ketma-ket chiqadi (harakatni kamaytirish yoqilgan bo'lsa yo'q)
  const [footerRef, inView] = useInView()
  const reveal = (index, extra = '') => ({
    style: { animationDelay: `${index * 120}ms` },
    className: `${extra} ${inView ? 'motion-safe:animate-fade-up' : 'motion-safe:opacity-0'}`,
  })

  async function handleSubmit(event) {
    event.preventDefault()
    if (!EMAIL_RE.test(email.trim())) {
      setError("Email manzilni to'g'ri kiriting")
      setDone(false)
      return
    }
    setError('')
    setSending(true)
    try {
      await subscribeNewsletter(email)
      setDone(true)
      setEmail('')
    } finally {
      setSending(false)
    }
  }

  return (
    <footer ref={footerRef} className="relative overflow-hidden border-t border-aqua-300 bg-aqua-100">
      {/* Fon: tepada ikki qavat sekin oqayotgan to'lqin va pastdan ko'tariladigan pufakchalar */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-8 overflow-hidden">
          <svg
            viewBox="0 0 120 12"
            preserveAspectRatio="none"
            fill="currentColor"
            style={{ animationDuration: '16s' }}
            className="absolute top-0 h-8 w-[200%] rotate-180 text-aqua-200 motion-safe:animate-wave"
          >
            <path d={WAVE_PATH} />
          </svg>
          <svg
            viewBox="0 0 120 12"
            preserveAspectRatio="none"
            fill="currentColor"
            style={{ animationDuration: '24s', animationDirection: 'reverse' }}
            className="absolute top-0 h-6 w-[200%] rotate-180 text-ocean-600/10 motion-safe:animate-wave"
          >
            <path d={WAVE_PATH} />
          </svg>
        </div>
        {inView &&
          BUBBLES.map(({ left, size, dx, delay, duration }) => (
            <span
              key={left}
              style={{ left, width: size, height: size, '--dx': `${dx}px`, animationDelay: `${delay}s`, animationDuration: `${duration}s` }}
              className="absolute -bottom-4 hidden rounded-full border border-ocean-600/25 bg-white/50 opacity-0 sm:block motion-safe:animate-bubble"
            />
          ))}
      </div>

      <div className="relative mx-auto grid max-w-7xl grid-cols-[1fr_1fr_1.45fr] gap-x-2.5 gap-y-3 px-4 py-4 sm:grid-cols-2 sm:gap-10 sm:px-8 sm:py-12 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
        <div {...reveal(0, 'max-sm:col-span-3 max-sm:flex max-sm:items-center max-sm:justify-between')}>
          {/* Logotip hoverda biroz kattalashadi, belgi qiyshayib yonadi */}
          <div className="inline-block origin-left transition-transform duration-300 hover:scale-105 [&>a>span:first-child]:transition-[rotate,box-shadow] [&>a>span:first-child]:duration-300 hover:[&>a>span:first-child]:-rotate-6 hover:[&>a>span:first-child]:shadow-[0_0_20px_rgb(8_126_139/0.5)]">
            <Logo />
          </div>
          <p className="mt-4 hidden max-w-xs text-sm leading-relaxed text-navy-700 sm:block">{siteInfo.tagline}</p>
          <div className="flex gap-1.5 sm:mt-5 sm:gap-2">
            {SOCIALS.map(({ label, icon: Icon, href, to, hover, ring }) => {
              const cls = `group/social relative flex size-8 items-center justify-center rounded-full bg-white text-navy-700 shadow-sm sm:size-9 transition-[translate,background-color,color,box-shadow] duration-300 hover:-translate-y-1 hover:text-white hover:shadow-lg ${hover}`
              const inner = (
                <>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-0 rounded-full border-2 opacity-0 group-hover/social:motion-safe:animate-ripple ${ring}`}
                  />
                  <Icon className="relative size-4 group-hover/social:motion-safe:animate-wiggle" aria-hidden="true" />
                </>
              )
              return to ? (
                <Link key={label} to={to} aria-label={label} className={cls}>
                  {inner}
                </Link>
              ) : (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={cls}>
                  {inner}
                </a>
              )
            })}
          </div>
        </div>

        <div {...reveal(1)}>
          <FooterColumn title="Xizmatlar" links={footerServices} />
        </div>
        <div {...reveal(2)}>
          <FooterColumn title="Ma'lumotlar" links={footerInfo} />
        </div>

        {/* Telefonda (contents) aloqa ustuni 3-ustun bo'ladi, obuna formasi esa pastda to'liq kenglikda */}
        <div className="max-sm:contents">
          <div {...reveal(3)}>
          <h3 className="font-display text-[13px] font-bold sm:text-base">
            <span className="sm:hidden">Aloqa</span>
            <span className="hidden sm:inline">Aloqa va Yangiliklar</span>
          </h3>
          <ul className="mt-0.5 flex flex-col gap-1.5 text-[11px] leading-snug tracking-tight text-navy-700 sm:mt-4 sm:gap-2 sm:text-sm sm:leading-5 sm:tracking-normal">
            <ContactItem icon={CONTACTS[0].icon} anim={CONTACTS[0].anim}>
              {siteInfo.address}
            </ContactItem>
            <ContactItem icon={CONTACTS[1].icon} anim={CONTACTS[1].anim}>
              <a href={siteInfo.phoneHref} className="-my-3 inline-block py-3 transition-colors hover:text-ocean-700">
                {siteInfo.phone}
              </a>
            </ContactItem>
            <ContactItem icon={CONTACTS[2].icon} anim={CONTACTS[2].anim}>
              <a href={`mailto:${siteInfo.email}`} className="-my-3 inline-block py-3 transition-colors hover:text-ocean-700">
                {siteInfo.email}
              </a>
            </ContactItem>
            <ContactItem icon={CONTACTS[3].icon} anim={CONTACTS[3].anim}>
              {siteInfo.workHours}
            </ContactItem>
          </ul>
          </div>

          <form onSubmit={handleSubmit} noValidate {...reveal(4, 'max-sm:col-span-3 sm:mt-5')}>
            <p className="text-xs font-bold text-navy-900">Maxsus takliflarga obuna bo'ling</p>
            <div className="mt-1.5 flex items-start gap-2 sm:mt-2">
              <Input
                type="email"
                aria-label="Email manzilingiz"
                placeholder="Email manzilingiz"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={error}
                className="flex-1"
                inputClassName="focus:shadow-[0_0_0_4px_rgb(8_126_139/0.15)]"
              />
              <Button
                type="submit"
                loading={sending}
                className="group/btn relative overflow-hidden active:not-disabled:scale-95"
                rightIcon={
                  <Send
                    className="size-3.5 transition-transform duration-300 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-0.5"
                    aria-hidden="true"
                  />
                }
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover/btn:motion-safe:animate-sweep"
                />
                <span className="relative">Yuborish</span>
              </Button>
            </div>
            {done && (
              <p role="status" className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-success-600">
                <span aria-hidden="true" className="relative inline-flex shrink-0">
                  <span className="absolute inset-0 rounded-full border-2 border-success-600 motion-safe:animate-ripple" />
                  <CheckCircle2 className="relative size-4 motion-safe:animate-pop-in" />
                </span>
                Rahmat! Obunangiz qabul qilindi.
              </p>
            )}
          </form>
        </div>
      </div>

      <div className="relative border-t border-aqua-300">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-0 px-4 py-1.5 text-[11px] text-navy-700 sm:gap-2 sm:py-4 sm:text-xs sm:flex-row sm:px-8">
          <p className="text-center sm:text-left">© {CURRENT_YEAR} AquaPool. Barcha huquqlar himoyalangan.</p>
          <div className="flex gap-4 sm:gap-5">
            {[
              { label: 'Foydalanish shartlari', to: '/aloqa#qoidalar' },
              { label: 'Maxfiylik', to: '/aloqa#maxfiylik' },
            ].map(({ label, to }) => (
              <Link
                key={label}
                to={to}
                className="relative -my-3 py-3 transition-colors hover:text-ocean-700 after:absolute after:bottom-2.5 after:left-0 after:h-px after:w-0 after:bg-ocean-600 after:transition-[width] after:duration-300 hover:after:w-full"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
