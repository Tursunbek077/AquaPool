import { useState } from 'react'
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react'
import ContactCard from '../components/cards/ContactCard'
import { Accordion, Badge, Button, Card, Input, MobileCarousel, PageHeader, Section, SectionHeading, Textarea } from '../components/common'
import { initialFaq } from '../data/initialFaq'
import { siteInfo } from '../data/siteInfo'
import { sendContactMessage } from '../services/contactService'
import { formatPhoneInput } from '../utils/formatters'
import { isFilled, isValidUzPhone } from '../utils/validators'

// id: ContactCard mavzusi (address | phone | email | hours)
const CONTACTS = [
  { id: 'address', icon: MapPin, label: 'Manzil', value: siteInfo.address },
  { id: 'phone', icon: Phone, label: 'Telefon', value: siteInfo.phone, href: siteInfo.phoneHref },
  { id: 'email', icon: Mail, label: 'Email', value: siteInfo.email, href: `mailto:${siteInfo.email}` },
  { id: 'hours', icon: Clock, label: 'Ish vaqti', value: siteInfo.workHours.replace('Har kuni: ', 'Har kuni, ') },
]

// Muvaffaqiyat konfettisi
const CONFETTI = [
  { left: '8%', color: '#fbbf24', dx: 14, delay: 0 },
  { left: '24%', color: '#22d3ee', dx: -10, delay: 200 },
  { left: '40%', color: '#34d399', dx: 12, delay: 450 },
  { left: '56%', color: '#fbbf24', dx: -14, delay: 100 },
  { left: '72%', color: '#22d3ee', dx: 10, delay: 350 },
  { left: '88%', color: '#34d399', dx: -12, delay: 250 },
]

const MAP_SRC = `https://maps.google.com/maps?q=${encodeURIComponent('Amir Temur shoh ko\'chasi 45, Yunusobod, Toshkent')}&z=15&output=embed`

const EMPTY = { name: '', phone: '', message: '' }
const FOCUS_GLOW = 'focus:shadow-[0_0_0_4px_rgb(8_126_139/0.15)]'

