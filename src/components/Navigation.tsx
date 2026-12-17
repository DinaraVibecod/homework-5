import { NavLink } from 'react-router-dom'

interface NavigationProps {
  favoritesCount: number
}

function linkClass({ isActive }: { isActive: boolean }) {
  return isActive
    ? 'rounded-md bg-white px-3 py-2 font-semibold text-indigo-700'
    : 'rounded-md px-3 py-2 text-white hover:bg-indigo-600'
}

export default function Navigation({ favoritesCount }: NavigationProps) {
  return (
    <header className="bg-indigo-700">
      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <p className="text-xl font-bold text-white">Каталог товаров</p>
        <nav className="flex flex-wrap gap-2" aria-label="Основная навигация">
          <NavLink to="/" end className={linkClass}>
            Каталог
          </NavLink>
          <NavLink to="/favorites" className={linkClass}>
            Избранное ({favoritesCount})
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
