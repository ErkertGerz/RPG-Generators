// Сделал Андрей.
// Типы для public/Data/Xenos/xenos.json.

export type StatId = 'WS' | 'BS' | 'S' | 'T' | 'Ag' | 'Int' | 'Per' | 'WP' | 'Fel'

/** В какой список результата попадёт строка */
export type ListName = 'skills' | 'talents' | 'traits' | 'special'

/** Выражение с кубиками: "10", "-10", "1d10", "1d10+10", "-2d10" */
export type DiceExpr = string

export type Effect = {
  /** Изменение характеристик */
  stats?: Partial<Record<StatId, DiceExpr>>
  /** Изменение хитов */
  hp?: DiceExpr
  skills?: string[]
  talents?: string[]
  traits?: string[]
  special?: string[]
  /** Строка появляется с шансом N% */
  optional?: { into: ListName; text: string; chance: number }[]
  /** Строка с брошенным числом: «Мутации: 3» */
  rolled?: { into: ListName; text: string; dice: DiceExpr }[]
  /** Выбрать одну случайную из нескольких: «Переходный: Фазовый» */
  pickOne?: { into: ListName; text: string; options: string[] }[]
  /** Естественная броня (всегда) */
  armor?: DiceExpr
  /** Естественная броня (с шансом) */
  armorChance?: { chance: number; value: DiceExpr }
  /** Базовый страх: итоговый берётся как максимум из всех источников */
  fearBase?: DiceExpr
  /** Страх, который прибавляется сверху */
  fearAdd?: number
  /** Отличительную черту бросаем дважды и берём лучший бросок */
  rerollDistinctive?: boolean
}

export type TableRow = {
  from: number
  to: number
  name: string
  effect: Effect
}

export type Size = {
  value: number
  name: string
  stats: Partial<Record<StatId, number>>
  strengthDivisor?: number
  hp?: DiceExpr
  /** Хиты строго равны этому числу (Крошечный) */
  hpFixed?: number
  fearBase?: DiceExpr
  fearReduce?: number
  /** Шанс получить «Неестественную силу» и «Неестественную выносливость», % */
  unnaturalChance?: number
}

export type Characteristic = { id: StatId; label: string; name: string }

export type XenosData = {
  schemaVersion: number
  id: string
  title: string
  description: string
  characteristics: Characteristic[]
  base: Record<'race' | 'indigen', { stats: Record<StatId, number | null>; hp: number }>
  statMin: number
  statMax: number
  sizes: Size[]
  forms: TableRow[]
  raceClasses: TableRow[]
  indigenClasses: TableRow[]
  distinctives: TableRow[]
}

export type XenosType = 'race' | 'indigen'

export type XenosResult = {
  type: XenosType
  size: string
  form: string
  className: string
  distinctive: string
  /** null - у местной фауны нет Дальнего боя и Товарищества */
  stats: Record<StatId, number | null>
  hp: number
  armor: number
  fear: number
  skills: string[]
  talents: string[]
  traits: string[]
  special: string[]
}


// ============================================================
// КАК ЭТО РАБОТАЕТ
// ============================================================
// 1. Типы описывают файл public/Data/Xenos/xenos.json и результат генерации. Во время работы сайта их нет, они нужны для проверки кода.
// 2. StatId - «одно из девяти значений» (союзный тип через |). Поэтому опечатка в названии характеристики не пройдёт tsc.
// 3. Effect - главный тип. Это «бонус» из строки таблицы: изменения характеристик (stats), хитов (hp), списки умений/талантов,
//    а также необязательные эффекты: optional (с шансом N%), rolled (с брошенным числом), pickOne (одно из нескольких).
//    Все поля со знаком ?, потому что у каждой строки таблицы нужны только некоторые.
// 4. TableRow - строка таблицы d100: диапазон from..to, название и effect. Одним типом описаны формы, классификации и черты.
// 5. Partial<Record<StatId, string>> - «объект, где могут быть любые из девяти характеристик, но не обязательно все».
// 6. XenosData - весь JSON, XenosResult - готовый ксенос. В XenosResult характеристика может быть null:
//    у местной фауны нет Дальнего боя и Товарищества.
