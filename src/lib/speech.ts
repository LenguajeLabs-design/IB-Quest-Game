import { setMusicQuiet } from './music'

let latest: SpeechSynthesisUtterance | undefined

export function stopSpeaking() {
  latest = undefined
  setMusicQuiet(false)
  if ('speechSynthesis' in window) window.speechSynthesis.cancel()
}

export function speak(text: string, language = 'en') {
  if (!('speechSynthesis' in window)) return

  stopSpeaking()
  const message = new SpeechSynthesisUtterance(text)
  message.lang = language
  const voice = window.speechSynthesis
    .getVoices()
    .find(({ lang }) => lang.replace('_', '-').startsWith(language))
  if (voice) message.voice = voice
  message.rate = 0.82
  // Ignore a stopped message that finishes after a new one has started.
  latest = message
  const finish = () => {
    if (latest === message) setMusicQuiet(false)
  }
  message.onend = finish
  message.onerror = finish
  setMusicQuiet(true)
  window.speechSynthesis.speak(message)
}
