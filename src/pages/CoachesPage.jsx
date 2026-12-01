import { Link } from 'react-router'
import { ArrowRight, Compass } from 'lucide-react'
import CoachCard from '../components/cards/CoachCard'
import { FX_BY_COACH } from '../components/cards/coachFxThemes'
import { Badge, Button, MobileCarousel, PageHeader, Section } from '../components/common'
import BannerAmbient from '../components/home/BannerAmbient'
import { getCoaches } from '../services/catalogService'
import { createTiltHandlers } from '../utils/cardEffects'

// Faqat --mx/--my (kursor ortidan yorug'lik) va telefonda markazga kelganda `data-active` kerak.
const { onPointerMove, onPointerLeave, ref: activeRef } = createTiltHandlers(0)

export default function CoachesPage() {
  const coaches = getCoaches()
  return (
    <>
      <PageHeader
        eyebrow={
          <Badge variant="ocean" dot>
            TAJRIBALI MURABBIYLAR
          </Badge>
        }
        title="Bizning ustozlar jamoasi"
        description="Har bir murabbiy xalqaro xavfsizlik sertifikatiga va professional sport tajribasiga ega. O'zingizga mos ustozni tanlab, darsga yoziling."
      />

      <Section tone="aqua" className="pt-6 sm:pt-8">
        <MobileCarousel className="sm:grid-cols-2 lg:grid-cols-4" itemClassName="w-[86%]">
          {coaches.map((coach) => (
            <CoachCard key={coach.id} coach={coach} fx={FX_BY_COACH[coach.id]} />
          ))}
        </MobileCarousel>
      </Section>

      <Section tone="white" className="py-8 sm:py-16">
        <div
          ref={activeRef}
          onPointerMove={onPointerMove}
          onPointerLeave={onPointerLeave}
          className="group/banner group relative isolate flex flex-col items-center gap-3 overflow-hidden rounded-3xl bg-ocean-600 p-5 text-center text-white transition-[box-shadow,translate] duration-300 hover:-translate-y-1 hover:shadow-pop sm:gap-4 sm:p-10"
        >
          <BannerAmbient tone="ocean" />
          <span className="flex size-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur transition-[rotate,scale,box-shadow] duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:shadow-[0_0_24px_rgb(255_255_255/0.45)] sm:size-14">
            <Compass className="size-6 group-hover:motion-safe:animate-wiggle sm:size-7" aria-hidden="true" />
          </span>
          <h2 className="text-xl font-extrabold tracking-tight text-white sm:text-3xl">Qaysi murabbiy sizga mos?</h2>
          <p className="max-w-xl text-[13px] leading-snug text-white/85 sm:text-sm sm:leading-relaxed">
            Bepul diagnostika darsida katta murabbiy darajangizni aniqlab, sizga eng mos ustozni tavsiya qiladi.
          </p>
          <Button
            as={Link}
            to="/jadval?xizmat=diagnostika#slotlar"
            size="lg"
            variant="dark"
            rightIcon={<ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />}
          >
            Bepul diagnostikaga yozilish
          </Button>
        </div>
      </Section>
    </>
  )
}
