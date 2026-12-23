import { photos, type PhotoId } from '../../content/data/photos'

export function Photo({
  className,
  decorative = false,
  id,
}: {
  className?: string | undefined
  decorative?: boolean
  id: PhotoId
}) {
  return (
    <img
      alt={decorative ? '' : photos[id].alt}
      className={className}
      height="480"
      src={`${import.meta.env.BASE_URL}photos/${id}.jpg`}
      width="640"
    />
  )
}
