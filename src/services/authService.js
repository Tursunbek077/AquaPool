// Autentifikatsiya servisi: .env da Supabase kalitlari bo'lsa real Supabase Auth ishlaydi,
// aks holda lokal rejimda (localStorage + SHA-256) ishlaydi.

import { isSupabaseConfigured, supabase } from './supabaseClient'

const USERS_KEY = 'aquapool_auth_users'
const SESSION_KEY = 'aquapool_auth_session'
const MIN_PASSWORD_LENGTH = 8

const ADMIN_EMAILS = new Set(
  String(import.meta.env.VITE_ADMIN_EMAILS ?? import.meta.env.VITE_ADMIN_EMAIL ?? '')
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean),
)

// Produktsiyada (Supabase ulangan holda) admin huquqi faqat bazadagi profiles.role orqali belgilanadi
const ALLOW_CLIENT_ENV_ADMIN = !import.meta.env.PROD || !isSupabaseConfigured

async function hashPassword(password) {
  const bytes = new TextEncoder().encode(`aquapool:${password}`)
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('')
}

function readLocalUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function writeLocalUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

function sanitizeUser(u) {
  if (!u) return null
  const email = String(u.email ?? '').trim().toLowerCase()
  const isEnvAdmin = Boolean(ALLOW_CLIENT_ENV_ADMIN && email && ADMIN_EMAILS.has(email))
  return {
    id: u.id,
    email: u.email ?? '',
    name: u.name ?? u.full_name ?? '',
    phone: u.phone ?? '',
    role: u.role === 'admin' || isEnvAdmin ? 'admin' : 'customer',
    avatar: u.avatar ?? u.avatar_url ?? '',
  }
}

async function loadSupabaseProfile(authUser) {
  if (!authUser || !supabase) return null
  const { data } = await supabase
    .from('profiles')
    .select('id, full_name, phone, email, role, avatar_url')
    .eq('id', authUser.id)
    .maybeSingle()

  return sanitizeUser({
    id: authUser.id,
    email: authUser.email,
    full_name: data?.full_name || authUser.user_metadata?.full_name || '',
    phone: data?.phone || authUser.user_metadata?.phone || '',
    role: data?.role || 'customer',
    avatar_url: data?.avatar_url || '',
  })
}

export async function getSessionUser() {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.auth.getSession()
    if (error || !data?.session?.user) return null
    return loadSupabaseProfile(data.session.user)
  }

  try {
    const raw = localStorage.getItem(SESSION_KEY)
    const session = raw ? JSON.parse(raw) : null
    if (!session?.id) return null
    const users = readLocalUsers()
    const found = users.find((u) => u.id === session.id)
    return sanitizeUser(found)
  } catch {
    return null
  }
}

function toLoginEmail(identifier) {
  const raw = String(identifier ?? '').trim()
  if (!raw) return ''
  if (raw.includes('@')) return raw.toLowerCase()
  const digits = raw.replace(/\D/g, '')
  if (digits.length >= 9) return `u${digits}@aquapool.uz`
  return ''
}

function formatAuthError(error) {
  const msg = String(error?.message ?? '')
  if (/invalid login credentials/i.test(msg)) return "Telefon raqam (yoki email) yoki parol noto'g'ri"
  if (/user already registered|already been registered/i.test(msg)) {
    return "Bu telefon raqam allaqachon ro'yxatdan o'tgan"
  }
  if (/email not confirmed/i.test(msg)) {
    return "Akkaunt tasdiqlanmagan: Supabase'da Confirm email ni o'chiring"
  }
  if (/rate limit/i.test(msg)) return "Juda ko'p urinish. Birozdan keyin qayta urinib ko'ring."
  return msg || "Autentifikatsiyada xatolik yuz berdi"
}

export async function signInWithEmail({ identifier, email, password }) {
  const normalized = toLoginEmail(identifier ?? email)
  if (!normalized || !password) throw new Error('Telefon raqam (yoki email) va parolni kiriting')

  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.auth.signInWithPassword({ email: normalized, password })
    if (error) throw new Error(formatAuthError(error))
    return loadSupabaseProfile(data.user)
  }

  const users = readLocalUsers()
  const hash = await hashPassword(password)
  const found = users.find((u) => u.email === normalized && u.passwordHash === hash)
  if (!found) throw new Error("Telefon raqam (yoki email) yoki parol noto'g'ri")
  localStorage.setItem(SESSION_KEY, JSON.stringify({ id: found.id }))
  return sanitizeUser(found)
}

