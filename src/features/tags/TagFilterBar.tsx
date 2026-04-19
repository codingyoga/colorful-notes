import type { Tag } from '../../types'
import { TagChip } from '../../components/TagChip'

type Props = {
  tags: Tag[]
  selectedTagIds: string[]
  onToggle: (tagId: string) => void
}

export function TagFilterBar({ tags, selectedTagIds, onToggle }: Props) {
  const set = new Set(selectedTagIds)
  return (
    <div className="tag-filter-bar">
      <span className="tag-filter-bar__label">Filter by tag</span>
      <div className="tag-filter-bar__chips">
        {tags.map((t) => (
          <TagChip
            key={t.id}
            label={t.label}
            color={t.color}
            selectable
            pressed={set.has(t.id)}
            onClick={() => onToggle(t.id)}
          />
        ))}
      </div>
    </div>
  )
}
