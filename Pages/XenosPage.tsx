// Сделал Андрей.
// Генератор ксеносов. Здесь только интерфейс, сама генерация - в src/utils/xenosGenerator.ts,
// таблицы - в public/Data/Xenos/xenos.json.
//
// Используем наши компоненты: Button, Input, CopyButton, DownloadButtons, ProsConsModal (окно «Как это работает»),
// EntityDetails (карточка результата), BackLink (ссылка назад).

import { useState } from 'react'

import Button from '../Components/ui/Button'
import Input from '../Components/ui/Input'
import EntityDetails from '../Components/elements/EntityDetails'
import BackLink from '../Components/elements/BackLink'
import CopyButton from '../Components/elements/CopyButton'
import DownloadButtons from '../Components/elements/DownloadButtons'
import ProsConsModal from '../Components/elements/ProsConsModal'

import { useData } from '../src/hooks/useData'
import { generateXenos } from '../src/utils/xenosGenerator'
import { bulletList, formatStat } from '../src/utils/format'
import type { CardImageData } from '../src/utils/cardImage'
import type { XenosData, XenosResult, XenosType } from '../src/types/xenos'

const TYPE_LABEL: Record<XenosType, string> = {
  race: 'Раса',
  indigen: 'Местная фауна',
}

/** Данные карточки: из них рисуется и страница (EntityDetails), и PNG */
function buildCard(name: string, data: XenosData, x: XenosResult): CardImageData {
  return {
    title: name,
    subtitle: `${TYPE_LABEL[x.type]} · ${x.className} · ${x.form} · ${x.size}`,
    sections: [
      {
        title: 'Происхождение',
        characteristics: [
          { label: 'Тип', value: TYPE_LABEL[x.type] },
          { label: 'Физическая форма', value: x.form },
          { label: 'Размер', value: x.size },
          { label: 'Классификация', value: x.className },
          { label: 'Отличительная черта', value: x.distinctive },
        ],
      },
      {
        title: 'Характеристики',
        characteristics: data.characteristics.map((c) => ({
          label: `${c.name} (${c.label})`,
          value: formatStat(x.stats[c.id]),
        })),
      },
      {
        title: 'Выживаемость',
        characteristics: [
          { label: 'Хиты', value: String(x.hp) },
          { label: 'Естественная броня', value: String(x.armor) },
          { label: 'Страх', value: String(x.fear) },
        ],
      },
    ],
    lists: [
      { title: 'Умения', items: x.skills },
      { title: 'Таланты', items: x.talents },
      { title: 'Черты', items: x.traits },
      { title: 'Особые качества', items: x.special },
    ],
  }
}

/** Текст карточки для копирования (например, в заметки персонажа в Roll20 / Foundry) */
function toText(name: string, data: XenosData, x: XenosResult): string {
  const list = bulletList
  return [
    name,
    `${TYPE_LABEL[x.type]} · ${x.className} · ${x.form} · ${x.size}`,
    `Отличительная черта: ${x.distinctive}`,
    '',
    'Характеристики:',
    ...data.characteristics.map((c) => `- ${c.name} (${c.label}): ${formatStat(x.stats[c.id])}`),
    `- Хиты: ${x.hp}`,
    `- Естественная броня: ${x.armor}`,
    `- Страх: ${x.fear}`,
    '',
    'Умения:',
    list(x.skills),
    'Таланты:',
    list(x.talents),
    'Черты:',
    list(x.traits),
    'Особые качества:',
    list(x.special),
  ].join('\n')
}

