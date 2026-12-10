import { useState } from 'react';
import { assetUrl } from '../../src/utils/assetUrl';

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

// Список строк (умения, таланты, черты и т.п.)
type EntityList = {
  title: string;
  items: string[];
};

type EntityDetailsProps = {
  name: string;
  description: string;
  /** Путь к картинке относительно папки public, например 'Images/test-astartes.jpg' */
  image?: string;
  /** Что показать, если картинка указана, но не загрузилась */
  fallbackImage?: string;
  sections: EntitySection[];
  lists?: EntityList[];
};

function EntityDetails({
  name,
  description,
  image,
  fallbackImage = 'Images/placeholder.svg',
  sections,
  lists = [],
}: EntityDetailsProps) {
  // Запоминаем адрес, который не загрузился. Если картинку сменили - пробуем заново.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  // Поправил вот это, ибо путь вида '/Images/..' не учитывал base сайта ('/RPG-Generators/')
  // и на GitHub Pages давал 404. assetUrl добавляет base сам.
  const imageSrc = image ? assetUrl(image) : null;
  const shownSrc =
    imageSrc && imageSrc !== failedSrc ? imageSrc : assetUrl(fallbackImage);

  // Картинка не обязательна: у ксеносов её нет, тогда блок не показываем вовсе
  const hasImage = Boolean(image);

  return (
    <article className="entity-details">
      <header className="entity-header">
        <h1>{name}</h1>
        <p>{description}</p>
      </header>

      <div className={hasImage ? 'entity-content' : 'entity-content entity-content--single'}>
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

          {lists.map((list) => (
            <div className="entity-section" key={list.title}>
              <h3>{list.title}</h3>

              {list.items.length > 0 ? (
                <ul className="entity-list">
                  {list.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p className="entity-empty">Нет</p>
              )}
            </div>
          ))}
        </section>

        {hasImage && (
          <section className="entity-image">
            <h2>Изображение</h2>

            <img
              src={shownSrc}
              alt={name}
              onError={() => imageSrc && setFailedSrc(imageSrc)}
            />
          </section>
        )}
      </div>
    </article>
  );
}

export default EntityDetails;
