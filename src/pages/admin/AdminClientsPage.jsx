import { useEffect, useMemo, useState } from 'react'
import { CalendarPlus, Check, Crown, Paperclip, Plus, Search, Users, X } from 'lucide-react'
import { Badge, Button, Card, EmptyState, Input, Modal, ReceiptImage, Select } from '../../components/common'
import { PAYMENT_METHOD_LABELS } from '../../data/bookingStatuses'
import { initialMemberships } from '../../data/initialServices'
import { useBookings } from '../../hooks/useBookings'
import { buildClientSummaries } from '../../services/adminService'
import {
  activateMembership,
  assignMembership,
  extendMembership,
  loadMemberships,
  rejectMembership,
  syncMembershipsFromSupabase,
} from '../../services/membershipService'
import { loadReceipts } from '../../services/receiptService'
import { todayISO } from '../../services/scheduleService'
import { isSupabaseConfigured } from '../../services/supabaseClient'
import { longDate } from '../../utils/dates'
import { formatPhoneInput, formatPrice } from '../../utils/formatters'
import { isFilled, isValidUzPhone } from '../../utils/validators'

const MEMBERSHIP_STATE_UI = {
  active: { label: 'Faol', variant: 'success' },
  pending: { label: 'Kutilmoqda', variant: 'warning' },
  expired: { label: 'Muddati tugagan', variant: 'neutral' },
  rejected: { label: 'Rad etilgan', variant: 'danger' },
}

function AssignMembershipModal({ initialClient, onClose, onSaved }) {
  const [name, setName] = useState(initialClient?.name ?? '')
  const [phone, setPhone] = useState(initialClient?.phone ?? '')
  const [tariffId, setTariffId] = useState(initialMemberships[0].id)
  const [billing, setBilling] = useState('monthly')
  const [startDate, setStartDate] = useState(todayISO)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    if (!isFilled(name, 2)) {
      setError('Mijoz ismini kiriting')
      return
    }
    if (!isValidUzPhone(phone)) {
      setError("Telefon raqamni to'liq kiriting: +998 90 123-45-67")
      return
    }
    setError('')
    setBusy(true)
    try {
      await assignMembership({ name, phone, tariffId, billing, method: 'onsite', startDate })
      onSaved()
      onClose()
    } catch (err) {
      setError(err?.message || "A'zolik biriktirib bo'lmadi")
    } finally {
      setBusy(false)
    }
  }

  return (
    <Modal
      open
      onClose={onClose}
      title="A'zolik paketini biriktirish"
      size="sm"
      footer={
        <>
          <Button variant="soft" onClick={onClose} disabled={busy}>
            Bekor qilish
          </Button>
          <Button type="submit" form="assign-membership-form" loading={busy}>
            Faollashtirish
          </Button>
        </>
      }
    >
      <form id="assign-membership-form" onSubmit={handleSubmit} className="flex flex-col gap-3">
        <Input label="Mijoz F.I.Sh." value={name} onChange={(e) => setName(e.target.value)} />
        <Input
          label="Telefon raqami"
          type="tel"
          placeholder="+998 90 123-45-67"
          value={phone}
          onChange={(e) => setPhone(formatPhoneInput(e.target.value))}
        />
        <Select
          label="Tarif paketi"
          value={tariffId}
          onChange={(e) => setTariffId(e.target.value)}
          options={initialMemberships.map((t) => ({
            value: t.id,
            label: `${t.name} (${formatPrice(t.monthlyPrice)} so'm/oy)`,
          }))}
        />
        <Select
          label="To'lov davri"
          value={billing}
          onChange={(e) => setBilling(e.target.value)}
          options={[
            { value: 'monthly', label: 'Oylik (30 kun)' },
            { value: 'yearly', label: 'Yillik (365 kun, -20%)' },
          ]}
        />
        <Input
          label="Boshlanish sanasi"
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />
        {error && (
          <p role="alert" className="text-xs font-semibold text-danger-600">
            {error}
          </p>
        )}
      </form>
    </Modal>
  )
}

