import { initialMemberships } from '../../data/initialServices'
import { useInView } from '../../hooks/useInView'
import TariffCard from '../cards/TariffCard'
import { FX_BY_TARIFF } from '../cards/tariffFxThemes'
import { Section, SectionHeading } from '../common'

// Bosh sahifada 3 ta tarif: Basic, Premium VIP (ajratilgan), Family
const PREVIEW = ['basic', 'premium-vip', 'family']
  .map((id) => initialMemberships.find((tariff) => tariff.id === id))
  .filter(Boolean)

export default function TariffsPreview() {
  // Bo'lim ekranga kirganda kartalar birin-ketin pastdan ko'tarilib chiqadi (harakatni kamaytirish yoqilgan bo'lsa yo'q)
  const [gridRef, inView] = useInView()

  return (
    <Section tone="white" compact>
      <SectionHeading
        eyebrow="Foydali a'zolik"
        title="O'zingizga mos tarif rejasini tanlang"
        description="Barcha paketlarimiz tarkibida zamonaviy trenajyor zali va dush xonalari xizmati mavjud."
      />
      <div ref={gridRef} className="grid items-stretch gap-6 lg:grid-cols-3">
        {PREVIEW.map((tariff, index) => (
          <div
            key={tariff.id}
            style={{ animationDelay: `${index * 160}ms` }}
            className={inView ? 'motion-safe:animate-fade-up' : 'motion-safe:opacity-0'}
          >
            <TariffCard
              tariff={tariff}
              tone={tariff.popular ? 'featured' : 'light'}
              fx={FX_BY_TARIFF[tariff.id]}
            />
          </div>
        ))}
      </div>
    </Section>
  )
}
