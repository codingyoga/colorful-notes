import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  createDefaultState,
  loadPersistedState,
  savePersistedState,
} from './persist'
import { STORAGE_KEY } from './constants'

describe('persist', () => {
  afterEach(() => {
    localStorage.clear()
    vi.restoreAllMocks()
  })

  it('round-trips state through localStorage', () => {
    const state = createDefaultState()
    state.notes = [
      {
        id: 'n1',
        title: 'Hello',
        body: '# Hi',
        tagIds: ['tag-work'],
        createdAt: '2024-01-01T00:00:00.000Z',
        updatedAt: '2024-01-02T00:00:00.000Z',
      },
    ]
    savePersistedState(state)
    expect(localStorage.getItem(STORAGE_KEY)).toBeTruthy()
    const loaded = loadPersistedState()
    expect(loaded.notes).toHaveLength(1)
    expect(loaded.notes[0].title).toBe('Hello')
    expect(loaded.theme.mode).toBe('light')
  })

  it('returns default state when storage is empty', () => {
    const loaded = loadPersistedState()
    expect(loaded.notes).toEqual([])
    expect(loaded.tags.length).toBeGreaterThan(0)
  })

  it('returns default state when JSON is invalid', () => {
    localStorage.setItem(STORAGE_KEY, 'not-json')
    const loaded = loadPersistedState()
    expect(loaded.version).toBe(1)
    expect(loaded.notes).toEqual([])
  })
})
