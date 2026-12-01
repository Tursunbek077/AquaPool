// Bronlar bilan ishlash: yaratish, bekor qilish, holatni o'zgartirish.
// Hozircha brauzer xotirasida (localStorage); 6-bosqichda Supabase'ga o'tkaziladi.
// Sig'im tekshiruvi har doim SAQLASH paytida qayta bajariladi (overbooking'dan himoya).

import { FREE_CANCEL_HOURS, MAX_PEOPLE_PER_BOOKING } from '../data/initialSchedule'
import { getSlotById, syncSlotOccupancyFromSupabase } from './scheduleService'
import { isSupabaseConfigured, supabase } from './supabaseClient'
import { notifyAdminNewBooking } from './telegramService'
import { isFilled, isValidUzPhone } from '../utils/validators'

const BOOKINGS_KEY = 'aquapool_bookings'
const SEQUENCE_KEY = 'aquapool_booking_seq'
const FIRST_BOOKING_NUMBER = 1001

export const BOOKING_STATUSES = ['pending', 'confirmed', 'cancelled', 'rejected']
export const PAYMENT_METHODS = ['onsite', 'receipt']

export class BookingError extends Error {
  constructor(code, message) {
    super(message)
    this.name = 'BookingError'
    this.code = code
  }
}

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

export function loadBookings() {
  const items = readJSON(BOOKINGS_KEY, [])
  return Array.isArray(items) ? items : []
}

function saveBookings(items) {
  if (!writeJSON(BOOKINGS_KEY, items)) {
    throw new BookingError('STORAGE', "Bronni saqlab bo'lmadi. Brauzer xotirasi bloklangan bo'lishi mumkin.")
  }
}

function nextBookingNumber() {
  const current = Number(readJSON(SEQUENCE_KEY, FIRST_BOOKING_NUMBER - 1))
  const next = (Number.isFinite(current) ? current : FIRST_BOOKING_NUMBER - 1) + 1
  writeJSON(SEQUENCE_KEY, next)
  return next
}

// 6 xonali tasdiq kodi (100000-999999), mavjud bronlar orasida takrorlanmaydi
function generateCode(existingCodes) {
  for (let attempt = 0; attempt < 50; attempt += 1) {
    const buffer = new Uint32Array(1)
    crypto.getRandomValues(buffer)
    const code = String(100000 + (buffer[0] % 900000))
    if (!existingCodes.has(code)) return code
  }
  throw new BookingError('CODE', "Tasdiq kodini yaratib bo'lmadi, qayta urinib ko'ring.")
}

const digitsOnly = (value) => String(value).replace(/\D/g, '')

// Toza mantiq: bronlar ro'yxati va kiruvchi ma'lumot bo'yicha yangi bronni tayyorlaydi.
// Xato bo'lsa BookingError tashlaydi. Saqlash va raqam berish tashqarida.
export function validateNewBooking(input, bookings, now = new Date()) {
  const name = String(input.name ?? '').trim()
  const people = Number(input.people)

  if (!isFilled(name, 2)) throw new BookingError('NAME', 'Ismingizni kiriting')
  if (!isValidUzPhone(input.phone ?? '')) throw new BookingError('PHONE', "Telefon raqamni to'liq kiriting")
  if (!Number.isInteger(people) || people < 1 || people > MAX_PEOPLE_PER_BOOKING) {
    throw new BookingError('PEOPLE', `Kishilar soni 1 dan ${MAX_PEOPLE_PER_BOOKING} gacha bo'lishi kerak`)
  }
  if (!PAYMENT_METHODS.includes(input.payment)) throw new BookingError('PAYMENT', "To'lov usulini tanlang")

  const slot = getSlotById(input.slotId, bookings, now)
  if (!slot) throw new BookingError('SLOT', "Bunday mashg'ulot topilmadi")
  if (slot.isPast) throw new BookingError('PAST', "Bu mashg'ulot vaqti allaqachon o'tib ketgan")
  if (slot.spotsLeft <= 0) throw new BookingError('FULL', "Bu mashg'ulotda bo'sh joy qolmadi")
  if (people > slot.spotsLeft) {
    throw new BookingError('FULL', `Faqat ${slot.spotsLeft} ta bo'sh joy qoldi. Kishilar sonini kamaytiring.`)
  }

  const phoneDigits = digitsOnly(input.phone)
  const duplicate = bookings.some(
    (booking) =>
      booking.slotId === slot.slotId &&
      digitsOnly(booking.phone) === phoneDigits &&
      (booking.status === 'pending' || booking.status === 'confirmed'),
  )
  if (duplicate) {
    throw new BookingError('DUPLICATE', "Siz bu mashg'ulotga allaqachon bron qilgansiz")
  }

  return { slot, name, people }
}

