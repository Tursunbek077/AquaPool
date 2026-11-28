import { CircleCheck, Funnel, Heater, Leaf, Medal, Pointer, Sparkle, Zap } from 'lucide-react'
import { Card, Section, SectionHeading } from '../common'

// "Nega aynan biz" kartalari. Har birining hover effekti o'z mavzusiga mos:
//  - Tozalash: to'lqinli suv kartani pastdan to'ldiradi, pufakchalar va tomchilar
//  - Murabbiylar: medal tebranadi, yulduzchalar uchadi, oltin yorug'lik o'tadi
//  - Spa: iliq nur, chayqaluvchi bug', uchqunlar
//  - Onlayn: barmoq bosadi, halqalar, skaner chizig'i, "Bron tasdiqlandi" xabari
// Hammasiga umumiy: sichqoncha ortidan yuruvchi yorug'lik va 3D egilish.
// Animatsiyalar `motion-safe:` bilan: "harakatni kamaytirish" yoqilgan bo'lsa faqat rang o'zgaradi.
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
    spot: 'bg-[radial-gradient(260px_circle_at_var(--mx,50%)_var(--my,50%),rgb(8_126_139/0.16),transparent_70%)]',
    iconBox: 'group-hover:bg-ocean-600 group-hover:text-white group-hover:shadow-[0_8px_24px_rgb(8_126_139/0.45)]',
    iconSvg: '',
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
    spot: 'bg-[radial-gradient(260px_circle_at_var(--mx,50%)_var(--my,50%),rgb(217_119_6/0.18),transparent_70%)]',
    iconBox: 'group-hover:bg-warning-50 group-hover:text-warning-600 group-hover:shadow-[0_8px_24px_rgb(217_119_6/0.4)]',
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
    spot: 'bg-[radial-gradient(260px_circle_at_var(--mx,50%)_var(--my,50%),rgb(251_146_60/0.22),transparent_70%)]',
    iconBox: 'group-hover:bg-[#ffeedd] group-hover:text-[#c2570c] group-hover:shadow-[0_8px_24px_rgb(251_146_60/0.5)]',
    iconSvg: '',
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
    spot: 'bg-[radial-gradient(260px_circle_at_var(--mx,50%)_var(--my,50%),rgb(8_126_139/0.16),transparent_70%)]',
    iconBox: 'group-hover:bg-navy-900 group-hover:text-white group-hover:shadow-[0_8px_24px_rgb(7_31_48/0.4)]',
    iconSvg: 'group-hover:motion-safe:animate-tap',
    tagIconClass: 'group-hover:text-warning-600 group-hover:motion-safe:animate-pulse',
  },
]

// Pufakchalar (chap %, o'lcham px, yon og'ish px, kechikish ms)
const BUBBLES = [
  { left: '12%', size: 8, dx: 10, delay: 0 },
  { left: '28%', size: 5, dx: -12, delay: 700 },
  { left: '46%', size: 10, dx: 8, delay: 300 },
  { left: '63%', size: 6, dx: -8, delay: 1100 },
  { left: '78%', size: 9, dx: 12, delay: 500 },
  { left: '90%', size: 5, dx: -6, delay: 1500 },
]

// Uchqunlar (spa)
const EMBERS = [
  { left: '15%', size: 4, dx: 8, delay: 0 },
  { left: '35%', size: 3, dx: -10, delay: 600 },
  { left: '55%', size: 5, dx: 12, delay: 250 },
  { left: '72%', size: 3, dx: -6, delay: 900 },
  { left: '88%', size: 4, dx: 8, delay: 1300 },
]

// Murabbiy kartasi: ikonka atrofidan uchib ketuvchi yulduzchalar (px, py: uchish yo'nalishi)
const STARS = [
  { top: -4, left: 44, px: 10, py: -26, delay: 0, size: 14 },
  { top: 12, left: 66, px: 30, py: -12, delay: 350, size: 12 },
  { top: 40, left: 62, px: 28, py: 20, delay: 700, size: 10 },
  { top: -2, left: 12, px: -22, py: -22, delay: 500, size: 12 },
  { top: 30, left: -2, px: -26, py: 14, delay: 900, size: 10 },
]

