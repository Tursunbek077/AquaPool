import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Banknote, CalendarClock, Check, Crown, Gauge, Users, X } from 'lucide-react'
import { Badge, Button, Card, EmptyState } from '../../components/common'
import { BOOKING_STATUS_UI, PAYMENT_METHOD_LABELS } from '../../data/bookingStatuses'
import { useBookings } from '../../hooks/useBookings'
import { computeDashboardMetrics } from '../../services/adminService'
import { loadMemberships, syncMembershipsFromSupabase } from '../../services/membershipService'
import { isSupabaseConfigured } from '../../services/supabaseClient'
import { cn } from '../../utils/cn'
import { longDate, shortDate } from '../../utils/dates'
import { formatPrice } from '../../utils/formatters'

function KpiCard({ icon: Icon, label, value, sub, tone = 'ocean', to }) {
  const iconBg = {
    ocean: 'bg-ocean-100 text-ocean-700',
    warning: 'bg-warning-50 text-warning-600',
    success: 'bg-success-50 text-success-600',
    navy: 'bg-aqua-200 text-navy-900',
  }[tone]

  const content = (
    <Card padding="sm" className="flex h-full flex-col justify-between gap-3 transition-shadow hover:shadow-pop sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-navy-500">{label}</p>
          <p className="mt-1.5 font-display text-2xl font-extrabold tabular-nums text-navy-900 sm:text-3xl">{value}</p>
        </div>
        <span className={cn('flex size-10 shrink-0 items-center justify-center rounded-xl', iconBg)}>
          <Icon className="size-5" aria-hidden="true" />
        </span>
      </div>
      <p className="flex items-center justify-between text-xs text-navy-500">
        <span>{sub}</span>
        {to && <ArrowRight className="size-3.5 text-ocean-600" aria-hidden="true" />}
      </p>
    </Card>
  )

  return to ? (
    <Link to={to} className="block rounded-2xl focus-visible:outline-2 focus-visible:outline-ocean-600">
      {content}
    </Link>
  ) : (
    content
  )
}

