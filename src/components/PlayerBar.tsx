import { Show } from 'solid-js'
import { player } from '../player/playerStore'
import './PlayerBar.css'

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds <= 0) {
    return '0:00'
  }

  const total = Math.floor(seconds)
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`
}

function PreviousIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 6h2v12H6zm12 0-8.5 6 8.5 6z" fill="currentColor" />
    </svg>
  )
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 5v14l11-7z" fill="currentColor" />
    </svg>
  )
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 5h4v14H7zm6 0h4v14h-4z" fill="currentColor" />
    </svg>
  )
}

function NextIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M16 6h2v12h-2zM6 6v12l8.5-6z" fill="currentColor" />
    </svg>
  )
}

function NoteIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z"
        fill="currentColor"
      />
    </svg>
  )
}

export default function PlayerBar() {
  const track = () => player.currentTrack()

  return (
    <>
      <Show when={player.isBuffering()}>
        <div
          class="player-loading-bar"
          role="progressbar"
          aria-label="Loading audio"
        >
          <div class="player-loading-bar__fill" />
        </div>
      </Show>

      <footer class="player-bar" aria-label="Audio player">
        <div
          class="player-bar__progress"
          role="progressbar"
          aria-label="Track progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(player.progress())}
        >
          <div
            class="player-bar__progress-fill"
            style={{ width: `${player.progress()}%` }}
          />
        </div>

        <div class="player-bar__inner">
          <div class="player-bar__track" aria-live="polite">
            <div class="player-bar__art">
              <NoteIcon />
            </div>
            <div class="player-bar__meta">
              <span class="player-bar__title-row">
                <span class="player-bar__title">{track().title}</span>
                <Show when={player.isPlaying()}>
                  <span class="player-bar__equalizer" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </span>
                </Show>
              </span>
              <span
                class={
                  player.error()
                    ? 'player-bar__artist is-error'
                    : 'player-bar__artist'
                }
              >
                {player.error() ?? track().artist}
              </span>
            </div>
          </div>

          <div
            class="player-bar__controls"
            role="group"
            aria-label="Playback controls"
          >
            <button
              type="button"
              class="player-bar__control"
              aria-label="Previous track"
              title="Previous track"
              onClick={() => player.previous()}
            >
              <PreviousIcon />
            </button>

            <button
              type="button"
              class="player-bar__play"
              aria-label={player.isPlaying() ? 'Pause' : 'Play'}
              title={player.isPlaying() ? 'Pause' : 'Play'}
              aria-busy={player.isBuffering() ? 'true' : 'false'}
              onClick={() => player.togglePlay()}
            >
              <Show when={player.isPlaying()} fallback={<PlayIcon />}>
                <PauseIcon />
              </Show>
            </button>

            <button
              type="button"
              class="player-bar__control"
              aria-label="Next track"
              title="Next track"
              onClick={() => player.next()}
            >
              <NextIcon />
            </button>
          </div>

          <div class="player-bar__aside">
            <span class="player-bar__time">
              {formatTime(player.currentTime())} /{' '}
              {formatTime(player.duration())}
            </span>
            <a
              class="player-bar__license"
              href={track().sourceUrl}
              target="_blank"
              rel="noreferrer"
              title="Creative Commons Zero (public domain) audio. Opens the original upload on Freesound."
            >
              {track().license} · Freesound
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}
