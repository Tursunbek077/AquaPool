import { useState } from 'react'
import { CircleCheck, CreditCard, FlaskConical, Info, Pause, Waves } from 'lucide-react'
import PoolBanner from '../components/cards/PoolBanner'
import TariffCard from '../components/cards/TariffCard'
import { FX_BY_TARIFF } from '../components/cards/tariffFxThemes'
import VisitCard from '../components/cards/VisitCard'
import WhyCard from '../components/cards/WhyCard'
import { Accordion, Badge, MobileCarousel, PageHeader, Section, SectionHeading } from '../components/common'
import BannerAmbient from '../components/home/BannerAmbient'
import CallbackForm from '../components/home/CallbackForm'
import { initialFaq } from '../data/initialFaq'
import { initialMemberships, initialSingleVisits, YEARLY_DISCOUNT } from '../data/initialServices'
import { createTiltHandlers } from '../utils/cardEffects'
import { cn } from '../utils/cn'

// Faqat --mx/--my (kursor ortidan yorug'lik) kerak: banner ref'i yo'q (useInView ishlatilmaydi)
const { onPointerMove, onPointerLeave } = createTiltHandlers(0)

const WHY_US = [
  {
    icon: Pause,
    fx: 'freeze',
    title: 'Qulay muzlatish (Freezing)',
    text: "Xizmat safari, ta'til yoki kasallik sababli mashg'ulotni to'xtatishga majbur bo'lsangiz, oylik a'zolikni shaxsiy kabinet orqali 14 kungacha bepul muzlatish imkoniyati mavjud.",
    note: "Yo'qotishlarsiz va ortiqcha to'lovlarsiz",
  },
  {
    icon: FlaskConical,
    fx: 'lab',
    title: 'Toza suv va professional nazorat',
    text: "Avtomatlashtirilgan ko'p bosqichli qum va ultrabinafsha filtrlash tizimlari. Har bir yo'lakda xalqaro sertifikatga ega qutqaruvchilar va tibbiy mutaxassislar doimiy navbatchilikda.",
    note: 'Har 4 soatda laboratoriya tahlillari',
  },
  {
    icon: CreditCard,
    fx: 'pay',
    title: "Qulay to'lov",
    text: "Bron qilish bepul. To'lovni resepsiyada naqd yoki karta orqali amalga oshiring, yoki karta chekining rasmini shaxsiy kabinetga yuklang. Avtomatik chek va shartnoma taqdim etiladi.",
    note: 'Yuridik shaxslar uchun hisob-faktura',
  },
]

