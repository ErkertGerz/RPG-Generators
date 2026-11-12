import { Link } from "react-router";

function HomePage() {
  return (
    <main className="page">
      <h1>RPG Generator</h1>

      <p>Игровые системы</p>

      <section className="page-links">
        <Link to="/warhammer" className="nav-card">
          <h2>Warhammer 40,000</h2>
          <p>Перейти к генераторам</p>
        </Link>

        <div className="nav-card disabled-card">
          <h2>Другие системы</h2>
          <p>Раздел в разработке</p>
        </div>
      </section>
    </main>
  );
}

export default HomePage;
