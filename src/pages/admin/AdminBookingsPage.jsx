import { useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router'
import { CalendarDays, CalendarRange, Check, CheckCircle2, Clock, Paperclip, RefreshCw, Search, X } from 'lucide-react'
import { Badge, Button, Card, EmptyState, Input, Modal, ReceiptImage, Select } from '../../components/common'
import { BOOKING_STATUS_UI, PAYMENT_METHOD_LABELS } from '../../data/bookingStatuses'
import { GENDER_OPTIONS } from '../../data/initialSchedule'
import { useBookings } from '../../hooks/useBookings'
import { loadReceipts } from '../../services/receiptService'
import { getScheduleDates, getSlotsForDate, todayISO } from '../../services/scheduleService'
import { cn } from '../../utils/cn'
import { longDate, shortDate, weekdayName } from '../../utils/dates'

const STATUS_TABS = [
  { value: '', label: 'Barchasi' },
  { value: 'pending', label: 'Kutilmoqda' },
  { value: 'confirmed', label: 'Tasdiqlandi' },
  { value: 'cancelled', label: 'Bekor qilindi' },
  { value: 'rejected', label: 'Rad etildi' },
]

function RescheduleModal({ booking, bookings, onClose, onSave }) {
  const dates = getScheduleDates()
  const initialDate = dates.includes(booking.date) ? booking.date : dates[0]
  const [date, setDate] = useState(initialDate)
  const [slotId, setSlotId] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const others = useMemo(() => bookings.filter((b) => b.id !== booking.id), [bookings, booking.id])
  const slots = useMemo(() => getSlotsForDate(date, others), [date, others])
  const validSlots = slots.filter((s) => !s.isPast && s.spotsLeft >= booking.people && s.slotId !== booking.slotId)
  const selectedId = validSlots.some((s) => s.slotId === slotId) ? slotId : (validSlots[0]?.slotId ?? '')

  async function handleConfirm() {
    if (!selectedId) return
    setError('')
    setBusy(true)
    try {
      await onSave(booking.id, selectedId)
      onClose()
    } catch (err) {
      setError(err?.message || "Ko'chirib bo'lmadi")
    } finally {
      setBusy(false)
    }
  }

  return (
    <Modal
      open
      onClose={onClose}
      title={`Bron #${booking.number} vaqtini ko'chirish`}
      footer={
        <>
          <Button variant="soft" onClick={onClose} disabled={busy}>
            Bekor qilish
          </Button>
          <Button onClick={handleConfirm} loading={busy} disabled={!selectedId}>
            Ko&apos;chirishni saqlash
          </Button>
        </>
      }
    >
      <p className="text-sm text-navy-700">
        <strong>{booking.name}</strong> ({booking.people} kishi) · Hozirgi vaqt:{' '}
        <span className="font-semibold">
          {shortDate(booking.date)}, {booking.start}
        </span>
      </p>

      <div className="mt-4 flex flex-col gap-4">
        <Select
          label="Yangi sana"
          value={date}
          onChange={(e) => {
            setDate(e.target.value)
            setSlotId('')
          }}
          options={dates.map((d) => ({ value: d, label: `${weekdayName(d)}, ${longDate(d)}` }))}
        />

        <div>
          <p className="mb-1.5 text-xs font-semibold text-navy-500">Yangi mashg&apos;ulot sloti</p>
          {validSlots.length === 0 ? (
            <p className="rounded-xl bg-aqua-100 p-3 text-xs text-navy-600">
              Bu kunda {booking.people} kishi sig&apos;adigan boshqa bo&apos;sh slot yo&apos;q.
            </p>
          ) : (
            <div className="flex max-h-60 flex-col gap-2 overflow-y-auto pr-1">
              {validSlots.map((slot) => (
                <label
                  key={slot.slotId}
                  className={cn(
                    'flex cursor-pointer items-center justify-between gap-3 rounded-xl border p-3 text-xs transition-colors',
                    selectedId === slot.slotId
                      ? 'border-ocean-600 bg-ocean-100/50'
                      : 'border-aqua-300 hover:border-ocean-300',
                  )}
                >
                  <input
                    type="radio"
                    name="reschedule-slot"
                    value={slot.slotId}
                    checked={selectedId === slot.slotId}
                    onChange={() => setSlotId(slot.slotId)}
                    className="sr-only"
                  />
                  <div className="min-w-0">
                    <p className="font-bold text-navy-900">
                      {slot.start} - {slot.end} · {slot.title}
                    </p>
                    <p className="text-navy-500">
                      {slot.lane} · {GENDER_OPTIONS[slot.gender]?.label}
                    </p>
                  </div>
                  <Badge variant={slot.spotsLeft <= 2 ? 'warning' : 'ocean'} size="sm">
                    {slot.spotsLeft} joy
                  </Badge>
                </label>
              ))}
            </div>
          )}
        </div>

        {error && (
          <p role="alert" className="rounded-xl bg-danger-50 p-3 text-xs font-semibold text-danger-600">
            {error}
          </p>
        )}
      </div>
    </Modal>
  )
}

export default function AdminBookingsPage() {
  const { bookings, setStatus, setPaid, reschedule } = useBookings()
  const [searchParams, setSearchParams] = useSearchParams()
  const [receipts] = useState(loadReceipts)
  const [view, setView] = useState('bookings') // bookings | slots
  const [query, setQuery] = useState('')
  const [dateFilter, setDateFilter] = useState('')
  const [slotDate, setSlotDate] = useState(todayISO)
  const [busyId, setBusyId] = useState(null)
  const [rescheduleTarget, setRescheduleTarget] = useState(null)
  const [receiptModal, setReceiptModal] = useState(null)
  const searchRef = useRef(null)

  const statusFilter = searchParams.get('holat') ?? ''
  const scheduleDates = getScheduleDates()

  function setStatusFilter(next) {
    setSearchParams(next ? { holat: next } : {}, { replace: true })
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const qDigits = q.replace(/\D/g, '')
    return [...bookings]
      .filter((b) => !statusFilter || b.status === statusFilter)
      .filter((b) => !dateFilter || b.date === dateFilter)
      .filter((b) => {
        if (!q) return true
        return (
          b.name.toLowerCase().includes(q) ||
          b.title.toLowerCase().includes(q) ||
          String(b.number).includes(q) ||
          String(b.code).includes(q) ||
          (qDigits && b.phone.replace(/\D/g, '').includes(qDigits))
        )
      })
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  }, [bookings, statusFilter, dateFilter, query])

  const monitoredSlots = useMemo(() => getSlotsForDate(slotDate, bookings), [slotDate, bookings])

  async function handleStatus(id, next) {
    setBusyId(id)
    try {
      await setStatus(id, next)
    } finally {
      setBusyId(null)
    }
  }

  async function handleTogglePaid(booking) {
    setBusyId(booking.id)
    try {
      await setPaid(booking.id, !booking.paid)
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight sm:text-2xl">Bronlar va slotlar nazorati</h1>
          <p className="text-xs text-navy-500 sm:text-sm">
            Buyurtmalarni tasdiqlash, rad etish, boshqa vaqtga ko&apos;chirish va kunlik sig&apos;im monitoringi.
          </p>
        </div>

        <div role="tablist" aria-label="Ko'rinish rejimi" className="inline-flex rounded-xl bg-aqua-200 p-1">
          <button
            type="button"
            role="tab"
            aria-selected={view === 'bookings'}
            onClick={() => setView('bookings')}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm',
              view === 'bookings' ? 'bg-white text-navy-900 shadow-sm' : 'text-navy-700 hover:text-navy-900',
            )}
          >
            <CalendarDays className="size-4" aria-hidden="true" />
            Bronlar ({bookings.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === 'slots'}
            onClick={() => setView('slots')}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm',
              view === 'slots' ? 'bg-white text-navy-900 shadow-sm' : 'text-navy-700 hover:text-navy-900',
            )}
          >
            <CalendarRange className="size-4" aria-hidden="true" />
            Sig&apos;im monitoringi
          </button>
        </div>
      </div>

      {view === 'bookings' ? (
        <>
          <Card padding="sm" className="flex flex-col gap-3">
            <div className="grid gap-3 md:grid-cols-[1fr_220px_auto]">
              <Input
                ref={searchRef}
                aria-label="Bron qidirish"
                placeholder="Ism, telefon, #raqam yoki 6 xonali kod..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                icon={<Search className="size-4" />}
              />
              <Select
                aria-label="Sana bo'yicha filtr"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                options={[
                  { value: '', label: 'Barcha sanalar' },
                  ...scheduleDates.map((d) => ({
                    value: d,
                    label: d === todayISO() ? `Bugun (${shortDate(d)})` : `${weekdayName(d)}, ${shortDate(d)}`,
                  })),
                ]}
              />
              {(query || dateFilter || statusFilter) && (
                <Button
                  variant="soft"
                  onClick={() => {
                    setQuery('')
                    setDateFilter('')
                    setStatusFilter('')
                  }}
                >
                  Tozalash
                </Button>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {STATUS_TABS.map((tab) => {
                const count =
                  tab.value === '' ? bookings.length : bookings.filter((b) => b.status === tab.value).length
                const active = statusFilter === tab.value
                return (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setStatusFilter(tab.value)}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors',
                      active ? 'bg-navy-900 text-white' : 'bg-aqua-100 text-navy-700 hover:bg-aqua-200',
                    )}
                  >
                    {tab.label}
                    <span className={cn('font-mono text-[11px]', active ? 'text-aqua-300' : 'text-navy-500')}>
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>
          </Card>

          {filtered.length === 0 ? (
            <EmptyState
              icon={CalendarDays}
              title="Mos bronlar topilmadi"
              text="Qidiruv so'rovini o'zgartiring yoki filtrlarni tozalang."
            />
          ) : (
            <Card padding="none" className="overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs">
                  <thead className="sticky top-0 bg-aqua-100 text-[11px] font-bold uppercase tracking-wider text-navy-500">
                    <tr>
                      <th className="px-3 py-2.5">#</th>
                      <th className="px-3 py-2.5">Mijoz</th>
                      <th className="px-3 py-2.5">Mashg&apos;ulot</th>
                      <th className="px-3 py-2.5">Vaqt</th>
                      <th className="px-3 py-2.5 text-center">Kishi</th>
                      <th className="px-3 py-2.5">Kod</th>
                      <th className="px-3 py-2.5">To&apos;lov</th>
                      <th className="px-3 py-2.5">Holat</th>
                      <th className="px-3 py-2.5 text-right">Amallar</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-aqua-200">
                    {filtered.map((b) => {
                      const statusUi = BOOKING_STATUS_UI[b.status] ?? BOOKING_STATUS_UI.pending
                      const receipt =
                        receipts[`booking:${b.id}`] ??
                        (b.receiptUrl ? { dataUrl: b.receiptUrl, name: 'Yuklangan chek' } : null)
                      const busy = busyId === b.id
                      return (
                        <tr
                          key={b.id}
                          className={cn(
                            'hover:bg-aqua-50',
                            b.status === 'pending' && 'border-l-2 border-l-warning-600',
                          )}
                        >
                          <td className="px-3 py-2.5 font-mono font-bold text-navy-900">#{b.number}</td>
                          <td className="px-3 py-2.5">
                            <p className="font-semibold text-navy-900">{b.name}</p>
                            <p className="font-mono text-[11px] text-navy-500">{b.phone}</p>
                          </td>
                          <td className="max-w-52 px-3 py-2.5">
                            <p className="truncate font-semibold text-navy-900">{b.title}</p>
                            {b.comment && <p className="truncate text-[11px] text-navy-500">{b.comment}</p>}
                          </td>
                          <td className="whitespace-nowrap px-3 py-2.5 font-mono text-navy-700">
                            {shortDate(b.date)} · {b.start}-{b.end}
                          </td>
                          <td className="px-3 py-2.5 text-center font-mono font-bold">{b.people}</td>
                          <td className="px-3 py-2.5 font-mono font-bold tracking-wider text-ocean-700">{b.code}</td>
                          <td className="px-3 py-2.5">
                            <div className="flex flex-col items-start gap-1">
                              <span className="text-[11px] text-navy-700">{PAYMENT_METHOD_LABELS[b.payment]}</span>
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  disabled={busy}
                                  onClick={() => handleTogglePaid(b)}
                                  className={cn(
                                    'inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-bold transition-colors',
                                    b.paid
                                      ? 'bg-success-50 text-success-600'
                                      : 'bg-aqua-200 text-navy-700 hover:bg-aqua-300',
                                  )}
                                  title="To'lov holatini almashtirish"
                                >
                                  <CheckCircle2 className="size-3" aria-hidden="true" />
                                  {b.paid ? "To'langan" : "To'lanmagan"}
                                </button>
                                {receipt && (
                                  <button
                                    type="button"
                                    onClick={() => setReceiptModal({ booking: b, receipt })}
                                    className="inline-flex items-center gap-0.5 rounded-md bg-ocean-100 px-1.5 py-0.5 text-[10px] font-bold text-ocean-700 hover:bg-ocean-300/40"
                                  >
                                    <Paperclip className="size-3" aria-hidden="true" />
                                    Chek
                                  </button>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="px-3 py-2.5">
                            <Badge variant={statusUi.variant} size="sm" dot>
                              {statusUi.label}
                            </Badge>
                          </td>
                          <td className="px-3 py-2.5 text-right">
                            <div className="inline-flex flex-wrap justify-end gap-1">
                              {b.status !== 'confirmed' && b.status !== 'cancelled' && (
                                <Button
                                  size="xs"
                                  disabled={busy}
                                  onClick={() => handleStatus(b.id, 'confirmed')}
                                  title="Tasdiqlash"
                                >
                                  <Check className="size-3.5" aria-hidden="true" />
                                </Button>
                              )}
                              {b.status !== 'rejected' && b.status !== 'cancelled' && (
                                <Button
                                  size="xs"
                                  variant="danger"
                                  disabled={busy}
                                  onClick={() => handleStatus(b.id, 'rejected')}
                                  title="Rad etish"
                                >
                                  <X className="size-3.5" aria-hidden="true" />
                                </Button>
                              )}
                              {b.status !== 'cancelled' && b.status !== 'rejected' && (
                                <Button
                                  size="xs"
                                  variant="soft"
                                  disabled={busy}
                                  onClick={() => setRescheduleTarget(b)}
                                  title="Boshqa vaqtga ko'chirish"
                                >
                                  <RefreshCw className="size-3.5" aria-hidden="true" />
                                </Button>
                              )}
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </Card>
          )}
        </>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-2">
            {scheduleDates.map((d) => {
              const active = d === slotDate
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => setSlotDate(d)}
                  className={cn(
                    'rounded-xl px-3.5 py-2 text-left text-xs font-semibold transition-colors',
                    active ? 'bg-navy-900 text-white shadow-sm' : 'bg-white text-navy-700 hover:bg-aqua-200',
                  )}
                >
                  <span className="block font-bold">{d === todayISO() ? 'Bugun' : weekdayName(d)}</span>
                  <span className={active ? 'text-aqua-300' : 'text-navy-500'}>{shortDate(d)}</span>
                </button>
              )
            })}
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {monitoredSlots.map((slot) => (
              <Card key={slot.slotId} padding="sm" className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-lg bg-aqua-200 px-2.5 py-1 font-mono text-xs font-bold text-navy-900">
                    <Clock className="size-3.5 text-ocean-600" aria-hidden="true" />
                    {slot.start} - {slot.end}
                  </span>
                  <Badge
                    variant={slot.state === 'full' ? 'danger' : slot.state === 'low' ? 'warning' : 'success'}
                    size="sm"
                  >
                    {slot.spotsLeft} ta bo&apos;sh joy
                  </Badge>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-navy-900">{slot.title}</h3>
                  <p className="text-xs text-navy-500">
                    {slot.lane} · {GENDER_OPTIONS[slot.gender]?.label}
                    {slot.coach ? ` · ${slot.coach.name}` : ''}
                  </p>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-navy-500">Bandlik</span>
                    <span className="font-mono text-navy-900">
                      {slot.booked} / {slot.total} ({slot.percent}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-aqua-200">
                    <div
                      style={{ width: `${slot.percent}%` }}
                      className={cn(
                        'h-full rounded-full',
                        slot.state === 'full'
                          ? 'bg-danger-600'
                          : slot.state === 'low'
                            ? 'bg-warning-600'
                            : 'bg-ocean-600',
                      )}
                    />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {rescheduleTarget && (
        <RescheduleModal
          booking={rescheduleTarget}
          bookings={bookings}
          onClose={() => setRescheduleTarget(null)}
          onSave={reschedule}
        />
      )}

      {receiptModal && (
        <Modal
          open
          onClose={() => setReceiptModal(null)}
          title={`Chek · Bron #${receiptModal.booking.number}`}
          size="sm"
          footer={
            <>
              <Button variant="soft" onClick={() => setReceiptModal(null)}>
                Yopish
              </Button>
              {!receiptModal.booking.paid && (
                <Button
                  onClick={async () => {
                    await setPaid(receiptModal.booking.id, true)
                    if (receiptModal.booking.status === 'pending') {
                      await setStatus(receiptModal.booking.id, 'confirmed')
                    }
                    setReceiptModal(null)
                  }}
                >
                  To&apos;lov va bronni tasdiqlash
                </Button>
              )}
            </>
          }
        >
          <p className="mb-3 text-xs text-navy-500">
            {receiptModal.booking.name} ({receiptModal.booking.phone}) · {receiptModal.receipt.name}
          </p>
          <ReceiptImage
            src={receiptModal.receipt.dataUrl}
            alt="Bron to'lov cheki"
            className="max-h-96 w-full rounded-xl border border-aqua-300 object-contain"
          />
        </Modal>
      )}
    </div>
  )
}
