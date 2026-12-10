# RPG Generator (KitoGerz)

Многостраничное приложение: React + TypeScript + react-router + Vite. Публикуется на GitHub Pages через GitHub Actions.

## Запуск

```bash
npm ci
npm run dev      # локально, адрес будет вида http://localhost:5173/RPG-Generators/
npm run build    # проверка типов + сборка в dist/
```

## Структура

- `Pages/` - страницы, `Routes/AppRoutes.tsx` - таблица маршрутов.
- `Components/ui/` - универсальные компоненты (Button, Input, Modal, Card).
- `Components/elements/` - составные (Header, Navigation, EntityDetails, BackLink, StubPage).
- `src/utils/` - кубики (`dice.ts`), пути к файлам (`assetUrl.ts`), генератор ксеносов (`xenosGenerator.ts`).
- `public/Data/` - таблицы генераторов в JSON, `public/Images/` - картинки.

## Картинки

Всё, что лежит в `public/`, доступно по адресу `base + путь`. Base сайта - `/RPG-Generators/`, поэтому
писать `/Images/x.jpg` нельзя (это адрес от корня домена, будет 404). В коде пишем путь **без** ведущего
слэша относительно `public/` - `EntityDetails` сам добавит base через `assetUrl`:

```tsx
<EntityDetails image="Images/test-astartes.jpg" ... />
```

Картинка в `EntityDetails` необязательна: без `image` блок не показывается (так у ксеносов). Если картинка указана, но не загрузилась, показывается `public/Images/placeholder.svg`.
Советы: JPG/WebP шириной до ~800 px (большие фото тормозят сайт), имена латиницей и без пробелов,
регистр букв в имени важен (на GitHub Pages `Foo.jpg` и `foo.jpg` - разные файлы).

## Генератор ксеносов

Таблицы и бонусы - в `public/Data/Xenos/xenos.json` (источник: Excel «Генератор Ксеносов»).
Менять числа и добавлять классификации можно прямо в JSON, код трогать не нужно.

## Деплой

`.github/workflows/deploy.yml`: Pull Request в `main` - только проверка сборки, push в `main` - сборка и публикация.
Settings → Pages → Source должен быть **GitHub Actions**. Если репозиторий переименуют, поменять `base` в `vite.config.ts`.

## Старый прототип

`index.legasy.html`, `app.js`, `style.css` - первая версия на чистом JS (генератор Астартес). В сборку не входят.
