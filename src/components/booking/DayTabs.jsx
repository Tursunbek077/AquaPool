import { useEffect, useRef } from 'react'
import { cn } from '../../utils/cn'
import { shortDate, weekdayName } from '../../utils/dates'

// Haftaning 7 kuni: bugun va ertaga uchun maxsus yozuv.
// Hoverda tab ko'tariladi, bosilganda kichrayadi; tanlangan tabda urib turuvchi nuqta bor va u telefonda
// ko'rinib turishi uchun tab qatori o'zi surilib markazga keladi (sahifa siljimaydi).
export default function DayTabs({ dates, today, selected, onSelect }) {
  const listRef = useRef(null)

  useEffect(() => {
    const list = listRef.current
    const tab = list?.querySelector('[aria-selected="true"]')
    if (!list || !tab) return
    list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2, behavior: 'smooth' })
  }, [selected])

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label="Kunni tanlang"
      className="relative -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 pt-1 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {dates.map((date, index) => {
        const active = date === selected
        const sub = date === today ? 'Bugun' : index === 1 ? 'Ertaga' : shortDate(date)
        return (
          <button
            key={date}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onSelect(date)}
            className={cn(
              'relative flex min-w-[5.5rem] shrink-0 flex-col items-start rounded-xl px-3 py-2 text-left transition-[background-color,box-shadow,translate,scale] duration-300 active:scale-95 sm:min-w-[6.5rem] sm:px-4 sm:py-2.5',
              active
                ? 'bg-navy-900 text-white shadow-md'
                : 'bg-white text-navy-900 hover:-translate-y-0.5 hover:bg-aqua-200 hover:shadow-card',
            )}
          >
            {active && (
              <span aria-hidden="true" className="absolute bottom-3 right-3 inline-flex size-2">
                <span className="absolute inset-0 rounded-full bg-cyan-300 motion-safe:animate-ripple" />
                <span className="relative size-2 rounded-full bg-cyan-300" />
              </span>
            )}
            <span className="text-[13px] font-bold sm:text-sm">{weekdayName(date)}</span>
            <span className={cn('text-[11px] sm:text-xs', active ? 'text-aqua-400' : 'text-navy-500')}>{sub}</span>
          </button>
        )
      })}
    </div>
  )
}
