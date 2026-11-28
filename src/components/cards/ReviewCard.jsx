import { Quote, Star } from 'lucide-react'
import { createTiltHandlers } from '../../utils/cardEffects'
import { cn } from '../../utils/cn'
import { Card } from '../common'
import { ReviewCardFx, ReviewRing } from './ReviewFx'
import { REVIEW_THEMES } from './reviewFxThemes'

const tilt = createTiltHandlers(6)

function initials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
}

// Mijoz fikri kartasi.
// fx: ixtiyoriy mavzuli hover/animatsiya effekti ("clean" | "vip" | "care"). Bermasangiz oddiy karta.
export default function ReviewCard({ review, fx }) {
  const theme = fx ? REVIEW_THEMES[fx] : null

  const card = (
    <Card
      tone="soft"
      className={cn(
        'flex flex-col',
        theme &&
          `relative h-full overflow-hidden transition-[box-shadow,background-color,border-color] duration-300 group-hover:border-transparent group-hover:bg-white ${theme.shadow}`,
      )}
    >
      {fx && (
        <>
          {/* Sichqoncha ortidan yuruvchi yorug'lik */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${theme.spot}`}
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <ReviewCardFx fx={fx} />
          </div>
          {/* Katta tirnoq belgisi: hoverda aylanib, rangga bo'yaladi */}
          <Quote
            aria-hidden="true"
            className={`pointer-events-none absolute right-5 top-5 size-12 rotate-0 fill-current text-aqua-300 transition-[rotate,scale,color,opacity] duration-500 ease-out group-hover:rotate-[-12deg] group-hover:scale-110 group-hover:opacity-40 ${theme.quote}`}
          />
        </>
      )}

      <div className="relative flex gap-0.5" role="img" aria-label={`${review.rating} yulduz`}>
        {Array.from({ length: review.rating }, (_, i) => (
          <Star
            key={i}
            style={fx ? { animationDelay: `${i * 90}ms` } : undefined}
            className={cn(
              'size-4 fill-warning-600 text-warning-600',
              theme && `transition-[filter] duration-300 group-hover:motion-safe:animate-star-pop ${theme.star}`,
            )}
            aria-hidden="true"
          />
        ))}
      </div>
      <blockquote className="relative mt-4 flex-1 text-sm leading-relaxed text-navy-700">"{review.text}"</blockquote>
      <div className="relative mt-5 flex items-center gap-3">
        <span className="relative">
          {fx && (
            <span
              aria-hidden="true"
              className={`absolute inset-0 rounded-full border-2 opacity-0 group-hover:motion-safe:animate-ripple ${theme.halo}`}
            />
          )}
          <span
            className={cn(
              'relative flex size-10 items-center justify-center rounded-full bg-ocean-600 text-sm font-bold text-white',
              theme && `transition-[background-color,scale] duration-300 group-hover:scale-110 ${theme.avatar}`,
            )}
          >
            {initials(review.name)}
          </span>
        </span>
        <div>
          <p className="relative text-sm font-bold">
            {review.name}
            {fx && (
              <span
                aria-hidden="true"
                className={`absolute -bottom-0.5 left-0 h-0.5 w-0 rounded-full transition-[width] duration-500 ease-out group-hover:w-12 ${theme.bar}`}
              />
            )}
          </p>
          <p className="text-xs text-navy-500">{review.role}</p>
        </div>
      </div>
    </Card>
  )

  if (!fx) return card

  // Mavzuli rejim: tashqi o'ram egilish, ko'tarilish va aylanuvchi chegara uchun
  return (
    <div
      {...tilt}
      className="group relative h-full rounded-2xl transition-[translate,transform] duration-300 will-change-transform motion-safe:hover:-translate-y-2"
    >
      <ReviewRing fx={fx} />
      {card}
    </div>
  )
}
