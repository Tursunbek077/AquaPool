import { useState } from 'react'
import { Link } from 'react-router'
import { CalendarX2 } from 'lucide-react'
import { Badge, Button, Card, Modal } from '../components/common'
import BookingCard from '../components/customer/BookingCard'
import { useBookings } from '../hooks/useBookings'
import { useInView } from '../hooks/useInView'
import { useProfile } from '../hooks/useProfile'
import { bookingsOfPhone, splitBookings } from '../services/bookingService'
import { createTiltHandlers } from '../utils/cardEffects'
import { cn } from '../utils/cn'
import { longDate, weekdayName } from '../utils/dates'

// Telefonda karta ekran markaziga kelganda `data-active` qo'yiladi va hover effekti ishlaydi.
const { ref: activeRef } = createTiltHandlers()

// Bo'sh holat: belgi suzadi va halqa tarqatadi, ustiga kelganda karta ko'tariladi.
function EmptyState({ title, text, showAction }) {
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
            <CalendarX2 className="size-7 group-hover:motion-safe:animate-wiggle sm:size-8" aria-hidden="true" />
          </span>
        </span>
        <p className="mt-3 font-display text-lg font-bold sm:text-xl">{title}</p>
        <p className="mt-1 text-[13px] text-navy-500 sm:text-sm">{text}</p>
        {showAction && (
          <Button as={Link} to="/jadval" className="mt-4">
            Mashg'ulotga yozilish
          </Button>
        )}
      </Card>
    </div>
  )
}

// Bronlar ro'yxati: ekranga kirganda kartalar birin-ketin chiqadi (harakatni kamaytirish yoqilgan bo'lsa yo'q).
// Tab almashganda `key` bilan qayta boshlanadi.
function BookingGrid({ list, upcoming, onCancel }) {
  const [ref, inView] = useInView()
  return (
    <ul ref={ref} className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
      {list.map((booking, index) => (
        <li
          key={booking.id}
          style={{ animationDelay: `${Math.min(index, 5) * 120}ms` }}
          className={inView ? 'motion-safe:animate-fade-up' : 'motion-safe:opacity-0'}
        >
          <BookingCard booking={booking} upcoming={upcoming} onCancel={onCancel} />
        </li>
      ))}
    </ul>
  )
}

// Mening bronlarim: kelgusi tashriflar, tarix, holat, tasdiq kodi va bekor qilish.
export default function MyBookingsPage() {
  const { bookings, cancel } = useBookings()
  const { profile } = useProfile()
  const [tab, setTab] = useState('upcoming')
  const [cancelTarget, setCancelTarget] = useState(null)
  const [cancelling, setCancelling] = useState(false)
  const [cancelError, setCancelError] = useState('')

  const { upcoming, history } = splitBookings(bookingsOfPhone(bookings, profile.phone))
  const list = tab === 'upcoming' ? upcoming : history

  function closeCancel() {
    if (cancelling) return
    setCancelTarget(null)
    setCancelError('')
  }

  async function confirmCancel() {
    setCancelling(true)
    setCancelError('')
    try {
      await cancel(cancelTarget.id)
      setCancelTarget(null)
    } catch (error) {
      setCancelError(error?.message || "Bronni bekor qilib bo'lmadi")
    } finally {
      setCancelling(false)
    }
  }

  return (
    <section aria-labelledby="bookings-title">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="bookings-title" className="text-xl font-extrabold tracking-tight sm:text-2xl">
          Mening bronlarim
        </h2>
        <div role="tablist" aria-label="Bronlar turi" className="flex w-full rounded-xl bg-aqua-200 p-1 sm:inline-flex sm:w-auto">
          {[
            { id: 'upcoming', label: 'Kelgusi', count: upcoming.length },
            { id: 'history', label: "O'tgan va bekor qilingan", shortLabel: 'Tarix', count: history.length },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={cn(
                'flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[13px] font-semibold transition-[background-color,color,box-shadow] duration-300 sm:flex-none sm:gap-2 sm:px-4 sm:py-2 sm:text-sm',
                tab === item.id ? 'bg-white shadow-sm' : 'text-navy-700 hover:bg-white/50 hover:text-navy-900',
              )}
            >
              {item.shortLabel ? (
                <>
                  <span className="sm:hidden">{item.shortLabel}</span>
                  <span className="max-sm:hidden">{item.label}</span>
                </>
              ) : (
                item.label
              )}
              <Badge variant={tab === item.id ? 'ocean' : 'neutral'} size="sm">
                {item.count}
              </Badge>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 sm:mt-6">
        {list.length === 0 ? (
          tab === 'upcoming' ? (
            <EmptyState
              title="Kelgusi bronlar yo'q"
              text="Jadvaldan o'zingizga qulay vaqtni tanlab, mashg'ulotga yoziling."
              showAction
            />
          ) : (
            <EmptyState title="Tarix bo'sh" text="O'tgan va bekor qilingan bronlar shu yerda ko'rinadi." />
          )
        ) : (
          <BookingGrid key={tab} list={list} upcoming={tab === 'upcoming'} onCancel={setCancelTarget} />
        )}
      </div>

      {cancelTarget && (
        <Modal
          open
          onClose={closeCancel}
          title="Bronni bekor qilish"
          size="sm"
          footer={
            <>
              <Button variant="soft" onClick={closeCancel} disabled={cancelling}>
                Yo'q, qoldirish
              </Button>
              <Button variant="danger" onClick={confirmCancel} loading={cancelling}>
                Ha, bekor qilish
              </Button>
            </>
          }
        >
          <p className="text-sm text-navy-700">
            <strong>{cancelTarget.title}</strong> ({weekdayName(cancelTarget.date)}, {longDate(cancelTarget.date)},{' '}
            {cancelTarget.start}) bronini bekor qilmoqchimisiz? Joy boshqa mijozlar uchun bo'shaydi.
          </p>
          {cancelError && (
            <p role="alert" className="mt-3 text-sm font-semibold text-danger-600">
              {cancelError}
            </p>
          )}
        </Modal>
      )}
    </section>
  )
}
