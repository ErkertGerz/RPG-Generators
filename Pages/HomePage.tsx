
import Card from '../Components/ui/Card'

function HomePage() {
  return (
    <main className="page">
      <h1>RPG Generator</h1>

      <p>Игровые системы</p>

      <section className="page-links">
        <Card
          to="/warhammer"
          title="Warhammer 40,000"
          text="Перейти к генераторам"
        />

        <Card
          to="/other-systems"
          title="Другие системы"
          text="Перейти"
        />
      </section>
    </main>
  )
}

export default HomePage
