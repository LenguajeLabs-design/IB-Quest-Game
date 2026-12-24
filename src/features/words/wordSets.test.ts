import { expect, it } from 'vitest'
import { wordSets } from './wordSets'

it('gives every word a photo of its own', () => {
  const photos = wordSets.flatMap(({ words }) =>
    words.map(({ photo }) => photo),
  )

  expect(new Set(photos).size).toBe(photos.length)
})