function ContactForm() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | done

  function setField(field, value) {
    setValues((prev) => ({ ...prev, [field]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const next = {}
    if (!isFilled(values.name, 2)) next.name = 'Ismingizni kiriting'
    if (!isValidUzPhone(values.phone)) next.phone = "Telefon raqamni to'liq kiriting: +998 90 123-45-67"
    if (!isFilled(values.message, 10)) next.message = 'Xabaringizni kamida 10 ta belgi bilan yozing'
    setErrors(next)
    if (Object.keys(next).length > 0) return

    setStatus('sending')
    await sendContactMessage(values)
    setStatus('done')
    setValues(EMPTY)
  }

  if (status === 'done') {
    return (
      <div role="status" className="relative overflow-hidden rounded-2xl bg-success-50 p-5 text-success-600 sm:p-6">
        <span aria-hidden="true" className="pointer-events-none absolute inset-0">
          {CONFETTI.map(({ left, color, dx, delay }) => (
            <span
              key={left}
              style={{ left, backgroundColor: color, '--dx': `${dx}px`, animationDelay: `${delay}ms`, animationIterationCount: 2 }}
              className="absolute top-0 h-2 w-1.5 rounded-[1px] opacity-0 motion-safe:animate-confetti"
            />
          ))}
        </span>
        <span aria-hidden="true" className="relative mb-2 inline-flex">
          <span className="absolute inset-0 rounded-full border-2 border-success-600 motion-safe:animate-ripple" />
          <CheckCircle2 className="relative size-9 motion-safe:animate-pop-in" />
        </span>
        <p className="relative font-display text-lg font-bold">Rahmat! Xabaringiz qabul qilindi.</p>
        <p className="relative mt-1 text-sm">Administratorimiz tez orada siz bilan bog'lanadi.</p>
        <Button variant="soft" size="sm" className="relative mt-4" onClick={() => setStatus('idle')}>
          Yana xabar yozish
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3 sm:gap-4">
      <Input
        label="Ismingiz"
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
      <Textarea
        label="Xabar"
        value={values.message}
        onChange={(e) => setField('message', e.target.value)}
        error={errors.message}
      />
      <Button
        type="submit"
        loading={status === 'sending'}
        size="lg"
        rightIcon={<Send className="size-4 transition-transform duration-300 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-0.5" />}
        className="group/btn relative overflow-hidden motion-safe:animate-glow-pulse active:not-disabled:scale-95"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover/btn:motion-safe:animate-sweep"
        />
        <span className="relative">Xabarni yuborish</span>
      </Button>
    </form>
  )
}

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow={
          <Badge variant="ocean" dot>
            BIZ BILAN BOG'LANING
          </Badge>
        }
        title="Aloqa va ko'p beriladigan savollar"
        description="Savolingiz bormi? Telefon qiling, xabar yozing yoki to'g'ridan-to'g'ri markazimizga tashrif buyuring."
      />

      <Section tone="aqua" className="pt-6 sm:pt-8">
        <MobileCarousel className="sm:grid-cols-2 lg:grid-cols-4" itemClassName="w-[78%]">
          {CONTACTS.map((item) => (
            <ContactCard key={item.id} item={item} />
          ))}
        </MobileCarousel>

        <div className="mt-5 grid gap-4 sm:mt-6 sm:gap-5 lg:grid-cols-[1.3fr_1fr]">
          <div className="group relative overflow-hidden rounded-2xl border border-aqua-300 shadow-card transition-[box-shadow,border-color] duration-300 hover:border-ocean-300 hover:shadow-pop">
            <iframe
              title="AquaPool markazi xaritada"
              src={MAP_SRC}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-56 w-full border-0 sm:h-80 lg:h-full lg:min-h-[26rem]"
            />
            {/* Xarita ustida suzib turuvchi joylashuv nishoni (bosishga halaqit bermaydi) */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-3 flex items-center gap-2 rounded-xl bg-white/95 px-3 py-2 text-xs font-bold text-navy-900 shadow-pop backdrop-blur motion-safe:animate-float"
            >
              <span className="relative inline-flex size-2.5">
                <span className="absolute inset-0 rounded-full bg-ocean-600 motion-safe:animate-ripple" />
                <span className="relative size-2.5 rounded-full bg-ocean-600" />
              </span>
              AquaPool · Yunusobod
            </span>
          </div>

          {/* Forma: maydonga fokus berilganda yoki ustiga kelinganda aylanuvchi nur chegarasi */}
          <div className="group/form relative">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-0.5 overflow-hidden rounded-[18px] opacity-0 transition-opacity duration-300 group-focus-within/form:opacity-100 group-hover/form:opacity-100"
            >
              <span className="absolute left-1/2 top-1/2 aspect-square w-[220%] -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(from_0deg,transparent_0%,rgb(8_126_139)_22%,rgb(34_211_238)_38%,transparent_55%)] motion-safe:animate-orbit" />
            </span>
            <Card padding="none" className="relative h-full p-4 sm:p-8">
              <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">Fikr-mulohaza qoldiring</h2>
              <p className="mb-4 mt-1 text-[13px] text-navy-500 sm:mb-5 sm:text-sm">Xabaringizga tez orada javob beramiz.</p>
              <ContactForm />
            </Card>
          </div>
        </div>
      </Section>

      <Section id="faq" tone="white">
        <SectionHeading
          eyebrow="Savollaringiz bormi?"
          title="Ko'p beriladigan savollar"
          description="Eng muhim 10 ta savolga aniq javoblar."
        />
        <div className="mx-auto max-w-3xl">
          <Accordion items={initialFaq} defaultOpenId={initialFaq[0].id} />
        </div>
      </Section>

      <Section tone="aqua" className="py-8 sm:py-14">
        <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
          <Card id="qoidalar" className="scroll-mt-24">
            <h2 className="text-lg font-extrabold tracking-tight sm:text-xl">Hovuz va tashrif qoidalari</h2>
            <ul className="mt-3 flex flex-col gap-2 text-sm leading-relaxed text-navy-700">
              <li>• Havzaga kirishdan avval sovunli dush qabul qilish va suzish qalpoqchasini kiyish majburiy.</li>
              <li>• Tibbiy ma&apos;lumotnoma (086 shakl yoki dermatolog xulosasi) bo&apos;lishi shart; majmua shifokoridan joyida olish mumkin.</li>
              <li>• Bronni mashg&apos;ulot boshlanishiga kamida 2 soat qolgunga qadar bepul bekor qilish mumkin.</li>
              <li>• 14 yoshgacha bo&apos;lgan bolalar faqat kattalar yoki murabbiy nazorati ostida shug&apos;ullanadi.</li>
            </ul>
          </Card>

          <Card id="maxfiylik" className="scroll-mt-24">
            <h2 className="text-lg font-extrabold tracking-tight sm:text-xl">Maxfiylik siyosati</h2>
            <ul className="mt-3 flex flex-col gap-2 text-sm leading-relaxed text-navy-700">
              <li>• Ism va telefon raqamingiz faqat bronlarni tasdiqlash, jadval haqida xabar berish va shaxsiy kabinet uchun ishlatiladi.</li>
              <li>• Yuklangan to&apos;lov cheklari faqat markaz ma&apos;muriyati tomonidan to&apos;lovni tasdiqlash maqsadida tekshiriladi.</li>
              <li>• Shaxsiy ma&apos;lumotlaringiz uchinchi shaxslarga berilmaydi va reklama uchun sotilmaydi.</li>
            </ul>
          </Card>
        </div>
      </Section>
    </>
  )
}
