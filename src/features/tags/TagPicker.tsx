import type { Tag } from '../../types'
import { TagChip } from '../../components/TagChip'

type Props = {
  tags: Tag[]
  selectedIds: string[]
  onChange: (tagIds: string[]) => void
}

export function TagPicker({ tags, selectedIds, onChange }: Props) {
  const set = new Set(selectedIds)

  function toggle(id: string) {
    const next = new Set(set)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    onChange([...next])
  }

  return (
    <fieldset className="tag-picker">
      <legend>Tags</legend>
      <div className="tag-picker__chips">
        {tags.map((t) => (
          <TagChip
            key={t.id}
            label={t.label}
            color={t.color}
            pressed={set.has(t.id)}
            onClick={() => toggle(t.id)}
          />
        ))}
      </div>
    </fieldset>
  )
}
