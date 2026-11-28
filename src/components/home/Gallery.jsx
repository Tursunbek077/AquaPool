import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useInView } from '../../hooks/useInView'
import GalleryCard from '../cards/GalleryCard'
import { Section } from '../common'

const PHOTOS = [
  { src: '/images/facilities/gallery-1.jpg', alt: 'Olimpiya basseyni', fx: 'pool', line: '50 metrlik yo\'laklar va doimiy qulay suv harorati' },
  { src: '/images/facilities/gallery-2.jpg', alt: 'Fin saunasi', fx: 'sauna', line: 'Mashg\'ulotdan keyin iliq muhitda tiklaning' },
  { src: '/images/facilities/gallery-3.jpg', alt: 'Trenajyor zali', fx: 'gym', line: 'Suvdan tashqari kuch va chidamlilik mashqlari' },
  { src: '/images/facilities/gallery-4.jpg', alt: 'Fito-bar va dam olish hududi', fx: 'bar', line: 'Sog\'lom ichimliklar va sokin dam olish burchagi' },
]

const ARROW =
  'group/arrow flex size-10 items-center justify-center rounded-full bg-white text-navy-700 shadow-sm transition-[color,background-color,scale,box-shadow] duration-200 hover:bg-ocean-600 hover:text-white hover:shadow-pop active:scale-90'

// Fotogalereya karuseli: gorizontal aylanadi (scroll-snap), strelkalar bilan boshqariladi.
export default function Gallery() {
  const trackRef = useRef(null)
  // Bo'lim ekranga kirganda rasmlar birin-ketin 3D ko'tarilib chiqadi (harakatni kamaytirish yoqilgan bo'lsa yo'q)
  const [viewRef, inView] = useInView()

  function scrollBy(direction) {
    const track = trackRef.current
    if (!track) return
    track.scrollBy({ left: direction * track.clientWidth * 0.6, behavior: 'smooth' })
  }

  return (
    <Section tone="aqua" compact>
      <div ref={viewRef} className="mb-6 flex items-end justify-between gap-4">
        <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">Majmuamiz fotogalereyasi</h2>
        {/* Strelkalar faqat planshet va kompyuterda; telefonda rasmlar barmoq bilan suriladi */}
        <div className="hidden gap-2 sm:flex">
          <button type="button" onClick={() => scrollBy(-1)} aria-label="Oldingi rasmlar" className={ARROW}>
            <ChevronLeft
              className="size-5 transition-transform duration-200 group-hover/arrow:-translate-x-0.5"
              aria-hidden="true"
            />
          </button>
          <button type="button" onClick={() => scrollBy(1)} aria-label="Keyingi rasmlar" className={ARROW}>
            <ChevronRight
              className="size-5 transition-transform duration-200 group-hover/arrow:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* Ko'tarilish, soya va aylanuvchi chegara kesilmasligi uchun treka atrofida zaxira joy (pt/pb + manfiy margin) */}
      <ul
        ref={trackRef}
        className="-mx-4 -mb-8 -mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-10 pt-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {PHOTOS.map((photo, index) => (
          <li
            key={photo.src}
            style={{ animationDelay: `${index * 160}ms` }}
            className={`w-[78%] shrink-0 snap-start sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)] ${inView ? 'motion-safe:animate-rise-3d' : 'motion-safe:opacity-0'}`}
          >
            <GalleryCard photo={photo} fx={photo.fx} />
          </li>
        ))}
      </ul>
    </Section>
  )
}
