export type Track = {
  id: string
  title: string
  artist: string
  audioUrl: string
  sourceUrl: string
  license: string
}

// Demo catalog audio is CC0 (public domain). Attribution lives in the player bar
// and the source links point back to the original upload on Freesound.
export const DEMO_TRACKS: Track[] = [
  {
    id: 'lofi-piano',
    title: 'Lofi Piano Loop 80 BPM',
    artist: 'holizna',
    audioUrl: 'https://cdn.freesound.org/previews/629/629174_12574855-hq.mp3',
    sourceUrl: 'https://freesound.org/people/holizna/sounds/629174/',
    license: 'CC0',
  },
  {
    id: 'stargazer',
    title: 'Stargazer Ambient Guitar Music',
    artist: 'Destructo20',
    audioUrl: 'https://cdn.freesound.org/previews/668/668788_13444791-hq.mp3',
    sourceUrl: 'https://freesound.org/people/Destructo20/sounds/668788/',
    license: 'CC0',
  },
  {
    id: 'chill-lofi',
    title: 'Chill Lofi Melody Loop 95 BPM',
    artist: 'holizna',
    audioUrl: 'https://cdn.freesound.org/previews/629/629147_12574855-hq.mp3',
    sourceUrl: 'https://freesound.org/people/holizna/sounds/629147/',
    license: 'CC0',
  },
]
