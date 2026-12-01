// Admin panel hisob-kitoblari: statistika, 7 kunlik grafik ma'lumotlari va mijozlar kesimi.

import { ACTIVE_STATUSES } from '../utils/capacity'
import { weekdayName } from '../utils/dates'
import { getAllScheduleServices } from './catalogService'
import { membershipState } from './membershipService'
import { buildPaymentItems } from './paymentService'
import { getScheduleDates, getSlotsForDate, todayISO } from './scheduleService'

const digitsOnly = (value) => String(value ?? '').replace(/\D/g, '')

export function computeDashboardMetrics(bookings, memberships, now = new Date()) {
  const today = todayISO()
  const services = getAllScheduleServices()
  const serviceMap = new Map(services.map((s) => [s.id, s]))

  const todaySlots = getSlotsForDate(today, bookings, now)
  const totalCapacity = todaySlots.reduce((sum, slot) => sum + slot.total, 0)
  const totalBooked = todaySlots.reduce((sum, slot) => sum + slot.booked, 0)
  const currentLoadPercent = totalCapacity > 0 ? Math.min(Math.round((totalBooked / totalCapacity) * 100), 100) : 0

  const todayOnlineVisitors = bookings
    .filter((b) => b.date === today && ACTIVE_STATUSES.includes(b.status))
    .reduce((sum, b) => sum + b.people, 0)

  const pendingBookings = bookings
    .filter((b) => b.status === 'pending')
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))

  const pendingMemberships = memberships
    .filter((m) => m.status === 'pending')
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))

  const monthPrefix = today.slice(0, 7) // YYYY-MM
  const bookingRevenue = bookings
    .filter((b) => (b.date?.startsWith(monthPrefix) || b.createdAt?.startsWith(monthPrefix)) && (b.paid === true || b.status === 'confirmed'))
    .reduce((sum, b) => {
      const service = serviceMap.get(b.serviceId)
      return sum + (service ? service.price * b.people : 0)
    }, 0)

  const membershipRevenue = memberships
    .filter((m) => m.status === 'active' && (m.startDate?.startsWith(monthPrefix) || m.createdAt?.startsWith(monthPrefix)))
    .reduce((sum, m) => sum + (Number(m.amount) || 0), 0)

  const weeklySeries = getScheduleDates().map((date) => {
    const slots = getSlotsForDate(date, bookings, now)
    const cap = slots.reduce((s, x) => s + x.total, 0)
    const booked = slots.reduce((s, x) => s + x.booked, 0)
    const onlineCount = bookings.filter((b) => b.date === date && ACTIVE_STATUSES.includes(b.status)).reduce((s, b) => s + b.people, 0)
    return {
      date,
      shortDay: weekdayName(date).slice(0, 4),
      booked,
      capacity: cap,
      percent: cap > 0 ? Math.min(Math.round((booked / cap) * 100), 100) : 0,
      onlineCount,
    }
  })

  return {
    today,
    todaySlots,
    todayVisitors: totalBooked,
    todayOnlineVisitors,
    currentLoadPercent,
    pendingBookings,
    pendingMemberships,
    monthlyRevenue: bookingRevenue + membershipRevenue,
    bookingRevenue,
    membershipRevenue,
    weeklySeries,
  }
}

export function buildClientSummaries(bookings, memberships, receipts, today = todayISO()) {
  const byPhone = new Map()

  function ensureClient(phone, name, timestamp) {
    const key = digitsOnly(phone)
    if (!key) return null
    if (!byPhone.has(key)) {
      byPhone.set(key, {
        key,
        phone,
        name: name || 'Mijoz',
        lastActivity: timestamp || '',
        bookings: [],
        memberships: [],
      })
    }
    const client = byPhone.get(key)
    if (timestamp && (!client.lastActivity || timestamp > client.lastActivity)) {
      client.lastActivity = timestamp
      if (name) client.name = name
      if (phone) client.phone = phone
    }
    return client
  }

  bookings.forEach((b) => {
    const client = ensureClient(b.phone, b.name, b.createdAt)
    if (client) client.bookings.push(b)
  })

  memberships.forEach((m) => {
    const client = ensureClient(m.phone, m.name, m.createdAt)
    if (client) client.memberships.push(m)
  })

  return Array.from(byPhone.values())
    .map((client) => {
      const sortedMemberships = [...client.memberships].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      const currentMembership =
        sortedMemberships.find((m) => ['active', 'pending'].includes(membershipState(m, today))) ?? sortedMemberships[0] ?? null
      const currentMembershipState = currentMembership ? membershipState(currentMembership, today) : null
      const payments = buildPaymentItems(client.bookings, client.memberships, receipts, today)
      const reviewCount = payments.filter((p) => p.statusKey === 'review').length

      return {
        ...client,
        bookingsCount: client.bookings.length,
        confirmedCount: client.bookings.filter((b) => b.status === 'confirmed').length,
        currentMembership,
        currentMembershipState,
        payments,
        reviewCount,
      }
    })
    .sort((a, b) => new Date(b.lastActivity || 0) - new Date(a.lastActivity || 0))
}
