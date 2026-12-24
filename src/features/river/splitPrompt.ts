/**
 * Splits “Look at two notes: “A” and “B.” Your teacher asks: “C?”” into its
 * notes and its question, so the question can be the largest thing on screen.
 * The question is always the last quotation.
 */
export function splitPrompt(prompt: string) {
  const quotes = [...prompt.matchAll(/[“„]([^“”„]+)[”“]/g)].map(
    ([, words = '']) => words,
  )
  return {
    // The notes are shown as cards, so they need no full stop.
    notes: quotes.slice(0, -1).map((note) => note.replace(/[.。]$/, '')),
    question: quotes.at(-1) ?? prompt,
  }
}
