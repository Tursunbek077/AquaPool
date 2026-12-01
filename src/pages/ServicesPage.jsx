import { useState } from 'react'
import { Link } from 'react-router'
import {
  Armchair,
  Droplets,
  Eye,
  GraduationCap,
  Medal,
  MonitorPlay,
  ShieldCheck,
  Stethoscope,
  Thermometer,
  Users,
  Waves,
  CalendarDays,
  CircleCheck,
  Clock,
  Phone,
} from 'lucide-react'
import { ChecklistTiles, PerkTiles } from '../components/cards/InfoTiles'
import LevelCard from '../components/cards/LevelCard'
import ServiceCard from '../components/cards/ServiceCard'
import { Badge, Button, Card, MobileCarousel, Modal, PageHeader, Section, SectionHeading, SmartImage } from '../components/common'
import { academyLevels, serviceFilters } from '../data/initialServices'
import { getServices } from '../services/catalogService'
import { cn } from '../utils/cn'
import { formatPrice } from '../utils/formatters'

// Tab -> qaysi kategoriyalar ko'rsatiladi
const FILTER_CATEGORIES = {
  all: null,
  kids: ['kids'],
  adults: ['adults', 'individual'],
  aqua: ['aqua', 'spa'],
}

const ACADEMY_PERKS = [
  {
    icon: Medal,
    title: 'Rasmiy sertifikatlash',
    text: "Har bir bosqich yakunida bolalarga maxsus xalqaro standartdagi sertifikat beriladi.",
  },
  {
    icon: MonitorPlay,
    title: 'Ota-onalar uchun kuzatuv',
    text: "Kafedan turib jonli ekranda mashg'ulot jarayonini bemalol kuzatish imkoniyati.",
  },
  {
    icon: Droplets,
    title: 'Ozonli tozalash tizimi',
    text: "Xlorsiz, ko'zni achitmaydigan va nozik teri uchun mutlaqo zararsiz toza suv.",
  },
]

const CHECKLIST = [
  { icon: Waves, title: 'Suzish kiyimi', text: 'Sport plavkasi yoki mayosi' },
  { icon: GraduationCap, title: 'Suzish qalpoqchasi', text: 'Silikon yoki matoli qalpoqcha' },
  { icon: Eye, title: "Suzish ko'zoynagi", text: "Ko'z qulayligi va aniq ko'rish" },
  { icon: Armchair, title: 'Shaxsiy shippak va sochiq', text: 'Toza rezina shippak' },
]

