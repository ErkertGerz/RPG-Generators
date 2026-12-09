import EntityDetails from '../Components/elements/EntityDetails'
import BackLink from '../Components/elements/BackLink'

// Временные тестовые данные.
// Позже вместо них будут использоваться данные генератора Андрея.
const testCharacter = {
  name: 'Тестовый Астартес',

  description:
    'Представитель ордена Космических Десантников. Воин, созданный для защиты Империума.',

  // 1. Добавили путь к картинке
  image: '/Images/test-astartes.jpg', 

  sections: [
    {
      title: 'Основные характеристики',
      characteristics: [
        { label: 'Ближний бой (WS)', value: '45' },
        { label: 'Стрельба (BS)', value: '40' },
      ],
    },

    {
      title: 'Физические параметры',
      characteristics: [
        { label: 'Сила', value: '50' },
        { label: 'Стойкость', value: '55' },
        { label: 'Ловкость', value: '40' },
      ],
    },

    {
      title: 'Дополнительные характеристики',
      characteristics: [
        { label: 'Интеллект', value: '35' },
        { label: 'Восприятие', value: '45' },
        { label: 'Сила воли', value: '40' },
        { label: 'Общительность', value: '30' },
      ],
    },
  ],
}

function SpaceMarinePage() {
  return (
    <main className="page">
      <EntityDetails
        name={testCharacter.name}
        description={testCharacter.description}
        sections={testCharacter.sections}
        // 2. Передали картинку в компонент
        image={testCharacter.image} 
      />

      <BackLink
        to="/warhammer/characters"
        label="К персонажам"
      />
    </main>
  )
}

export default SpaceMarinePage