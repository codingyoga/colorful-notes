import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import { STORAGE_KEY } from './storage/constants'

describe('App', () => {
  afterEach(() => {
    localStorage.clear()
    vi.restoreAllMocks()
  })

  it('renders the app shell', () => {
    render(<App />)
    expect(
      screen.getByRole('heading', { level: 1, name: /colorful notes/i }),
    ).toBeInTheDocument()
  })

  it('creates a note from the empty state and persists title', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(
      screen.getByRole('button', { name: /create your first note/i }),
    )

    const title = screen.getByLabelText(/^title$/i)
    await user.clear(title)
    await user.type(title, 'My first note')

    expect(title).toHaveValue('My first note')

    await waitFor(() => {
      const raw = localStorage.getItem(STORAGE_KEY)
      expect(raw).toBeTruthy()
      const data = JSON.parse(raw!) as { notes: { title: string }[] }
      expect(data.notes.some((n) => n.title === 'My first note')).toBe(true)
    })
  })

  it('toggles preview for markdown body', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(
      screen.getByRole('button', { name: /create your first note/i }),
    )

    const body = screen.getByRole('textbox', { name: /^body$/i })
    await user.type(body, '# Hello **world**')

    await user.click(screen.getByRole('button', { name: /^preview$/i }))
    const preview = document.querySelector('.note-editor__preview')
    expect(preview).toBeTruthy()
    expect(within(preview as HTMLElement).getByRole('heading', { level: 1 })).toHaveTextContent(
      'Hello world',
    )
  })
})
