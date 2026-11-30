import { Hammer } from 'lucide-react'
import { Badge, Card } from '../components/common'
import { createTiltHandlers } from '../utils/cardEffects'

// Telefonda karta ekran markaziga kelganda `data-active` qo'yiladi va hover effekti ishlaydi.
const { ref: activeRef } = createTiltHandlers()

// VAQTINCHALIK sahifa: haqiqiy sahifalar 3-6 bosqichlarda shu yerni almashtiradi.
// Belgi suzadi va halqa tarqatadi, ustiga kelganda karta ko'tariladi.
export default function PlaceholderPage({ title, stage }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-8 sm:py-16">
      <div ref={activeRef} className="group mx-auto max-w-xl">
        <Card
          tone="soft"
          padding="none"
          className="p-5 text-center transition-[box-shadow,translate,background-color] duration-300 group-hover:-translate-y-1 group-hover:bg-white group-hover:shadow-pop sm:p-8"
        >
          <span className="relative mx-auto inline-flex motion-safe:animate-float">
            <span aria-hidden="true" className="absolute inset-0 rounded-full bg-ocean-600/20 motion-safe:animate-ripple" />
            <span className="relative flex size-12 items-center justify-center rounded-full bg-white text-ocean-600 transition-[background-color,color,box-shadow] duration-300 group-hover:bg-ocean-600 group-hover:text-white group-hover:shadow-[0_0_20px_rgb(8_126_139/0.45)] sm:size-14">
              <Hammer className="size-6 group-hover:motion-safe:animate-wiggle sm:size-7" aria-hidden="true" />
            </span>
          </span>
          <div className="mt-3">
            <Badge variant="ocean" dot>
              {stage}-bosqichda tayyor bo'ladi
            </Badge>
          </div>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:mt-4 sm:text-3xl">{title}</h1>
          <p className="mt-2 text-[13px] text-navy-500 sm:text-sm">Bu sahifa hozircha bo'sh. Layout va navigatsiya ishlayapti.</p>
        </Card>
      </div>
    </section>
  )
}
