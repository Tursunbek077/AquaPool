// Jadvalni sana bo'yicha slotlarga aylantiradi va har bir slot uchun bo'sh joylarni hisoblaydi.
// 6-bosqichda shu fayl Supabase so'roviga o'tadi; sahifalar faqat shu funksiyalarni chaqiradi.

import { SCHEDULE_DAYS, TIME_BANDS } from '../data/initialSchedule'
import { getAllScheduleServices, getCoaches, getScheduleTemplates } from './catalogService'
import { isSupabaseConfigured, supabase } from './supabaseClient'
import { calcCapacity, countActivePeople } from '../utils/capacity'
import { addDays, daysBetween, isValidISODate, timeToMinutes, toDateTime, toISODate } from '../utils/dates'

const SLOT_SEPARATOR = '@'
let remoteOccupancy = null

export async function syncSlotOccupancyFromSupabase() {
  if (!isSupabaseConfigured || !supabase) return null
  const { data, error } = await supabase.rpc('get_slot_occupancy')
  if (error || !Array.isArray(data)) return remoteOccupancy ?? {}
  const map = {}
  data.forEach((row) => {
    if (row?.slot_id) map[row.slot_id] = Number(row.booked) || 0
  })
  remoteOccupancy = map
  return map
}

export function makeSlotId(templateId, date) {
  return `${templateId}${SLOT_SEPARATOR}${date}`
}

export function parseSlotId(slotId) {
  const [templateId, date] = String(slotId).split(SLOT_SEPARATOR)
  return { templateId, date }
}

export function todayISO() {
  return toISODate(new Date())
}

// Bugundan boshlab ochiq kunlar ro'yxati
export function getScheduleDates() {
  const today = todayISO()
  return Array.from({ length: SCHEDULE_DAYS }, (_, index) => addDays(today, index))
}

export function isDateInSchedule(date) {
  if (!isValidISODate(date)) return false
  const diff = daysBetween(todayISO(), date)
  return diff >= 0 && diff < SCHEDULE_DAYS
}

function hashString(text) {
  return [...text].reduce((sum, char) => sum + char.charCodeAt(0), 0)
}

// Boshqa mijozlar band qilgan joylar. Bugun Figma'dagi qiymatlar, boshqa kunlarda biroz o'zgaradi.
function baseBookedFor(template, date) {
  if (template.alwaysFull) return template.capacity
  const offset = daysBetween(todayISO(), date)
  if (offset === 0) return template.baseBooked
  const adjust = ((offset * 3 + hashString(template.id)) % 5) - 2
  return Math.min(Math.max(template.baseBooked + adjust, 0), template.capacity - 1)
}

function buildSlot(template, date, bookings, now, coaches, services, occupancyMap = null) {
  const slotId = makeSlotId(template.id, date)
  const baseBooked = baseBookedFor(template, date)
  const activeMap = occupancyMap ?? (isSupabaseConfigured ? remoteOccupancy : null)
  const activeBooked = activeMap ? (activeMap[slotId] ?? 0) : countActivePeople(bookings, slotId)
  const booked = baseBooked + activeBooked
  const startsAt = toDateTime(date, template.start)

  return {
    slotId,
    templateId: template.id,
    date,
    start: template.start,
    end: template.end,
    startMinutes: timeToMinutes(template.start),
    startsAt: startsAt.toISOString(),
    title: template.title,
    description: template.description,
    lane: template.lane,
    gender: template.gender,
    baseBooked,
    coach: coaches.find((coach) => coach.id === template.coachId) ?? null,
    service: services.find((service) => service.id === template.serviceId) ?? null,
    isPast: startsAt.getTime() <= now.getTime(),
    ...calcCapacity(template.capacity, booked),
  }
}

export function getSlotsForDate(date, bookings, now = new Date(), occupancyMap = null) {
  const coaches = getCoaches()
  const services = getAllScheduleServices()
  return getScheduleTemplates()
    .map((template) => buildSlot(template, date, bookings, now, coaches, services, occupancyMap))
    .sort((a, b) => a.startMinutes - b.startMinutes)
}

// slotId bo'yicha bitta slot. Jadvalda yo'q yoki sanasi noto'g'ri bo'lsa null.
export function getSlotById(slotId, bookings, now = new Date(), occupancyMap = null) {
  const { templateId, date } = parseSlotId(slotId)
  const template = getScheduleTemplates().find((item) => item.id === templateId)
  if (!template || !isDateInSchedule(date)) return null
  return buildSlot(template, date, bookings, now, getCoaches(), getAllScheduleServices(), occupancyMap)
}

export function inTimeBand(slot, bandValue) {
  const band = TIME_BANDS.find((item) => item.value === bandValue)
  if (!band) return true
  return slot.startMinutes >= band.from && slot.startMinutes < band.to
}

// Jadvaldagi xizmat turlari (filtr uchun)
export function getScheduleServices() {
  const ids = new Set(getScheduleTemplates().map((template) => template.serviceId))
  return getAllScheduleServices().filter((service) => ids.has(service.id))
}
