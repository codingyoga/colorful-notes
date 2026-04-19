import type { PersistedState, Tag } from '../types'
import { STORAGE_KEY } from './constants'

const DEFAULT_TAGS: Tag[] = [
  { id: 'tag-work', label: 'Work', color: 'rose' },
  { id: 'tag-personal', label: 'Personal', color: 'sky' },
  { id: 'tag-ideas', label: 'Ideas', color: 'amber' },
  { id: 'tag-todo', label: 'Todo', color: 'emerald' },
]

export function createDefaultState(): PersistedState {
  return {
    version: 1,
    notes: [],
    tags: DEFAULT_TAGS,
    theme: { mode: 'light', accent: 'coral' },
  }
}

function isPersistedState(value: unknown): value is PersistedState {
  if (!value || typeof value !== 'object') return false
  const v = value as Record<string, unknown>
  if (v.version !== 1) return false
  if (!Array.isArray(v.notes) || !Array.isArray(v.tags)) return false
  if (!v.theme || typeof v.theme !== 'object') return false
  const t = v.theme as Record<string, unknown>
  if (t.mode !== 'light' && t.mode !== 'dark') return false
  const accents = ['coral', 'violet', 'mint', 'sky'] as const
  if (!accents.includes(t.accent as (typeof accents)[number])) return false
  return true
}

export function loadPersistedState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return createDefaultState()
    const parsed: unknown = JSON.parse(raw)
    if (!isPersistedState(parsed)) return createDefaultState()
    return parsed
  } catch {
    return createDefaultState()
  }
}

export function savePersistedState(state: PersistedState): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}
