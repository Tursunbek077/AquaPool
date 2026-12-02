import { Outlet, useNavigate } from 'react-router'
import { LogOut } from 'lucide-react'
import { Button, Spinner } from '../components/common'
import { CustomerNav, Footer, Navbar, ScrollToTop } from '../components/layout'
import ProfileGate from '../components/customer/ProfileGate'
import { useAuth } from '../hooks/useAuth'
import { useProfile } from '../hooks/useProfile'

// Mijoz kabineti: haqiqiy login/parol sessiyasi talab qilinadi (RLS va shaxsiy ma'lumotlar himoyasi).
export default function CustomerLayout() {
  const { loading, signOut } = useAuth()
  const { isSignedIn, profile } = useProfile()
  const navigate = useNavigate()

  async function handleSignOut() {
    await signOut()
    navigate('/')
  }

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="mb-1 text-2xl font-extrabold tracking-tight sm:text-3xl">Shaxsiy kabinet</h1>
            {isSignedIn && (
              <p className="text-sm text-navy-500">
                {[profile.name, profile.phone].filter(Boolean).join(', ')}
              </p>
            )}
          </div>
          {isSignedIn && (
            <Button
              type="button"
              variant="soft"
              size="sm"
              onClick={handleSignOut}
              leftIcon={<LogOut className="size-4" />}
            >
              Chiqish
            </Button>
          )}
        </div>
        {loading ? (
          <div className="flex justify-center py-16">
            <Spinner size="lg" />
          </div>
        ) : isSignedIn ? (
          <>
            <CustomerNav />
            <div className="mt-6">
              <Outlet />
            </div>
          </>
        ) : (
          <div className="mt-6">
            <ProfileGate />
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}
