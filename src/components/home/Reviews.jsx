import { initialReviews } from '../../data/initialReviews'
import ReviewCard from '../cards/ReviewCard'
import { FX_BY_REVIEW } from '../cards/reviewFxThemes'
import { MobileCarousel, Section, SectionHeading } from '../common'

export default function Reviews() {
  return (
    <Section tone="white" compact>
      <SectionHeading eyebrow="Mijozlarimiz e'tirofi" title="Haqiqiy tajribalar va iliq fikrlar" />
      <MobileCarousel label="Mijozlar fikrlari" className="md:grid-cols-3">
        {initialReviews.map((review) => (
          <ReviewCard key={review.id} review={review} fx={FX_BY_REVIEW[review.id]} />
        ))}
      </MobileCarousel>
    </Section>
  )
}
