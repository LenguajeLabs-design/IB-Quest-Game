import { riverData } from './data/river'
import { straysData } from './data/strays'
import { RiverContentSchema } from './schemas/river'

/** The words, challenge and cycle here are the same for every topic. */
export const riverContent = RiverContentSchema.parse(riverData)

/** The PYPx topics to choose from. The first one is the starting topic. */
export const riverTopics = [riverContent, RiverContentSchema.parse(straysData)]
