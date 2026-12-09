import { createSignal } from 'solid-js'

export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'hertz-theme'
const DARK_QUERY = '(prefers-color-scheme: dark)'

const systemPrefersDark = () => window.matchMedia(DARK_QUERY).matches

const readStoredTheme = (): Theme | null => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored === 'light' || stored === 'dark' ? stored : null
  } catch {
    // Storage can be unavailable (privacy mode, blocked cookies).
    return null
  }
}

const writeStoredTheme = (value: Theme) => {
  try {
    localStorage.setItem(STORAGE_KEY, value)
  } catch {
    // Persisting is best-effort; the theme still applies for this session.
  }
}

const initialTheme = (): Theme => {
  // index.html applies the same rule before first paint to avoid a flash.
  const applied = document.documentElement.dataset.theme
  if (applied === 'light' || applied === 'dark') {
    return applied
  }

  return readStoredTheme() ?? (systemPrefersDark() ? 'dark' : 'light')
}

const [current, setCurrent] = createSignal<Theme>(initialTheme())

const apply = (value: Theme) => {
  document.documentElement.dataset.theme = value
}

const set = (value: Theme, persist = true) => {
  setCurrent(value)
  apply(value)

  if (persist) {
    writeStoredTheme(value)
  }
}

const toggle = () => {
  set(current() === 'dark' ? 'light' : 'dark')
}

apply(current())

const media = window.matchMedia(DARK_QUERY)

const onSystemChange = (event: MediaQueryListEvent) => {
  // Follow the OS only until the user makes an explicit choice.
  if (!readStoredTheme()) {
    set(event.matches ? 'dark' : 'light', false)
  }
}

media.addEventListener('change', onSystemChange)

if (import.meta.hot) {
  import.meta.hot.dispose(() =>
    media.removeEventListener('change', onSystemChange),
  )
}

export const theme = {
  current,
  isDark: () => current() === 'dark',
  set,
  toggle,
}
