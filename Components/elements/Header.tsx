
import { Link } from 'react-router'
import Navigation from './Navigation'

function Header() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link to="/" className="site-brand">
          <span className="site-brand__title">
            RPG Generator
          </span>
        </Link>

        <Navigation />
      </div>
    </header>
  )
}

export default Header
