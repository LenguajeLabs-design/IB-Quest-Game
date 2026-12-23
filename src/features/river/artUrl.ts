import type { PlaceId } from '../../content/schemas/places'

export type Art = 'river' | PlaceId

export const artUrl = (art: Art) => `${import.meta.env.BASE_URL}art/${art}.jpg`
