import { createSignal } from 'solid-js'
import { DEMO_TRACKS, type Track } from './tracks'

// Playback state is deliberately module-level so audio keeps playing when the
// page content (and, later, routes) unmounts and remounts.
const audio = new Audio()
audio.preload = 'metadata'

const [currentIndex, setCurrentIndex] = createSignal(0)
const [isPlaying, setIsPlaying] = createSignal(false)
const [isBuffering, setIsBuffering] = createSignal(false)
const [currentTime, setCurrentTime] = createSignal(0)
const [duration, setDuration] = createSignal(0)
const [error, setError] = createSignal<string | null>(null)

const currentTrack = (): Track => DEMO_TRACKS[currentIndex()]

const progress = () => {
  const total = duration()
  return total > 0 ? Math.min(100, (currentTime() / total) * 100) : 0
}

const syncDuration = () => {
  const value = audio.duration
  setDuration(Number.isFinite(value) ? value : 0)
}

const play = () => {
  setError(null)
  setIsBuffering(true)

  void audio.play().catch(() => {
    setIsPlaying(false)
    setIsBuffering(false)
    setError('Unable to play this track')
  })
}

const pause = () => {
  audio.pause()
  setIsBuffering(false)
}

const togglePlay = () => {
  if (audio.paused) {
    play()
  } else {
    pause()
  }
}

const loadTrack = (index: number, autoplay: boolean) => {
  const nextIndex = (index + DEMO_TRACKS.length) % DEMO_TRACKS.length
  const track = DEMO_TRACKS[nextIndex]

  setCurrentIndex(nextIndex)
  setCurrentTime(0)
  setDuration(0)
  setError(null)
  setIsBuffering(true)

  audio.src = track.audioUrl
  audio.load()

  if (autoplay) {
    play()
  } else {
    setIsBuffering(false)
  }
}

const skip = (offset: number, autoplay = !audio.paused) => {
  loadTrack(currentIndex() + offset, autoplay)
}

const next = () => skip(1)
const previous = () => skip(-1)

audio.addEventListener('play', () => setIsPlaying(true))
audio.addEventListener('playing', () => {
  setIsPlaying(true)
  setIsBuffering(false)
})
audio.addEventListener('pause', () => {
  setIsPlaying(false)
  setIsBuffering(false)
})
audio.addEventListener('waiting', () => setIsBuffering(true))
audio.addEventListener('canplay', () => setIsBuffering(false))
audio.addEventListener('loadedmetadata', syncDuration)
audio.addEventListener('durationchange', syncDuration)
audio.addEventListener('timeupdate', () => setCurrentTime(audio.currentTime))
audio.addEventListener('ended', () => loadTrack(currentIndex() + 1, true))
audio.addEventListener('error', () => {
  setIsPlaying(false)
  setIsBuffering(false)
  setError('Audio is unavailable')
})

audio.src = DEMO_TRACKS[0].audioUrl

if (import.meta.hot) {
  import.meta.hot.dispose(() => audio.pause())
}

export const player = {
  tracks: DEMO_TRACKS,
  currentTrack,
  isPlaying,
  isBuffering,
  currentTime,
  duration,
  progress,
  error,
  togglePlay,
  next,
  previous,
}
