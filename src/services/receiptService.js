// To'lov cheklari (karta o'tkazmasi skrinshoti). Kalit: "booking:<id>" yoki "membership:<id>".
// .env da Supabase bo'lsa Storage ('receipts' bucket) ga ham yuklanadi, aks holda localStorage.

import { readImageAsDataURL } from '../utils/image'
import { isSupabaseConfigured, supabase } from './supabaseClient'

const RECEIPTS_KEY = 'aquapool_receipts'
const STORAGE_PREFIX = 'storage:'

export function loadReceipts() {
  try {
    const raw = localStorage.getItem(RECEIPTS_KEY)
    const parsed = raw ? JSON.parse(raw) : {}
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {}
  } catch {
    return {}
  }
}

export async function resolveReceiptUrl(ref) {
  if (!ref) return null
  if (!String(ref).startsWith(STORAGE_PREFIX)) return ref
  if (!isSupabaseConfigured || !supabase) return null
  const path = String(ref).slice(STORAGE_PREFIX.length)
  const { data, error } = await supabase.storage.from('receipts').createSignedUrl(path, 3600)
  if (error) return null
  return data?.signedUrl ?? null
}

async function uploadToSupabaseStorage(key, dataUrl) {
  if (!isSupabaseConfigured || !supabase || !dataUrl?.startsWith('data:')) return null
  const { data: authData } = await supabase.auth.getUser()
  const userId = authData?.user?.id
  if (!userId) {
    throw new Error('Chek yuklash uchun avval akkauntga kiring.')
  }
  const blob = await (await fetch(dataUrl)).blob()
  // Maxfiy bucket RLS qoidasi: birinchi papka auth.uid() bo'lishi shart
  const path = `${userId}/${key.replace(':', '-')}-${Date.now()}.jpg`
  const { error } = await supabase.storage.from('receipts').upload(path, blob, {
    contentType: 'image/jpeg',
    upsert: true,
  })
  if (error) {
    throw new Error("Chekni serverga yuklab bo'lmadi: " + error.message)
  }
  const ref = `${STORAGE_PREFIX}${path}`
  const [kind, idStr] = key.split(':')
  const id = Number(idStr)
  if (Number.isFinite(id)) {
    const table = kind === 'booking' ? 'bookings' : kind === 'membership' ? 'memberships' : null
    if (table) {
      const { error: dbErr } = await supabase.from(table).update({ receipt_url: ref }).eq('id', id)
      if (dbErr) throw new Error("Chek havolasini saqlab bo'lmadi.")
    }
  }
  return ref
}

export async function saveReceiptData(key, dataUrl, name = 'chek.jpg') {
  const storageRef = await uploadToSupabaseStorage(key, dataUrl)
  const receipts = loadReceipts()
  receipts[key] = { dataUrl, name, uploadedAt: new Date().toISOString(), storageRef }
  try {
    localStorage.setItem(RECEIPTS_KEY, JSON.stringify(receipts))
  } catch {
    if (!storageRef) {
      throw new Error("Chekni saqlab bo'lmadi: brauzer xotirasi to'lgan. Kichikroq rasm tanlang.")
    }
  }
  return receipts[key]
}

// Faylni kichraytirib saqlaydi
export async function uploadReceipt(key, file) {
  const dataUrl = await readImageAsDataURL(file, { maxSize: 1000, quality: 0.72 })
  return saveReceiptData(key, dataUrl, file.name)
}

export function removeReceipt(key) {
  const receipts = loadReceipts()
  delete receipts[key]
  try {
    localStorage.setItem(RECEIPTS_KEY, JSON.stringify(receipts))
  } catch {
    // e'tiborsiz qoldiriladi
  }
}
