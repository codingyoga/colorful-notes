import { describe, expect, it } from 'vitest'
import { filterNotes, sortNotesByUpdatedAt } from './noteUtils'
import type { Note } from '../types'

const mk = (overrides: Partial<Note>): Note => ({
  id: '1',
  title: 'A',
  body: 'hello world',
  tagIds: [],
  createdAt: '2020-01-01T00:00:00.000Z',
  updatedAt: '2020-01-01T00:00:00.000Z',
  ...overrides,
})

describe('sortNotesByUpdatedAt', () => {
  it('orders newest first', () => {
    const notes = [
      mk({ id: 'a', updatedAt: '2020-01-01T00:00:00.000Z' }),
      mk({ id: 'b', updatedAt: '2021-01-01T00:00:00.000Z' }),
      mk({ id: 'c', updatedAt: '2019-01-01T00:00:00.000Z' }),
    ]
    const sorted = sortNotesByUpdatedAt(notes).map((n) => n.id)
    expect(sorted).toEqual(['b', 'a', 'c'])
  })
})

describe('filterNotes', () => {
  const notes = [
    mk({ id: '1', title: 'Alpha', body: 'x', tagIds: ['t1'] }),
    mk({ id: '2', title: 'Beta', body: 'alpha snippet', tagIds: ['t2'] }),
    mk({ id: '3', title: 'Gamma', body: 'nope', tagIds: ['t1', 't2'] }),
  ]

  it('filters by search in title or body', () => {
    expect(filterNotes(notes, { search: 'alp', tagIds: [] }).map((n) => n.id)).toEqual([
      '1',
      '2',
    ])
  })

  it('filters by tag OR', () => {
    expect(filterNotes(notes, { search: '', tagIds: ['t2'] }).map((n) => n.id)).toEqual([
      '2',
      '3',
    ])
  })

  it('combines search and tags', () => {
    expect(
      filterNotes(notes, { search: 'gamma', tagIds: ['t2'] }).map((n) => n.id),
    ).toEqual(['3'])
  })
})