export async function registerWithEmail({ name, phone, email, password }) {
  const normalized = toLoginEmail(email || phone)
  const cleanName = String(name ?? '').trim()
  if (cleanName.length < 2) throw new Error('Ismingizni kiriting')
  if (!normalized) throw new Error("Telefon raqamni to'liq kiriting")
  if (String(password ?? '').length < MIN_PASSWORD_LENGTH) {
    throw new Error(`Parol kamida ${MIN_PASSWORD_LENGTH} ta belgidan iborat bo'lsin`)
  }

  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.auth.signUp({
      email: normalized,
      password,
      options: { data: { full_name: cleanName, phone } },
    })
    if (error) throw new Error(formatAuthError(error))
    if (!data.user) throw new Error("Ro'yxatdan o'tishda xatolik yuz berdi")
    if (!data.session) {
      throw new Error("Supabase'da Confirm email yoqilgan: Authentication -> Email bo'limida uni OFF qiling")
    }
    return { user: await loadSupabaseProfile(data.user) }
  }

  const users = readLocalUsers()
  if (users.some((u) => u.email === normalized)) {
    throw new Error("Bu telefon raqam allaqachon ro'yxatdan o'tgan")
  }
  const created = {
    id: `local-${Date.now()}`,
    email: normalized,
    name: cleanName,
    phone,
    role: 'customer',
    avatar: '',
    passwordHash: await hashPassword(password),
    createdAt: new Date().toISOString(),
  }
  writeLocalUsers([created, ...users])
  localStorage.setItem(SESSION_KEY, JSON.stringify({ id: created.id }))
  return { user: sanitizeUser(created) }
}

export async function signOutAuth() {
  if (isSupabaseConfigured && supabase) {
    try {
      const { error } = await supabase.auth.signOut()
      if (error) await supabase.auth.signOut({ scope: 'local' })
    } catch {
      try {
        await supabase.auth.signOut({ scope: 'local' })
      } catch {
        // e'tiborsiz
      }
    }
    return
  }
  try {
    localStorage.removeItem(SESSION_KEY)
  } catch {
    // e'tiborsiz
  }
}

export async function updateAuthProfile(userId, changes) {
  if (!userId) return null

  if (isSupabaseConfigured && supabase) {
    const patch = {}
    if (changes.name !== undefined) patch.full_name = changes.name
    if (changes.phone !== undefined) patch.phone = changes.phone
    if (changes.avatar !== undefined) patch.avatar_url = changes.avatar
    patch.updated_at = new Date().toISOString()

    const { data, error } = await supabase
      .from('profiles')
      .update(patch)
      .eq('id', userId)
      .select('id, full_name, phone, email, role, avatar_url')
      .single()
    if (error) throw new Error(error.message)
    return sanitizeUser(data)
  }

  const users = readLocalUsers()
  const idx = users.findIndex((u) => u.id === userId)
  if (idx === -1) return null
  const updated = { ...users[idx], ...changes }
  users[idx] = updated
  writeLocalUsers(users)
  return sanitizeUser(updated)
}

export async function changeAuthPassword({ user, currentPassword, nextPassword }) {
  if (!user) throw new Error('Avval tizimga kiring')
  if (String(nextPassword ?? '').length < MIN_PASSWORD_LENGTH) {
    throw new Error(`Yangi parol kamida ${MIN_PASSWORD_LENGTH} ta belgidan iborat bo'lsin`)
  }

  if (isSupabaseConfigured && supabase) {
    const { error: checkErr } = await supabase.auth.signInWithPassword({
      email: user.email,
      password: currentPassword,
    })
    if (checkErr) throw new Error("Joriy parol noto'g'ri")
    const { error } = await supabase.auth.updateUser({ password: nextPassword })
    if (error) throw new Error(error.message)
    return
  }

  const users = readLocalUsers()
  const idx = users.findIndex((u) => u.id === user.id)
  if (idx === -1) throw new Error('Foydalanuvchi topilmadi')
  const curHash = await hashPassword(currentPassword)
  if (users[idx].passwordHash !== curHash) throw new Error("Joriy parol noto'g'ri")
  users[idx] = { ...users[idx], passwordHash: await hashPassword(nextPassword) }
  writeLocalUsers(users)
}
