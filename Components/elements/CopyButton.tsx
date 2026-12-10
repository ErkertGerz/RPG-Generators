// Сделал Андрей.
// Кнопка «Копировать»: кладёт текст в буфер обмена и пишет рядом «Скопировано» или ошибку.
// Текст передаём функцией (getText), чтобы он собирался в момент нажатия и был свежим.
//
//   <CopyButton getText={() => toText(character)} disabled={!character} />

import { useState } from 'react'
import type { ComponentProps } from 'react'

import Button from '../ui/Button'

type CopyButtonProps = Omit<ComponentProps<typeof Button>, 'onClick' | 'children'> & {
  getText: () => string
  label?: string
}

function CopyButton({ getText, label = 'Копировать текст', variant = 'secondary', ...rest }: CopyButtonProps) {
  const [status, setStatus] = useState('')

  async function handleClick() {
    try {
      await navigator.clipboard.writeText(getText())
      setStatus('Скопировано')
    } catch {
      setStatus('Не удалось скопировать')
    }
  }

  return (
    <>
      <Button variant={variant} onClick={handleClick} {...rest}>
        {label}
      </Button>
      {status && <span role="status">{status}</span>}
    </>
  )
}

export default CopyButton


// ============================================================
// КАК ЭТО РАБОТАЕТ
// ============================================================
// 1. Внутри кнопка Button и состояние status (текст «Скопировано» или ошибка).
// 2. По клику вызывается getText() - функция, которую передаёт страница. Текст собирается именно в момент нажатия,
//    поэтому в буфер попадает самый свежий результат генерации, а не старый.
// 3. navigator.clipboard.writeText(...) асинхронный, поэтому handleClick объявлен как async и использует await.
//    Если браузер запретил доступ к буферу (нет https, нет разрешения), срабатывает catch и показывается ошибка.
// 4. Omit<ComponentProps<typeof Button>, 'onClick' | 'children'> - тип «все пропсы Button, кроме onClick и children»:
//    их мы задаём сами. Остальное (disabled, variant) пробрасывается через ...rest.
// 5. role="status" у подписи: скринридер сам озвучит появившееся сообщение.
