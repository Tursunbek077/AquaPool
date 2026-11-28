import { Children } from 'react'
import { useInView } from '../../hooks/useInView'
import { cn } from '../../utils/cn'

// Kartalar ro'yxati: telefonda (<640px) gorizontal suriladigan karusel (scroll-snap, keyingi karta "mo'ralab" turadi),
// planshet va kompyuterda esa oddiy grid (`className` ga grid ustunlarini bering: "sm:grid-cols-2").
// Kartalar ekranga kirganda birin-ketin 3D ko'tarilib chiqadi (harakatni kamaytirish yoqilgan bo'lsa yo'q).
// Telefon uchun zaxira: tepa/pastdagi padding soya, ko'tarilish va chegara nuri kesilmasligi uchun kerak.
// itemClassName: telefonda karta kengligi (matnli kartalar uchun kengroq, masalan 'w-[88%]')
export default function MobileCarousel({ children, className, itemClassName = 'w-[78%]' }) {
  const items = Children.toArray(children)
  const [viewRef, inView] = useInView()

  return (
    <div ref={viewRef}>
      <ul
        className={cn(
          // telefon: karusel
          '-mx-4 -mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-6 pt-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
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
    </div>
  )
}
