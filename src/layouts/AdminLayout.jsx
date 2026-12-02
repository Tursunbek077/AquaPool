import { useState } from 'react'
import { Link, Navigate, Outlet, useNavigate } from 'react-router'
import { LogOut, Menu, ShieldAlert } from 'lucide-react'
import { Button, Card, Spinner } from '../components/common'
import { AdminSidebar, ScrollToTop } from '../components/layout'
import { useAuth } from '../hooks/useAuth'

// Admin panel: faqat role === 'admin' bo'lgan foydalanuvchilar uchun himoyalangan (RBAC).
export default function AdminLayout() {
  const { user, loading, isAuthenticated, isAdmin, signOut } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const navigate = useNavigate()

  async function handleSignOut() {
    setSidebarOpen(false)
    await signOut()
    navigate('/kirish')
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-aqua-50">
        <Spinner size="lg" />
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/kirish?next=/admin" replace />
  }

  if (!isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-aqua-50 p-4">
        <Card className="max-w-md text-center">
          <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-danger-50 text-danger-600">
            <ShieldAlert className="size-6" aria-hidden="true" />
          </span>
          <h1 className="mt-3 text-xl font-extrabold">Kirish taqiqlangan</h1>
          <p className="mt-1.5 text-sm text-navy-500">
            Ma&apos;muriyat paneliga faqat administrator huquqiga ega hisoblar kira oladi.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            <Button as={Link} to="/" variant="soft" size="sm">
              Bosh sahifa
            </Button>
            <Button as={Link} to="/kabinet/bronlar" size="sm">
              Mening kabinetim
            </Button>
            <Button variant="ghost" size="sm" onClick={handleSignOut}>
              Chiqish
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-aqua-50">
      <ScrollToTop />
      <AdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} onSignOut={handleSignOut} />
      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-aqua-300 bg-white/95 px-4 backdrop-blur sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Menyuni ochish"
              className="rounded-lg p-2 text-navy-900 hover:bg-aqua-200 lg:hidden"
            >
              <Menu className="size-6" aria-hidden="true" />
            </button>
            <p className="font-display text-base font-bold">Ma&apos;muriyat paneli</p>
          </div>
          <div className="flex items-center gap-3">
            {user?.email && (
              <span className="hidden text-xs font-medium text-navy-500 sm:inline">{user.email}</span>
            )}
            <Button
              type="button"
              variant="soft"
              size="sm"
              onClick={handleSignOut}
              leftIcon={<LogOut className="size-4" />}
            >
              Chiqish
            </Button>
          </div>
        </header>
        <main className="px-4 py-6 sm:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
