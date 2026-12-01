import { Link } from 'react-router'
import { Activity, ArrowRight, Clock, GraduationCap, Lock, ShieldCheck, Timer, User, Users } from 'lucide-react'
import { getServices } from '../../services/catalogService'
import ServicePreviewCard from '../cards/ServicePreviewCard'
import { MobileCarousel, Section, SectionHeading } from '../common'

// Bosh sahifa kartalarining matnlari Figma'dan. Narx (price) esa initialServices dan olinadi,
// shunda Xizmatlar va Narxlar sahifalari bilan bir xil qoladi.
const PREVIEWS = [
  {
    id: 'erkin-suzish',
    fx: 'wave',
    badge: 'Erkin rejim',
    title: 'Erkin suzish',
    description: "O'z ritmingizda shug'ullanish uchun 60 yoki 90 daqiqalik qulay qatnov imkoniyati.",
    meta: [
      { icon: Clock, text: '60-90 daq' },
      { icon: Users, text: "Maks. 5 kishi/yo'lak" },
    ],
    priceLabel: 'Narxi',
    action: 'book',
  },
  {
    id: 'bolalar-sport-guruhi',
    fx: 'bubbles',
    badge: 'Akademiya',
    badgeTone: 'dark',
    title: 'Bolalar akademiyasi',
    description: "6 yoshdan 16 yoshgacha bo'lgan yoshlar uchun noldan boshlab chempionlikkacha tayyorgarlik.",
    meta: [
      { icon: GraduationCap, text: 'Guruhli dars' },
      { icon: ShieldCheck, text: 'FINA metodikasi' },
    ],
    priceLabel: 'Oylik kurs',
    action: 'details',
    detailsTo: '/xizmatlar#akademiya',
  },
  {
    id: 'individual-murabbiy',
    fx: 'focus',
    badge: 'Shaxsiy murabbiy',
    title: 'Individual darslar',
    description: 'Sizning shaxsiy maqsadingiz va jismoniy holatingizga moslashtirilgan 1-ga-1 darslar.',
    meta: [
      { icon: User, text: '1-ga-1 format' },
      { icon: Timer, text: '60 daqiqa' },
    ],
    priceLabel: 'Dars narxi',
    action: 'book',
  },
  {
    id: 'akvaaerobika',
    fx: 'pulse',
    badge: 'Maxsus soatlar',
    badgeTone: 'soft',
    title: 'Ayollar & Akvaaerobika',
    description: "Faqat ayollar uchun ajratilgan soatlar va vazn yo'qotish hamda bo'g'imlar uchun ritmik mashqlar.",
    meta: [
      { icon: Lock, text: 'Yopiq muhit' },
      { icon: Activity, text: 'Kardio & Tonus' },
    ],
    priceLabel: 'Dars narxi',
    action: 'details',
    detailsTo: '/xizmatlar#xizmat-akvaaerobika',
  },
]

export default function ServicesPreview() {
  const services = getServices()
  const featured = PREVIEWS.map((preview) => ({
    preview,
    service: services.find((service) => service.id === preview.id),
  })).filter((item) => item.service)

  return (
    <Section tone="soft" compact>
      <SectionHeading
        align="left"
        eyebrow="Bizning xizmatlar"
        title="Barcha darajalar uchun suzish imkoniyatlari"
        action={
          <Link
            to="/xizmatlar"
            className="-my-3 inline-flex shrink-0 items-center gap-1.5 py-3 text-sm font-bold text-ocean-700 transition-colors hover:text-ocean-900 sm:my-0 sm:py-0"
          >
            Barcha xizmatlarni ko'rish <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        }
      />
      <MobileCarousel className="sm:grid-cols-2 xl:grid-cols-4">
        {featured.map(({ preview, service }) => (
          <ServicePreviewCard key={service.id} service={service} preview={preview} />
        ))}
      </MobileCarousel>
    </Section>
  )
}
