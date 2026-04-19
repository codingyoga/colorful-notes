import type { ColorKey } from '../types'

type Props = {
  label: string
  color: ColorKey
  onClick?: () => void
  pressed?: boolean
  /** When true, looks like a filter toggle */
  selectable?: boolean
}

export function TagChip({
  label,
  color,
  onClick,
  pressed,
  selectable,
}: Props) {
  const interactive = Boolean(onClick)
  return (
    <span
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-pressed={interactive && pressed !== undefined ? pressed : undefined}
      data-tag-color={color}
      data-pressed={pressed ? 'true' : undefined}
      data-selectable={selectable ? 'true' : undefined}
      className={`tag-chip ${interactive ? 'tag-chip--interactive' : ''}`}
      onClick={onClick}
      onKeyDown={
        interactive
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onClick?.()
              }
            }
          : undefined
      }
    >
      {label}
    </span>
  )
}
