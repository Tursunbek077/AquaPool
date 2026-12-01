import { useState } from 'react'
import { Link, Navigate, Outlet } from 'react-router'
import { Menu, ShieldAlert } from 'lucide-react'
import { Button, Card, Spinner } from '../components/common'
import { AdminSidebar, ScrollToTop } from '../components/layout'
import { useAuth } from '../hooks/useAuth'

// Admin panel: faqat role === 'admin' bo'lgan foydalanuvchilar uchun himoyalangan (RBAC).
export default function AdminLayout() {
  const { loading, isAuthenticated, isAdmin, signOut } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(false)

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
            <Button variant="ghost" size="sm" onClick={signOut}>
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
      <AdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-aqua-300 bg-white/95 px-4 backdrop-blur sm:px-8">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            aria-label="Menyuni ochish"
            className="rounded-lg p-2 text-navy-900 hover:bg-aqua-200 lg:hidden"
          >
            <Menu className="size-6" aria-hidden="true" />
          </button>
          <p className="font-display text-base font-bold">Ma'muriyat paneli</p>
        </header>
        <main className="px-4 py-6 sm:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
