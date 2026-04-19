import { useEffect, useMemo, useState } from 'react'
import { usePersistedAppState } from './hooks/usePersistedAppState'
import { useThemeDocument } from './hooks/useThemeDocument'
import { sortNotesByUpdatedAt, filterNotes } from './lib/noteUtils'
import { createEmptyNote } from './features/app/appReducer'
import { ThemeToolbar } from './components/ThemeToolbar'
import { Button } from './components/Button'
import { TagFilterBar } from './features/tags/TagFilterBar'
import { NoteList } from './features/notes/NoteList'
import { NoteEditor } from './features/notes/NoteEditor'
import { EmptyNotesHero } from './features/notes/EmptyNotesHero'

function App() {
  const { state, dispatch, flush } = usePersistedAppState()
  useThemeDocument(state.theme)

  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [filterTagIds, setFilterTagIds] = useState<string[]>([])

  const tagsById = useMemo(
    () => new Map(state.tags.map((t) => [t.id, t])),
    [state.tags],
  )

  const sorted = useMemo(
    () => sortNotesByUpdatedAt(state.notes),
    [state.notes],
  )

  const filtered = useMemo(
    () => filterNotes(sorted, { search, tagIds: filterTagIds }),
    [sorted, search, filterTagIds],
  )

  const resolvedSelectedId = useMemo(() => {
    const valid =
      selectedId !== null && state.notes.some((n) => n.id === selectedId)
        ? selectedId
        : null
    return valid ?? filtered[0]?.id ?? null
  }, [selectedId, state.notes, filtered])

  const selectedNote = useMemo(
    () =>
      resolvedSelectedId
        ? state.notes.find((n) => n.id === resolvedSelectedId)
        : undefined,
    [resolvedSelectedId, state.notes],
  )

  useEffect(() => {
    const onUnload = () => flush()
    window.addEventListener('beforeunload', onUnload)
    return () => window.removeEventListener('beforeunload', onUnload)
  }, [flush])

  function toggleFilterTag(id: string) {
    setFilterTagIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    )
  }

  function handleNewNote() {
    const note = createEmptyNote()
    dispatch({ type: 'ADD_NOTE', note })
    setSelectedId(note.id)
  }

  return (
    <div className="app-shell">
      <aside className="sidebar" aria-label="Notes sidebar">
        <header className="sidebar__header">
          <h1 className="app-title">Colorful Notes</h1>
          <ThemeToolbar
            mode={state.theme.mode}
            accent={state.theme.accent}
            onModeChange={(mode) => dispatch({ type: 'SET_THEME', theme: { mode } })}
            onAccentChange={(accent) =>
              dispatch({ type: 'SET_THEME', theme: { accent } })
            }
          />
        </header>

        <label className="search-field">
          <span className="search-field__label">Search</span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notes…"
            type="search"
          />
        </label>

        <TagFilterBar
          tags={state.tags}
          selectedTagIds={filterTagIds}
          onToggle={toggleFilterTag}
        />

        <div className="sidebar__actions">
          <Button type="button" onClick={handleNewNote}>
            New note
          </Button>
        </div>

        <div className="sidebar__list">
          {state.notes.length === 0 ? (
            <p className="muted sidebar__hint">No notes yet.</p>
          ) : filtered.length === 0 ? (
            <div className="note-list note-list--empty">
              <p>No notes match your filters.</p>
              <p className="muted">Try adjusting search or tags.</p>
            </div>
          ) : (
            <NoteList
              notes={filtered}
              tagsById={tagsById}
              selectedId={resolvedSelectedId}
              onSelect={setSelectedId}
            />
          )}
        </div>
      </aside>

      <main className="main-panel">
        {state.notes.length === 0 ? (
          <EmptyNotesHero onCreate={handleNewNote} />
        ) : selectedNote ? (
          <NoteEditor
            key={selectedNote.id}
            note={selectedNote}
            tags={state.tags}
            dispatch={dispatch}
          />
        ) : (
          <p className="muted main-panel__placeholder">Select a note to edit.</p>
        )}
      </main>
    </div>
  )
}

export default App
