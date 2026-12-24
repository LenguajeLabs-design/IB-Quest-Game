import { useSyncExternalStore } from 'react'
import { BAR_SECONDS, bars, playNote } from './tune'

const STORAGE_KEY = 'ib-quest:music:v1'
const NORMAL_VOLUME = 0.26
const QUIET_VOLUME = 0.05
const LOOP_FROM = 0.3

const effects = {
  correct: [79, 84],
  tryAgain: [64, 62],
  win: [72, 76, 79, 84, 88],
  collect: [88],
  jump: [67, 74],
  splash: [60, 55, 50],
  gulp: [50, 62],
  clear: [72, 79, 84],
} as const

const listeners = new Set<() => void>()
let enabled = loadChoice()
let allowed = true
let quiet = false
let context: AudioContext | undefined
let musicOutput: GainNode | undefined
let loading = false

function loadChoice() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== 'off'
  } catch {
    return true
  }
}

/** The tune is a recording, so that games have the whole device to run on. */
async function loadTheme(ready: AudioContext, output: AudioNode) {
  try {
    const file = await fetch(`${import.meta.env.BASE_URL}music/theme.m4a`)
    if (!file.ok) throw new Error('No music')
    const theme = ready.createBufferSource()
    theme.buffer = await ready.decodeAudioData(await file.arrayBuffer())
    // The recording is a little longer than the tune, so that it can go round
    // without a gap. The loop starts after the silence some devices add.
    theme.loop = true
    theme.loopStart = LOOP_FROM
    theme.loopEnd = LOOP_FROM + bars.length * BAR_SECONDS
    theme.connect(output)
    theme.start()
  } catch {
    // The game works without music. The next tap tries again.
    loading = false
  }
}

function update() {
  if (!context) return
  if (!enabled || !allowed || document.hidden) {
    void context.suspend()
    return
  }
  void context.resume()
  if (loading || !musicOutput) return
  loading = true
  void loadTheme(context, musicOutput)
}

/** Browsers only allow sound after a tap, so call this from a tap or key. */
export function unlockMusic() {
  if (!context) {
    if (!enabled || !('AudioContext' in window)) return
    try {
      context = new AudioContext()
    } catch {
      return
    }
    musicOutput = context.createGain()
    musicOutput.gain.value = quiet ? QUIET_VOLUME : NORMAL_VOLUME
    musicOutput.connect(context.destination)
    document.addEventListener('visibilitychange', update)
  }
  update()
}

export function setMusicEnabled(value: boolean) {
  enabled = value
  try {
    window.localStorage.setItem(STORAGE_KEY, value ? 'on' : 'off')
  } catch {
    // The choice still works until the page closes.
  }
  unlockMusic()
  listeners.forEach((listener) => listener())
}

/** Stops the music on screens that do not have a music button. */
export function setMusicAllowed(value: boolean) {
  allowed = value
  update()
}

/** Turns the music down while a voice is reading. */
export function setMusicQuiet(value: boolean) {
  quiet = value
  if (!context || !musicOutput) return
  musicOutput.gain.setTargetAtTime(
    value ? QUIET_VOLUME : NORMAL_VOLUME,
    context.currentTime,
    value ? 0.08 : 0.5,
  )
}

export type EffectName = keyof typeof effects

export function playEffect(name: EffectName) {
  if (!context || !enabled || context.state !== 'running') return
  const output = context.createGain()
  output.gain.value = 0.55
  output.connect(context.destination)
  const start = context.currentTime + 0.01
  effects[name].forEach((note, index) => {
    if (context) playNote(context, output, note, start + index * 0.11, 0.3, 0.9)
  })
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function useMusicEnabled() {
  return useSyncExternalStore(subscribe, () => enabled)
}
