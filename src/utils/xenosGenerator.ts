// Сделал Андрей.
// Генератор ксеносов. Все таблицы лежат в public/Data/Xenos/xenos.json, здесь только логика:
//   1) размер, физическая форма, классификация и отличительная черта (по кубику d100);
//   2) характеристики = база + 2d10 + размер + бонусы формы/классификации/черты (потом 5..80);
//   3) хиты, броня, страх, умения/таланты/черты.

import type {
  Effect,
  ListName,
  Size,
  StatId,
  XenosData,
  XenosResult,
  XenosType,
} from '../types/xenos'
import { chance, pickRandom, roll, rollDie } from './dice'
import { addUnique, findRow } from './tables'

export function generateXenos(data: XenosData, type: XenosType): XenosResult {
  const base = data.base[type]
  const size: Size = pickRandom(data.sizes)
  const form = findRow(data.forms, rollDie(100))
  const classRow = findRow(type === 'race' ? data.raceClasses : data.indigenClasses, rollDie(100))

  // Экзотика и Гештальт бросают отличительную черту дважды и берут больший результат
  const distinctiveRolls = classRow.effect.rerollDistinctive
    ? Math.max(rollDie(100), rollDie(100))
    : rollDie(100)
  const distinctive = findRow(data.distinctives, distinctiveRolls)

  // Порядок важен только для читаемости; сумма от порядка не зависит
  const effects: Effect[] = [form.effect, classRow.effect, distinctive.effect]

  // --- Характеристики ---
  const stats = {} as Record<StatId, number | null>
  for (const { id } of data.characteristics) {
    const start = base.stats[id]
    if (start === null) {
      stats[id] = null // у местной фауны этой характеристики нет
      continue
    }

    let value = start + roll('2d10') + (size.stats[id] ?? 0)
    if (id === 'S' && size.strengthDivisor) value = Math.round(value / size.strengthDivisor)

    for (const effect of effects) {
      const mod = effect.stats?.[id]
      if (mod) value += roll(mod)
    }
    stats[id] = Math.min(data.statMax, Math.max(data.statMin, value))
  }

  // --- Хиты ---
  let hp = base.hp + roll('1d10') + (size.hp ? roll(size.hp) : 0)
  if (hp <= 0) hp = 1
  if (size.hpFixed !== undefined) hp = size.hpFixed
  for (const effect of effects) if (effect.hp) hp += roll(effect.hp)

  // --- Страх: максимум из источников + надбавки ---
  let fearBase = 0
  if (size.fearBase) {
    fearBase = Math.max(roll(size.fearBase) - (size.fearReduce ?? 0), 1)
  }
  let fearAdd = 0
  for (const effect of effects) {
    if (effect.fearBase) fearBase = Math.max(fearBase, roll(effect.fearBase))
    fearAdd += effect.fearAdd ?? 0
  }
  const fear = Math.min(5, fearBase + fearAdd)

  // --- Броня ---
  let armor = 0
  for (const effect of effects) {
    if (effect.armor) armor += roll(effect.armor)
    if (effect.armorChance && chance(effect.armorChance.chance)) {
      armor += roll(effect.armorChance.value)
    }
  }

  // --- Списки ---
  const lists: Record<ListName, string[]> = { skills: [], talents: [], traits: [], special: [] }

  // Базовое знание языка
  addUnique(lists.skills, type === 'race' ? 'Лингвистика (родной)' : 'Лингвистика (звериный)')

  for (const effect of effects) {
    effect.skills?.forEach((t) => addUnique(lists.skills, t))
    effect.talents?.forEach((t) => addUnique(lists.talents, t))
    effect.traits?.forEach((t) => addUnique(lists.traits, t))
    effect.special?.forEach((t) => addUnique(lists.special, t))
    for (const o of effect.optional ?? []) {
      if (chance(o.chance)) addUnique(lists[o.into], o.text)
    }
    for (const r of effect.rolled ?? []) {
      addUnique(lists[r.into], `${r.text}: ${roll(r.dice)}`)
    }
    for (const p of effect.pickOne ?? []) {
      addUnique(lists[p.into], `${p.text}: ${pickRandom(p.options)}`)
    }
  }

  // Большие существа с шансом получают неестественные силу и выносливость
  if (size.unnaturalChance) {
    if (chance(size.unnaturalChance)) addUnique(lists.traits, 'Неестественная сила')
    if (chance(size.unnaturalChance)) addUnique(lists.traits, 'Неестественная выносливость')
  }

  return {
    type,
    size: size.name,
    form: form.name,
    className: classRow.name,
    distinctive: distinctive.name,
    stats,
    hp,
    armor,
    fear,
    ...lists,
  }
}


// ============================================================
// КАК ЭТО РАБОТАЕТ
// ============================================================
// Порядок работы generateXenos(data, type):
// 1. Размер выбирается случайно из 7 вариантов, форма и классификация - броском d100 по таблице (findRow).
//    Для «Экзотики» и «Гештальта» отличительную черту бросаем дважды и берём больший результат (Math.max).
// 2. Три «эффекта» (формы, классификации, черты) собираем в массив effects. Дальше все расчёты идут циклами
//    по этому массиву, поэтому порядок не важен: сумма бонусов одна и та же.
// 3. Характеристики: для каждой берётся база (раса или фауна) + 2d10 + поправка за размер + бонусы из effects.
//    У крошечных и маленьких существ Сила делится (strengthDivisor). Итог ограничен диапазоном 5..80 (Math.min/Math.max).
//    Если у типа существа характеристики нет (в базе null), она остаётся null.
// 4. Хиты: база + 1d10 + размер (+ бонусы). Если сумма ≤ 0, ставим 1. У «Крошечного» хиты всегда 1 (hpFixed).
// 5. Страх: берётся максимум из источников (размер, форма, класс), затем прибавляются надбавки («Уродливый» +1,
//    «Страшный» +2), итог не больше 5.
// 6. Броня складывается из обычной (armor) и с шансом (armorChance).
// 7. Списки: умения, таланты, черты и особые качества собираются из effects. Для optional бросается chance(...),
//    для rolled - кубик (например, «Мутации: 3»), для pickOne - случайный вариант («Переходный: Фазовый»).
//    addUnique не даёт повторов. Крупные существа с шансом получают неестественные силу и выносливость.
// 8. Возвращается объект XenosResult. Сама функция ничего не знает про экран, только считает, поэтому её удобно проверять отдельно.
