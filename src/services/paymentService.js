// To'lovlar tarixi: alohida jadval yo'q, bronlar va a'zoliklardan hosil qilinadi.
// Admin to'lovni tasdiqlaganda (keyingi bosqich) booking.paid = true bo'ladi.

import { getAllScheduleServices } from './catalogService'
import { membershipState } from './membershipService'

// statusKey: paid (to'langan) | review (chek tekshirilmoqda) | need-receipt (chek yuklash kerak) | onsite (joyida to'lanadi)
function statusFor({ paid, method, hasReceipt }) {
  if (paid) return 'paid'
  if (method === 'receipt') return hasReceipt ? 'review' : 'need-receipt'
  return 'onsite'
}

export function buildPaymentItems(bookings, memberships, receipts, today) {
  const items = []
  const allServices = getAllScheduleServices()

  bookings
    .filter((booking) => booking.status === 'pending' || booking.status === 'confirmed')
    .forEach((booking) => {
      const service = allServices.find((item) => item.id === booking.serviceId)
      const isFree = service?.price === 0
      const key = `booking:${booking.id}`
      const receipt = receipts[key] ?? (booking.receiptUrl ? { dataUrl: booking.receiptUrl, name: 'Yuklangan chek' } : null)
      items.push({
        key,
        kind: 'booking',
        title: booking.title,
        createdAt: booking.createdAt,
        amount: service ? service.price * booking.people : null,
        amountSuffix: isFree ? '' : (service?.priceNote ?? "so'm"),
        method: booking.payment,
        receipt,
        statusKey: statusFor({
          paid: booking.paid === true || isFree,
          method: booking.payment,
          hasReceipt: Boolean(receipt),
        }),
      })
    })

  memberships
    .filter((membership) => membership.status !== 'rejected')
    .forEach((membership) => {
      const key = `membership:${membership.id}`
      const state = membershipState(membership, today)
      const receipt = receipts[key] ?? (membership.receiptUrl ? { dataUrl: membership.receiptUrl, name: 'Yuklangan chek' } : null)
      items.push({
        key,
        kind: 'membership',
        title: `${membership.tariffName} a'zoligi (${membership.billing === 'yearly' ? 'yillik' : 'oylik'})`,
        createdAt: membership.createdAt,
        amount: membership.amount,
        amountSuffix: "so'm",
        method: membership.method,
        receipt,
        statusKey: statusFor({
          paid: state === 'active' || state === 'expired',
          method: membership.method,
          hasReceipt: Boolean(receipt),
        }),
      })
    })

  return items.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
}