export default function AdminDashboardPage() {
  const { bookings, setStatus } = useBookings()
  const [memberships, setMemberships] = useState(loadMemberships)
  const [busyId, setBusyId] = useState(null)

  useEffect(() => {
    if (isSupabaseConfigured) {
      syncMembershipsFromSupabase().then(setMemberships).catch(() => {})
    }
  }, [])

  const metrics = useMemo(() => computeDashboardMetrics(bookings, memberships), [bookings, memberships])

  async function handleQuickDecision(id, status) {
    setBusyId(id)
    try {
      await setStatus(id, status)
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight sm:text-2xl">Boshqaruv markazi</h1>
          <p className="text-xs text-navy-500 sm:text-sm">
            Bugun ({longDate(metrics.today)}) uchun basseyn yuklamasi, bronlar va oylik tushum holati.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button as={Link} to="/admin/bronlar" size="sm" variant="soft">
            Barcha bronlar
          </Button>
          <Button as={Link} to="/admin/mijozlar" size="sm">
            Mijozlar va cheklar
          </Button>
        </div>
      </div>

      {/* 4 ta asosiy KPI */}
      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
        <KpiCard
          icon={Users}
          label="Bugungi tashrifchilar"
          value={metrics.todayVisitors}
          sub={`Shundan onlayn bron: ${metrics.todayOnlineVisitors} kishi`}
          tone="navy"
          to="/admin/bronlar"
        />
        <KpiCard
          icon={Gauge}
          label="Basseyn yuklamasi"
          value={`${metrics.currentLoadPercent}%`}
          sub={`${metrics.todaySlots.length} ta bugungi slot bo'yicha`}
          tone="ocean"
          to="/admin/bronlar"
        />
        <KpiCard
          icon={CalendarClock}
          label="Kutilayotgan bronlar"
          value={metrics.pendingBookings.length}
          sub={`A'zolik so'rovlari: ${metrics.pendingMemberships.length} ta`}
          tone="warning"
          to="/admin/bronlar?holat=pending"
        />
        <KpiCard
          icon={Banknote}
          label="Oylik tushum"
          value={`${formatPrice(metrics.monthlyRevenue)}`}
          sub={`so'm · A'zolik: ${formatPrice(metrics.membershipRevenue)}`}
          tone="success"
          to="/admin/mijozlar"
        />
      </div>

      {/* Haftalik yuklama va bugungi slotlar */}
      <div className="grid gap-4 lg:grid-cols-[1.15fr_1fr]">
        <Card padding="sm" className="sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold sm:text-lg">7 kunlik yuklama grafigi</h2>
              <p className="text-xs text-navy-500">Har bir kun bo&apos;yicha band qilingan joylar ulushi</p>
            </div>
            <Badge variant="ocean" size="sm">
              Jonli hisob
            </Badge>
          </div>
          <div className="mt-5 grid grid-cols-7 items-end gap-2 sm:gap-3" role="img" aria-label="7 kunlik basseyn yuklamasi">
            {metrics.weeklySeries.map((day, idx) => (
              <div key={day.date} className="flex flex-col items-center gap-1.5">
                <span className="font-mono text-[11px] font-bold tabular-nums text-navy-700">{day.percent}%</span>
                <div className="flex h-32 w-full items-end overflow-hidden rounded-lg bg-aqua-100 p-1">
                  <div
                    style={{ height: `${Math.max(day.percent, 6)}%` }}
                    className={cn(
                      'w-full rounded-md transition-[height] duration-500',
                      idx === 0 ? 'bg-ocean-600' : day.percent >= 80 ? 'bg-warning-600' : 'bg-ocean-300',
                    )}
                    title={`${day.date}: ${day.booked}/${day.capacity} joy`}
                  />
                </div>
                <span className={cn('text-[11px] font-semibold', idx === 0 ? 'text-ocean-700' : 'text-navy-500')}>
                  {idx === 0 ? 'Bugun' : day.shortDay}
                </span>
                <span className="font-mono text-[10px] text-navy-400">{shortDate(day.date)}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card padding="sm" className="sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold sm:text-lg">Bugungi vaqt slotlari</h2>
              <p className="text-xs text-navy-500">Real sig&apos;im va bo&apos;sh joylar</p>
            </div>
            <Link to="/admin/bronlar" className="text-xs font-bold text-ocean-700 hover:underline">
              Monitoring →
            </Link>
          </div>
          <ul className="mt-4 flex flex-col gap-2.5">
            {metrics.todaySlots.map((slot) => (
              <li key={slot.slotId} className="flex items-center gap-3 text-xs">
                <span className="w-20 shrink-0 font-mono font-semibold text-navy-700">{slot.start}</span>
                <div className="min-w-0 flex-1">
                  <div className="flex justify-between gap-2">
                    <span className="truncate font-semibold text-navy-900">{slot.title}</span>
                    <span className="shrink-0 font-mono tabular-nums text-navy-500">
                      {slot.booked}/{slot.total}
                    </span>
                  </div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-aqua-200">
                    <div
                      style={{ width: `${slot.percent}%` }}
                      className={cn(
                        'h-full rounded-full',
                        slot.state === 'full' ? 'bg-danger-600' : slot.state === 'low' ? 'bg-warning-600' : 'bg-ocean-600',
                      )}
                    />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Tasdiqlash kutilayotgan bronlar va a'zoliklar */}
      <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <Card padding="none" className="overflow-hidden">
          <div className="flex items-center justify-between border-b border-aqua-300 px-4 py-3 sm:px-6">
            <h2 className="text-base font-bold">Tasdiqlash kutilayotgan bronlar</h2>
            <Badge variant={metrics.pendingBookings.length > 0 ? 'warning' : 'success'} size="sm">
              {metrics.pendingBookings.length} ta
            </Badge>
          </div>

          {metrics.pendingBookings.length === 0 ? (
            <div className="p-6 text-center text-sm text-navy-500">
              Hozircha kutilayotgan yangi bronlar yo&apos;q.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead className="bg-aqua-100 text-[11px] font-bold uppercase tracking-wider text-navy-500">
                  <tr>
                    <th className="px-4 py-2.5">#</th>
                    <th className="px-4 py-2.5">Mijoz</th>
                    <th className="px-4 py-2.5">Mashg&apos;ulot</th>
                    <th className="px-4 py-2.5">Vaqt</th>
                    <th className="px-4 py-2.5 text-right">Amal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-aqua-200">
                  {metrics.pendingBookings.slice(0, 6).map((b) => (
                    <tr key={b.id} className="hover:bg-aqua-50">
                      <td className="px-4 py-2.5 font-mono font-bold text-navy-700">#{b.number}</td>
                      <td className="px-4 py-2.5">
                        <p className="font-semibold text-navy-900">{b.name}</p>
                        <p className="font-mono text-[11px] text-navy-500">{b.phone}</p>
                      </td>
                      <td className="px-4 py-2.5">
                        <p className="font-semibold">{b.title}</p>
                        <p className="text-[11px] text-navy-500">
                          {b.people} kishi · {PAYMENT_METHOD_LABELS[b.payment]}
                        </p>
                      </td>
                      <td className="whitespace-nowrap px-4 py-2.5 font-mono text-navy-700">
                        {shortDate(b.date)} · {b.start}
                      </td>
                      <td className="px-4 py-2.5 text-right">
                        <div className="inline-flex gap-1.5">
                          <Button
                            size="xs"
                            disabled={busyId === b.id}
                            onClick={() => handleQuickDecision(b.id, 'confirmed')}
                            leftIcon={<Check className="size-3.5" />}
                          >
                            Tasdiqlash
                          </Button>
                          <Button
                            size="xs"
                            variant="danger"
                            disabled={busyId === b.id}
                            onClick={() => handleQuickDecision(b.id, 'rejected')}
                            aria-label="Rad etish"
                          >
                            <X className="size-3.5" aria-hidden="true" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>

        <Card padding="none" className="overflow-hidden">
          <div className="flex items-center justify-between border-b border-aqua-300 px-4 py-3 sm:px-6">
            <h2 className="text-base font-bold">A&apos;zolik so&apos;rovlari</h2>
            <Link to="/admin/mijozlar" className="text-xs font-bold text-ocean-700 hover:underline">
              Barchasi →
            </Link>
          </div>
          {metrics.pendingMemberships.length === 0 ? (
            <div className="p-6">
              <EmptyState
                icon={Crown}
                title="Yangi so'rovlar yo'q"
                text="Mijozlar a'zolik so'rovi yuborganda shu yerda ko'rinadi."
              />
            </div>
          ) : (
            <ul className="divide-y divide-aqua-200">
              {metrics.pendingMemberships.slice(0, 5).map((m) => (
                <li key={m.id} className="flex items-center justify-between gap-3 px-4 py-3 text-xs sm:px-6">
                  <div className="min-w-0">
                    <p className="truncate font-bold text-navy-900">{m.name}</p>
                    <p className="text-navy-500">
                      {m.tariffName} ({m.billing === 'yearly' ? 'yillik' : 'oylik'}) · {formatPrice(m.amount)} so&apos;m
                    </p>
                  </div>
                  <Badge variant={BOOKING_STATUS_UI.pending.variant} size="sm">
                    Kutilmoqda
                  </Badge>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  )
}
