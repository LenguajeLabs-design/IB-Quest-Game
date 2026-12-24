import { useEffect, useRef } from 'react'
import type { CostumeId } from '../costumes/costumes'
import type { CharacterId } from './characters'
import { drawHero } from './drawHero'
import { useCharacter } from './useCharacter'

const SIZE = 240
const FRAME_MS = 50

/** The player's character in a costume. A secret one is only a shadow. */
export function HeroPicture({
  alive = false,
  character,
  className,
  costume,
  secret = false,
}: {
  /** Breathes, blinks and moves. */
  alive?: boolean
  /** Someone other than the chosen character. */
  character?: CharacterId
  className?: string | undefined
  costume: CostumeId
  secret?: boolean
}) {
  const chosen = useCharacter().character
  const shown = character ?? chosen
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const ctx = ref.current?.getContext('2d')
    if (!ctx) return

    function draw(seconds: number) {
      if (!ctx) return
      ctx.globalCompositeOperation = 'source-over'
      ctx.clearRect(0, 0, SIZE, SIZE)
      drawHero(ctx, {
        blink: seconds % 3.7 > 3.55,
        look: { character: shown, costume },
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
  }, [alive, costume, secret, shown])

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
