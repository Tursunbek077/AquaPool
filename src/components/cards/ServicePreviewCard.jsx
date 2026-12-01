import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { createTiltHandlers } from '../../utils/cardEffects'
import { cn } from '../../utils/cn'
import { formatPrice } from '../../utils/formatters'
import { Button, Card, SmartImage } from '../common'
import ServiceImageFx from './ServiceImageFx'
import { IMG_BASE, IMG_ZOOM, THEMES } from './serviceFxThemes'

// Rasm ustidagi yorliq ranglari (Figma: oq, to'q va havorang).
const BADGE_TONES = {
  white: 'bg-white/95 text-navy-900',
  dark: 'bg-navy-800/80 text-white backdrop-blur',
  soft: 'bg-aqua-200 text-ocean-700',
}

const tilt = createTiltHandlers(10)

// Bosh sahifadagi xizmat kartasi (Figma): rasm, sarlavha, tavsif, 2 ta belgi, narx va tugma.
// `preview`: kartaga xos matnlar (sarlavha, tavsif, belgilar). Narx esa xizmat ma'lumotidan olinadi.
export default function ServicePreviewCard({ service, preview }) {
  const { badge, badgeTone = 'white', title, description, meta, priceLabel, action, fx = 'wave' } = preview
  const theme = THEMES[fx]
  const arrow = (
    <ArrowRight
      className="-ml-1.5 size-3.5 w-0 opacity-0 transition-all duration-300 group-hover:ml-0 group-hover:w-3.5 group-hover:opacity-100 max-sm:hidden"
      aria-hidden="true"
    />
  )

  return (
    // Tashqi o'ram: egilish va ko'tarilish shu yerda, ichida aylanuvchi chegara va karta
    <div
      {...tilt}
      className="group relative rounded-2xl transition-[translate,transform] duration-300 will-change-transform motion-safe:hover:-translate-y-2"
    >
      {/* Aylanuvchi rangli chegara nuri */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-0.5 overflow-hidden rounded-[18px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      >
        <span
          className={cn(
            'absolute left-1/2 top-1/2 aspect-square w-[220%] -translate-x-1/2 -translate-y-1/2 motion-safe:animate-orbit',
            theme.ring,
          )}
        />
      </span>

      <Card
        padding="none"
        className={cn(
          'relative flex h-full flex-col overflow-hidden transition-shadow duration-300 group-hover:border-transparent',
          theme.shadow,
        )}
      >
        <div className="relative">
          <SmartImage
            src={`/images/facilities/${service.id}.jpg`}
            alt={title}
            className="h-32 sm:h-48"
            imgClassName={cn(IMG_BASE, IMG_ZOOM[fx])}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/45 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <ServiceImageFx fx={fx} />
          </div>
          {/* Yaltiroq nur: kursor bilan siljiydi */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 [background-position:calc(50%_+_var(--rx,0)*55%)_0] [background-size:260%_100%] [background-image:linear-gradient(115deg,transparent_38%,rgb(255_255_255/0.4)_50%,transparent_62%)] group-hover:opacity-100"
          />
          <span
            className={cn(
              'absolute left-3 top-3 origin-center rounded-full px-3 py-1 text-xs font-semibold shadow-sm transition-shadow duration-300 group-hover:shadow-md',
              fx === 'bubbles' && 'group-hover:motion-safe:animate-wiggle',
              BADGE_TONES[badgeTone],
            )}
          >
            {badge}
          </span>
        </div>

        {/* Sichqoncha ortidan yuruvchi yorug'lik */}
        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100',
            theme.spot,
          )}
        />

        <div className="relative flex flex-1 flex-col p-3.5 sm:p-4">
          <h3 className="relative text-base font-bold leading-6 sm:text-xl sm:leading-7">
            {title}
            <span
              aria-hidden="true"
              className={cn(
                'absolute -bottom-0.5 left-0 h-0.5 w-0 rounded-full transition-[width] duration-500 ease-out group-hover:w-16',
                theme.bar,
              )}
            />
          </h3>
          <p className="mt-1.5 text-[13px] leading-[18px] text-navy-500 sm:mt-2 sm:text-sm sm:leading-5">{description}</p>

          <ul className="mt-2.5 flex items-center justify-between gap-2 border-t border-aqua-300 pt-2.5 text-[11px] font-semibold text-navy-700 sm:mt-3 sm:pt-3 sm:text-xs">
            {meta.map(({ icon: Icon, text }, i) => (
              <li key={text} className="flex items-center gap-1.5">
                <Icon
                  style={{ animationDelay: `${i * 150}ms` }}
                  className={cn(
                    'size-3 text-navy-500 transition-colors duration-300 group-hover:motion-safe:animate-hop sm:size-3.5',
                    theme.accent,
                  )}
                  aria-hidden="true"
                />
                {text}
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-wrap items-end justify-between gap-x-2 gap-y-2 pt-3 sm:flex-nowrap sm:gap-3 sm:pt-4">
            <p>
              <span className="block text-[11px] text-navy-500 sm:text-xs">{priceLabel}</span>
              <span className="block whitespace-nowrap font-display text-base font-extrabold text-ocean-700 sm:text-xl">
                {formatPrice(service.price)} {service.priceNote}
              </span>
            </p>
            {action === 'book' ? (
              <Button
                as={Link}
                to={`/jadval?xizmat=${service.id}#slotlar`}
                size="xs"
                className="ml-auto shrink-0 whitespace-nowrap group-hover:shadow-[0_6px_16px_rgb(8_126_139/0.45)]"
                rightIcon={arrow}
              >
                Bron qilish
              </Button>
            ) : (
              <Button
                as={Link}
                to={preview.detailsTo ?? `/xizmatlar#xizmat-${service.id}`}
                variant="soft"
                size="xs"
                className="ml-auto shrink-0 whitespace-nowrap"
                rightIcon={arrow}
              >
                Batafsil
              </Button>
            )}
          </div>
        </div>
      </Card>
    </div>
  )
}