export default function AdminClientsPage() {
  const { bookings, setPaid, setStatus } = useBookings()
  const [memberships, setMemberships] = useState(loadMemberships)
  const [receipts, setReceipts] = useState(loadReceipts)
  const [query, setQuery] = useState('')
  const [busyKey, setBusyKey] = useState(null)
  const [assignTarget, setAssignTarget] = useState(null) // null | {} | client
  const [receiptModal, setReceiptModal] = useState(null)

  const today = todayISO()

  function reload() {
    setMemberships(loadMemberships())
    setReceipts(loadReceipts())
  }

  useEffect(() => {
    if (isSupabaseConfigured) {
      syncMembershipsFromSupabase().then(setMemberships).catch(() => {})
    }
  }, [])

  const clients = useMemo(
    () => buildClientSummaries(bookings, memberships, receipts, today),
    [bookings, memberships, receipts, today],
  )

  const filteredClients = useMemo(() => {
    const q = query.trim().toLowerCase()
    const qDigits = q.replace(/\D/g, '')
    if (!q) return clients
    return clients.filter(
      (c) => c.name.toLowerCase().includes(q) || (qDigits && c.phone.replace(/\D/g, '').includes(qDigits)),
    )
  }, [clients, query])

  const pendingMemberships = useMemo(
    () =>
      [...memberships]
        .filter((m) => m.status === 'pending')
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
    [memberships],
  )

  const pendingBookingReceipts = useMemo(
    () =>
      bookings
        .filter((b) => (b.status === 'pending' || b.status === 'confirmed') && !b.paid)
        .map((b) => ({
          booking: b,
          receipt:
            receipts[`booking:${b.id}`] ??
            (b.receiptUrl ? { dataUrl: b.receiptUrl, name: 'Yuklangan chek' } : null),
        }))
        .filter((item) => Boolean(item.receipt)),
    [bookings, receipts],
  )

  async function handleMembershipAction(id, action) {
    setBusyKey(`m:${id}`)
    try {
      if (action === 'activate') await activateMembership(id)
      else if (action === 'reject') await rejectMembership(id)
      else if (action === 'extend') await extendMembership(id, 30)
      reload()
    } finally {
      setBusyKey(null)
    }
  }

  async function handleConfirmBookingReceipt(booking) {
    setBusyKey(`b:${booking.id}`)
    try {
      await setPaid(booking.id, true)
      if (booking.status === 'pending') await setStatus(booking.id, 'confirmed')
    } finally {
      setBusyKey(null)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight sm:text-2xl">Mijozlar va a&apos;zoliklar</h1>
          <p className="text-xs text-navy-500 sm:text-sm">
            Mijozlar bazasi, yuklangan to&apos;lov cheklarini tasdiqlash hamda a&apos;zolik paketlarini boshqarish.
          </p>
        </div>
        <Button size="sm" leftIcon={<Plus className="size-4" />} onClick={() => setAssignTarget({})}>
          Yangi a&apos;zolik biriktirish
        </Button>
      </div>

      {/* Kutilayotgan a'zolik so'rovlari va cheklar */}
      {(pendingMemberships.length > 0 || pendingBookingReceipts.length > 0) && (
        <Card padding="none" className="overflow-hidden border-warning-600/30">
          <div className="flex items-center justify-between border-b border-aqua-300 bg-warning-50/60 px-4 py-3 sm:px-6">
            <h2 className="flex items-center gap-2 text-sm font-bold text-navy-900 sm:text-base">
              <Crown className="size-4 text-warning-600" aria-hidden="true" />
              Tasdiq kutayotgan a&apos;zoliklar va cheklar
            </h2>
            <Badge variant="warning" size="sm">
              {pendingMemberships.length + pendingBookingReceipts.length} ta
            </Badge>
          </div>
          <ul className="divide-y divide-aqua-200">
            {pendingMemberships.map((m) => {
              const receipt =
                receipts[`membership:${m.id}`] ??
                (m.receiptUrl ? { dataUrl: m.receiptUrl, name: 'Yuklangan chek' } : null)
              const busy = busyKey === `m:${m.id}`
              return (
                <li key={`m-${m.id}`} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs sm:px-6">
                  <div>
                    <p className="font-bold text-navy-900">
                      {m.name} <span className="font-mono font-normal text-navy-500">({m.phone})</span>
                    </p>
                    <p className="mt-0.5 text-navy-600">
                      {m.tariffName} ({m.billing === 'yearly' ? 'Yillik' : 'Oylik'}) ·{' '}
                      <strong>{formatPrice(m.amount)} so&apos;m</strong> · {PAYMENT_METHOD_LABELS[m.method]}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {receipt && (
                      <Button
                        size="xs"
                        variant="soft"
                        leftIcon={<Paperclip className="size-3.5" />}
                        onClick={() =>
                          setReceiptModal({
                            title: `${m.name} · ${m.tariffName} cheki`,
                            receipt,
                            onApprove: () => handleMembershipAction(m.id, 'activate'),
                          })
                        }
                      >
                        Chekni ko&apos;rish
                      </Button>
                    )}
                    <Button
                      size="xs"
                      disabled={busy}
                      leftIcon={<Check className="size-3.5" />}
                      onClick={() => handleMembershipAction(m.id, 'activate')}
                    >
                      Faollashtirish
                    </Button>
                    <Button
                      size="xs"
                      variant="danger"
                      disabled={busy}
                      onClick={() => handleMembershipAction(m.id, 'reject')}
                      aria-label="Rad etish"
                    >
                      <X className="size-3.5" aria-hidden="true" />
                    </Button>
                  </div>
                </li>
              )
            })}

            {pendingBookingReceipts.map(({ booking: b, receipt }) => {
              const busy = busyKey === `b:${b.id}`
              return (
                <li key={`b-${b.id}`} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs sm:px-6">
                  <div>
                    <p className="font-bold text-navy-900">
                      {b.name} <span className="font-mono font-normal text-navy-500">({b.phone})</span>
                    </p>
                    <p className="mt-0.5 text-navy-600">
                      Bron #{b.number}: {b.title} ({b.people} kishi) · Karta cheki yuklangan
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Button
                      size="xs"
                      variant="soft"
                      leftIcon={<Paperclip className="size-3.5" />}
                      onClick={() =>
                        setReceiptModal({
                          title: `Bron #${b.number} · ${b.name}`,
                          receipt,
                          onApprove: () => handleConfirmBookingReceipt(b),
                        })
                      }
                    >
                      Chekni ko&apos;rish
                    </Button>
                    <Button
                      size="xs"
                      disabled={busy}
                      leftIcon={<Check className="size-3.5" />}
                      onClick={() => handleConfirmBookingReceipt(b)}
                    >
                      To&apos;lovni tasdiqlash
                    </Button>
                  </div>
                </li>
              )
            })}
          </ul>
        </Card>
      )}

      {/* Qidiruv va mijozlar ro'yxati */}
      <Card padding="sm">
        <Input
          aria-label="Mijoz qidirish"
          placeholder="Ism yoki telefon raqami bo'yicha qidirish..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          icon={<Search className="size-4" />}
        />
      </Card>

      {filteredClients.length === 0 ? (
        <EmptyState
          icon={Users}
          title="Mijozlar topilmadi"
          text="Mijozlar bron qilganda yoki a'zolik so'rovi yuborganda avtomatik ro'yxatga tushadi. Yuqoridagi tugma orqali qo'lda ham qo'shishingiz mumkin."
        />
      ) : (
        <Card padding="none" className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead className="sticky top-0 bg-aqua-100 text-[11px] font-bold uppercase tracking-wider text-navy-500">
                <tr>
                  <th className="px-4 py-2.5">Mijoz</th>
                  <th className="px-4 py-2.5">Telefon</th>
                  <th className="px-4 py-2.5 text-center">Bronlar</th>
                  <th className="px-4 py-2.5">A&apos;zolik holati</th>
                  <th className="px-4 py-2.5">Muddati</th>
                  <th className="px-4 py-2.5 text-right">Amallar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-aqua-200">
                {filteredClients.map((client) => {
                  const m = client.currentMembership
                  const mState = client.currentMembershipState
                  const mUi = mState ? MEMBERSHIP_STATE_UI[mState] : null
                  const busy = m && busyKey === `m:${m.id}`

                  return (
                    <tr key={client.key} className="hover:bg-aqua-50">
                      <td className="px-4 py-3 font-semibold text-navy-900">{client.name}</td>
                      <td className="whitespace-nowrap px-4 py-3 font-mono text-navy-700">{client.phone}</td>
                      <td className="px-4 py-3 text-center font-mono">
                        <span className="font-bold text-navy-900">{client.confirmedCount}</span>
                        <span className="text-navy-400"> / {client.bookingsCount}</span>
                      </td>
                      <td className="px-4 py-3">
                        {m ? (
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-navy-900">{m.tariffName}</span>
                            {mUi && (
                              <Badge variant={mUi.variant} size="sm">
                                {mUi.label}
                              </Badge>
                            )}
                          </div>
                        ) : (
                          <span className="text-navy-400">A&apos;zolik yo&apos;q</span>
                        )}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 font-mono text-navy-600">
                        {m?.endDate ? `${longDate(m.endDate)} gacha` : '—'}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex flex-wrap justify-end gap-1.5">
                          {m && (mState === 'active' || mState === 'expired') && (
                            <Button
                              size="xs"
                              variant="soft"
                              disabled={busy}
                              leftIcon={<CalendarPlus className="size-3.5" />}
                              onClick={() => handleMembershipAction(m.id, 'extend')}
                            >
                              +30 kun
                            </Button>
                          )}
                          <Button size="xs" onClick={() => setAssignTarget(client)}>
                            {m ? 'Yangilash' : 'Paket berish'}
                          </Button>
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

      {assignTarget && (
        <AssignMembershipModal
          initialClient={assignTarget}
          onClose={() => setAssignTarget(null)}
          onSaved={reload}
        />
      )}

      {receiptModal && (
        <Modal
          open
          onClose={() => setReceiptModal(null)}
          title={receiptModal.title}
          size="sm"
          footer={
            <>
              <Button variant="soft" onClick={() => setReceiptModal(null)}>
                Yopish
              </Button>
              <Button
                onClick={async () => {
                  await receiptModal.onApprove()
                  setReceiptModal(null)
                }}
              >
                Tasdiqlash
              </Button>
            </>
          }
        >
          <p className="mb-3 text-xs text-navy-500">Fayl: {receiptModal.receipt.name}</p>
          <ReceiptImage
            src={receiptModal.receipt.dataUrl}
            alt="To'lov cheki"
            className="max-h-96 w-full rounded-xl border border-aqua-300 object-contain"
          />
        </Modal>
      )}
    </div>
  )
}
