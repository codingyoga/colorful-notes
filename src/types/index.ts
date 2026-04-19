export type ColorKey =
  | 'rose'
  | 'sky'
  | 'amber'
  | 'emerald'
  | 'violet'
  | 'orange'

export type ThemeMode = 'light' | 'dark'

export type AccentKey = 'coral' | 'violet' | 'mint' | 'sky'

export type Note = {
  id: string
  title: string
  body: string
  tagIds: string[]
  createdAt: string
  updatedAt: string
}

export type Tag = {
  id: string
  label: string
  color: ColorKey
}

export type ThemeState = {
  mode: ThemeMode
  accent: AccentKey
}

export type PersistedState = {
  version: 1
  notes: Note[]
  tags: Tag[]
  theme: ThemeState
}

export type AppAction =
  | { type: 'HYDRATE'; state: PersistedState }
  | { type: 'ADD_NOTE'; note: Note }
  | {
      type: 'UPDATE_NOTE'
      id: string
      updates: Partial<Pick<Note, 'title' | 'body' | 'tagIds'>>
    }
  | { type: 'DELETE_NOTE'; id: string }
  | { type: 'ADD_TAG'; tag: Tag }
  | { type: 'SET_THEME'; theme: Partial<ThemeState> }
