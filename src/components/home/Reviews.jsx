import { initialReviews } from '../../data/initialReviews'
import { useInView } from '../../hooks/useInView'
import ReviewCard from '../cards/ReviewCard'
import { FX_BY_REVIEW } from '../cards/reviewFxThemes'
import { Section, SectionHeading } from '../common'

export default function Reviews() {
  // Bo'lim ekranga kirganda kartalar birin-ketin 3D ko'tarilib chiqadi (harakatni kamaytirish yoqilgan bo'lsa yo'q)
  const [gridRef, inView] = useInView()

  return (
    <Section tone="white" compact>
      <SectionHeading eyebrow="Mijozlarimiz e'tirofi" title="Haqiqiy tajribalar va iliq fikrlar" />
      <div ref={gridRef} className="grid gap-6 md:grid-cols-3">
        {initialReviews.map((review, index) => (
          <div
            key={review.id}
            style={{ animationDelay: `${index * 180}ms` }}
            className={inView ? 'motion-safe:animate-rise-3d' : 'motion-safe:opacity-0'}
          >
            <ReviewCard review={review} fx={FX_BY_REVIEW[review.id]} />
          </div>
        ))}
      </div>
    </Section>
  )
}
