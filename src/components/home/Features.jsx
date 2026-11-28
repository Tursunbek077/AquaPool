import { CircleCheck, Funnel, Heater, Leaf, Medal, Pointer, Zap } from 'lucide-react'
import { Card, Section, SectionHeading } from '../common'

// Har bir kartaning hover effekti o'z mavzusiga mos:
//  - Tozalash: suv kartani pastdan to'ldiradi, voronkadan tomchilar tushadi
//  - Murabbiylar: medal tebranadi, oltin yorug'lik o'tadi
//  - Spa: iliq nur va ko'tariluvchi bug'
//  - Onlayn: barmoq "bosadi", halqalar tarqaladi, raqamli nuqtali to'r paydo bo'ladi
// Hamma animatsiya `motion-safe:` bilan: "harakatni kamaytirish" yoqilgan bo'lsa faqat rang o'zgaradi.
//
// Matnlar Figma dizaynidan. "Tezkor to'lov integratsiyasi" o'rniga "bildirishnomalar" yozilgan:
// TZ bo'yicha to'lov resepsiyada yoki chek yuklash orqali amalga oshadi (onlayn to'lov yo'q).
const FEATURES = [
  {
    key: 'tozalash',
    icon: Funnel,
    title: '5 bosqichli tozalash',
    text: 'Germaniya texnologiyasi asosida ozonlash va UV orqali suv xidsiz, xlor minimal darajada va teriga mutlaqo xavfsiz holatda tutiladi.',
    tag: 'Germaniya standarti',
    tagIcon: CircleCheck,
    card: 'hover:border-ocean-300',
    iconBox: 'group-hover:bg-ocean-600 group-hover:text-white',
    iconSvg: 'group-hover:scale-110',
    tagIconClass: 'group-hover:text-success-600',
  },
  {
    key: 'murabbiylar',
    icon: Medal,
    title: 'Xalqaro litsenziyali murabbiylar',
    text: "FINA sertifikati va ko'p yillik sport tajribasiga ega ustozlar sizning har bir harakatingizni xavfsiz va to'g'ri shakllantiradi.",
    tag: 'FINA sertifikati',
    tagIcon: Medal,
    card: 'hover:border-warning-600/40',
    iconBox: 'group-hover:bg-warning-50 group-hover:text-warning-600',
    iconSvg: 'origin-top group-hover:motion-safe:animate-swing',
    tagIconClass: 'group-hover:text-warning-600',
  },
  {
    key: 'spa',
    icon: Heater,
    title: 'Shaxsiy qulaylik & Spa',
    text: "Keng individual kiyinish shkafchalari, fin saunasi, hamam va yangi siqilgan sharbatlar bilan to'ldirilgan maxsus fito-bar xizmatingizda.",
    tag: 'Fin saunasi mavjud',
    tagIcon: Leaf,
    card: 'hover:border-[#f5b878]',
    iconBox: 'group-hover:bg-[#ffeedd] group-hover:text-[#c2570c]',
    iconSvg: 'group-hover:scale-110',
    tagIconClass: 'group-hover:text-success-600',
  },
  {
    key: 'onlayn',
    icon: Pointer,
    title: 'Qulay onlayn nazorat',
    text: "Navbatsiz onlayn joy band qilish, mashg'ulotlar grafigini real vaqt rejimida kuzatish va tezkor bildirishnomalar.",
    tag: '2 daqiqada bron',
    tagIcon: Zap,
    card: 'hover:border-ocean-500',
    iconBox: 'group-hover:bg-navy-900 group-hover:text-white',
    iconSvg: 'group-hover:motion-safe:animate-tap',
    tagIconClass: 'group-hover:text-warning-600 group-hover:motion-safe:animate-pulse',
  },
]

