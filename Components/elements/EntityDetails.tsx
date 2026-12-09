// Делать отдельный макет карточки на каждый художественных чих - муторно.
// Поэтому это базовый макет, который подходит под все типы элементов (оружие, персонажи, коты и космодесандники)

type EntityCharacteristic = {
  label: string;
  value: string;
};

type EntitySection = {
  title: string;
  characteristics: EntityCharacteristic[];
};

type EntityDetailsProps = {
  name: string;
  description: string;
  image?: string;
  sections: EntitySection[];
};

function EntityDetails({
  name,
  description,
  image,
  sections,
}: EntityDetailsProps) {
  return (
    <article className="entity-details">
      <header className="entity-header">
        <h1>{name}</h1>
        <p>{description}</p>
      </header>

      <div className="entity-content">
        <section className="entity-characteristics">
          <h2>Характеристики</h2>

          {sections.map((section, index) => (
            <div className="entity-section" key={index}>
              <h3>{section.title}</h3>

              {section.characteristics.map((item, itemIndex) => (
                <div className="entity-characteristic" key={itemIndex}>
                  <span>{item.label}</span>
                  <span>{item.value}</span>
                </div>
              ))}
            </div>
          ))}
        </section>

        <section className="entity-image">
          <h2>Изображение</h2>

          {image ? (
            <img src={image} alt={name} />
          ) : (
            <p>Изображение отсутствует</p>
          )}
        </section>
      </div>
    </article>
  );
}

export default EntityDetails;
