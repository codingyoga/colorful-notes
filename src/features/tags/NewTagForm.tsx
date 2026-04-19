import { useState } from 'react'
import type { ColorKey, Tag } from '../../types'
import { newId } from '../../lib/id'
import { Button } from '../../components/Button'

const PALETTE: ColorKey[] = [
  'rose',
  'sky',
  'amber',
  'emerald',
  'violet',
  'orange',
]

type Props = {
  existingLabels: Set<string>
  onCreate: (tag: Tag) => void
}

export function NewTagForm({ existingLabels, onCreate }: Props) {
  const [label, setLabel] = useState('')
  const [color, setColor] = useState<ColorKey>('violet')

  function submit(e: React.FormEvent) {
    e.preventDefault()
    const trimmed = label.trim()
    if (!trimmed) return
    const key = trimmed.toLowerCase()
    if (existingLabels.has(key)) return
    onCreate({ id: newId(), label: trimmed, color })
    setLabel('')
  }

  return (
    <form className="new-tag-form" onSubmit={submit}>
      <label className="new-tag-form__label">
        New tag
        <input
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder="Label"
          maxLength={40}
        />
      </label>
      <div className="new-tag-form__palette" role="list">
        {PALETTE.map((c) => (
          <button
            key={c}
            type="button"
            className={`palette-dot palette-dot--${c}${color === c ? ' palette-dot--active' : ''}`}
            aria-label={`Color ${c}`}
            aria-pressed={color === c}
            onClick={() => setColor(c)}
          />
        ))}
      </div>
      <Button type="submit" variant="ghost">
        Add tag
      </Button>
    </form>
  )
}
