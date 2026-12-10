// Сделал Андрей.
// Кубики. Вся случайность проекта живёт здесь, чтобы её было легко подменить в тестах.

export function rollDie(sides: number): number {
  return Math.floor(Math.random() * sides) + 1
}

/** Бросок вида "2d10+5", "-1d10", "10". Складывает все слагаемые. */
export function roll(expr: string): number {
  const terms = expr.replace(/\s+/g, '').match(/[+-]?[^+-]+/g)
  if (!terms) throw new Error(`Некорректное выражение с кубиками: "${expr}"`)

  let total = 0
  for (const term of terms) {
    const sign = term.startsWith('-') ? -1 : 1
    const body = term.replace(/^[+-]/, '')
    const dice = /^(\d*)d(\d+)$/.exec(body)

    if (dice) {
      const count = dice[1] ? Number(dice[1]) : 1
      for (let i = 0; i < count; i++) total += sign * rollDie(Number(dice[2]))
    } else if (/^\d+$/.test(body)) {
      total += sign * Number(body)
    } else {
      throw new Error(`Некорректное выражение с кубиками: "${expr}"`)
    }
  }
  return total
}

/** true с вероятностью percent % */
export function chance(percent: number): boolean {
  return Math.random() * 100 < percent
}

export function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)]
}


// ============================================================
// КАК ЭТО РАБОТАЕТ
// ============================================================
// 1. rollDie(sides) - один бросок кубика: Math.random() даёт число от 0 до 1, умножаем на число граней,
//    округляем вниз (Math.floor) и прибавляем 1, получается от 1 до sides.
// 2. roll("2d10+5") - разбирает строку на слагаемые. Регулярка /[+-]?[^+-]+/g режет её на куски со знаком:
//    "2d10", "+5". Для каждого куска проверяется шаблон NdM: бросаем N кубиков с M гранями.
//    Простое число просто прибавляется. Знак «−» перед куском меняет знак результата (поэтому работает "-2d10").
// 3. Строки с кубиками лежат прямо в JSON ("1d10+10"), и менять бонусы можно без правки кода.
// 4. Некорректная строка вызывает throw new Error(...) - лучше упасть сразу с понятным текстом, чем молча посчитать неверно.
// 5. chance(percent) возвращает true с вероятностью percent %. Используется для «с шансом 25%».
// 6. pickRandom(items) выбирает случайный элемент массива.
