import { useEffect, useEffectEvent, useRef } from 'react'
import { photos, type PhotoId } from '../../content/data/photos'
import type { CostumeId } from '../costumes/costumes'
import {
  idleInput,
  STAGE_HEIGHT,
  type Game,
  type GameInput,
  type Paint,
} from './Game'
import styles from './Games.module.css'

const STEP = 1 / 60
const keys = [' ', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']

/** Runs one game: draws it, moves it forward and reads fingers and keys. */
export function GameStage({
  costume,
  game,
  home,
  label,
  onStep,
  paused,
  speed,
}: {
  costume: CostumeId
  game: Game
  home: (text: string) => string | undefined
  label: string
  onStep: () => void
  paused: boolean
  speed: number
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const imagesRef = useRef(new Map<PhotoId, HTMLImageElement>())
  const translate = useEffectEvent(home)
  const afterStep = useEffectEvent(onStep)

  useEffect(() => {
    for (const id of Object.keys(photos) as PhotoId[]) {
      if (imagesRef.current.has(id)) continue
      const image = new Image()
      image.src = `${import.meta.env.BASE_URL}photos/${id}.jpg`
      imagesRef.current.set(id, image)
    }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const input: GameInput = { ...idleInput }
    const down = new Set<string>()
    let finger: number | null = null
    let frame = 0
    let last = 0
    let waiting = 0

    const paint: Paint = {
      costume,
      calm:
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ??
        false,
      ctx,
      font: getComputedStyle(canvas).fontFamily || 'sans-serif',
      home: (text) => translate(text),
      photo: (id) => {
        const image = imagesRef.current.get(id)
        return image?.complete && image.naturalWidth ? image : undefined
      },
    }

    const measure = () => {
      const { clientHeight, clientWidth } = canvas
      const sharp = Math.min(2, window.devicePixelRatio || 1)
      const width = Math.round(clientWidth * sharp)
      const height = Math.round(clientHeight * sharp)
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width
        canvas.height = height
      }
      const scale = clientHeight / STAGE_HEIGHT || 1
      game.width = clientWidth / scale || 900
      ctx.setTransform(scale * sharp, 0, 0, scale * sharp, 0, 0)
    }

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick)
      measure()
      if (!paused) {
        // A long gap, such as a hidden page, must not skip the game ahead.
        waiting += Math.min(0.1, last ? (now - last) / 1000 : 0) * speed
        while (waiting >= STEP) {
          waiting -= STEP
          game.step(STEP, input)
          input.pressed = false
          input.released = false
          input.tapX = 0
          input.tapDown = false
        }
        afterStep()
      }
      last = now
      game.draw(paint)
    }

    const point = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect()
      const scale = box.height / STAGE_HEIGHT || 1
      input.x = (event.clientX - box.left) / scale
      input.y = (event.clientY - box.top) / scale
    }
    const press = () => {
      input.held = true
      input.pressed = true
    }
    const release = () => {
      if (!input.held || finger !== null || down.has(' ')) return
      input.held = false
      input.released = true
    }
    const onDown = (event: PointerEvent) => {
      if (finger !== null || event.button > 0) return
      finger = event.pointerId
      canvas.setPointerCapture?.(event.pointerId)
      point(event)
      press()
    }
    const onMove = (event: PointerEvent) => {
      if (event.pointerId === finger) point(event)
    }
    const onUp = (event: PointerEvent) => {
      if (event.pointerId !== finger) return
      finger = null
      release()
    }
    const readKeys = () => {
      input.keyY = Number(down.has('ArrowDown')) - Number(down.has('ArrowUp'))
    }
    const onKeyDown = (event: KeyboardEvent) => {
      const control =
        event.target instanceof Element &&
        event.target.closest('a, button, select')
      if (paused || control || !keys.includes(event.key)) return
      event.preventDefault()
      if (event.repeat) return
      down.add(event.key)
      if (event.key === ' ') {
        input.x = null
        input.y = null
        press()
      }
      if (event.key === 'ArrowLeft') input.tapX = -1
      if (event.key === 'ArrowRight') input.tapX = 1
      if (event.key === 'ArrowDown') input.tapDown = true
      readKeys()
    }
    const onKeyUp = (event: KeyboardEvent) => {
      if (!down.delete(event.key)) return
      if (event.key === ' ') release()
      readKeys()
    }

    canvas.addEventListener('pointerdown', onDown)
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerup', onUp)
    canvas.addEventListener('pointercancel', onUp)
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerup', onUp)
      canvas.removeEventListener('pointercancel', onUp)
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
    }
  }, [costume, game, paused, speed])

  return (
    <canvas
      aria-label={label}
      className={styles.stage}
      ref={canvasRef}
      role="img"
    />
  )
}