// Karta orqasidagi (fon) va ikonka atrofidagi (bezak) mavzuli qatlamlar.
// Ikonka qutisi kartaning chap-yuqori burchagida: left 24px, top 24px, 56x56px.
function Decor({ type }) {
  if (type === 'tozalash') {
    return (
      <>
        {/* Suv pastdan ko'tarilib kartani to'ldiradi */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-0 bg-gradient-to-t from-ocean-100 via-aqua-100/70 to-transparent transition-[height] duration-700 ease-out group-hover:h-full"
        />
        {/* Voronkadan tushayotgan tomchilar */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-6 top-[68px] flex w-14 justify-center gap-2.5 opacity-0 transition-opacity group-hover:opacity-100"
        >
          {[0, 450, 900].map((ms) => (
            <span
              key={ms}
              style={{ animationDelay: `${ms}ms` }}
              className="h-2 w-1 rounded-full bg-ocean-500 opacity-0 group-hover:motion-safe:animate-drop"
            />
          ))}
        </span>
      </>
    )
  }

  if (type === 'murabbiylar') {
    return (
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 skew-x-[-18deg] bg-gradient-to-r from-transparent via-warning-600/15 to-transparent opacity-0 group-hover:motion-safe:animate-sweep"
      />
    )
  }

  if (type === 'spa') {
    return (
      <>
        {/* Iliq nur pastdan */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_115%,rgb(251_146_60/0.3),transparent_65%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        {/* Ko'tariluvchi bug' */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-6 top-1 flex w-14 justify-around px-2 opacity-0 transition-opacity group-hover:opacity-100"
        >
          {[0, 600, 1200].map((ms) => (
            <span
              key={ms}
              style={{ animationDelay: `${ms}ms` }}
              className="h-4 w-0.5 rounded-full bg-[#e8893c]/70 opacity-0 group-hover:motion-safe:animate-steam"
            />
          ))}
        </span>
      </>
    )
  }

  return (
    <>
      {/* Raqamli nuqtali to'r (tepadan pastga so'nadi) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 [background-image:radial-gradient(rgb(8_126_139/0.22)_1px,transparent_1px)] [background-size:14px_14px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)] group-hover:opacity-100"
      />
      {/* Bosilganda tarqaluvchi halqalar */}
      {[0, 800].map((ms) => (
        <span
          key={ms}
          aria-hidden="true"
          style={{ animationDelay: `${ms}ms` }}
          className="pointer-events-none absolute left-6 top-6 size-14 rounded-xl border-2 border-ocean-500 opacity-0 group-hover:motion-safe:animate-ripple"
        />
      ))}
    </>
  )
}

export default function Features() {
  return (
    <Section tone="aqua" compact>
      <SectionHeading
        eyebrow="Nega aynan biz?"
        title="Mukammallik sari yaratilgan afzalliklarimiz"
        description="Salomatligingiz va unumdor mashg'ulotlaringiz uchun har bir detal chuqur o'ylangan va jahon standartlariga moslashtirilgan."
      />
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {FEATURES.map(({ key, icon: Icon, title, text, tag, tagIcon: TagIcon, ...style }) => (
          <Card
            key={key}
            className={`group relative flex flex-col overflow-hidden p-6 transition-all duration-300 hover:shadow-pop motion-safe:hover:-translate-y-1.5 ${style.card}`}
          >
            <Decor type={key} />
            <span
              className={`relative flex size-14 items-center justify-center rounded-xl bg-aqua-200 text-ocean-600 transition-colors duration-300 ${style.iconBox}`}
            >
              <Icon
                className={`size-6 transition-transform duration-300 ${style.iconSvg}`}
                aria-hidden="true"
              />
            </span>
            <h3 className="relative mt-4 text-xl font-bold leading-[1.5]">{title}</h3>
            <p className="relative mt-2 flex-1 text-sm leading-5 text-navy-500">{text}</p>
            <p className="relative mt-4 flex items-center gap-1.5 text-xs font-bold text-ocean-700">
              {tag}
              <TagIcon
                className={`size-3.5 transition-colors duration-300 ${style.tagIconClass}`}
                aria-hidden="true"
              />
            </p>
          </Card>
        ))}
      </div>
    </Section>
  )
}
