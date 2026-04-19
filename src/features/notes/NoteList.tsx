import type { Note, Tag } from '../../types'
import { TagChip } from '../../components/TagChip'

type Props = {
  notes: Note[]
  tagsById: Map<string, Tag>
  selectedId: string | null
  onSelect: (id: string) => void
}

export function NoteList({ notes, tagsById, selectedId, onSelect }: Props) {
  if (notes.length === 0) {
    return (
      <div className="note-list note-list--empty">
        <p>No notes match your filters.</p>
        <p className="muted">Try clearing search or tag filters, or create a new note.</p>
      </div>
    )
  }

  return (
    <ul className="note-list" role="listbox" aria-label="Notes">
      {notes.map((note) => {
        const active = note.id === selectedId
        return (
          <li key={note.id} role="none">
            <button
              type="button"
              role="option"
              aria-selected={active}
              className={`note-list__item${active ? ' note-list__item--active' : ''}`}
              onClick={() => onSelect(note.id)}
            >
              <span className="note-list__title">
                {note.title.trim() || 'Untitled'}
              </span>
              <span className="note-list__meta">
                {new Date(note.updatedAt).toLocaleString(undefined, {
                  dateStyle: 'medium',
                  timeStyle: 'short',
                })}
              </span>
              {note.tagIds.length > 0 && (
                <span className="note-list__tags">
                  {note.tagIds.map((id) => {
                    const tag = tagsById.get(id)
                    if (!tag) return null
                    return (
                      <TagChip
                        key={id}
                        label={tag.label}
                        color={tag.color}
                      />
                    )
                  })}
                </span>
              )}
            </button>
          </li>
        )
      })}
    </ul>
  )
}