export function buildBooking({ slot, name, people }, input, number, code, now = new Date()) {
  return {
    id: number,
    number,
    code,
    slotId: slot.slotId,
    date: slot.date,
    start: slot.start,
    end: slot.end,
    startsAt: slot.startsAt,
    title: slot.title,
    serviceId: slot.service?.id ?? null,
    coachId: slot.coach?.id ?? null,
    people,
    name,
    phone: input.phone,
    comment: String(input.comment ?? '').trim(),
    payment: input.payment,
    status: 'pending',
    createdAt: now.toISOString(),
  }
}

function mapRowToBooking(row) {
  return {
    id: row.id,
    number: row.number,
    code: row.code,
    slotId: row.slot_id,
    date: row.date,
    start: row.start_time,
    end: row.end_time,
    startsAt: row.starts_at,
    title: row.title,
    serviceId: row.service_id,
    coachId: row.coach_id,
    people: row.people,
    name: row.name,
    phone: row.phone,
    comment: row.comment ?? '',
    payment: row.payment,
    paid: Boolean(row.paid),
    status: row.status,
    receiptUrl: row.receipt_url ?? null,
    createdAt: row.created_at,
  }
}

export async function syncBookingsFromSupabase() {
  if (!isSupabaseConfigured || !supabase) return loadBookings()
  const { data, error } = await supabase.from('bookings').select('*').order('created_at', { ascending: false })
  if (error || !Array.isArray(data)) return loadBookings()
  const mapped = data.map(mapRowToBooking)
  writeJSON(BOOKINGS_KEY, mapped)
  return mapped
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

function formatRpcBookingError(error) {
  const msg = String(error?.message || "Bron qilib bo'lmadi")
  const match = msg.match(/^(PEOPLE|PAYMENT|PAST|DUPLICATE|FULL):\s*(.+)$/)
  if (match) return new BookingError(match[1], match[2])
  return new BookingError('STORAGE', msg)
}

export async function createBooking(input) {
  const [bookings] = isSupabaseConfigured
    ? await Promise.all([syncBookingsFromSupabase(), syncSlotOccupancyFromSupabase()])
    : [loadBookings()]
  const checked = validateNewBooking(input, bookings)
  const code = generateCode(new Set(bookings.map((booking) => booking.code)))

  if (isSupabaseConfigured && supabase) {
    const { slot, name, people } = checked
    const { data, error } = await supabase.rpc('create_booking_safe', {
      p_code: code,
      p_slot_id: slot.slotId,
      p_date: slot.date,
      p_start_time: slot.start,
      p_end_time: slot.end,
      p_starts_at: slot.startsAt,
      p_title: slot.title,
      p_service_id: slot.service?.id ?? null,
      p_coach_id: slot.coach?.id ?? null,
      p_people: people,
      p_name: name,
      p_phone: input.phone,
      p_comment: String(input.comment ?? '').trim(),
      p_payment: input.payment,
      p_max_capacity: slot.capacity,
      p_base_booked: slot.baseBooked ?? 0,
    })
    if (error) throw formatRpcBookingError(error)
    const row = Array.isArray(data) ? data[0] : data
    const booking = mapRowToBooking(row)
    saveBookings([booking, ...bookings])
    syncSlotOccupancyFromSupabase().catch(() => {})
    notifyAdminNewBooking(booking).catch(() => {})
    return booking
  }

  const booking = buildBooking(checked, input, nextBookingNumber(), code)
  saveBookings([booking, ...bookings])
  await wait(350)
  return booking
}

// Mashg'ulot boshlanishiga FREE_CANCEL_HOURS soat qolgunga qadar bekor qilish mumkin
export function canCancel(booking, now = new Date()) {
  if (booking.status !== 'pending' && booking.status !== 'confirmed') return false
  const msLeft = new Date(booking.startsAt).getTime() - now.getTime()
  return msLeft >= FREE_CANCEL_HOURS * 3600 * 1000
}

export async function cancelBooking(id, now = new Date()) {
  const bookings = loadBookings()
  const booking = bookings.find((item) => item.id === id)
  if (!booking) throw new BookingError('NOT_FOUND', 'Bron topilmadi')
  if (!canCancel(booking, now)) {
    throw new BookingError('LATE', `Bronni mashg'ulotga ${FREE_CANCEL_HOURS} soat qolgunga qadar bekor qilish mumkin`)
  }
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('bookings').update({ status: 'cancelled' }).eq('id', id)
    if (error) throw new BookingError('STORAGE', error.message)
  }
  saveBookings(bookings.map((item) => (item.id === id ? { ...item, status: 'cancelled' } : item)))
  if (!isSupabaseConfigured) await wait(200)
}

