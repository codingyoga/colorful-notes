import { useCallback, useEffect, useReducer } from 'react'
import { appReducer } from '../features/app/appReducer'
import { loadPersistedState, savePersistedState } from '../storage/persist'

export function usePersistedAppState() {
  const [state, dispatch] = useReducer(
    appReducer,
    undefined,
    () => loadPersistedState(),
  )

  useEffect(() => {
    const id = window.setTimeout(() => {
      savePersistedState(state)
    }, 300)
    return () => window.clearTimeout(id)
  }, [state])

  const flush = useCallback(() => {
    savePersistedState(state)
  }, [state])

  return { state, dispatch, flush }
}
