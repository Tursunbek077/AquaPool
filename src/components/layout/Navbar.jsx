import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { LogOut, Menu, Phone, X } from 'lucide-react'
import { publicNav } from '../../data/navigation'
import { siteInfo } from '../../data/siteInfo'
import { useAuth } from '../../hooks/useAuth'
import { useProfile } from '../../hooks/useProfile'
import { cn } from '../../utils/cn'
import { initialsOf } from '../../utils/formatters'
import { Button } from '../common'
import Logo from './Logo'

function splitTo(to) {
  const [path, hash = ''] = to.split('#')
  return { path, hash: hash ? `#${hash}` : '' }
}

// "Xizmatlar" va "Suzish akademiyasi" bitta sahifada (#akademiya), shuning uchun
// faqat bittasi faol ko'rinishi uchun hash ham hisobga olinadi.
function isItemActive(item, location) {
  const { path, hash } = splitTo(item.to)
  const pathMatches = item.end ? location.pathname === path : location.pathname.startsWith(path)
  if (!pathMatches) return false
  if (hash) return location.hash === hash
  const siblingHashes = publicNav.map((n) => splitTo(n.to)).filter((n) => n.path === path && n.hash)
  return !siblingHashes.some((n) => n.hash === location.hash)
}

// Profil rasmi yoki ismning bosh harflari
function Avatar({ profile }) {
  return profile.avatar ? (
    <img src={profile.avatar} alt="" className="size-8 rounded-full border border-aqua-300 object-cover" />
  ) : (
    <span
      aria-hidden="true"
      className="flex size-8 items-center justify-center rounded-full bg-ocean-600 text-xs font-bold text-white"
    >
      {initialsOf(profile.name)}
    </span>
  )
}

export default function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()
  const { profile, isSignedIn } = useProfile()
  const { isAdmin, signOut } = useAuth()
  // Menyu qaysi manzilda ochilgani saqlanadi: sahifa almashsa u o'zi yopilib qoladi
  const locationKey = location.pathname + location.hash
  const [openAt, setOpenAt] = useState(null)
  const menuOpen = openAt === locationKey
  const closeMenu = () => setOpenAt(null)

  async function handleSignOut() {
    closeMenu()
    await signOut()
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-40 border-b border-aqua-300 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-12 max-w-7xl items-center justify-between gap-4 px-4 sm:h-16 sm:px-8 xl:h-20">
        <Logo />

        <nav aria-label="Asosiy menyu" className="hidden items-center gap-1 xl:flex">
          {publicNav.map((item) => {
            const active = isItemActive(item, location)
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  active
                    ? 'bg-aqua-200 font-semibold text-ocean-700'
                    : 'text-navy-700 hover:bg-aqua-100 hover:text-ocean-700',
                )}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 whitespace-nowrap xl:flex">
          {/* Konteyner 1280px bilan cheklangan: raqam matni sig'maydi, shuning uchun faqat ikonka */}
          <a
            href={siteInfo.phoneHref}
            title={siteInfo.phone}
            aria-label={`Qo'ng'iroq qilish: ${siteInfo.phone}`}
            className="hidden size-9 items-center justify-center rounded-full bg-aqua-200 text-ocean-600 transition-colors hover:bg-ocean-600 hover:text-white 2xl:flex"
          >
            <Phone className="size-4" aria-hidden="true" />
          </a>
          {isAdmin && (
            <Button as={Link} to="/admin" variant="soft" size="sm">
              Admin
            </Button>
          )}
          {isSignedIn ? (
            <div className="flex items-center gap-1">
              <Link
                to="/kabinet/bronlar"
                aria-label="Shaxsiy kabinet"
                className="flex items-center gap-2 rounded-lg py-1 pl-1 pr-2.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-aqua-100"
              >
                <Avatar profile={profile} />
                <span className="max-w-20 truncate">{(profile.name || 'Kabinet').split(' ')[0]}</span>
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                title="Chiqish"
                aria-label="Profildan chiqish"
                className="grid size-8 place-items-center rounded-lg text-navy-500 transition-colors hover:bg-danger-50 hover:text-danger-600"
              >
                <LogOut className="size-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <Button as={Link} to="/kirish" variant="ghost" size="sm">
              Kirish
            </Button>
          )}
          <Button as={Link} to="/jadval" size="sm">
            Bron qilish
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpenAt(menuOpen ? null : locationKey)}
          aria-expanded={menuOpen}
          aria-controls="mobil-menyu"
          aria-label={menuOpen ? 'Menyuni yopish' : 'Menyuni ochish'}
          className="grid size-10 place-items-center rounded-lg text-navy-900 transition-colors hover:bg-aqua-200 xl:hidden"
        >
          {menuOpen ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
        </button>
      </div>

      {/* Mobil menyu */}
      {menuOpen && (
        <div
          id="mobil-menyu"
          className="max-h-[calc(100dvh-3rem)] overflow-y-auto border-t border-aqua-300 bg-white sm:max-h-[calc(100dvh-4rem)] xl:hidden"
        >
          <nav aria-label="Mobil menyu" className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-8">
            {publicNav.map((item) => {
              const active = isItemActive(item, location)
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={closeMenu}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'rounded-lg px-3 py-3 text-base font-medium transition-colors',
                    active ? 'bg-aqua-200 font-semibold text-ocean-700' : 'text-navy-700 hover:bg-aqua-100',
                  )}
                >
                  {item.label}
                </Link>
              )
            })}
            <a
              href={siteInfo.phoneHref}
              className="mt-2 flex items-center gap-2 rounded-lg px-3 py-3 text-base font-semibold text-navy-900"
            >
              <Phone className="size-4 text-ocean-600" aria-hidden="true" />
              {siteInfo.phone}
            </a>
            <div className="mt-2 grid grid-cols-2 gap-3">
              {isAdmin && (
                <Button as={Link} to="/admin" variant="soft" size="sm" fullWidth>
                  Admin
                </Button>
              )}
              {isSignedIn ? (
                <Button as={Link} to="/kabinet/bronlar" variant="soft" fullWidth>
                  Kabinet
                </Button>
              ) : (
                <Button as={Link} to="/kirish" variant="soft" fullWidth>
                  Kirish
                </Button>
              )}
              <Button as={Link} to="/jadval" fullWidth>
                Bron qilish
              </Button>
              {isSignedIn && (
                <Button
                  type="button"
                  variant="ghost"
                  fullWidth
                  onClick={handleSignOut}
                  leftIcon={<LogOut className="size-4" />}
                  className="text-danger-600 hover:bg-danger-50"
                >
                  Chiqish
                </Button>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
