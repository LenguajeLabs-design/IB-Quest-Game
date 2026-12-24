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
  loops: { loop: boolean; loopEnd: number; loopStart: number }[] = []
  createBufferSource() {
    const source = {
      buffer: null,
      connect: <T>(target: T) => target,
      loop: false,
      loopEnd: 0,
      loopStart: 0,
      start: () => this.loops.push(source),
    }
    return source
  }
  decodeAudioData() {
    return Promise.resolve({})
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
    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.reject(new Error('offline'))),
    )
    spoken.length = 0
    vi.stubGlobal('AudioContext', FakeAudioContext)
    vi.stubGlobal('SpeechSynthesisUtterance', FakeUtterance)
    vi.stubGlobal('speechSynthesis', {
      cancel: vi.fn(),
      getVoices: () => [
        { lang: 'en-GB' },
        { lang: 'ko_KR' },
        { lang: 'ko_KR', name: 'Enhanced' },
      ],
      speak: (message: FakeUtterance) => spoken.push(message),
    })
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  it('loops the tune after a tap, and stops when turned off', async () => {
    const load = vi.fn(() => Promise.resolve(new Response('sound')))
    vi.stubGlobal('fetch', load)
    const music = await import('./music')
    music.unlockMusic()
    music.unlockMusic()
    const context = FakeAudioContext.latest
    expect(context.state).toBe('running')
    await vi.waitFor(() => expect(context.loops).toHaveLength(1))
    expect(load).toHaveBeenCalledTimes(1)
    const [theme] = context.loops
    expect(theme?.loop).toBe(true)
    expect((theme?.loopEnd ?? 0) - (theme?.loopStart ?? 0)).toBeCloseTo(105.6)

    music.setMusicEnabled(false)
    expect(context.state).toBe('suspended')
    music.playEffect('correct')
    expect(context.tones).toBe(0)
  })

  it('tries the music again if it did not load', async () => {
    const load = vi.fn(() => Promise.resolve(new Response('', { status: 404 })))
    vi.stubGlobal('fetch', load)
    const music = await import('./music')
    music.unlockMusic()
    await vi.advanceTimersByTimeAsync(10)
    music.unlockMusic()
    expect(load).toHaveBeenCalledTimes(2)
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
    const players: HTMLAudioElement[] = []
    vi.stubGlobal(
      'Audio',
      class {
        play = () => Promise.resolve()
        pause = vi.fn()
        constructor() {
          players.push(this as never)
        }
      },
    )
    const music = await import('./music')
    const { speak, stopSpeaking } = await import('./speech')
    music.unlockMusic()
    const volume = FakeAudioContext.latest.gains[0]?.gain.setTargetAtTime
    const lastVolume = () => volume?.mock.lastCall?.[0] as number

    speak('One')
    const quiet = lastVolume()
    const [player] = players
    const endOfOne = player?.onended as () => void
    speak('둘', 'ko-KR')
    expect(players).toHaveLength(1)
    expect(player?.src).toMatch(/voice\/ko\/[a-z0-9]{14}\.m4a$/)

    endOfOne()
    expect(lastVolume()).toBe(quiet)
    ;(player as { onended: unknown } as { onended: () => void }).onended()
    expect(lastVolume()).toBeGreaterThan(quiet)
    expect(spoken).toHaveLength(0)

    speak('Three')
    stopSpeaking()
    expect(player?.pause).toHaveBeenCalled()
    expect(lastVolume()).toBeGreaterThan(quiet)
  })

  it('uses the best voice on the device if there is no recording', async () => {
    const failed = (name: string) =>
      Promise.reject(Object.assign(new Error(name), { name }))
    let problem = 'NotSupportedError'
    vi.stubGlobal(
      'Audio',
      class {
        play = () => failed(problem)
        pause = () => undefined
      },
    )
    const { speak, unlockVoice } = await import('./speech')
    unlockVoice()
    speak('둘', 'ko-KR')
    await vi.advanceTimersByTimeAsync(1)
    expect(spoken).toHaveLength(1)
    expect(spoken[0]?.voice).toEqual({ lang: 'ko_KR', name: 'Enhanced' })

    problem = 'NotAllowedError'
    speak('One')
    await vi.advanceTimersByTimeAsync(1)
    expect(spoken).toHaveLength(1)
  })
})
