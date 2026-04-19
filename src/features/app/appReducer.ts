import type { AppAction, Note, PersistedState } from '../../types'
import { newId } from '../../lib/id'

function touch(note: Note, updates: Partial<Note>): Note {
  const next = { ...note, ...updates }
  if (
    updates.title !== undefined ||
    updates.body !== undefined ||
    updates.tagIds !== undefined
  ) {
    next.updatedAt = new Date().toISOString()
  }
  return next
}

export function appReducer(
  state: PersistedState,
  action: AppAction,
): PersistedState {
  switch (action.type) {
    case 'HYDRATE':
      return action.state
    case 'ADD_NOTE':
      return { ...state, notes: [action.note, ...state.notes] }
    case 'UPDATE_NOTE': {
      const notes = state.notes.map((n) =>
        n.id === action.id ? touch(n, action.updates) : n,
      )
      return { ...state, notes }
    }
    case 'DELETE_NOTE':
      return {
        ...state,
        notes: state.notes.filter((n) => n.id !== action.id),
      }
    case 'ADD_TAG':
      if (state.tags.some((t) => t.id === action.tag.id)) return state
      return { ...state, tags: [...state.tags, action.tag] }
    case 'SET_THEME':
      return {
        ...state,
        theme: {
          mode: action.theme.mode ?? state.theme.mode,
          accent: action.theme.accent ?? state.theme.accent,
        },
      }
    default:
      return state
  }
}

export function createEmptyNote(): Note {
  const now = new Date().toISOString()
  return {
    id: newId(),
    title: 'Untitled',
    body: '',
    tagIds: [],
    createdAt: now,
    updatedAt: now,
  }
}
