import { initialMemberships } from '../../data/initialServices'
import TariffCard from '../cards/TariffCard'
import { FX_BY_TARIFF } from '../cards/tariffFxThemes'
import { MobileCarousel, Section, SectionHeading } from '../common'

// Bosh sahifada 3 ta tarif: Basic, Premium VIP (ajratilgan), Family
const PREVIEW = ['basic', 'premium-vip', 'family']
  .map((id) => initialMemberships.find((tariff) => tariff.id === id))
  .filter(Boolean)

export default function TariffsPreview() {
  return (
    <Section tone="white" compact>
      <SectionHeading
        eyebrow="Foydali a'zolik"
        title="O'zingizga mos tarif rejasini tanlang"
        description="Barcha paketlarimiz tarkibida zamonaviy trenajyor zali va dush xonalari xizmati mavjud."
      />
      <MobileCarousel label="Tariflar" className="lg:grid-cols-3" itemClassName="w-[86%]">
        {PREVIEW.map((tariff) => (
          <TariffCard
            key={tariff.id}
            tariff={tariff}
            tone={tariff.popular ? 'featured' : 'light'}
            fx={FX_BY_TARIFF[tariff.id]}
          />
        ))}
      </MobileCarousel>
    </Section>
  )
}
