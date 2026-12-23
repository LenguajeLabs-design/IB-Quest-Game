import { riverData } from './data/river'
import { RiverContentSchema } from './schemas/river'

export const riverContent = RiverContentSchema.parse(riverData)
