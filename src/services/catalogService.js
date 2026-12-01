// Tizim katalogi (xizmatlar, murabbiylar, jadval slotlari, ish vaqti).
// Standart qiymatlar src/data/* dan olinadi; Admin panel (/admin/sozlamalar) orqali tahrir qilinganlari
// localStorage da saqlanadi. 6-bosqichda Supabase jadvallariga o'tkaziladi.

import { initialCoaches } from '../data/initialCoaches'
import { scheduleTemplates } from '../data/initialSchedule'
import { diagnosticService, initialServices } from '../data/initialServices'
import { siteInfo } from '../data/siteInfo'
import { isSupabaseConfigured, supabase } from './supabaseClient'

const KEYS = {
  services: 'aquapool_catalog_services',
  coaches: 'aquapool_catalog_coaches',
  schedule: 'aquapool_catalog_schedule',
  settings: 'aquapool_catalog_settings',
}

function readList(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : fallback
  } catch {
    return fallback
  }
}

function writeValue(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    throw new Error("O'zgarishlarni saqlab bo'lmadi: brauzer xotirasi bloklangan.")
  }
}

function pushRemoteOverride(overrideKey, value) {
  if (!isSupabaseConfigured || !supabase) return
  supabase
    .from('catalog_overrides')
    .upsert({ key: overrideKey, value, updated_at: new Date().toISOString() })
    .then(() => {})
    .catch(() => {})
}

export async function syncCatalogFromSupabase() {
  if (!isSupabaseConfigured || !supabase) return
  const { data, error } = await supabase.from('catalog_overrides').select('key, value')
  if (error || !Array.isArray(data)) return
  data.forEach(({ key, value }) => {
    if (KEYS[key]) {
      try {
        localStorage.setItem(KEYS[key], JSON.stringify(value))
      } catch {
        // e'tiborsiz
      }
    }
  })
}

export function getServices() {
  return readList(KEYS.services, initialServices)
}

export function getAllScheduleServices() {
  const services = getServices()
  return services.some((s) => s.id === diagnosticService.id) ? services : [...services, diagnosticService]
}

export function saveServices(list) {
  writeValue(KEYS.services, list)
  pushRemoteOverride('services', list)
  return list
}

export function getCoaches() {
  return readList(KEYS.coaches, initialCoaches)
}

export function saveCoaches(list) {
  writeValue(KEYS.coaches, list)
  pushRemoteOverride('coaches', list)
  return list
}

export function getScheduleTemplates() {
  return readList(KEYS.schedule, scheduleTemplates)
}

export function saveScheduleTemplates(list) {
  writeValue(KEYS.schedule, list)
  pushRemoteOverride('schedule', list)
  return list
}

export function getCenterSettings() {
  try {
    const raw = localStorage.getItem(KEYS.settings)
    const parsed = raw ? JSON.parse(raw) : {}
    return {
      workHours: parsed?.workHours || siteInfo.workHours,
      phone: parsed?.phone || siteInfo.phone,
      address: parsed?.address || siteInfo.address,
    }
  } catch {
    return { workHours: siteInfo.workHours, phone: siteInfo.phone, address: siteInfo.address }
  }
}

export function saveCenterSettings(next) {
  const merged = { ...getCenterSettings(), ...next }
  writeValue(KEYS.settings, merged)
  pushRemoteOverride('settings', merged)
  return merged
}

export function resetCatalogDefaults() {
  try {
    Object.values(KEYS).forEach((key) => localStorage.removeItem(key))
  } catch {
    // e'tiborsiz qoldiriladi
  }
  if (isSupabaseConfigured && supabase) {
    supabase.from('catalog_overrides').delete().in('key', Object.keys(KEYS)).then(() => {}).catch(() => {})
  }
}
