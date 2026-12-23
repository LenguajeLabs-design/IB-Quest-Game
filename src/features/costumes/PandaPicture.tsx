import { useEffect, useRef } from 'react'
import { drawPanda } from '../games/art'
import type { CostumeId } from './costumes'

const SIZE = 240

/** Panda standing still in a costume. A secret one is only a shadow. */
export function PandaPicture({
  className,
  costume,
  secret = false,
}: {
  className?: string | undefined
  costume: CostumeId
  secret?: boolean
}) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const ctx = ref.current?.getContext('2d')
    if (!ctx) return
    ctx.clearRect(0, 0, SIZE, SIZE)
    ctx.globalCompositeOperation = 'source-over'
    drawPanda(ctx, { costume, size: 2, tail: 0.4, x: 128, y: 146 })
    if (secret) {
      ctx.globalCompositeOperation = 'source-in'
      ctx.fillStyle = '#7c8ea6'
      ctx.fillRect(0, 0, SIZE, SIZE)
    }
  }, [costume, secret])

  return (
    <canvas
      aria-hidden="true"
      className={className}
      height={SIZE}
      ref={ref}
      width={SIZE}
    />
  )
}
