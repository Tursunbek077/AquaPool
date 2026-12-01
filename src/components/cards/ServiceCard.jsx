import { Link } from 'react-router'
import { ArrowRight, Clock } from 'lucide-react'
import { createTiltHandlers } from '../../utils/cardEffects'
import { cn } from '../../utils/cn'
import { formatPrice } from '../../utils/formatters'
import { Badge, Button, Card, SmartImage } from '../common'
import ServiceImageFx from './ServiceImageFx'
import { FX_BY_SERVICE, IMG_BASE, IMG_ZOOM, THEMES } from './serviceFxThemes'

// Hamma kartaga umumiy: 3D egilish, aylanuvchi rangli chegara, parallaks rasm, kursor ortidan yuruvchi yorug'lik.
// Har bir xizmat o'z mavzusiga ega (serviceFxThemes.js). Kompyuterda sichqoncha, telefonda tegish yoki karta
// ekran markaziga kelganda (`data-active`) ishlaydi.
const tilt = createTiltHandlers(8)

const ARROW = (
  <ArrowRight
    className="-ml-1.5 size-3.5 w-0 opacity-0 transition-all duration-300 group-hover:ml-0 group-hover:w-3.5 group-hover:opacity-100"
    aria-hidden="true"
  />
)

// Xizmat kartasi (Xizmatlar sahifasi, batafsil). Bosh sahifada ServicePreviewCard ishlatiladi.
export default function ServiceCard({ service, onDetails }) {
  const bookTo = `/jadval?xizmat=${service.id}#slotlar`
  const fx = FX_BY_SERVICE[service.id] ?? 'wave'
  const theme = THEMES[fx]

  return (
    <div
      id={`xizmat-${service.id}`}
      {...tilt}
      className="group relative h-full scroll-mt-24 rounded-2xl transition-[translate,transform] duration-300 will-change-transform motion-safe:hover:-translate-y-2"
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
            alt={service.title}
            className="h-32 sm:h-44"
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
          <Badge variant="dark" size="sm" className="absolute bottom-3 left-3 bg-navy-900/85 backdrop-blur">
            <Clock className="size-3" aria-hidden="true" />
            {service.duration} daqiqa
          </Badge>
        </div>

        {/* Kursor ortidan yuruvchi yorug'lik */}
        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100',
            theme.spot,
          )}
        />

        <div className="relative flex flex-1 flex-col p-4 sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <p className={cn('text-xs font-semibold text-ocean-600 transition-colors duration-300', theme.accent)}>
              {service.tag}
            </p>
            <p className="shrink-0 font-display text-base font-extrabold sm:text-lg">
              {formatPrice(service.price)}{' '}
              <span className="text-xs font-medium text-navy-500">{service.priceNote}</span>
            </p>
          </div>
          <h3 className="relative mt-1 text-base font-bold sm:text-lg">
            {service.title}
            <span
              aria-hidden="true"
              className={cn(
                'absolute -bottom-0.5 left-0 h-0.5 w-0 rounded-full transition-[width] duration-500 ease-out group-hover:w-16',
                theme.bar,
              )}
            />
          </h3>

          <p className="mt-1.5 text-[13px] leading-snug text-navy-500 sm:mt-2 sm:text-sm sm:leading-relaxed">
            {service.description}
          </p>
          <dl className="mt-3 flex flex-col gap-1.5 rounded-xl bg-aqua-100 p-2.5 text-[11px] transition-colors duration-300 group-hover:bg-white sm:mt-4 sm:gap-2 sm:p-3 sm:text-xs">
            <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-3">
              <dt className="text-navy-500">Kimga mos:</dt>
              <dd className="font-semibold sm:text-right">{service.suitableFor}</dd>
            </div>
            <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-3">
              <dt className="text-navy-500">Qulayliklar:</dt>
              <dd className="font-semibold sm:text-right">{service.capacityNote}</dd>
            </div>
          </dl>

          <div className="mt-auto flex gap-2 pt-4 sm:pt-5">
            {onDetails ? (
              <Button variant="soft" size="sm" className="flex-1" rightIcon={ARROW} onClick={() => onDetails(service)}>
                Batafsil
              </Button>
            ) : (
              <Button as={Link} to="/aloqa" variant="soft" size="sm" className="flex-1" rightIcon={ARROW}>
                Batafsil
              </Button>
            )}
            <Button
              as={Link}
              to={bookTo}
              size="sm"
              className="relative flex-1 overflow-hidden group-hover:shadow-[0_6px_16px_rgb(8_126_139/0.45)]"
              rightIcon={ARROW}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/45 to-transparent opacity-0 group-hover:motion-safe:animate-sweep"
              />
              <span className="relative">Bron qilish</span>
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
