export function stopSpeaking() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel()
}

export function speak(text: string) {
  if (!('speechSynthesis' in window)) return

  stopSpeaking()
  const message = new SpeechSynthesisUtterance(text)
  message.lang = 'en'
  message.rate = 0.82
  window.speechSynthesis.speak(message)
}
