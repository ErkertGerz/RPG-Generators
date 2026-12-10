// Сделал Андрей.
// Работа с таблицами «бросили d100 - посмотрели строку». Подходит любому генератору,
// у которого в JSON есть строки вида { from, to, name, ... }.
//
//   const row = findRow(data.forms, rollDie(100))

import { rollDie } from './dice'

/** Строка таблицы, которая действует на диапазон бросков from..to */
export type RangeRow = { from: number; to: number }

/** Находит строку, в диапазон которой попал бросок. Если не нашли - таблица в JSON дырявая. */
export function findRow<T extends RangeRow>(rows: T[], value: number): T {
  const row = rows.find((r) => value >= r.from && value <= r.to)
  if (!row) throw new Error(`В таблице нет строки для значения ${value}`)
  return row
}

/** Бросает d100 и возвращает строку таблицы */
export function rollOnTable<T extends RangeRow>(rows: T[]): T {
  return findRow(rows, rollDie(100))
}

/** Добавляет строку в список, если такой там ещё нет (чтобы умения не дублировались) */
export function addUnique(list: string[], text: string): void {
  if (!list.includes(text)) list.push(text)
}


// ============================================================
// КАК ЭТО РАБОТАЕТ
// ============================================================
// 1. Таблицы d100 в JSON - это массив строк с диапазонами: { from: 1, to: 25, name: "Двуногий", ... }.
// 2. findRow(rows, value) ищет строку, в диапазон которой попал бросок (rows.find). Если не нашёл, значит, в таблице
//    дыра в диапазонах, и выбрасывается ошибка с номером броска.
// 3. <T extends RangeRow> - обобщённая функция: подходит к любой строке, у которой есть from и to, и возвращает
//    тот же тип строки, который ей передали (а не абстрактный RangeRow). Поэтому после поиска доступны name и effect.
// 4. rollOnTable(rows) - удобная связка «бросить d100 и найти строку».
// 5. addUnique(list, text) кладёт строку в массив, только если её там ещё нет: так «Бдительность» из класса
//    и из формы не окажется в списке дважды.
