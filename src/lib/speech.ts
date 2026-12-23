export function stopSpeaking() {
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
  window.speechSynthesis.speak(message)
}
