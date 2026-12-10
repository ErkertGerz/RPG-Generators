// Сделал Андрей.
// Две кнопки: «Скачать .txt» и «Скачать .png». Текст и данные для картинки собираются в момент нажатия.
//
//   <DownloadButtons fileName="Зарг" getText={() => toText(...)} getImageData={() => cardData} />

import { useState } from 'react'

import Button from '../ui/Button'
import { renderCardPng } from '../../src/utils/cardImage'
import type { CardImageData } from '../../src/utils/cardImage'
import { downloadBlob, downloadText, safeFileName } from '../../src/utils/download'

type DownloadButtonsProps = {
  /** Имя файла без расширения */
  fileName: string
  getText: () => string
  getImageData: () => CardImageData
  disabled?: boolean
}

function DownloadButtons({ fileName, getText, getImageData, disabled }: DownloadButtonsProps) {
  const [error, setError] = useState('')

  function handleTxt() {
    setError('')
    downloadText(getText(), `${safeFileName(fileName)}.txt`)
  }

  async function handlePng() {
    setError('')
    try {
      const blob = await renderCardPng(getImageData())
      downloadBlob(blob, `${safeFileName(fileName)}.png`)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Не удалось создать картинку')
    }
  }

  return (
    <>
      <Button variant="secondary" onClick={handleTxt} disabled={disabled}>
        Скачать .txt
      </Button>
      <Button variant="secondary" onClick={handlePng} disabled={disabled}>
        Скачать .png
      </Button>
      {error && <span role="alert">{error}</span>}
    </>
  )
}

export default DownloadButtons

// ============================================================
// КАК ЭТО РАБОТАЕТ
// ============================================================
// 1. Компонент ничего не знает про ксеносов: он получает готовые функции getText и getImageData
//    и имя файла. Поэтому подходит и для космодесанта, и для любого другого генератора.
// 2. «.txt»: downloadText кладёт текст в Blob и скачивает его (см. src/utils/download.ts).
// 3. «.png»: renderCardPng рисует карточку на canvas и возвращает Blob. Это асинхронно (Promise), поэтому
//    handlePng помечена async, и мы ждём результат через await.
// 4. Если рисование не удалось (например, canvas недоступен), срабатывает catch, и под кнопками появляется текст ошибки.
// 5. disabled блокирует обе кнопки, пока нечего скачивать (ещё не нажали «Сгенерировать»).
