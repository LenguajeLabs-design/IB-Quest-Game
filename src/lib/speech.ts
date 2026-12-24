import { setMusicQuiet } from './music'
import { voiceFile } from './voiceFile'

// A moment of silence. Playing it in a tap lets an iPad play voices later.
const SILENCE =
  'data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQIAAAAAAA=='

let player: HTMLAudioElement | undefined
/** What is being read now. A new line, or a stop, replaces it. */
let latest: object | undefined

function getPlayer() {
  player ??= new Audio()
  return player
}

/** Browsers only allow sound after a tap, so call this from a tap or key. */
export function unlockVoice() {
  if (player) return
  const audio = getPlayer()
  audio.src = SILENCE
  audio.play().catch(() => {
    player = undefined
  })
}

export function stopSpeaking() {
  latest = undefined
  setMusicQuiet(false)
  player?.pause()
  if ('speechSynthesis' in window) window.speechSynthesis.cancel()
}

/** The device's own voice, for a sentence that has no recording. */
function speakWithDevice(text: string, language: string, onEnd: () => void) {
  if (!('speechSynthesis' in window)) {
    onEnd()
    return
  }
  const message = new SpeechSynthesisUtterance(text)
  message.lang = language
  const voices = window.speechSynthesis
    .getVoices()
    .filter(({ lang }) => lang.replace('_', '-').startsWith(language))
  const voice =
    voices.find(({ name }) =>
      /premium|enhanced|natural|google/i.test(name ?? ''),
    ) ?? voices[0]
  if (voice) message.voice = voice
  message.rate = 0.88
  message.onend = onEnd
  message.onerror = onEnd
  window.speechSynthesis.speak(message)
}

/** Reads a line with its recording. */
export function speak(text: string, language = 'en') {
  stopSpeaking()
  if (!text) return
  const line = {}
  latest = line
  // Ignore a stopped line that finishes after a new one has started.
  const finish = () => {
    if (latest === line) setMusicQuiet(false)
  }
  let missing = false
  const useDevice = () => {
    if (latest !== line || missing) return
    missing = true
    speakWithDevice(text, language, finish)
  }

  setMusicQuiet(true)
  const audio = getPlayer()
  audio.onended = finish
  audio.onerror = useDevice
  audio.src = `${import.meta.env.BASE_URL}${voiceFile(text, language)}`
  audio.play().catch((error: unknown) => {
    const name = error instanceof Error ? error.name : ''
    // Stopped by the next line, or not allowed until the first tap.
    if (name === 'AbortError' || name === 'NotAllowedError') finish()
    else useDevice()
  })
}
