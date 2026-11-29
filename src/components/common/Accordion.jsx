import { useId, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { createTiltHandlers } from '../../utils/cardEffects'
import { cn } from '../../utils/cn'

// Telefonda savol ekran markaziga kelganda `data-active` qo'yiladi va hover effekti ishlaydi.
const { ref: activeRef } = createTiltHandlers()

function AccordionItem({ item, open, onToggle }) {
  const panelId = useId()
  return (
    <div
      ref={activeRef}
      className={cn(
        'group rounded-xl border transition-[background-color,border-color,box-shadow,translate] duration-300',
        open
          ? 'border-ocean-300 bg-white shadow-card'
          : 'border-transparent bg-aqua-100 hover:-translate-y-0.5 hover:border-aqua-300 hover:bg-white hover:shadow-card',
      )}
    >
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left font-display text-sm font-bold sm:gap-4 sm:px-5 sm:py-4 sm:text-base"
        >
          {item.question}
          <ChevronDown
            className={cn('size-5 shrink-0 text-ocean-600 transition-[transform,scale] duration-300 group-hover:scale-125', open && 'rotate-180')}
            aria-hidden="true"
          />
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        hidden={!open}
        className="px-4 pb-4 text-[13px] leading-snug text-navy-700 motion-safe:animate-[fade-up_0.4s_ease-out_both] sm:px-5 sm:pb-5 sm:text-sm sm:leading-relaxed"
      >
        {item.answer}
      </div>
    </div>
  )
}

// FAQ akkordeoni: bir vaqtda bitta javob ochiq turadi.
export default function Accordion({ items, defaultOpenId = null }) {
  const [openId, setOpenId] = useState(defaultOpenId)
  return (
    <div className="flex flex-col gap-3">
      {items.map((item) => (
        <AccordionItem
          key={item.id}
          item={item}
          open={openId === item.id}
          onToggle={() => setOpenId(openId === item.id ? null : item.id)}
        />
      ))}
    </div>
  )
}
