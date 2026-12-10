// Сделал Андрей.
// Окно «Как это работает» с описанием и списками плюсов и минусов.
// Один и тот же вид для всех генераторов, меняются только тексты.
//
//   <ProsConsModal isOpen={open} onClose={close} title="Как это работает"
//     intro={<p>...</p>} pros={['Быстро']} cons={['Нет сохранения']} />

import type { ReactNode } from 'react'

import Modal from '../ui/Modal'

type ProsConsModalProps = {
  isOpen: boolean
  onClose: () => void
  title: string
  /** Вступление: обычно один-два абзаца <p> */
  intro?: ReactNode
  /** Если список пустой или не передан, раздел не показывается */
  pros?: string[]
  cons?: string[]
}

function ProsConsModal({ isOpen, onClose, title, intro, pros = [], cons = [] }: ProsConsModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      {intro}

      {pros.length > 0 && (
        <>
          <h3>Плюсы</h3>
          <ul className="modal-list">
            {pros.map((item) => (
              <li key={item}>+ {item}</li>
            ))}
          </ul>
        </>
      )}

      {cons.length > 0 && (
        <>
          <h3>Минусы</h3>
          <ul className="modal-list">
            {cons.map((item) => (
              <li key={item}>− {item}</li>
            ))}
          </ul>
        </>
      )}
    </Modal>
  )
}

export default ProsConsModal


// ============================================================
// КАК ЭТО РАБОТАЕТ
// ============================================================
// 1. Это обёртка над универсальным Modal. Modal отвечает за окно (затемнение, крестик, закрытие по Escape),
//    а ProsConsModal знает только про содержимое: вступление, плюсы и минусы.
// 2. Пропсы: isOpen и onClose управляют показом (состояние хранит страница), title - заголовок окна,
//    intro - любая разметка вступления (ReactNode), pros и cons - массивы строк.
// 3. Списки строятся через .map(): для каждой строки рисуется <li>. key={item} нужен React, чтобы различать элементы списка.
// 4. Знаки «+» и «−» добавляются здесь, поэтому в массивах пишем чистый текст.
// 5. Для другого генератора достаточно передать другие тексты, разметку писать заново не нужно.
