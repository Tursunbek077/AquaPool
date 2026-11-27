import { Link } from 'react-router'
import { formatPrice } from '../../utils/formatters'
import { cn } from '../../utils/cn'
import { Button, Card, SmartImage } from '../common'

// Rasm ustidagi yorliq ranglari (Figma: oq, to'q va havorang).
const BADGE_TONES = {
  white: 'bg-white/95 text-navy-900',
  dark: 'bg-navy-800/80 text-white backdrop-blur',
  soft: 'bg-aqua-200 text-ocean-700',
}

// Bosh sahifadagi xizmat kartasi (Figma): rasm, sarlavha, tavsif, 2 ta belgi, narx va tugma.
// `preview`: kartaga xos matnlar (sarlavha, tavsif, belgilar). Narx esa xizmat ma'lumotidan olinadi.
export default function ServicePreviewCard({ service, preview }) {
  const { badge, badgeTone = 'white', title, description, meta, priceLabel, action } = preview

  return (
    <Card padding="none" hoverable className="flex flex-col overflow-hidden">
      <div className="relative">
        <SmartImage src={`/images/facilities/${service.id}.webp`} alt={title} className="h-48" />
        <span
          className={cn(
            'absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold shadow-sm',
            BADGE_TONES[badgeTone],
          )}
        >
          {badge}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-xl font-bold leading-7">{title}</h3>
        <p className="mt-2 text-sm leading-5 text-navy-500">{description}</p>

        <ul className="mt-3 flex items-center justify-between gap-2 border-t border-aqua-300 pt-3 text-xs font-semibold text-navy-700">
          {meta.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-1.5">
              <Icon className="size-3.5 text-navy-500" aria-hidden="true" />
              {text}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <p>
            <span className="block text-xs text-navy-500">{priceLabel}</span>
            <span className="block whitespace-nowrap font-display text-xl font-extrabold text-ocean-700">
              {formatPrice(service.price)} {service.priceNote}
            </span>
          </p>
          {action === 'book' ? (
            <Button as={Link} to={`/jadval?xizmat=${service.id}`} size="xs" className="shrink-0 whitespace-nowrap">
              Bron qilish
            </Button>
          ) : (
            <Button as={Link} to="/aloqa" variant="soft" size="xs" className="shrink-0 whitespace-nowrap">
              Batafsil
            </Button>
          )}
        </div>
      </div>
    </Card>
  )
}