export default function PricingPage() {
  const [billing, setBilling] = useState('monthly')

  return (
    <>
      <PageHeader
        eyebrow={
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="ocean" dot>
              A'ZOLIK VA TARIFLAR
            </Badge>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-navy-700">
              <Waves className="size-3.5 text-ocean-600" aria-hidden="true" /> Hovuz harorati: +28.4°C
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-navy-700">
              <CircleCheck className="size-3.5 text-ocean-600" aria-hidden="true" /> DIN 19643 standarti
            </span>
          </div>
        }
        title="A'zolik paketlari va qulay narxlar"
        description="Sizning turmush tarzingizga moslashuvchan tariflar. Doimiy mashg'ulotlar uchun tejash imkoniyati, xalqaro gigiyena va professional murabbiylar nazorati."
      >
        <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4">
          <div role="group" aria-label="To'lov davri" className="inline-flex rounded-xl bg-aqua-200 p-1">
            {[
              { id: 'monthly', label: "Oylik to'lov" },
              { id: 'yearly', label: "Yillik to'lov" },
            ].map((option) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={billing === option.id}
                onClick={() => setBilling(option.id)}
                className={cn(
                  'flex items-center gap-2 rounded-lg px-3 py-1.5 text-[13px] font-semibold transition-[background-color,color,box-shadow] duration-300 sm:px-4 sm:py-2 sm:text-sm',
                  billing === option.id ? 'bg-white text-navy-900 shadow-sm' : 'text-navy-700 hover:text-navy-900',
                )}
              >
                {option.label}
                {option.id === 'yearly' && (
                  <Badge variant="ocean" size="sm">
                    TEJANG {YEARLY_DISCOUNT * 100}%
                  </Badge>
                )}
              </button>
            ))}
          </div>
          <p className="flex items-center gap-2 text-xs text-navy-500 sm:text-sm">
            <Info className="size-4 shrink-0 text-ocean-600" aria-hidden="true" />
            Yillik tariflar bilan a'zolikni bepul 30 kungacha muzlatish kafolatlanadi.
          </p>
        </div>
      </PageHeader>

      <Section tone="aqua" className="pt-6 sm:pt-8">
        <MobileCarousel className="sm:grid-cols-2 lg:grid-cols-4 lg:items-stretch" itemClassName="w-[86%]">
          {initialMemberships.map((tariff) => (
            <TariffCard
              key={tariff.id}
              tariff={tariff}
              billing={billing}
              tone={tariff.popular ? 'dark' : 'light'}
              fx={FX_BY_TARIFF[tariff.id]}
            />
          ))}
        </MobileCarousel>
      </Section>

      <Section tone="soft">
        <SectionHeading
          align="left"
          eyebrow="A'zoliksiz qatnashuvchilar uchun"
          title="Bir martalik tashriflar narxlari"
          description="Shunchaki bir bor suzib ko'rish yoki dam olish kunida hordiq chiqarish uchun qulay chiptalar."
          action={
            <p className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-navy-700 shadow-sm">
              <CreditCard className="size-4 text-ocean-600" aria-hidden="true" />
              Resepsiyada naqd va karta orqali to'lov qabul qilinadi
            </p>
          }
        />
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.1fr_1fr] lg:gap-5">
          <PoolBanner
            src="/images/pool-hero.jpg"
            alt="50 metrli olimpiya basseyni"
            eyebrow="Zamonaviy olimpiya standarti"
            title="50 metrli 8 ta keng yo'lak va ozonli filtrlash tizimi"
          />
          <MobileCarousel className="sm:grid-cols-2 sm:gap-4" itemClassName="w-[78%]">
            {initialSingleVisits.map((visit) => (
              <VisitCard key={visit.id} visit={visit} />
            ))}
          </MobileCarousel>
        </div>
      </Section>

      <Section tone="white">
        <SectionHeading
          eyebrow="AquaPool xavfsizlik va xizmat kafolatlari"
          title="Nega bizning a'zolarimiz AquaPoolni tanlaydi?"
        />
        <MobileCarousel className="md:grid-cols-3" itemClassName="w-[86%]">
          {WHY_US.map((item) => (
            <WhyCard key={item.title} item={item} />
          ))}
        </MobileCarousel>
      </Section>

      <Section tone="aqua">
        <SectionHeading
          eyebrow="Savollaringiz bormi?"
          title="A'zolik bo'yicha ko'p beriladigan savollar"
          description="Qo'shimcha ma'lumotlar va qoidalar haqida aniq javoblar."
        />
        <div className="mx-auto max-w-3xl">
          <Accordion items={initialFaq.slice(0, 4)} defaultOpenId={initialFaq[0].id} />
        </div>
      </Section>

      <Section tone="white" className="py-8 sm:py-16">
        <div
          onPointerMove={onPointerMove}
          onPointerLeave={onPointerLeave}
          className="group/banner relative isolate grid gap-4 overflow-hidden rounded-3xl bg-ocean-600 p-5 text-white sm:gap-6 sm:p-10 lg:grid-cols-[1.3fr_1fr] lg:items-center"
        >
          <BannerAmbient tone="ocean" />
          <div>
            <Badge variant="dark">Maxsus konsultatsiya</Badge>
            <h2 className="mt-3 text-xl font-extrabold leading-tight text-white sm:mt-4 sm:text-4xl">
              Qaysi tarif sizga mos kelishini bilmayapsizmi?
            </h2>
            <p className="mt-2 text-[13px] leading-snug text-white/85 sm:mt-3 sm:text-sm sm:leading-relaxed">
              Raqamingizni qoldiring, mutaxassisimiz 10 daqiqa ichida qo'ng'iroq qilib, sizning jadvalingiz va
              maqsadingizga eng mos paketni hisoblab beradi.
            </p>
          </div>
          <CallbackForm fx source="narxlar-konsultatsiya" buttonLabel="Maslahat olish" layout="inline" />
        </div>
      </Section>
    </>
  )
}
