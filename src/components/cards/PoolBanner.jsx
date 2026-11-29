import { createTiltHandlers } from '../../utils/cardEffects'
import { SmartImage } from '../common'
import GalleryFx, { GalleryRing } from './GalleryFx'

const tilt = createTiltHandlers(4)

// Havuz rasmi banneri (Narxlar sahifasi): hoverda rasm yaqinlashadi, suv yaltirashi, halqalar va to'lqin (GalleryFx "pool").
// Telefonda ekran markaziga kelganda ishlaydi (`data-active`).
export default function PoolBanner({ src, alt, eyebrow, title, className }) {
  return (
    <div
      {...tilt}
      className={`group relative rounded-2xl transition-[translate,transform] duration-300 will-change-transform motion-safe:hover:-translate-y-1 ${className ?? ''}`}
    >
      <GalleryRing fx="pool" />
      <div className="relative h-full overflow-hidden rounded-2xl shadow-card transition-shadow duration-300 group-hover:shadow-[0_20px_48px_rgb(8_126_139/0.4)]">
        <SmartImage
          src={src}
          alt={alt}
          className="h-44 sm:h-72 lg:h-full"
          imgClassName="transition-transform duration-700 ease-out [translate:calc(var(--rx,0)*-10px)_calc(var(--ry,0)*-6px)] group-hover:scale-[1.1]"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <span className="absolute inset-0 bg-[radial-gradient(260px_circle_at_var(--mx,50%)_var(--my,50%),rgb(34_211_238/0.28),transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <GalleryFx fx="pool" />
        </div>
        <div className="absolute inset-x-0 bottom-0 rounded-b-2xl bg-gradient-to-t from-navy-950/85 to-transparent p-4 text-white sm:p-5">
          <p className="text-[11px] font-bold uppercase tracking-widest text-ocean-300 sm:text-xs">{eyebrow}</p>
          <p className="mt-1 font-display text-base font-bold sm:text-xl">{title}</p>
        </div>
      </div>
    </div>
  )
}
