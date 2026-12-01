// Autentifikatsiya servisi: .env da Supabase kalitlari bo'lsa real Supabase Auth ishlaydi,
// aks holda lokal rejimda (localStorage + SHA-256) ishlaydi.

import { isSupabaseConfigured, supabase } from './supabaseClient'

const USERS_KEY = 'aquapool_auth_users'
const SESSION_KEY = 'aquapool_auth_session'
const MIN_PASSWORD_LENGTH = 8

// Lokal test rejimi uchun standart admin hisobi (faqat Supabase ulanmaganda ishlaydi)
export const LOCAL_DEMO_ADMIN = {
  email: 'admin@aquapool.uz',
  password: 'Admin123!',
}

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

async function ensureDemoAdmin() {
  const users = readLocalUsers()
  if (users.some((u) => u.email === LOCAL_DEMO_ADMIN.email)) return users
  const admin = {
    id: 'local-admin',
    email: LOCAL_DEMO_ADMIN.email,
    name: 'AquaPool Admin',
    phone: '+998 71 200-44-88',
    role: 'admin',
    avatar: '',
    passwordHash: await hashPassword(LOCAL_DEMO_ADMIN.password),
    createdAt: new Date().toISOString(),
  }
  const next = [admin, ...users]
  writeLocalUsers(next)
  return next
}

function sanitizeUser(u) {
  if (!u) return null
  return {
    id: u.id,
    email: u.email ?? '',
    name: u.name ?? u.full_name ?? '',
    phone: u.phone ?? '',
    role: u.role === 'admin' ? 'admin' : 'customer',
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
    const users = await ensureDemoAdmin()
    const found = users.find((u) => u.id === session.id)
    return sanitizeUser(found)
  } catch {
    return null
  }
}

export async function signInWithEmail({ email, password }) {
  const normalized = String(email ?? '').trim().toLowerCase()
  if (!normalized || !password) throw new Error('Email va parolni kiriting')

  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.auth.signInWithPassword({ email: normalized, password })
    if (error) throw new Error(error.message === 'Invalid login credentials' ? "Email yoki parol noto'g'ri" : error.message)
    return loadSupabaseProfile(data.user)
  }

  const users = await ensureDemoAdmin()
  const hash = await hashPassword(password)
  const found = users.find((u) => u.email === normalized && u.passwordHash === hash)
  if (!found) throw new Error("Email yoki parol noto'g'ri")
  localStorage.setItem(SESSION_KEY, JSON.stringify({ id: found.id }))
  return sanitizeUser(found)
}

export async function registerWithEmail({ name, phone, email, password }) {
  const normalized = String(email ?? '').trim().toLowerCase()
  const cleanName = String(name ?? '').trim()
  if (cleanName.length < 2) throw new Error('Ismingizni kiriting')
  if (!normalized) throw new Error('Email manzilni kiriting')
  if (String(password ?? '').length < MIN_PASSWORD_LENGTH) {
    throw new Error(`Parol kamida ${MIN_PASSWORD_LENGTH} ta belgidan iborat bo'lsin`)
  }

  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.auth.signUp({
      email: normalized,
      password,
      options: { data: { full_name: cleanName, phone } },
    })
    if (error) throw new Error(error.message)
    if (!data.user) throw new Error("Ro'yxatdan o'tishda xatolik yuz berdi")
    return {
      user: data.session ? await loadSupabaseProfile(data.user) : null,
      needsEmailConfirm: !data.session,
    }
  }

  const users = await ensureDemoAdmin()
  if (users.some((u) => u.email === normalized)) {
    throw new Error("Bu email allaqachon ro'yxatdan o'tgan")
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
  return { user: sanitizeUser(created), needsEmailConfirm: false }
}

export async function signOutAuth() {
  if (isSupabaseConfigured && supabase) {
    await supabase.auth.signOut()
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

  const users = await ensureDemoAdmin()
  const idx = users.findIndex((u) => u.id === user.id)
  if (idx === -1) throw new Error('Foydalanuvchi topilmadi')
  const curHash = await hashPassword(currentPassword)
  if (users[idx].passwordHash !== curHash) throw new Error("Joriy parol noto'g'ri")
  users[idx] = { ...users[idx], passwordHash: await hashPassword(nextPassword) }
  writeLocalUsers(users)
}
