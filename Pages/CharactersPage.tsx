import Card from "../Components/ui/Card";
import BackLink from "../Components/elements/BackLink";

function CharactersPage() {
  return (
    <main className="page">
      <h1>Генераторы персонажей</h1>

      <section className="page-links">
        <Card
          to="/warhammer/characters/space-marine"
          title="Космодесант"
          text="Перейти"
        />

        <Card
          to="/warhammer/characters/xenos"
          title="Ксеносы"
          text="Перейти"
        />

        <Card
          to="/warhammer/characters/imperial-guard"
          title="Имперская гвардия"
          text="Перейти"
        />

        <Card to="/warhammer/characters/eldar" title="Эльдары" text="Перейти" />
      </section>

      <BackLink to="/warhammer" label="Назад к Warhammer" />
    </main>
  );
}

export default CharactersPage;
