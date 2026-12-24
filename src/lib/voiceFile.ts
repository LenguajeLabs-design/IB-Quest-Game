/** A short, stable name for a recording, made from what it says. */
export function voiceFile(text: string, language: string) {
  let one = 0xdeadbeef
  let two = 0x41c6ce57
  for (const letter of `${language}:${text}`) {
    const code = letter.codePointAt(0) ?? 0
    one = Math.imul(one ^ code, 2654435761)
    two = Math.imul(two ^ code, 1597334677)
  }
  one = Math.imul(one ^ (one >>> 16), 2246822507) ^ (two >>> 13)
  two = Math.imul(two ^ (two >>> 16), 3266489909) ^ (one >>> 13)
  const name = [one, two]
    .map((part) => (part >>> 0).toString(36).padStart(7, '0'))
    .join('')
  return `voice/${language.slice(0, 2)}/${name}.m4a`
}
