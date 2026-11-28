import { Children, useEffect, useRef, useState } from 'react'
import { useInView } from '../../hooks/useInView'
import { cn } from '../../utils/cn'

// Kartalar ro'yxati: telefonda (<640px) gorizontal suriladigan karusel (scroll-snap, keyingi karta "mo'ralab" turadi,
// pastda nuqtalar), planshet va kompyuterda esa oddiy grid (`className` ga grid ustunlarini bering: "sm:grid-cols-2").
// Kartalar ekranga kirganda birin-ketin 3D ko'tarilib chiqadi (harakatni kamaytirish yoqilgan bo'lsa yo'q).
// Telefon uchun zaxira: tepa/pastdagi padding soya, ko'tarilish va chegara nuri kesilmasligi uchun kerak.
// itemClassName: telefonda karta kengligi (matnli kartalar uchun kengroq, masalan 'w-[88%]')
export default function MobileCarousel({ children, className, label, itemClassName = 'w-[78%]' }) {
  const items = Children.toArray(children)
  const trackRef = useRef(null)
  const [viewRef, inView] = useInView()
  const [active, setActive] = useState(0)

  // Eng markazga yaqin kartani topib, nuqtani yangilaymiz (rAF bilan, har kadrda bir marta)
  useEffect(() => {
    const track = trackRef.current
    if (!track) return undefined
    let frame = 0
    function update() {
      frame = 0
      const center = track.scrollLeft + track.clientWidth / 2
      let best = 0
      let bestDistance = Infinity
      Array.from(track.children).forEach((child, index) => {
        const distance = Math.abs(child.offsetLeft + child.offsetWidth / 2 - center)
        if (distance < bestDistance) {
          bestDistance = distance
          best = index
        }
      })
      setActive(best)
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    track.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      track.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  function goTo(index) {
    const track = trackRef.current
    const child = track?.children[index]
    if (!child) return
    track.scrollTo({ left: child.offsetLeft - (track.clientWidth - child.offsetWidth) / 2, behavior: 'smooth' })
  }

  return (
    <div ref={viewRef}>
      <ul
        ref={trackRef}
        className={cn(
          // telefon: karusel
          '-mx-4 -mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-8 pt-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
          // sm+: oddiy grid
          'relative sm:mx-0 sm:mt-0 sm:grid sm:snap-none sm:gap-6 sm:overflow-visible sm:p-0',
          className,
        )}
      >
        {items.map((item, index) => (
          <li
            key={item.key ?? index}
            style={{ animationDelay: `${index * 160}ms` }}
            className={cn(
              'shrink-0 snap-center sm:w-auto sm:shrink [&>*]:h-full',
              itemClassName,
              inView ? 'motion-safe:animate-rise-3d' : 'motion-safe:opacity-0',
            )}
          >
            {item}
          </li>
        ))}
      </ul>

      {items.length > 1 && (
        <div className="-mt-3 flex justify-center sm:hidden" role="group" aria-label={label ? `${label}: sahifalar` : 'Sahifalar'}>
          {items.map((item, index) => (
            <button
              key={item.key ?? index}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`${index + 1}-karta`}
              aria-current={index === active ? 'true' : undefined}
              className="grid h-11 w-11 place-items-center"
            >
              <span
                className={cn(
                  'h-2 rounded-full transition-[width,background-color] duration-300',
                  index === active ? 'w-6 bg-ocean-600' : 'w-2 bg-ocean-600/25',
                )}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
