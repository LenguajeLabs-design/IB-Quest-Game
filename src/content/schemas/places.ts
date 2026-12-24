import { z } from 'zod'
import { photos, type PhotoId } from '../data/photos'
import { ReviewMetadataSchema } from './review'

const TextSchema = z.string().trim().min(1)
const IdSchema = z.string().regex(/^[a-z][a-z0-9-]*$/)

const PhotoSchema = z.enum(Object.keys(photos) as PhotoId[])

const PlaceWordSchema = z
  .object({
    id: IdSchema,
    icon: TextSchema,
    /** A real photo to show in place of the icon. */
    photo: PhotoSchema.optional(),
    word: TextSchema,
    meaning: TextSchema,
    /** A short story to match with the word. It must not name the word. */
    clue: TextSchema,
  })
  .strict()

export const PlaceContentSchema = z
  .object({
    id: z.enum(['peaks', 'lab', 'compass']),
    name: TextSchema,
    icon: TextSchema,
    wordsName: TextSchema,
    intro: TextSchema,
    goal: TextSchema,
    question: TextSchema,
    /** What Panda leaves behind for each word that is found. */
    marker: TextSchema,
    review: ReviewMetadataSchema,
    trails: z
      .array(
        z
          .object({
            id: IdSchema,
            name: TextSchema,
            icon: TextSchema,
            words: z.array(PlaceWordSchema).min(3),
          })
          .strict(),
      )
      .min(1),
  })
  .strict()
  .superRefine(({ trails }, context) => {
    for (const { clue, word } of trails.flatMap(({ words }) => words))
      if (clue.toLowerCase().includes(word.toLowerCase()))
        context.addIssue({
          code: 'custom',
          message: `The story for “${word}” gives the answer away.`,
        })
  })

export type PlaceContent = z.infer<typeof PlaceContentSchema>
export type PlaceId = PlaceContent['id']
export type PlaceTrail = PlaceContent['trails'][number]
export type PlaceWord = PlaceTrail['words'][number]
