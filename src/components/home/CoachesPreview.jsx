import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { getCoaches } from '../../services/catalogService'
import CoachCard from '../cards/CoachCard'
import { FX_BY_COACH } from '../cards/coachFxThemes'
import { MobileCarousel, Section, SectionHeading } from '../common'

export default function CoachesPreview() {
  const coaches = getCoaches()
  return (
    <Section tone="soft" compact>
      <SectionHeading
        align="left"
        eyebrow="Bizning jamoa"
        title="Xalqaro toifadagi yetakchi murabbiylar"
        description="Professional sport ustalari va sertifikatlangan instruktorlar bilan natijaga erishing."
        action={
          <Link to="/murabbiylar" className="-my-3 inline-flex shrink-0 items-center gap-1.5 py-3 text-sm font-bold text-ocean-700 transition-colors hover:text-ocean-900 sm:my-0 sm:py-0">
            Barcha murabbiylarni ko'rish <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        }
      />
      <MobileCarousel className="sm:grid-cols-2 lg:grid-cols-3" itemClassName="w-[86%]">
        {coaches.slice(0, 3).map((coach) => (
          <CoachCard key={coach.id} coach={coach} variant="compact" fx={FX_BY_COACH[coach.id]} />
        ))}
      </MobileCarousel>
    </Section>
  )
}
