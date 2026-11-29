import { useInView } from '../../hooks/useInView'
import { createTiltHandlers } from '../../utils/cardEffects'

// Telefonda plitka ekran markaziga kelganda `data-active` qo'yiladi va hover effekti ishlaydi.
const { ref: activeRef } = createTiltHandlers()

// Ekranga kirganda plitkalar birin-ketin chiqadi (harakatni kamaytirish yoqilgan bo'lsa yo'q).
// Har bir plitka o'z `useInView` iga ega bo'lmasligi uchun ro'yxat komponenti kuzatadi.
function useReveal() {
  const [ref, inView] = useInView()
  const reveal = (index) => ({
    style: { animationDelay: `${index * 120}ms` },
    className: inView ? 'motion-safe:animate-fade-up' : 'motion-safe:opacity-0',
  })
  return [ref, reveal]
}

// Akademiya afzalliklari (3 ta). Hoverda: ikonka to'lib aylanadi, fon yoritiladi, sarlavha rangi o'zgaradi.
export function PerkTiles({ items, className }) {
  const [ref, reveal] = useReveal()
  return (
    <div ref={ref} className={className}>
      {items.map(({ icon: Icon, title, text }, index) => {
        const r = reveal(index)
        return (
          <div key={title} {...r}>
            <div
              ref={activeRef}
              className="group flex h-full gap-3 rounded-xl p-2 transition-[background-color,translate] duration-300 hover:-translate-y-0.5 hover:bg-aqua-100"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-aqua-200 text-ocean-600 transition-[background-color,color,rotate,scale,box-shadow] duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-ocean-600 group-hover:text-white group-hover:shadow-[0_0_18px_rgb(8_126_139/0.45)]">
                <Icon className="size-5 group-hover:motion-safe:animate-hop" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-sm font-bold transition-colors duration-300 group-hover:text-ocean-700">{title}</h3>
                <p className="mt-0.5 text-xs leading-relaxed text-navy-500">{text}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

// Mashg'ulotga nima kerak (4 ta). Hoverda: ko'tariladi, oqarib soya beradi, ikonka to'lib silkinadi.
export function ChecklistTiles({ items, className }) {
  const [ref, reveal] = useReveal()
  return (
    <ul ref={ref} className={className}>
      {items.map(({ icon: Icon, title, text }, index) => {
        const r = reveal(index)
        return (
          <li key={title} {...r}>
            <div
              ref={activeRef}
              className="group flex h-full items-center gap-3 rounded-xl bg-aqua-100 p-3 transition-[background-color,box-shadow,translate] duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-card"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white text-ocean-600 transition-[background-color,color,scale] duration-300 group-hover:scale-110 group-hover:bg-ocean-600 group-hover:text-white">
                <Icon className="size-5 group-hover:motion-safe:animate-wiggle" aria-hidden="true" />
              </span>
              <span>
                <strong className="block text-sm">{title}</strong>
                <span className="text-xs text-navy-500">{text}</span>
              </span>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
