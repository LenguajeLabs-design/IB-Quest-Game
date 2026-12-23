import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const parameter = () => ({
  value: 0,
  setValueAtTime: vi.fn(),
  exponentialRampToValueAtTime: vi.fn(),
  linearRampToValueAtTime: vi.fn(),
  setTargetAtTime: vi.fn(),
})

class FakeAudioContext {
  static latest: FakeAudioContext
  currentTime = 0
  destination = {}
  state = 'suspended'
  tones = 0
  gains: { gain: ReturnType<typeof parameter> }[] = []

  constructor() {
    FakeAudioContext.latest = this
  }
  createGain() {
    const node = {
      gain: parameter(),
      connect: <T>(target: T) => target,
    }
    this.gains.push(node)
    return node
  }
  createOscillator() {
    this.tones += 1
    return {
      type: 'sine',
      frequency: parameter(),
      connect: <T>(target: T) => target,
      start: vi.fn(),
      stop: vi.fn(),
    }
  }
  resume() {
    this.state = 'running'
    return Promise.resolve()
  }
  suspend() {
    this.state = 'suspended'
    return Promise.resolve()
  }
}

class FakeUtterance {
  lang = ''
  rate = 1
  voice: unknown = null
  onend: (() => void) | null = null
  onerror: (() => void) | null = null
  constructor(public text: string) {}
}

describe('music and speech', () => {
  const spoken: FakeUtterance[] = []

  beforeEach(() => {
    vi.resetModules()
    vi.useFakeTimers()
    window.localStorage.clear()
    spoken.length = 0
    vi.stubGlobal('AudioContext', FakeAudioContext)
    vi.stubGlobal('SpeechSynthesisUtterance', FakeUtterance)
    vi.stubGlobal('speechSynthesis', {
      cancel: vi.fn(),
      getVoices: () => [{ lang: 'en-GB' }, { lang: 'ko_KR' }],
      speak: (message: FakeUtterance) => spoken.push(message),
    })
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  it('plays after a tap, keeps going, and stops when turned off', async () => {
    const music = await import('./music')
    music.unlockMusic()
    const context = FakeAudioContext.latest
    expect(context.state).toBe('running')
    const firstNotes = context.tones
    expect(firstNotes).toBeGreaterThan(0)

    context.currentTime = 3
    vi.advanceTimersByTime(400)
    expect(context.tones).toBeGreaterThan(firstNotes)

    music.setMusicEnabled(false)
    expect(context.state).toBe('suspended')
    const notesWhenOff = context.tones
    context.currentTime = 10
    vi.advanceTimersByTime(2000)
    music.playEffect('correct')
    expect(context.tones).toBe(notesWhenOff)
  })

  it('pauses on screens without music and plays effects otherwise', async () => {
    const music = await import('./music')
    music.unlockMusic()
    const context = FakeAudioContext.latest
    const before = context.tones
    music.playEffect('win')
    expect(context.tones).toBe(before + 10)

    music.setMusicAllowed(false)
    expect(context.state).toBe('suspended')
    music.setMusicAllowed(true)
    expect(context.state).toBe('running')
  })

  it('turns the music down until the latest voice finishes', async () => {
    const music = await import('./music')
    const { speak } = await import('./speech')
    music.unlockMusic()
    const volume = FakeAudioContext.latest.gains[0]?.gain.setTargetAtTime
    const lastVolume = () => volume?.mock.lastCall?.[0] as number

    speak('One')
    const quiet = lastVolume()
    speak('둘', 'ko-KR')
    expect(spoken[1]?.voice).toEqual({ lang: 'ko_KR' })

    spoken[0]?.onend?.()
    expect(lastVolume()).toBe(quiet)
    spoken[1]?.onend?.()
    expect(lastVolume()).toBeGreaterThan(quiet)
  })
})
