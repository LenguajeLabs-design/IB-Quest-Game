import { z } from 'zod'
import { photos, type PhotoId } from '../data/photos'
import { SlugSchema } from './common'
import { ReviewMetadataSchema } from './review'

const TextSchema = z.string().min(1)
const PhotoSchema = z.enum(Object.keys(photos) as PhotoId[])

const RiverOptionSchema = z
  .object({
    id: SlugSchema,
    text: TextSchema,
    correct: z.boolean(),
    feedback: TextSchema,
  })
  .strict()

const RiverOptionsSchema = z
  .array(RiverOptionSchema)
  .min(2)
  .refine((options) => options.some(({ correct }) => correct), {
    message: 'At least one option must be correct',
  })

const RiverSortSchema = z
  .object({
    title: TextSchema,
    instruction: TextSchema,
    buckets: z
      .array(z.object({ id: SlugSchema, label: TextSchema }).strict())
      .min(2)
      .max(3),
    cards: z
      .array(
        z
          .object({
            id: SlugSchema,
            text: TextSchema,
            photo: PhotoSchema,
            bucketId: SlugSchema,
            hint: TextSchema,
          })
          .strict(),
      )
      .min(4),
    done: TextSchema,
  })
  .strict()
  .refine(
    ({ buckets, cards }) =>
      cards.every(({ bucketId }) => buckets.some(({ id }) => id === bucketId)),
    { message: 'Every card must belong to an existing bucket' },
  )

const RiverStopSchema = z
  .object({
    id: SlugSchema,
    word: TextSchema,
    meaning: TextSchema,
    goal: TextSchema,
    icon: TextSchema,
    photo: PhotoSchema,
    hear: z
      .object({
        scene: TextSchema,
        teacherSays: TextSchema,
        question: TextSchema,
        options: RiverOptionsSchema,
      })
      .strict(),
    sort: RiverSortSchema,
    say: z
      .object({
        prompt: TextSchema,
        parts: z
          .array(
            z
              .object({
                id: SlugSchema,
                starter: TextSchema,
                options: RiverOptionsSchema,
              })
              .strict(),
          )
          .min(1),
      })
      .strict(),
    display: z.object({ title: TextSchema, body: TextSchema }).strict(),
  })
  .strict()

export const RiverContentSchema = z
  .object({
    review: ReviewMetadataSchema,
    topic: z
      .object({
        id: z.enum(['ocean', 'strays']),
        name: TextSchema,
        icon: TextSchema,
        photo: PhotoSchema,
      })
      .strict(),
    centralIdea: TextSchema,
    stops: z.array(RiverStopSchema).min(1),
    laterStops: z.array(
      z.object({ id: SlugSchema, word: TextSchema, meaning: TextSchema }),
    ),
    gameNotes: z.array(
      z
        .object({
          id: SlugSchema,
          photo: PhotoSchema,
          bucketId: SlugSchema,
          text: TextSchema,
          hint: TextSchema,
        })
        .strict(),
    ),
    cycle: z.array(z.object({ id: SlugSchema }).strict()).min(4),
    challenge: z
      .array(
        z
          .object({
            id: SlugSchema,
            /** A real photo that shows what the word means. */
            photo: PhotoSchema,
            action: TextSchema,
            teacherSays: z.array(TextSchema).min(1),
          })
          .strict(),
      )
      .min(3),
  })
  .strict()
  .refine(
    ({ stops }) => new Set(stops.map(({ id }) => id)).size === stops.length,
    { message: 'River stop IDs must be unique' },
  )
  .refine(
    ({ challenge, laterStops, stops }) =>
      challenge.every(({ id }) =>
        [...stops, ...laterStops].some((word) => word.id === id),
      ),
    { message: 'Every challenge word must be a stop or a later stop' },
  )
  .refine(
    ({ cycle, laterStops, stops }) =>
      cycle.every(({ id }) =>
        [...stops, ...laterStops].some((word) => word.id === id),
      ),
    { message: 'Every cycle step must be a stop or a later stop' },
  )
  .refine(
    ({ gameNotes, stops }) =>
      gameNotes.every(({ bucketId }) =>
        stops
          .find(({ id }) => id === 'sorting-out')
          ?.sort.buckets.some(({ id }) => id === bucketId),
      ),
    { message: 'Every game note must use a Sorting out group' },
  )

export type RiverContent = z.infer<typeof RiverContentSchema>
export type RiverStopContent = RiverContent['stops'][number]
export type RiverOption = z.infer<typeof RiverOptionSchema>
export type TopicId = RiverContent['topic']['id']