export default function ServicesPage() {
  const [filter, setFilter] = useState('all')
  const [detailService, setDetailService] = useState(null)

  const catalogServices = getServices()
  const categories = FILTER_CATEGORIES[filter]
  const services = categories ? catalogServices.filter((s) => categories.includes(s.category)) : catalogServices
  const showAcademy = filter === 'all' || filter === 'kids'

  return (
    <>
      <PageHeader
        eyebrow={
          <Badge variant="ocean" dot className="whitespace-normal! text-left">
            TOSHKENTDAGI ENG YIRIK SUZISH KOMPLEKSI · Suv harorati: +28°C
          </Badge>
        }
        title="Bizning xizmatlarimiz va Suzish akademiyasi"
        description="Bolalardan kattalargacha — har qanday yosh va daraja uchun professional suzish darslari va sog'lomlashtirish dasturlari."
        aside={
          <div className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-card sm:p-4">
            <ShieldCheck className="size-6 text-ocean-600 sm:size-8" aria-hidden="true" />
            <p className="text-xs text-navy-500 sm:text-sm">
              <strong className="block text-navy-900">FINA standartlari</strong>
              50m olimpiya havzasi
            </p>
          </div>
        }
      >
        <div
          role="tablist"
          aria-label="Xizmat turlari"
          className="-mx-4 mt-5 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:mt-8 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {serviceFilters.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={filter === item.id}
              onClick={() => setFilter(item.id)}
              className={cn(
                'shrink-0 rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-colors sm:px-4 sm:py-2 sm:text-sm',
                filter === item.id ? 'bg-navy-900 text-white' : 'bg-white text-navy-700 hover:bg-aqua-200',
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </PageHeader>

      {showAcademy && (
        <Section id="akademiya" tone="soft">
          <div className="mb-5 flex flex-col gap-3 sm:mb-8 sm:gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-ocean-600">
                <GraduationCap className="size-4" aria-hidden="true" /> Yosh chempionlar maskani
              </p>
              <h2 className="mt-1.5 text-xl font-extrabold tracking-tight sm:mt-2 sm:text-3xl">AquaPool Bolalar Suzish Akademiyasi</h2>
            </div>
            <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-navy-700 sm:gap-x-5 sm:gap-y-2 sm:text-sm">
              <li className="flex items-center gap-1.5">
                <Users className="size-4 text-ocean-600" aria-hidden="true" /> Maksimal 8 bola
              </li>
              <li className="flex items-center gap-1.5">
                <CalendarDays className="size-4 text-ocean-600" aria-hidden="true" /> Haftada 3 marta
              </li>
              <li className="flex items-center gap-1.5">
                <ShieldCheck className="size-4 text-ocean-600" aria-hidden="true" /> 100% xavfsizlik
              </li>
            </ul>
          </div>

          <MobileCarousel className="lg:grid-cols-3" itemClassName="w-[86%]">
            {academyLevels.map((level) => (
              <LevelCard key={level.id} level={level} />
            ))}
          </MobileCarousel>

          <PerkTiles
            items={ACADEMY_PERKS}
            className="mt-2 grid gap-1 rounded-2xl border border-aqua-300 bg-white p-3 sm:mt-6 sm:gap-2 sm:p-4 md:grid-cols-3"
          />
        </Section>
      )}

      <Section tone="aqua">
        <SectionHeading
          align="left"
          eyebrow="To'liq xizmatlar ro'yxati"
          title="Har bir tashrifingiz — salomatlik va quvvat manbai"
          action={<p className="text-sm text-navy-500">Barcha xizmatlarga onlayn bron mavjud</p>}
        />
        {services.length === 0 ? (
          <p className="rounded-2xl bg-white p-8 text-center text-navy-500">Bu bo'limda hozircha xizmat yo'q.</p>
        ) : (
          <MobileCarousel className="sm:grid-cols-2 lg:grid-cols-3" itemClassName="w-[86%]">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} onDetails={setDetailService} />
            ))}
          </MobileCarousel>
        )}
      </Section>

      <Section tone="white">
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-ocean-600">
              <CircleCheck className="size-4" aria-hidden="true" /> Tashrif buyuruvchilar uchun eslatma
            </p>
            <h2 className="mt-1.5 text-xl font-extrabold tracking-tight sm:mt-2 sm:text-3xl">Mashg'ulot uchun nimalar kerak?</h2>
            <p className="mt-2 text-[13px] leading-snug text-navy-500 sm:mt-3 sm:text-sm sm:leading-relaxed">
              AquaPool majmuasida xavfsizlik va gigiyena talablari xalqaro me'yorlarga to'liq javob beradi.
              Mashg'ulotlarga kelishdan avval quyidagi anjomlar mavjudligiga ishonch hosil qiling:
            </p>
            <ChecklistTiles items={CHECKLIST} className="mt-4 grid gap-2 sm:mt-5 sm:grid-cols-2 sm:gap-3" />
          </div>

          <Card tone="soft" className="flex flex-col gap-4">
            <p className="flex items-center gap-2 text-sm font-bold text-ocean-700">
              <Stethoscope className="size-5" aria-hidden="true" /> Tibbiy ma'lumotnoma talabi
            </p>
            <p className="text-sm leading-relaxed text-navy-700">
              Barcha tashrif buyuruvchilar salomatligi va suv tozaligini ta'minlash maqsadida suzish havzasiga kirish
              uchun tibbiy ma'lumotnoma (forma 086 yoki dermatolog xulosasi) taqdim etilishi shart.
            </p>
            <div className="rounded-xl bg-white p-4 text-sm">
              <p className="flex items-center gap-2 font-bold">
                <Clock className="size-4 text-ocean-600" aria-hidden="true" /> Joyida ko'rikdan o'tish
              </p>
              <p className="mt-1 text-xs leading-relaxed text-navy-500">
                Agar sizda ma'lumotnoma bo'lmasa, majmuamiz shifokor kabinetida 10 daqiqa ichida tezkor tibbiy
                ko'rikdan o'tishingiz mumkin (Narxi: 20,000 so'm, muddati: 3 oy).
              </p>
            </div>
            <Button as={Link} to="/aloqa" variant="soft" leftIcon={<Phone className="size-4" />}>
              Shifokor bilan bog'lanish
            </Button>
          </Card>
        </div>
      </Section>

      <Section tone="aqua" className="pt-0 sm:pt-0">
        <div className="grid gap-4 rounded-3xl bg-gradient-to-br from-navy-950 to-navy-800 p-5 text-white sm:gap-6 sm:p-10 lg:grid-cols-[1.5fr_1fr] lg:items-center">
          <div>
            <Badge variant="ocean">
              <Thermometer className="size-3" aria-hidden="true" /> Birinchi dars 100% bepul
            </Badge>
            <h2 className="mt-3 text-xl font-extrabold leading-tight text-white sm:mt-4 sm:text-4xl">
              Farzandingiz yoki o'zingiz uchun mos darajani tanlashda qiynalyapsizmi?
            </h2>
            <p className="mt-2 text-[13px] leading-snug text-aqua-400 sm:mt-3 sm:text-sm sm:leading-relaxed">
              Tajribali katta murabbiyimiz bilan bepul diagnostika mashg'ulotiga yoziling. 30 daqiqa ichida suvga
              moslashuv va texnika darajangiz aniqlanadi!
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <Button as={Link} to="/jadval?xizmat=diagnostika#slotlar" size="lg" fullWidth>
              Bepul diagnostikaga yozilish
            </Button>
            <Button as={Link} to="/aloqa" variant="soft" size="lg" fullWidth>
              Konsultatsiya olish
            </Button>
          </div>
        </div>
      </Section>

      {detailService && (
        <Modal
          open
          onClose={() => setDetailService(null)}
          title={detailService.title}
          footer={
            <>
              <Button variant="soft" onClick={() => setDetailService(null)}>
                Yopish
              </Button>
              <Button as={Link} to={`/jadval?xizmat=${detailService.id}#slotlar`} onClick={() => setDetailService(null)}>
                Jadvalda tanlash va bron qilish
              </Button>
            </>
          }
        >
          <SmartImage
            src={`/images/facilities/${detailService.id}.jpg`}
            alt={detailService.title}
            className="h-44 rounded-xl sm:h-56"
          />
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
            <Badge variant="ocean">{detailService.tag}</Badge>
            <p className="font-display text-xl font-extrabold text-ocean-700">
              {formatPrice(detailService.price)}{' '}
              <span className="text-xs font-medium text-navy-500">{detailService.priceNote}</span>
            </p>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-navy-700">{detailService.description}</p>
          <dl className="mt-4 flex flex-col gap-2 rounded-xl bg-aqua-100 p-4 text-sm">
            <div className="flex justify-between gap-3">
              <dt className="text-navy-500">Davomiyligi:</dt>
              <dd className="font-semibold">{detailService.duration} daqiqa</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-navy-500">Kimga mos:</dt>
              <dd className="text-right font-semibold">{detailService.suitableFor}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-navy-500">Qulayliklar:</dt>
              <dd className="text-right font-semibold">{detailService.capacityNote}</dd>
            </div>
          </dl>
        </Modal>
      )}
    </>
  )
}
