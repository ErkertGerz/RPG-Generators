
import { Link } from 'react-router'

function WarhammerPage() {
  return (
    <main className="page">
      <h1>Warhammer 40,000</h1>

      <p>Выберите категорию генераторов.</p>

      <section className="page-links">
        <Link
          to="/warhammer/characters"
          className="nav-card"
        >
          <h2>Персонажи</h2>
          <p>Генераторы персонажей</p>
        </Link>

        <Link
          to="/warhammer/equipment"
          className="nav-card"
        >
          <h2>Снаряжение</h2>
          <p>Генераторы оружия и экипировки</p>
        </Link>
      </section>

      <Link to="/" className="back-link">
        ← На главную
      </Link>
    </main>
  )
}

export default WarhammerPage
