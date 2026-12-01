import { useMemo, useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import { clearProfile, loadProfile, saveProfile } from '../services/profileService'
import { ProfileContext } from './profileContext'

// Hozirgi mijoz profili: AuthContext bilan sinxron ishlaydi, mehmon bronlari uchun ham localStorage ni qo'llaydi.
export function ProfileProvider({ children }) {
  const { user, isAuthenticated, updateUserProfile, signOut } = useAuth()
  const [guestProfile, setGuestProfile] = useState(loadProfile)

  const profile = useMemo(() => {
    if (user) {
      return {
        name: user.name || '',
        phone: user.phone || '',
        avatar: user.avatar || '',
      }
    }
    return guestProfile
  }, [user, guestProfile])

  const value = useMemo(
    () => ({
      profile,
      isSignedIn: Boolean(profile.phone) || isAuthenticated,
      save(changes) {
        const next = saveProfile({ ...profile, ...changes })
        setGuestProfile(next)
        if (isAuthenticated) {
          updateUserProfile(changes).catch(() => {})
        }
        return next
      },
      clear() {
        setGuestProfile(clearProfile())
        if (isAuthenticated) {
          signOut().catch(() => {})
        }
      },
    }),
    [profile, isAuthenticated, updateUserProfile, signOut],
  )

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
}