function XenosPage() {
  const { data, loading, error } = useData<XenosData>('Xenos/xenos.json')

  const [type, setType] = useState<XenosType>('race')
  const [nameInput, setNameInput] = useState('')
  const [xenos, setXenos] = useState<XenosResult | null>(null)
  const [name, setName] = useState('')
  const [counter, setCounter] = useState(0)
  const [helpOpen, setHelpOpen] = useState(false)

  // Данные карточки считаем один раз и используем и для показа, и для скачивания
  const card = data && xenos ? buildCard(name, data, xenos) : null

  function handleGenerate() {
    if (!data) return
    const next = counter + 1
    setCounter(next)
    setXenos(generateXenos(data, type))
    setName(nameInput.trim() || `Ксенос №${next}`)
  }

  return (
    <main className="page">
      <h1>Генератор ксеносов</h1>

      {loading && <p>Загружаем таблицы…</p>}
      {error && <p role="alert">Ошибка: {error}</p>}

      {data && (
        <>
          <section className="generator-controls" aria-label="Параметры генерации">
            <div className="generator-controls__row">
              <Button
                variant={type === 'race' ? 'primary' : 'secondary'}
                aria-pressed={type === 'race'}
                onClick={() => setType('race')}
              >
                Раса
              </Button>
              <Button
                variant={type === 'indigen' ? 'primary' : 'secondary'}
                aria-pressed={type === 'indigen'}
                onClick={() => setType('indigen')}
              >
                Местная фауна
              </Button>
            </div>

            <Input
              label="Имя (можно оставить пустым)"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="Например: Зарг"
              maxLength={40}
            />

            <div className="generator-controls__row">
              <Button onClick={handleGenerate}>
                {xenos ? 'Сгенерировать заново' : 'Сгенерировать'}
              </Button>
              <CopyButton getText={() => (xenos ? toText(name, data, xenos) : '')} disabled={!xenos} />
              <DownloadButtons
                fileName={name || 'ксенос'}
                getText={() => (xenos ? toText(name, data, xenos) : '')}
                getImageData={() => buildCard(name, data, xenos!)}
                disabled={!xenos}
              />
              <Button variant="secondary" onClick={() => setHelpOpen(true)}>
                Как это работает
              </Button>
            </div>
          </section>

          {xenos ? (
            <EntityDetails
              name={card!.title}
              description={card!.subtitle}
              sections={card!.sections}
              lists={card!.lists}
            />
          ) : (
            <p>Выберите тип и нажмите «Сгенерировать».</p>
          )}

          <ProsConsModal
            isOpen={helpOpen}
            onClose={() => setHelpOpen(false)}
            title="Как это работает"
            intro={
              <>
                <p>
                  Случайно выбираются размер, физическая форма, классификация и отличительная черта.
                  «Раса» - разумные виды, «Местная фауна» - дикие существа планеты (у них нет
                  Дальнего боя и Товарищества, в карточке прочерк).
                </p>
                <p>
                  Каждая характеристика = база + 2d10 + поправка за размер + бонусы формы,
                  классификации и черты, затем ограничение от {data.statMin} до {data.statMax}.
                </p>
              </>
            }
          />
        </>
      )}

      <BackLink to="/warhammer/characters" label="К персонажам" />
    </main>
  )
}

export default XenosPage


// ============================================================
// КАК ЭТО РАБОТАЕТ
// ============================================================
// 1. useData('Xenos/xenos.json') загружает таблицы из public/Data. Возвращает { data, loading, error },
//    пока идёт загрузка, показываем «Загружаем таблицы…», при ошибке - её текст.
// 2. Состояние страницы (useState): type - «Раса» или «Местная фауна», nameInput - что набрано в поле имени,
//    xenos - последний результат (или null), name - имя, которое показываем, counter - номер для «Ксенос №N»,
//    helpOpen - открыто ли окно справки.
// 3. handleGenerate: вызывает generateXenos(data, type), сохраняет результат, увеличивает счётчик и берёт имя
//    из поля (если оно пустое, подставляет «Ксенос №N»). Сам расчёт в странице не делается, он вынесен в src/utils.
// 4. Кнопки типа - это две Button; активная получает variant="primary", неактивная "secondary", а aria-pressed
//    сообщает скринридеру, какая нажата.
// 5. buildCard собирает из результата данные карточки: sections (пары «название - значение») и lists (умения,
//    таланты, черты, особые качества). Для характеристик data.characteristics.map(...) создаёт строку на каждую из 9,
//    formatStat выводит прочерк, если значения нет. Эти же данные показывает EntityDetails и рисует PNG.
// 6. toText собирает те же данные в простой текст, его отдают CopyButton (в буфер) и DownloadButtons («.txt»).
//    «.png» рисуется из данных buildCard через canvas (src/utils/cardImage.ts).
// 7. Если результата ещё нет (xenos === null), вместо карточки показывается подсказка.
// 8. Окно справки - ProsConsModal; открывается кнопкой «Как это работает» и закрывается через setHelpOpen(false).
