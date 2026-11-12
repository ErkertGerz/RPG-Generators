import { Link } from "react-router";

function CharactersPage() {
  return (
    <main className="page">
      <h1>Генераторы персонажей</h1>

      <section className="page-links">
        <div className="nav-card">
          <h2>Космодесант</h2>
          <p>Раздел в разработке</p>
        </div>

        <div className="nav-card">
          <h2>Имперская гвардия</h2>
          <p>Раздел в разработке</p>
        </div>

        <div className="nav-card">
          <h2>Эльдары</h2>
          <p>Раздел в разработке</p>
        </div>
      </section>

      <Link to="/warhammer" className="back-link">
        ← Назад к Warhammer
      </Link>
    </main>
  );
}

export default CharactersPage;
