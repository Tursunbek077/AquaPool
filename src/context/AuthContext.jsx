import { useEffect, useMemo, useState } from 'react'
import {
  changeAuthPassword,
  getSessionUser,
  registerWithEmail,
  signInWithEmail,
  signOutAuth,
  updateAuthProfile,
} from '../services/authService'
import { clearProfile, saveProfile } from '../services/profileService'
import { isSupabaseConfigured, supabase } from '../services/supabaseClient'
import { AuthContext } from './authContext'

function syncProfileFromUser(user) {
  if (!user) return
  try {
    saveProfile({ name: user.name, phone: user.phone, avatar: user.avatar || '' })
  } catch {
    // e'tiborsiz
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    getSessionUser()
      .then((u) => {
        if (!active) return
        setUser(u)
        syncProfileFromUser(u)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    if (!isSupabaseConfigured || !supabase) return () => { active = false }

    const { data: subscription } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (!active) return
      if (!session?.user) {
        setUser(null)
        return
      }
      const next = await getSessionUser()
      if (active) {
        setUser(next)
        syncProfileFromUser(next)
      }
    })

    return () => {
      active = false
      subscription?.subscription?.unsubscribe()
    }
  }, [])

  const value = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated: Boolean(user),
      isAdmin: user?.role === 'admin',
      isRemote: isSupabaseConfigured,
      async signIn(credentials) {
        const next = await signInWithEmail(credentials)
        setUser(next)
        syncProfileFromUser(next)
        return next
      },
      async register(payload) {
        const res = await registerWithEmail(payload)
        if (res.user) {
          setUser(res.user)
          syncProfileFromUser(res.user)
        }
        return res
      },
      async signOut() {
        try {
          await signOutAuth()
        } finally {
          setUser(null)
          clearProfile()
        }
      },
      async updateUserProfile(changes) {
        if (!user) return null
        const next = await updateAuthProfile(user.id, changes)
        if (next) {
          setUser(next)
          syncProfileFromUser(next)
        }
        return next
      },
      async changePassword(currentPassword, nextPassword) {
        await changeAuthPassword({ user, currentPassword, nextPassword })
      },
    }),
    [user, loading],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
