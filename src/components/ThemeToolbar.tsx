import type { AccentKey, ThemeMode } from '../types'
import { Button } from './Button'

const ACCENTS: AccentKey[] = ['coral', 'violet', 'mint', 'sky']

type Props = {
  mode: ThemeMode
  accent: AccentKey
  onModeChange: (mode: ThemeMode) => void
  onAccentChange: (accent: AccentKey) => void
}

export function ThemeToolbar({
  mode,
  accent,
  onModeChange,
  onAccentChange,
}: Props) {
  return (
    <div className="theme-toolbar" role="group" aria-label="Theme">
      <div className="theme-toolbar__row">
        <span className="theme-toolbar__label">Appearance</span>
        <div className="segmented">
          <Button
            variant={mode === 'light' ? 'primary' : 'ghost'}
            className="segmented__btn"
            onClick={() => onModeChange('light')}
            aria-pressed={mode === 'light'}
          >
            Light
          </Button>
          <Button
            variant={mode === 'dark' ? 'primary' : 'ghost'}
            className="segmented__btn"
            onClick={() => onModeChange('dark')}
            aria-pressed={mode === 'dark'}
          >
            Dark
          </Button>
        </div>
      </div>
      <div className="theme-toolbar__row">
        <span className="theme-toolbar__label">Accent</span>
        <div className="accent-row" role="list">
          {ACCENTS.map((a) => (
            <button
              key={a}
              type="button"
              className={`accent-swatch accent-swatch--${a}${accent === a ? ' accent-swatch--active' : ''}`}
              aria-label={`Accent ${a}`}
              aria-pressed={accent === a}
              onClick={() => onAccentChange(a)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
