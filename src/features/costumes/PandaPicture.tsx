import { useEffect, useRef } from 'react'
import { drawPanda } from '../games/art'
import type { CostumeId } from './costumes'

const SIZE = 240
const FRAME_MS = 50

/** Panda in a costume. A secret one is only a shadow. */
export function PandaPicture({
  alive = false,
  className,
  costume,
  secret = false,
}: {
  /** Breathes, blinks and moves his tail. */
  alive?: boolean
  className?: string | undefined
  costume: CostumeId
  secret?: boolean
}) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const ctx = ref.current?.getContext('2d')
    if (!ctx) return

    function draw(seconds: number) {
      if (!ctx) return
      ctx.globalCompositeOperation = 'source-over'
      ctx.clearRect(0, 0, SIZE, SIZE)
      drawPanda(ctx, {
        blink: seconds % 3.7 > 3.55,
        costume,
        size: 2,
        squash: 1 + Math.sin(seconds * 2.4) * 0.012,
        tail: 0.4 + Math.sin(seconds * 1.7) * 0.45,
        x: 128,
        y: 146,
      })
      if (secret) {
        ctx.globalCompositeOperation = 'source-in'
        ctx.fillStyle = '#7c8ea6'
        ctx.fillRect(0, 0, SIZE, SIZE)
      }
    }

    draw(0)
    const calm = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (!alive || calm) return
    let last = 0
    let frame = requestAnimationFrame(function next(now) {
      if (now - last > FRAME_MS) {
        last = now
        draw(now / 1000)
      }
      frame = requestAnimationFrame(next)
    })
    return () => cancelAnimationFrame(frame)
  }, [alive, costume, secret])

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
