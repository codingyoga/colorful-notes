import type { Note } from '../types'

export function sortNotesByUpdatedAt(notes: Note[]): Note[] {
  return [...notes].sort(
    (a, b) =>
      new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
  )
}

export type NoteListFilters = {
  search: string
  /** If non-empty, note must include at least one of these tag ids */
  tagIds: string[]
}

export function filterNotes(notes: Note[], filters: NoteListFilters): Note[] {
  const q = filters.search.trim().toLowerCase()
  const tagSet = new Set(filters.tagIds)

  return notes.filter((note) => {
    if (q) {
      const inTitle = note.title.toLowerCase().includes(q)
      const inBody = note.body.toLowerCase().includes(q)
      if (!inTitle && !inBody) return false
    }
    if (tagSet.size > 0) {
      const hasAny = note.tagIds.some((id) => tagSet.has(id))
      if (!hasAny) return false
    }
    return true
  })
}
