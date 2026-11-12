import Card from "../Components/ui/Card";
import BackLink from "../Components/elements/BackLink";

function EquipmentPage() {
  return (
    <main className="page">
      <h1>Снаряжение</h1>

      <section className="page-links">
        <Card to="/warhammer/equipment/weapons" title="Оружие" text="Перейти" />

        <Card to="/warhammer/equipment/armor" title="Броня" text="Перейти" />

        <Card
          to="/warhammer/equipment/gear"
          title="Прочее снаряжение"
          text="Перейти"
        />
      </section>

      <BackLink to="/warhammer" label="Назад к Warhammer" />
    </main>
  );
}

export default EquipmentPage;
