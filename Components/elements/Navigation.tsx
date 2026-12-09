
import { NavLink } from 'react-router'

function Navigation() {
  return (
    <nav className="site-nav" aria-label="Основная навигация">
      <ul className="site-nav__list">
        <li>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? 'site-nav__link is-active' : 'site-nav__link'
            }
          >
            Главная
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/warhammer"
            className={({ isActive }) =>
              isActive ? 'site-nav__link is-active' : 'site-nav__link'
            }
          >
            Warhammer 40,000
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/other-systems"
            className={({ isActive }) =>
              isActive ? 'site-nav__link is-active' : 'site-nav__link'
            }
          >
            Другие системы
          </NavLink>
        </li>
      </ul>
    </nav>
  )
}

export default Navigation
