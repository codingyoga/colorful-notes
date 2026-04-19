import { useEffect } from 'react'
import type { ThemeState } from '../types'

export function useThemeDocument(theme: ThemeState) {
  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = theme.mode
    root.dataset.accent = theme.accent
  }, [theme])
}
