// Сделал Андрей.
// Загрузка JSON из public/Data. Путь строится от BASE_URL (в vite.config.ts это '/RPG-Generators/'),
// иначе на GitHub Pages запрос на '/Data/...' вернёт 404.
//
// Пример:
//   const { data, loading, error } = useData<SpaceMarineData>('Akhetyps/space_marine.json')

import { useEffect, useState } from 'react'

type DataState<T> = {
  data: T | null
  loading: boolean
  error: string | null
}

/** Полный URL файла из public/Data с учётом base-пути проекта */
export function dataUrl(path: string): string {
  return `${import.meta.env.BASE_URL}Data/${path.replace(/^\/+/, '')}`
}

/** Загружает JSON по пути относительно public/Data. Сам отменяет запрос при смене пути или уходе со страницы. */
export function useData<T>(path: string): DataState<T> {
  const [state, setState] = useState<DataState<T>>({
    data: null,
    loading: true,
    error: null,
  })

  useEffect(() => {
    const controller = new AbortController()
    const url = dataUrl(path)

    setState({ data: null, loading: true, error: null })

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Не удалось загрузить ${url} (HTTP ${res.status})`)
        return res.json() as Promise<T>
      })
      .then((data) => setState({ data, loading: false, error: null }))
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return
        const message = err instanceof Error ? err.message : String(err)
        setState({ data: null, loading: false, error: message })
      })

    return () => controller.abort()
  }, [path])

  return state
}


// ============================================================
// КАК ЭТО РАБОТАЕТ
// ============================================================
// 1. dataUrl(path) собирает адрес файла: import.meta.env.BASE_URL (у нас '/RPG-Generators/') + 'Data/' + path.
//    Без BASE_URL на GitHub Pages запрос шёл бы на корень домена и вернул бы 404.
// 2. useData<T> - собственный хук. <T> - тип данных, которые ждём (например, XenosData). Хук хранит состояние
//    { data, loading, error }: сначала loading=true, после ответа - данные или ошибка.
// 3. useEffect запускается при первом показе страницы и при смене path. Внутри fetch загружает JSON.
//    Проверка res.ok нужна, потому что fetch не считает ответ 404 ошибкой сам.
// 4. AbortController отменяет запрос, если пользователь ушёл со страницы раньше, чем он завершился
//    (функция, которую возвращает useEffect, - это «уборка» и вызывает controller.abort()).
//    Ошибку AbortError мы игнорируем, потому что отмена - это нормальная ситуация, а не сбой.
// 5. Приведение `as Promise<T>` только говорит TypeScript, какой тип у JSON. Реальной проверки формата во время работы нет,
//    поэтому структура JSON должна совпадать с типами.
