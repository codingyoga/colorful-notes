import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode
  variant?: 'primary' | 'ghost' | 'danger'
}

export function Button({
  children,
  variant = 'primary',
  className = '',
  type = 'button',
  ...rest
}: Props) {
  const variantClass =
    variant === 'ghost'
      ? 'btn-ghost'
      : variant === 'danger'
        ? 'btn-danger'
        : 'btn-primary'
  return (
    <button type={type} className={`btn ${variantClass} ${className}`.trim()} {...rest}>
      {children}
    </button>
  )
}
