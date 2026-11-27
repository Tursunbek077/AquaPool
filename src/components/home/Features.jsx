import { CircleCheck, Funnel, Heater, Leaf, Medal, Pointer, Zap } from 'lucide-react'
import { Card, Section, SectionHeading } from '../common'

// Matnlar Figma dizaynidan. "Tezkor to'lov integratsiyasi" o'rniga "bildirishnomalar" yozilgan:
// TZ bo'yicha to'lov resepsiyada yoki chek yuklash orqali amalga oshadi (onlayn to'lov yo'q).
const FEATURES = [
  {
    icon: Funnel,
    title: '5 bosqichli tozalash',
    text: 'Germaniya texnologiyasi asosida ozonlash va UV orqali suv xidsiz, xlor minimal darajada va teriga mutlaqo xavfsiz holatda tutiladi.',
    tag: 'Germaniya standarti',
    tagIcon: CircleCheck,
  },
  {
    icon: Medal,
    title: 'Xalqaro litsenziyali murabbiylar',
    text: "FINA sertifikati va ko'p yillik sport tajribasiga ega ustozlar sizning har bir harakatingizni xavfsiz va to'g'ri shakllantiradi.",
    tag: 'FINA sertifikati',
    tagIcon: Medal,
  },
  {
    icon: Heater,
    title: 'Shaxsiy qulaylik & Spa',
    text: "Keng individual kiyinish shkafchalari, fin saunasi, hamam va yangi siqilgan sharbatlar bilan to'ldirilgan maxsus fito-bar xizmatingizda.",
    tag: 'Fin saunasi mavjud',
    tagIcon: Leaf,
  },
  {
    icon: Pointer,
    title: 'Qulay onlayn nazorat',
    text: "Navbatsiz onlayn joy band qilish, mashg'ulotlar grafigini real vaqt rejimida kuzatish va tezkor bildirishnomalar.",
    tag: '2 daqiqada bron',
    tagIcon: Zap,
  },
]

export default function Features() {
  return (
    <Section tone="aqua" compact>
      <SectionHeading
        eyebrow="Nega aynan biz?"
        title="Mukammallik sari yaratilgan afzalliklarimiz"
        description="Salomatligingiz va unumdor mashg'ulotlaringiz uchun har bir detal chuqur o'ylangan va jahon standartlariga moslashtirilgan."
      />
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {FEATURES.map(({ icon: Icon, title, text, tag, tagIcon: TagIcon }) => (
          <Card key={title} hoverable className="flex flex-col p-6">
            <span className="flex size-14 items-center justify-center rounded-xl bg-aqua-200 text-ocean-600">
              <Icon className="size-6" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-xl font-bold leading-[1.5]">{title}</h3>
            <p className="mt-2 flex-1 text-sm leading-5 text-navy-500">{text}</p>
            <p className="mt-4 flex items-center gap-1.5 text-xs font-bold text-ocean-700">
              {tag}
              <TagIcon className="size-3.5" aria-hidden="true" />
            </p>
          </Card>
        ))}
      </div>
    </Section>
  )
}
