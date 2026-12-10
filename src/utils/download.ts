// Сделал Андрей.
// Скачивание файлов из браузера без сервера: собираем Blob, делаем временную ссылку и «кликаем» по ней.
//
//   downloadText('Привет', 'hello.txt')
//   downloadBlob(pngBlob, 'card.png')

/** Убирает из имени символы, которые нельзя в имени файла, пробелы заменяет на «_» */
export function safeFileName(name: string): string {
  const cleaned = name.trim().replace(/[\\/:*?"<>|]+/g, '').replace(/\s+/g, '_')
  return cleaned || 'card'
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.append(link)
  link.click()
  link.remove()
  // Освобождаем память чуть позже, чтобы браузер успел начать скачивание
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function downloadText(text: string, filename: string): void {
  // ﻿ (BOM) помогает старым программам (Блокнот) понять, что файл в UTF-8 и русские буквы не превратятся в «кракозябры»
  downloadBlob(new Blob(['﻿', text], { type: 'text/plain;charset=utf-8' }), filename)
}

// ============================================================
// КАК ЭТО РАБОТАЕТ
// ============================================================
// 1. Blob - это «файл в памяти браузера». Мы собираем его из текста или из нарисованной картинки.
// 2. URL.createObjectURL(blob) выдаёт временный адрес (blob:...), по которому этот файл можно открыть.
// 3. Невидимая ссылка <a download="имя.txt"> с этим адресом, после click() браузер скачивает файл под нужным именем.
// 4. Потом ссылку удаляем, а адрес освобождаем через revokeObjectURL (иначе память не очистится до закрытия вкладки).
// 5. safeFileName нужна, потому что в именах файлов нельзя символы \ / : * ? " < > |, а имя ксеноса вводит пользователь.
