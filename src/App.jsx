import { useEffect } from 'react'
import { Navigate, Route, Routes } from 'react-router'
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
import AdminBookingsPage from './pages/admin/AdminBookingsPage'
import AdminClientsPage from './pages/admin/AdminClientsPage'
import AdminDashboardPage from './pages/admin/AdminDashboardPage'
import AdminSettingsPage from './pages/admin/AdminSettingsPage'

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
        <Route index element={<AdminDashboardPage />} />
        <Route path="bronlar" element={<AdminBookingsPage />} />
        <Route path="mijozlar" element={<AdminClientsPage />} />
        <Route path="sozlamalar" element={<AdminSettingsPage />} />
      </Route>
    </Routes>
  )
}
