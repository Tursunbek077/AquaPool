import { Droplets, Medal, Thermometer, Users, Waves } from 'lucide-react'

const STATS = [
  { icon: Waves, text: 'Olimpiya basseyni', value: '50m' },
  { icon: Thermometer, text: 'doimiy qulay harorat', value: '28°C' },
  { icon: Droplets, text: 'Ozon & UV filtrlash', value: '' },
  { icon: Medal, text: 'tajribali murabbiy', value: '15+' },
  { icon: Users, text: 'mamnun mijoz', value: '5000+' },
]

// Figma: 5 ta teng ustun, har biri chapga tekislangan (1216px da har biri 230px).
export default function StatsStrip() {
  return (
    <section aria-label="Markaz haqida raqamlar" className="pb-6 pt-6">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-3 px-4 text-[13px] text-navy-700 sm:text-sm sm:grid-cols-3 sm:px-8 lg:grid-cols-5">
        {STATS.map(({ icon: Icon, text, value }) => (
          <li key={text} className="flex items-center gap-2 max-sm:last:col-span-2">
            <Icon className="size-5 shrink-0 text-ocean-600" aria-hidden="true" />
            <span className="font-medium">
              {value && <strong className="font-bold text-navy-900">{value} </strong>}
              {text}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
