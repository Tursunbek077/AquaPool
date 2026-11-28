import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { initialCoaches } from '../../data/initialCoaches'
import { useInView } from '../../hooks/useInView'
import CoachCard from '../cards/CoachCard'
import { FX_BY_COACH } from '../cards/coachFxThemes'
import { Section, SectionHeading } from '../common'

export default function CoachesPreview() {
  // Bo'lim ekranga kirganda kartalar birin-ketin 3D ko'tarilib chiqadi (harakatni kamaytirish yoqilgan bo'lsa yo'q)
  const [gridRef, inView] = useInView()

  return (
    <Section tone="soft" compact>
      <SectionHeading
        align="left"
        eyebrow="Bizning jamoa"
        title="Xalqaro toifadagi yetakchi murabbiylar"
        description="Professional sport ustalari va sertifikatlangan instruktorlar bilan natijaga erishing."
        action={
          <Link to="/murabbiylar" className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-ocean-700 transition-colors hover:text-ocean-900">
            Barcha murabbiylarni ko'rish <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        }
      />
      <div ref={gridRef} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {initialCoaches.slice(0, 3).map((coach, index) => (
          <div
            key={coach.id}
            style={{ animationDelay: `${index * 180}ms` }}
            className={inView ? 'motion-safe:animate-rise-3d' : 'motion-safe:opacity-0'}
          >
            <CoachCard coach={coach} variant="compact" fx={FX_BY_COACH[coach.id]} />
          </div>
        ))}
      </div>
    </Section>
  )
}