// Karta orqasidagi (fon) va ikonka atrofidagi (bezak) mavzuli qatlamlar.
// Ikonka qutisi kartaning chap-yuqori burchagida: left 24px, top 24px, 56x56px.
function Decor({ type }) {
  if (type === 'tozalash') {
    return (
      <>
        {/* To'lqinli suv pastdan ko'tarilib kartani to'ldiradi */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-0 transition-[height] duration-[900ms] ease-out group-hover:h-full"
        >
          <span className="absolute inset-x-0 bottom-0 top-2 bg-gradient-to-t from-ocean-100 via-aqua-100/80 to-aqua-100/30" />
          <span className="absolute inset-x-0 top-0 h-3 overflow-hidden text-aqua-100/30">
            <svg
              viewBox="0 0 120 12"
              preserveAspectRatio="none"
              className="h-3 w-[200%] motion-safe:animate-wave"
              fill="currentColor"
            >
              <path d="M0 6 Q15 0 30 6 T60 6 T90 6 T120 6 V12 H0 Z" />
            </svg>
          </span>
        </span>
        {/* Pufakchalar */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-0">
          {BUBBLES.map(({ left, size, dx, delay }) => (
            <span
              key={left}
              style={{ left, width: size, height: size, '--dx': `${dx}px`, animationDelay: `${delay}ms` }}
              className="absolute -bottom-3 rounded-full border border-ocean-500/60 bg-white/50 opacity-0 group-hover:motion-safe:animate-bubble"
            />
          ))}
        </span>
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
      <>
        {/* Oltin yorug'lik chizig'i */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 skew-x-[-18deg] bg-gradient-to-r from-transparent via-warning-600/20 to-transparent opacity-0 group-hover:motion-safe:animate-sweep"
        />
        {/* Ikonka atrofidagi nafas oluvchi oltin nur */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-6 top-6 size-14 rounded-xl shadow-[0_0_28px_6px_rgb(217_119_6/0.45)] opacity-0 group-hover:motion-safe:animate-breathe"
        />
        {/* Uchib ketuvchi yulduzchalar */}
        <span aria-hidden="true" className="pointer-events-none absolute left-6 top-6 size-14">
          {STARS.map(({ top, left, px, py, delay, size }) => (
            <Sparkle
              key={`${top}-${left}`}
              style={{ top, left, width: size, height: size, '--px': `${px}px`, '--py': `${py}px`, animationDelay: `${delay}ms` }}
              className="absolute fill-warning-600 text-warning-600 opacity-0 group-hover:motion-safe:animate-pop"
            />
          ))}
        </span>
      </>
    )
  }

  if (type === 'spa') {
    return (
      <>
        {/* Iliq nur pastdan, nafas oladi */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_115%,rgb(251_146_60/0.38),transparent_65%)] opacity-0 group-hover:motion-safe:animate-breathe"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_115%,rgb(251_146_60/0.3),transparent_65%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        {/* Ko'tariluvchi, chayqaluvchi bug' */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-6 top-0 flex w-14 justify-around px-1 opacity-0 transition-opacity group-hover:opacity-100"
        >
          {[0, 500, 1000, 250, 750].map((ms, i) => (
            <span
              key={i}
              style={{ animationDelay: `${ms}ms` }}
              className="h-6 w-0.5 rounded-full bg-[#e8893c]/70 opacity-0 blur-[0.5px] group-hover:motion-safe:animate-steam"
            />
          ))}
        </span>
        {/* Uchqunlar */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-0">
          {EMBERS.map(({ left, size, dx, delay }) => (
            <span
              key={left}
              style={{ left, width: size, height: size, '--dx': `${dx}px`, animationDelay: `${delay}ms` }}
              className="absolute -bottom-2 rounded-full bg-[#fb923c] opacity-0 shadow-[0_0_8px_2px_rgb(251_146_60/0.7)] group-hover:motion-safe:animate-bubble"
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
      {/* Skaner chizig'i */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-ocean-500 opacity-0 shadow-[0_0_14px_3px_rgb(16_150_164/0.6)] group-hover:motion-safe:animate-scan"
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
      {/* "Bron tasdiqlandi" xabarnomasi */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-6 flex items-center gap-1.5 rounded-full bg-navy-900 px-3 py-1.5 text-[11px] font-semibold text-white opacity-0 shadow-pop group-hover:motion-safe:animate-toast"
      >
        <CircleCheck className="size-3.5 text-success-600" />
        Bron tasdiqlandi
      </span>
    </>
  )
}

// Sichqoncha kartada yurganda: yorug'lik ortidan boradi, karta 3D egiladi.
function handleMove(event) {
  if (event.pointerType && event.pointerType !== 'mouse') return
  const card = event.currentTarget
  const rect = card.getBoundingClientRect()
  const x = event.clientX - rect.left
  const y = event.clientY - rect.top
  card.style.setProperty('--mx', `${x}px`)
  card.style.setProperty('--my', `${y}px`)
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const rotateY = (x / rect.width - 0.5) * 9
  const rotateX = (y / rect.height - 0.5) * -9
  card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
}

function handleLeave(event) {
  event.currentTarget.style.transform = ''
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
            onPointerMove={handleMove}
            onPointerLeave={handleLeave}
            className={`group relative flex flex-col overflow-hidden p-6 transition-[translate,box-shadow,border-color,transform] duration-300 will-change-transform hover:shadow-pop motion-safe:hover:-translate-y-1.5 ${style.card}`}
          >
            <Decor type={key} />
            {/* Sichqoncha ortidan yuruvchi yorug'lik */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${style.spot}`}
            />
            <span
              className={`relative flex size-14 items-center justify-center rounded-xl bg-aqua-200 text-ocean-600 transition-[background-color,color,box-shadow,scale] duration-300 group-hover:scale-110 ${style.iconBox}`}
            >
              <Icon className={`size-6 ${style.iconSvg}`} aria-hidden="true" />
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
