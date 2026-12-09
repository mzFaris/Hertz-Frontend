import { Show } from 'solid-js'
import { theme } from '../theme/themeStore'
import './ThemeToggle.css'

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4.5" fill="currentColor" />
      <g
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        fill="none"
      >
        <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4" />
      </g>
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"
        fill="currentColor"
      />
    </svg>
  )
}

export default function ThemeToggle() {
  const label = () =>
    theme.isDark() ? 'Switch to light theme' : 'Switch to dark theme'

  return (
    <button
      type="button"
      class="theme-toggle"
      aria-label={label()}
      title={label()}
      onClick={() => theme.toggle()}
    >
      {/* Show the theme the button will switch to. */}
      <Show when={theme.isDark()} fallback={<MoonIcon />}>
        <SunIcon />
      </Show>
    </button>
  )
}
