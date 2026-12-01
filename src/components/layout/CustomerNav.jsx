import { NavLink } from 'react-router'
import { customerNav } from '../../data/navigation'
import { cn } from '../../utils/cn'

// Mijoz kabineti ichidagi 3 ta bo'lim (tablar). Kichik ekranlarda ham yonma-yon sig'adi.
export default function CustomerNav() {
  return (
    <nav aria-label="Shaxsiy kabinet">
      <ul className="flex w-full items-center justify-between gap-0.5 rounded-2xl border border-aqua-300 bg-white p-1 shadow-card sm:inline-flex sm:w-auto sm:gap-2 sm:p-1.5">
        {customerNav.map((item) => (
          <li key={item.to} className="shrink-0">
            <NavLink
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'block whitespace-nowrap rounded-xl px-1.5 py-2 text-center text-[10.5px] font-semibold transition-[background-color,color,box-shadow,translate] duration-300 min-[375px]:px-2 min-[375px]:text-[11px] min-[410px]:text-[12px] sm:px-4 sm:py-2.5 sm:text-sm',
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
