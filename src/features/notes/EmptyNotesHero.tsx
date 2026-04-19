import { Button } from '../../components/Button'

type Props = {
  onCreate: () => void
}

export function EmptyNotesHero({ onCreate }: Props) {
  return (
    <div className="empty-hero">
      <h2>Welcome to Colorful Notes</h2>
      <p className="muted">
        Local Markdown notes with colored tags and themes. Everything stays in
        your browser.
      </p>
      <Button type="button" onClick={onCreate}>
        Create your first note
      </Button>
    </div>
  )
}
