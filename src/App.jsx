import { Suspense, lazy, useEffect } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import { Spinner } from './components/common'
import { syncCatalogFromSupabase } from './services/catalogService'
import { isSupabaseConfigured } from './services/supabaseClient'
import AdminLayout from './layouts/AdminLayout'
import CustomerLayout from './layouts/CustomerLayout'
import MainLayout from './layouts/MainLayout'
import ContactPage from './pages/ContactPage'
import CoachesPage from './pages/CoachesPage'
import HomePage from './pages/HomePage'
import MembershipPage from './pages/MembershipPage'
import MyBookingsPage from './pages/MyBookingsPage'
import NotFoundPage from './pages/NotFoundPage'
import PricingPage from './pages/PricingPage'
import ProfilePage from './pages/ProfilePage'
import RegisterPage from './pages/RegisterPage'
import SchedulePage from './pages/SchedulePage'
import ServicesPage from './pages/ServicesPage'
import SignInPage from './pages/SignInPage'

const AdminBookingsPage = lazy(() => import('./pages/admin/AdminBookingsPage'))
const AdminClientsPage = lazy(() => import('./pages/admin/AdminClientsPage'))
const AdminDashboardPage = lazy(() => import('./pages/admin/AdminDashboardPage'))
const AdminSettingsPage = lazy(() => import('./pages/admin/AdminSettingsPage'))

function AdminSuspense({ children }) {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center py-20">
          <Spinner size="lg" />
        </div>
      }
    >
      {children}
    </Suspense>
  )
}

// Yo'llar (TZ sitemap).
export default function App() {
  useEffect(() => {
    if (isSupabaseConfigured) {
      syncCatalogFromSupabase().catch(() => {})
    }
  }, [])

  return (
    <Routes>
      {/* Ommaviy sayt (3-bosqich; Bron sahifasi 4-bosqich) */}
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="xizmatlar" element={<ServicesPage />} />
        <Route path="narxlar" element={<PricingPage />} />
        <Route path="jadval" element={<SchedulePage />} />
        <Route path="murabbiylar" element={<CoachesPage />} />
        <Route path="aloqa" element={<ContactPage />} />
        <Route path="kirish" element={<SignInPage />} />
        <Route path="royxatdan-otish" element={<RegisterPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* Mijoz kabineti (5-bosqich) */}
      <Route path="kabinet" element={<CustomerLayout />}>
        <Route index element={<Navigate to="bronlar" replace />} />
        <Route path="bronlar" element={<MyBookingsPage />} />
        <Route path="azolik" element={<MembershipPage />} />
        <Route path="profil" element={<ProfilePage />} />
      </Route>

      {/* Admin panel (5-bosqich) */}
      <Route path="admin" element={<AdminLayout />}>
        <Route
          index
          element={
            <AdminSuspense>
              <AdminDashboardPage />
            </AdminSuspense>
          }
        />
        <Route
          path="bronlar"
          element={
            <AdminSuspense>
              <AdminBookingsPage />
            </AdminSuspense>
          }
        />
        <Route
          path="mijozlar"
          element={
            <AdminSuspense>
              <AdminClientsPage />
            </AdminSuspense>
          }
        />
        <Route
          path="sozlamalar"
          element={
            <AdminSuspense>
              <AdminSettingsPage />
            </AdminSuspense>
          }
        />
      </Route>
    </Routes>
  )
}
