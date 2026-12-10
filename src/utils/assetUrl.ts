// Сделал Андрей.
// Путь к файлу из public/ с учётом base (в vite.config.ts это '/RPG-Generators/').
//
// Почему картинки не грузились: путь '/Images/x.jpg' начинается с корня домена, а сайт живёт
// в подпапке /RPG-Generators/ (и на GitHub Pages, и в npm run dev). Правильный адрес -
// '/RPG-Generators/Images/x.jpg'. Эта функция его и собирает.
//
//   assetUrl('Images/test-astartes.jpg')  ->  '/RPG-Generators/Images/test-astartes.jpg'

export function assetUrl(path: string): string {
  // Внешние ссылки и data: не трогаем
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
}


// ============================================================
// КАК ЭТО РАБОТАЕТ
// ============================================================
// 1. import.meta.env.BASE_URL - значение base из vite.config.ts. У нас это '/RPG-Generators/'. Vite подставляет его при сборке.
// 2. Файлы из public/ лежат на сайте по адресу base + путь. Поэтому '/Images/x.jpg' (от корня домена) не находится,
//    а '/RPG-Generators/Images/x.jpg' находится.
// 3. replace(/^\/+/, '') срезает ведущие слэши, поэтому и 'Images/x.jpg', и '/Images/x.jpg' работают одинаково.
// 4. Внешние ссылки (http://, https://, //) и data: возвращаются как есть: base к ним добавлять нельзя.
// 5. Используется в EntityDetails для картинки и в useData (аналогичный путь для JSON).
