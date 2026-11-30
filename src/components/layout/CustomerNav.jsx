import { NavLink } from 'react-router'
import { customerNav } from '../../data/navigation'
import { cn } from '../../utils/cn'

// Mijoz kabineti ichidagi 3 ta bo'lim (tablar). Mobil qurilmada gorizontal aylanadi.
export default function CustomerNav() {
  return (
    <nav aria-label="Shaxsiy kabinet" className="-mx-4 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
      <ul className="flex min-w-max gap-2 rounded-2xl border border-aqua-300 bg-white p-1.5 shadow-card">
        {customerNav.map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'block whitespace-nowrap rounded-xl px-3 py-2 text-[13px] font-semibold transition-[background-color,color,box-shadow,translate] duration-300 sm:px-4 sm:py-2.5 sm:text-sm',
                  isActive
                    ? 'bg-ocean-600 text-white shadow-[0_4px_14px_rgb(8_126_139/0.4)]'
                    : 'text-navy-700 hover:-translate-y-0.5 hover:bg-aqua-100 hover:text-ocean-700',
                )
              }
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
