
import { Link } from 'react-router'

function EquipmentPage() {
  return (
    <main className="page">
      <h1>Снаряжение</h1>

      <p>Раздел в разработке</p>

      <Link to="/warhammer" className="back-link">
        ← Назад к Warhammer
      </Link>
    </main>
  )
}

export default EquipmentPage
