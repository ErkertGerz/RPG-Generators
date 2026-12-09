
import type { ComponentProps } from 'react'

// Допустимые варианты оформления кнопки
type ButtonVariant = 'primary' | 'secondary' | 'danger'

// Свойства нашего компонента
type ButtonProps = ComponentProps<'button'> & {
  variant?: ButtonVariant
}

function Button({
  variant = 'primary',
  type = 'button',
  className,
  children,
  ...rest
}: ButtonProps) {
  const buttonClassName = [
    'ui-button',
    `ui-button--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button
      type={type}
      className={buttonClassName}
      {...rest}
    >
      {children}
    </button>
  )
}

export default Button
