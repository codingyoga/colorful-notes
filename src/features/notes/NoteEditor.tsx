import { useState, type Dispatch } from 'react'
import ReactMarkdown from 'react-markdown'
import type { AppAction, Note, Tag } from '../../types'
import { Button } from '../../components/Button'
import { TagPicker } from '../tags/TagPicker'
import { NewTagForm } from '../tags/NewTagForm'

type Props = {
  note: Note
  tags: Tag[]
  dispatch: Dispatch<AppAction>
}

export function NoteEditor({ note, tags, dispatch }: Props) {
  const [showPreview, setShowPreview] = useState(false)

  function update(updates: Partial<Pick<Note, 'title' | 'body' | 'tagIds'>>) {
    dispatch({ type: 'UPDATE_NOTE', id: note.id, updates })
  }

  function handleDelete() {
    if (
      window.confirm(
        'Delete this note? This cannot be undone.',
      )
    ) {
      dispatch({ type: 'DELETE_NOTE', id: note.id })
    }
  }

  return (
    <section className="note-editor" aria-label="Edit note">
      <header className="note-editor__header">
        <label className="sr-only" htmlFor="note-title">
          Title
        </label>
        <input
          id="note-title"
          className="note-editor__title"
          value={note.title}
          onChange={(e) => update({ title: e.target.value })}
          placeholder="Title"
        />
        <div className="note-editor__actions">
          <Button
            variant="ghost"
            type="button"
            onClick={() => setShowPreview((v) => !v)}
            aria-pressed={showPreview}
          >
            {showPreview ? 'Edit' : 'Preview'}
          </Button>
          <Button variant="danger" type="button" onClick={handleDelete}>
            Delete
          </Button>
        </div>
      </header>

      {showPreview ? (
        <div className="note-editor__preview markdown-body">
          <ReactMarkdown>{note.body || '*Nothing to preview*'}</ReactMarkdown>
        </div>
      ) : (
        <label className="note-editor__body-label">
          <span className="sr-only">Body</span>
          <textarea
            className="note-editor__body"
            value={note.body}
            onChange={(e) => update({ body: e.target.value })}
            placeholder="Write Markdown…"
            spellCheck
          />
        </label>
      )}

      <TagPicker
        tags={tags}
        selectedIds={note.tagIds}
        onChange={(tagIds) => update({ tagIds })}
      />
      <NewTagForm
        existingLabels={new Set(tags.map((t) => t.label.toLowerCase()))}
        onCreate={(tag) => {
          dispatch({ type: 'ADD_TAG', tag })
          update({ tagIds: [...note.tagIds, tag.id] })
        }}
      />
    </section>
  )
}
