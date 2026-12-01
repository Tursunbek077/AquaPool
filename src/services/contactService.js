// Aloqa formalari va "qo'ng'iroq qilib bering" so'rovlari.
// .env da Supabase bo'lsa PostgreSQL ga yozadi, aks holda localStorage da saqlaydi.

import { isSupabaseConfigured, supabase } from './supabaseClient'

const STORAGE_KEY = 'aquapool_requests'

function readAll() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function writeAll(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch {
    // Xotira to'la yoki bloklangan bo'lsa ham sayt ishlashda davom etadi
  }
}

async function save(kind, payload) {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('contact_requests')
      .insert({
        kind,
        name: payload.name ?? null,
        phone: payload.phone ?? null,
        email: payload.email ?? null,
        message: payload.message ?? null,
      })
      .select('*')
      .single()
    if (!error && data) {
      const record = { ...payload, id: data.id, kind, createdAt: data.created_at }
      writeAll([record, ...readAll()])
      return record
    }
  }

  const items = readAll()
  const record = { id: Date.now(), kind, createdAt: new Date().toISOString(), ...payload }
  writeAll([record, ...items])
  await new Promise((resolve) => setTimeout(resolve, 400))
  return record
}

export async function syncContactRequestsFromSupabase() {
  if (!isSupabaseConfigured || !supabase) return readAll()
  const { data, error } = await supabase
    .from('contact_requests')
    .select('*')
    .order('created_at', { ascending: false })
  if (error || !Array.isArray(data)) return readAll()
  const mapped = data.map((row) => ({
    id: row.id,
    kind: row.kind,
    name: row.name,
    phone: row.phone,
    email: row.email,
    message: row.message,
    createdAt: row.created_at,
  }))
  writeAll(mapped)
  return mapped
}

// kind: 'callback' (telefon qoldirish) yoki 'message' (aloqa formasi)
export function sendCallbackRequest({ phone, source }) {
  return save('callback', { phone, source })
}

export function sendContactMessage({ name, phone, message }) {
  return save('message', { name, phone, message })
}

export function subscribeNewsletter(email) {
  return save('newsletter', { email: String(email).trim().toLowerCase() })
}

export function loadContactRequests() {
  return readAll()
}
