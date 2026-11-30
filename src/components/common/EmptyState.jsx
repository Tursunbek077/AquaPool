import { createTiltHandlers } from '../../utils/cardEffects'
import Card from './Card'

// Telefonda karta ekran markaziga kelganda `data-active` qo'yiladi va hover effekti ishlaydi.
const { ref: activeRef } = createTiltHandlers()

// Bo'sh holat: belgi suzadi va halqa tarqatadi, ustiga kelganda karta ko'tariladi.
// icon: lucide komponenti; action: ixtiyoriy tugma.
export default function EmptyState({ icon: Icon, title, text, action }) {
  return (
    <div ref={activeRef} className="group mx-auto max-w-lg">
      <Card
        tone="soft"
        padding="none"
        className="flex flex-col items-center p-5 text-center transition-[box-shadow,translate,background-color] duration-300 group-hover:-translate-y-1 group-hover:bg-white group-hover:shadow-pop sm:p-8"
      >
        <span className="relative inline-flex motion-safe:animate-float">
          <span aria-hidden="true" className="absolute inset-0 rounded-full bg-ocean-600/20 motion-safe:animate-ripple" />
          <span className="relative flex size-14 items-center justify-center rounded-full bg-white text-ocean-600 transition-[background-color,color,box-shadow] duration-300 group-hover:bg-ocean-600 group-hover:text-white group-hover:shadow-[0_0_20px_rgb(8_126_139/0.45)] sm:size-16">
            <Icon className="size-7 group-hover:motion-safe:animate-wiggle sm:size-8" aria-hidden="true" />
          </span>
        </span>
        <p className="mt-3 font-display text-lg font-bold sm:text-xl">{title}</p>
        <p className="mt-1 max-w-md text-[13px] text-navy-500 sm:text-sm">{text}</p>
        {action && <div className="mt-4">{action}</div>}
      </Card>
    </div>
  )
}
