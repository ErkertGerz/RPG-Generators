// Сделал Андрей.
// Типы для public/Data/Akhetyps/space_marine.json - чтобы TypeScript подсказывал поля и ловил опечатки.

export type Characteristic = {
  id: string
  label: string
  name: string
}

export type Tier = {
  id: string
  label: string
  baseCharacteristic: number
  archetypes: string[]
}

export type ArchetypeBonus = {
  roles: string[]
  stats: string[]
  bonus: number
}

export type SpaceMarineData = {
  schemaVersion: number
  id: string
  title: string
  description: string
  sourceNotes: string[]
  testNamePrefix: string
  characteristics: Characteristic[]
  tiers: Tier[]
  archetypeBonuses: ArchetypeBonus[]
  legions: string[]
  warbands: string[]
  beliefs: string[]
  startingSkills: string[]
  startingTalents: string[]
  startingTraits: string[]
  startingEquipment: string[]
  // Ключ - название уровня или архетипа, значение - список вариантов.
  meleeWeaponsByTier: Record<string, string[]>
  rangedWeaponsByTier: Record<string, string[]>
  rangedWeaponsByArchetype: Record<string, string[]>
  armorByTier: Record<string, string[]>
  specialMeleeByArchetype: Record<string, string[]>
}


// ============================================================
// КАК ЭТО РАБОТАЕТ
// ============================================================
// 1. Здесь только типы TypeScript. Они существуют до запуска (при проверке кода и сборке) и в готовый сайт не попадают.
// 2. Каждый type описывает форму объекта из space_marine.json: какие поля есть и какого они типа.
//    Например, Tier - уровень (id, название, базовое значение характеристики и список архетипов).
// 3. Record<string, string[]> означает «объект, где ключ - строка, а значение - массив строк». Так описаны таблицы
//    снаряжения по уровням и архетипам.
// 4. Пользу это даёт в редакторе: подсказки полей и ошибки при опечатке (data.tirs вместо data.tiers) ещё до запуска.
// 5. Типы подключаются вместе с useData: useData<SpaceMarineData>('Akhetyps/space_marine.json').
