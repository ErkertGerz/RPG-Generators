
import Card from '../Components/ui/Card'
import BackLink from '../Components/elements/BackLink'

function WarhammerPage() {
  return (
    <main className="page">
      <h1>Warhammer 40,000</h1>

      <p>Выберите категорию генераторов.</p>

      <section className="page-links">
        <Card
          to="/warhammer/characters"
          title="Персонажи"
          text="Генераторы персонажей"
        />

        <Card
          to="/warhammer/equipment"
          title="Снаряжение"
          text="Генераторы оружия и экипировки"
        />
      </section>

      <BackLink to="/" label="На главную" />
    </main>
  )
}

export default WarhammerPage
