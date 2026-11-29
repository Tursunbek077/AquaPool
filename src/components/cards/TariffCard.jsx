import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight, CircleCheck, CircleX, Star } from 'lucide-react'
import { YEARLY_DISCOUNT } from '../../data/initialServices'
import { createTiltHandlers } from '../../utils/cardEffects'
import { cn } from '../../utils/cn'
import { formatPrice } from '../../utils/formatters'
import { Badge, Button, Card } from '../common'
import { AnimatedPrice, TariffBadgeFx, TariffFxLayers, TariffRing } from './TariffFx'
import { FX_THEMES } from './tariffFxThemes'

const tilt = createTiltHandlers(8)

// A'zolik tarifi kartasi.
// tone: "light" (oddiy), "featured" (bosh sahifadagi ajratilgan), "dark" (Narxlar sahifasidagi VIP)
// fx: ixtiyoriy mavzuli hover/animatsiya effekti ("starter" | "pro" | "vip" | "family"). Bermasangiz oddiy karta.
export default function TariffCard({ tariff, billing = 'monthly', tone = 'light', fx }) {
  const dark = tone === 'dark'
  const yearly = billing === 'yearly'
  const monthlyPrice = yearly ? Math.round(tariff.monthlyPrice * (1 - YEARLY_DISCOUNT)) : tariff.monthlyPrice
  const theme = fx ? FX_THEMES[fx] : null
  const [hovered, setHovered] = useState(false)

  // VIP narxi hoverda oltin shimmer: oq fonda to'q, to'q (dark) kartada och oltin rang
  const priceClass =
    fx === 'vip'
      ? `group-hover:bg-clip-text group-hover:text-transparent group-hover:[background-size:200%_100%] group-hover:motion-safe:animate-shimmer ${
          dark
            ? 'group-hover:[background-image:linear-gradient(90deg,#fbbf24,#f59e0b,#fcd34d,#f59e0b,#fbbf24)]'
            : 'group-hover:[background-image:linear-gradient(90deg,#78350f,#b45309,#d97706,#b45309,#78350f)]'
        }`
      : ''

  // Strelka tugmaning o'ng chetida paydo bo'ladi: yozuv joyidan siljimaydi
  const arrow = (
    <ArrowRight
      className="absolute right-4 size-4 -translate-x-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
      aria-hidden="true"
    />
  )

  const card = (
    <Card
      tone={tone}
      padding="none"
      className={cn(
        'relative flex flex-col p-4 sm:p-6',
        dark && 'lg:-my-3 lg:py-9',
        theme && `h-full transition-shadow duration-300 group-hover:border-transparent ${theme.shadow}`,
      )}
    >
      {tariff.popular && (
        <span className="absolute -top-3 left-1/2 z-10 -translate-x-1/2">
          <Badge variant="ocean" className={cn('shadow-sm', theme && 'motion-safe:animate-float')}>
            <Star className="size-3" aria-hidden="true" />
            ENG MASHHUR TARIF
          </Badge>
        </span>
      )}

      {fx && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
          <TariffFxLayers fx={fx} />
        </div>
      )}

      <div className="relative flex flex-1 flex-col">
        <p className={cn('text-[11px] font-bold uppercase tracking-widest sm:text-xs', dark ? 'text-ocean-300' : 'text-ocean-600')}>
          {tariff.label}
        </p>
        <h3 className={cn('mt-0.5 text-lg font-extrabold sm:mt-1 sm:text-2xl', dark && 'text-white')}>{tariff.name}</h3>
        <p className={cn('mt-1 pr-7 text-[13px] leading-[18px] sm:pr-0 sm:text-sm sm:leading-5', dark ? 'text-aqua-400' : 'text-navy-500')}>
          {tariff.description}
        </p>

        <div className="mt-3 flex items-end justify-between gap-3 sm:mt-5">
          <div>
            <p className="font-display text-xl font-extrabold sm:text-3xl">
              {fx ? (
                <AnimatedPrice value={monthlyPrice} active={hovered} className={priceClass} />
              ) : (
                formatPrice(monthlyPrice)
              )}{' '}
              <span className={cn('whitespace-nowrap text-xs font-medium sm:text-sm', dark ? 'text-aqua-400' : 'text-navy-500')}>
                so'm / oy
              </span>
            </p>
            <p className={cn('mt-0.5 text-[11px] sm:mt-1 sm:text-xs', dark ? 'text-ocean-300' : 'text-navy-500')}>
              {yearly
                ? `Yiliga ${formatPrice(monthlyPrice * 12)} so'm (20% tejaysiz)`
                : tariff.visits
                  ? 'oyiga bir kishi uchun'
                  : 'oylik cheksiz limit'}
            </p>
          </div>
          {fx && <TariffBadgeFx fx={fx} tariff={tariff} />}
        </div>

        <ul
          className={cn(
            'mt-3 flex flex-1 flex-col gap-1.5 border-t pt-3 text-[13px] leading-[18px] sm:mt-5 sm:gap-2.5 sm:pt-5 sm:text-sm sm:leading-5',
            dark ? 'border-navy-700' : 'border-aqua-300',
          )}
        >
          {tariff.features.map((feature, index) => (
            <li
              key={feature.text}
              style={fx ? { transitionDelay: `${index * 50}ms` } : undefined}
              className={cn(
                'flex items-start gap-2 sm:gap-2.5',
                fx && 'transition-transform duration-300 group-hover:translate-x-1.5',
                !feature.included && 'text-navy-400 line-through decoration-1',
              )}
            >
              {feature.included ? (
                <CircleCheck
                  style={fx ? { animationDelay: `${index * 90}ms` } : undefined}
                  className={cn(
                    'mt-0.5 size-3.5 shrink-0 text-ocean-500 sm:size-4',
                    fx && `transition-colors duration-300 group-hover:motion-safe:animate-hop ${theme.check}`,
                  )}
                  aria-hidden="true"
                />
              ) : (
                <CircleX className="mt-0.5 size-3.5 shrink-0 text-navy-400 sm:size-4" aria-hidden="true" />
              )}
              <span>{feature.text}</span>
            </li>
          ))}
        </ul>

        <Button
          as={Link}
          to={`/kabinet/azolik?tarif=${tariff.id}`}
          variant={dark || tone === 'featured' ? 'primary' : 'soft'}
          fullWidth
          className={cn(
            'mt-4 sm:mt-6',
            fx &&
              `relative overflow-hidden ${
                dark || tone === 'featured'
                  ? 'group-hover:shadow-[0_8px_22px_rgb(8_126_139/0.4)]'
                  : 'group-hover:shadow-md'
              }`,
          )}
          rightIcon={fx ? arrow : undefined}
        >
          {fx && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 group-hover:motion-safe:animate-sweep"
            />
          )}
          {dark ? "VIP a'zo bo'lish" : tone === 'featured' ? "A'zolikni rasmiylashtirish" : 'Tanlash'}
        </Button>
      </div>
    </Card>
  )

  if (!fx) return card

  // Mavzuli rejim: tashqi o'ram egilish, ko'tarilish va aylanuvchi chegara uchun
  return (
    <div
      {...tilt}
      onPointerEnter={(event) => event.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={(event) => {
        tilt.onPointerLeave(event)
        setHovered(false)
      }}
      className="group relative h-full rounded-2xl transition-[translate,transform] duration-300 will-change-transform motion-safe:hover:-translate-y-2"
    >
      <TariffRing fx={fx} />
      {card}
    </div>
  )
}
