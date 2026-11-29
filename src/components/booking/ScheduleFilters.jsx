import { Droplets, RefreshCw, Sun, User } from 'lucide-react'
import { GENDER_OPTIONS, TIME_BANDS } from '../../data/initialSchedule'
import { cn } from '../../utils/cn'
import { Select } from '../common'

const GENDER_TABS = [
  { value: '', label: 'Barchasi' },
  ...Object.entries(GENDER_OPTIONS).map(([value, option]) => ({ value, label: option.filterLabel })),
]

// Filtrlar: xizmat turi, murabbiy, vaqt oralig'i va gender (Erkaklar/Ayollar soatlari).
// value: { xizmat, murabbiy, vaqt, jins } (bo'sh qator = filtr yo'q)
export default function ScheduleFilters({ value, services, coaches, onChange, onReset }) {
  const serviceOptions = [
    { value: '', label: 'Barcha xizmat turlari' },
    ...services.map((service) => ({ value: service.id, label: service.title })),
  ]
  const coachOptions = [
    { value: '', label: 'Barcha murabbiylar' },
    ...coaches.map((coach) => ({ value: coach.id, label: coach.name })),
  ]
  const timeOptions = [{ value: '', label: 'Barcha vaqtlar' }, ...TIME_BANDS]

  return (
    <div className="mt-3 flex flex-col gap-3">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3 lg:grid-cols-[1fr_1fr_1fr_auto]">
        <Select
          aria-label="Xizmat turi"
          icon={<Droplets className="size-4" />}
          options={serviceOptions}
          value={value.xizmat}
          onChange={(e) => onChange({ xizmat: e.target.value })}
        />
        <Select
          aria-label="Murabbiy"
          icon={<User className="size-4" />}
          options={coachOptions}
          value={value.murabbiy}
          onChange={(e) => onChange({ murabbiy: e.target.value })}
        />
        <Select
          aria-label="Vaqt oralig'i"
          icon={<Sun className="size-4" />}
          options={timeOptions}
          value={value.vaqt}
          onChange={(e) => onChange({ vaqt: e.target.value })}
        />
        <button
          type="button"
          onClick={onReset}
          aria-label="Filtrlarni tozalash"
          title="Filtrlarni tozalash"
          className="group flex h-10 items-center justify-center gap-2 rounded-lg bg-aqua-300 px-4 text-sm font-semibold text-navy-700 transition-[background-color,scale] duration-200 hover:bg-aqua-400 active:scale-95 sm:col-span-2 sm:h-11 lg:col-span-1"
        >
          <RefreshCw className="size-4 transition-transform duration-500 group-hover:rotate-180" aria-hidden="true" />
          <span className="lg:sr-only">Tozalash</span>
        </button>
      </div>

      <div
        role="group"
        aria-label="Erkaklar va ayollar soatlari"
        className="-mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-1 pt-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        <span className="mr-1 shrink-0 text-xs font-semibold text-navy-500">Kimlar uchun:</span>
        {GENDER_TABS.map((tab) => (
          <button
            key={tab.value}
            type="button"
            aria-pressed={value.jins === tab.value}
            onClick={() => onChange({ jins: tab.value })}
            className={cn(
              'shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-[background-color,box-shadow,translate,scale] duration-300 active:scale-95',
              value.jins === tab.value
                ? 'bg-ocean-600 text-white shadow-md'
                : 'bg-white text-navy-700 hover:-translate-y-0.5 hover:bg-aqua-200 hover:shadow-card',
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  )
}
