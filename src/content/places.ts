import { placesData } from './data/places'
import { PlaceContentSchema } from './schemas/places'

/** The three places beside Inquiry River, checked when the game starts. */
export const places = placesData.map((place) => PlaceContentSchema.parse(place))
