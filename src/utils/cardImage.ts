// Сделал Андрей.
// Рисует карточку (заголовок, таблицы «название - значение», списки) в PNG через canvas.
// Данные в том же формате, что у компонента EntityDetails, поэтому годится для любого генератора.

export type CardImageData = {
  title: string
  subtitle: string
  sections: { title: string; characteristics: { label: string; value: string }[] }[]
  lists: { title: string; items: string[] }[]
}

const WIDTH = 900 // ширина картинки в обычных пикселях
const SCALE = 2 // рисуем в 2 раза крупнее, чтобы текст был чётким
const MARGIN = 32
const PANEL_PAD = 18
const FONT = 'Georgia, "Times New Roman", serif'

const COLORS = {
  background: '#1b131e',
  frame: '#a300c0',
  panel: '#ffffff',
  panelTitle: '#190529',
  label: '#661169',
  value: '#443549',
  line: '#d4cbd9',
  title: '#ffffff',
}

/** Переносит текст по словам, чтобы каждая строка влезала в maxWidth */
function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const lines: string[] = []
  let current = ''
  for (const word of text.split(' ')) {
    const attempt = current ? `${current} ${word}` : word
    if (current && ctx.measureText(attempt).width > maxWidth) {
      lines.push(current)
      current = word
    } else {
      current = attempt
    }
  }
  if (current) lines.push(current)
  return lines
}

/**
 * Проходит по всей карточке сверху вниз. При draw=false только считает высоту,
 * при draw=true ещё и рисует. Возвращает нижнюю границу (то есть нужную высоту).
 */
function layout(ctx: CanvasRenderingContext2D, data: CardImageData, draw: boolean): number {
  const innerWidth = WIDTH - MARGIN * 2
  const textWidth = innerWidth - PANEL_PAD * 2
  let y = MARGIN

  ctx.textBaseline = 'top'

  // Заголовок и подзаголовок
  ctx.font = `bold 40px ${FONT}`
  if (draw) {
    ctx.fillStyle = COLORS.title
    ctx.fillText(data.title, MARGIN, y)
  }
  y += 52

  ctx.font = `22px ${FONT}`
  const subtitleLines = wrapText(ctx, data.subtitle, innerWidth)
  for (const line of subtitleLines) {
    if (draw) {
      ctx.fillStyle = COLORS.title
      ctx.fillText(line, MARGIN, y)
    }
    y += 30
  }
  y += 14

  // Белая панель с заголовком. body(top) рисует содержимое (если drawing=true) и возвращает нижнюю границу.
  // Содержимое вызываем дважды: сначала только измеряем (чтобы узнать высоту белого фона), потом рисуем поверх него.
  let drawing = false

  function panel(title: string, body: (top: number) => number) {
    const top = y
    const bodyTop = top + PANEL_PAD + 36

    drawing = false
    const bodyBottom = body(bodyTop)
    const height = bodyBottom + PANEL_PAD - top

    if (draw) {
      ctx.fillStyle = COLORS.panel
      ctx.fillRect(MARGIN, top, innerWidth, height)
      ctx.fillStyle = COLORS.panelTitle
      ctx.font = `bold 24px ${FONT}`
      ctx.fillText(title, MARGIN + PANEL_PAD, top + PANEL_PAD)
      drawing = true
      body(bodyTop)
      drawing = false
    }
    y = top + height + 16
  }

  for (const section of data.sections) {
    panel(section.title, (top) => {
      let rowY = top
      ctx.font = `20px ${FONT}`
      for (const item of section.characteristics) {
        if (drawing) {
          ctx.font = `20px ${FONT}`
          ctx.fillStyle = COLORS.label
          ctx.textAlign = 'left'
          ctx.fillText(item.label, MARGIN + PANEL_PAD, rowY + 6)
          ctx.font = `bold 20px ${FONT}`
          ctx.fillStyle = COLORS.value
          ctx.textAlign = 'right'
          ctx.fillText(item.value, MARGIN + innerWidth - PANEL_PAD, rowY + 6)
          ctx.textAlign = 'left'
          ctx.fillStyle = COLORS.line
          ctx.fillRect(MARGIN + PANEL_PAD, rowY + 36, textWidth, 1)
        }
        rowY += 38
      }
      return rowY
    })
  }

  for (const list of data.lists) {
    panel(list.title, (top) => {
      let rowY = top
      ctx.font = `20px ${FONT}`
      const items = list.items.length ? list.items : ['Нет']
      for (const item of items) {
        const bullet = list.items.length ? '• ' : ''
        const lines = wrapText(ctx, bullet + item, textWidth)
        for (const line of lines) {
          if (drawing) {
            ctx.font = `20px ${FONT}`
            ctx.fillStyle = COLORS.value
            ctx.fillText(line, MARGIN + PANEL_PAD, rowY)
          }
          rowY += 28
        }
        rowY += 4
      }
      return rowY
    })
  }

  return y + MARGIN - 16
}

/** Рисует карточку и возвращает PNG */
export function renderCardPng(data: CardImageData): Promise<Blob> {
  // 1. Пробный canvas только для измерения высоты
  const probe = document.createElement('canvas').getContext('2d')
  if (!probe) return Promise.reject(new Error('Canvas недоступен в этом браузере'))
  const height = Math.ceil(layout(probe, data, false))

  // 2. Настоящий canvas нужного размера
  const canvas = document.createElement('canvas')
  canvas.width = WIDTH * SCALE
  canvas.height = height * SCALE
  const ctx = canvas.getContext('2d')
  if (!ctx) return Promise.reject(new Error('Canvas недоступен в этом браузере'))
  ctx.scale(SCALE, SCALE)

  ctx.fillStyle = COLORS.background
  ctx.fillRect(0, 0, WIDTH, height)
  layout(ctx, data, true)
  ctx.strokeStyle = COLORS.frame
  ctx.lineWidth = 4
  ctx.strokeRect(2, 2, WIDTH - 4, height - 4)

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('Не удалось создать PNG'))), 'image/png')
  })
}

// ============================================================
// КАК ЭТО РАБОТАЕТ
// ============================================================
// 1. <canvas> - это «холст»: на нём можно рисовать прямоугольники и текст командами (fillRect, fillText),
//    а потом превратить результат в картинку (toBlob). Скрытый canvas на странице показывать не нужно.
// 2. Высота картинки заранее неизвестна: она зависит от числа строк и переноса длинных текстов. Поэтому layout() вызывается
//    дважды: сначала draw=false (только измеряем, ничего не рисуем), затем на canvas нужной высоты с draw=true.
// 3. wrapText режет длинную строку по словам. ctx.measureText(...).width говорит, сколько пикселей займёт текст.
//    Если слово не влезает, начинаем новую строку.
// 4. Каждая панель (таблица или список) тоже считается в два шага: сначала измеряем высоту, чтобы нарисовать белый фон,
//    и только потом поверх него рисуем текст (иначе фон закрыл бы текст).
// 5. SCALE = 2: canvas в два раза больше, чем размер на странице, а ctx.scale(2, 2) масштабирует команды рисования.
//    Благодаря этому PNG чёткий на экранах с высокой плотностью.
// 6. Данные в формате CardImageData совпадают по форме с тем, что принимает EntityDetails, поэтому для других
//    генераторов (космодесант) этот код переиспользуется без изменений.
