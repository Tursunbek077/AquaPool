import { Link } from 'react-router'
import { Clock } from 'lucide-react'
import { createTiltHandlers } from '../../utils/cardEffects'
import { formatPrice } from '../../utils/formatters'
import { Badge, Button, Card, SmartImage } from '../common'

// Telefonda karta ekran markaziga kelganda `data-active` qo'yiladi va hover effekti (ko'tarilish, soya) ishlaydi.
const { ref: activeRef } = createTiltHandlers()

// Xizmat kartasi (Xizmatlar sahifasi, batafsil). Bosh sahifada ServicePreviewCard ishlatiladi.
export default function ServiceCard({ service }) {
  const bookTo = `/jadval?xizmat=${service.id}`

  return (
    <Card ref={activeRef} padding="none" hoverable className="flex flex-col overflow-hidden">
      <div className="relative">
        <SmartImage
          src={`/images/facilities/${service.id}.jpg`}
          alt={service.title}
          className="h-32 sm:h-44"
        />
        <Badge variant="dark" size="sm" className="absolute bottom-3 left-3 bg-navy-900/85 backdrop-blur">
          <Clock className="size-3" aria-hidden="true" />
          {service.duration} daqiqa
        </Badge>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <p className="text-xs font-semibold text-ocean-600">{service.tag}</p>
          <p className="shrink-0 font-display text-base font-extrabold sm:text-lg">
            {formatPrice(service.price)}{' '}
            <span className="text-xs font-medium text-navy-500">{service.priceNote}</span>
          </p>
        </div>
        <h3 className="mt-1 text-base font-bold sm:text-lg">{service.title}</h3>

        <p className="mt-1.5 text-[13px] leading-snug text-navy-500 sm:mt-2 sm:text-sm sm:leading-relaxed">{service.description}</p>
        <dl className="mt-3 flex flex-col gap-1.5 rounded-xl bg-aqua-100 p-2.5 text-[11px] sm:mt-4 sm:gap-2 sm:p-3 sm:text-xs">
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
          <Button as={Link} to="/aloqa" variant="soft" size="sm" className="flex-1">
            Batafsil
          </Button>
          <Button as={Link} to={bookTo} size="sm" className="flex-1">
            Bron qilish
          </Button>
        </div>
      </div>
    </Card>
  )
}