// Mijozning bronlari: telefon raqami bo'yicha (raqam formati farqi e'tiborga olinmaydi)
export function bookingsOfPhone(bookings, phone) {
  const digits = digitsOnly(phone)
  if (!digits) return []
  return bookings.filter((booking) => digitsOnly(booking.phone) === digits)
}

// Kelgusi (faol va hali boshlanmagan) va tarix (o'tgan, bekor qilingan, rad etilgan) bronlar
export function splitBookings(bookings, now = new Date()) {
  const upcoming = []
  const history = []
  bookings.forEach((booking) => {
    const active = booking.status === 'pending' || booking.status === 'confirmed'
    const notStarted = new Date(booking.startsAt).getTime() > now.getTime()
    if (active && notStarted) upcoming.push(booking)
    else history.push(booking)
  })
  upcoming.sort((a, b) => new Date(a.startsAt) - new Date(b.startsAt))
  history.sort((a, b) => new Date(b.startsAt) - new Date(a.startsAt))
  return { upcoming, history }
}

// Admin: tasdiqlash / rad etish (admin panel va Telegram tugmalari uchun)
export async function setBookingStatus(id, status) {
  if (!BOOKING_STATUSES.includes(status)) throw new BookingError('STATUS', "Noto'g'ri holat")
  const bookings = loadBookings()
  if (!bookings.some((item) => item.id === id)) throw new BookingError('NOT_FOUND', 'Bron topilmadi')
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('bookings').update({ status }).eq('id', id)
    if (error) throw new BookingError('STORAGE', error.message)
  }
  saveBookings(bookings.map((item) => (item.id === id ? { ...item, status } : item)))
  if (!isSupabaseConfigured) await wait(150)
}

// Admin: to'lov holatini belgilash (paid = true/false)
export async function setBookingPaid(id, paid) {
  const bookings = loadBookings()
  if (!bookings.some((item) => item.id === id)) throw new BookingError('NOT_FOUND', 'Bron topilmadi')
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('bookings').update({ paid: Boolean(paid) }).eq('id', id)
    if (error) throw new BookingError('STORAGE', error.message)
  }
  saveBookings(bookings.map((item) => (item.id === id ? { ...item, paid: Boolean(paid) } : item)))
  if (!isSupabaseConfigured) await wait(120)
}

// Admin: bronni boshqa vaqt slotiga ko'chirish (overbooking tekshiruvi bilan)
export async function rescheduleBooking(id, nextSlotId, now = new Date()) {
  const bookings = isSupabaseConfigured ? await syncBookingsFromSupabase() : loadBookings()
  const target = bookings.find((item) => item.id === id)
  if (!target) throw new BookingError('NOT_FOUND', 'Bron topilmadi')
  if (target.slotId === nextSlotId) return target

  // Joriy bronni hisobdan chiqarib yangi slotdagi sig'imni tekshiramiz
  const others = bookings.filter((item) => item.id !== id)
  const slot = getSlotById(nextSlotId, others, now)
  if (!slot) throw new BookingError('SLOT', "Bunday mashg'ulot topilmadi")
  if (slot.isPast) throw new BookingError('PAST', "Tanlangan mashg'ulot vaqti o'tib ketgan")
  if (target.people > slot.spotsLeft) {
    throw new BookingError('FULL', `Yangi vaqtda faqat ${slot.spotsLeft} ta bo'sh joy bor (${target.people} kishi sig'maydi)`)
  }

  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase
      .from('bookings')
      .update({
        slot_id: slot.slotId,
        date: slot.date,
        start_time: slot.start,
        end_time: slot.end,
        starts_at: slot.startsAt,
        title: slot.title,
        service_id: slot.service?.id ?? null,
        coach_id: slot.coach?.id ?? null,
      })
      .eq('id', id)
    if (error) throw new BookingError('STORAGE', error.message)
  }

  const updated = {
    ...target,
    slotId: slot.slotId,
    date: slot.date,
    start: slot.start,
    end: slot.end,
    startsAt: slot.startsAt,
    title: slot.title,
    serviceId: slot.service?.id ?? null,
    coachId: slot.coach?.id ?? null,
  }
  saveBookings(bookings.map((item) => (item.id === id ? updated : item)))
  if (!isSupabaseConfigured) await wait(150)
  return updated
}
