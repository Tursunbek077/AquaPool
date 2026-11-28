import { createTiltHandlers } from '../../utils/cardEffects'
import { SmartImage } from '../common'
import GalleryFx, { GalleryRing } from './GalleryFx'
import { GALLERY_THEMES } from './galleryFxThemes'

const tilt = createTiltHandlers(7)

// Galereya kartasi: rasm, hoverda mavzuli effekt va pastdan chiqadigan sarlavha.
// fx: "pool" | "sauna" | "gym" | "bar". Sensorli ekranda (hover yo'q) sarlavha doim ko'rinadi.
export default function GalleryCard({ photo, fx }) {
  const theme = GALLERY_THEMES[fx]
  const Icon = theme.icon

  return (
    <div
      {...tilt}
      className="group relative rounded-2xl transition-[translate,transform] duration-300 will-change-transform motion-safe:hover:-translate-y-2"
    >
      <GalleryRing fx={fx} />
      <figure
        className={`relative overflow-hidden rounded-2xl shadow-card transition-shadow duration-300 ${theme.shadow}`}
      >
        <SmartImage
          src={photo.src}
          alt={photo.alt}
          className="aspect-[4/5] w-full sm:aspect-[3/4]"
          imgClassName="transition-transform duration-700 ease-out [translate:calc(var(--rx,0)*-10px)_calc(var(--ry,0)*-6px)] group-hover:scale-[1.12]"
        />

        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {/* Sichqoncha ortidan yuruvchi yorug'lik */}
          <span
            className={`absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${theme.spot}`}
          />
          <GalleryFx fx={fx} />
          {/* Sarlavha o'qilishi uchun pastki soya */}
          <span className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-navy-900/80 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 [@media(hover:none)]:opacity-100" />
          {/* Mavzu belgisi sakrab paydo bo'ladi */}
          <span
            style={{ animationDelay: '100ms' }}
            className="absolute left-3 top-3 opacity-0 group-hover:motion-safe:animate-pop-in"
          >
            <span className={`grid size-10 place-items-center rounded-full bg-gradient-to-br text-white ${theme.chip} ${theme.glow}`}>
              <Icon className="size-5" aria-hidden="true" />
            </span>
          </span>
        </div>

        <figcaption className="absolute inset-x-0 bottom-0 translate-y-3 p-4 opacity-0 transition-[opacity,translate] duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100">
          <p className="relative inline-block text-lg font-extrabold leading-tight text-white">
            {photo.alt}
            <span
              aria-hidden="true"
              className={`absolute -bottom-1 left-0 h-0.5 w-0 rounded-full transition-[width] duration-500 ease-out group-hover:w-full ${theme.bar}`}
            />
          </p>
          <p className="mt-2 text-xs leading-relaxed text-white/85">{photo.line}</p>
        </figcaption>
      </figure>
    </div>
  )
}
