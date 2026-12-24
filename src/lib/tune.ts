/**
 * An original tune for IB Quest, written as MIDI note numbers. A harp plays all
 * the time. An ocarina and a flute take turns, with rests in between.
 */
export const BAR_SECONDS = 3.3

const _ = null
type Bar = {
  bass: number
  chord: [number, number, number]
  melody: (number | null)[]
  voice?: 'flute' | 'ocarina'
}

const rest = [_, _, _, _, _, _, _, _]
const D: Omit<Bar, 'melody'> = { bass: 50, chord: [57, 62, 66] }
const DonF: Omit<Bar, 'melody'> = { bass: 42, chord: [57, 62, 66] }
const A: Omit<Bar, 'melody'> = { bass: 45, chord: [57, 61, 64] }
const Bm: Omit<Bar, 'melody'> = { bass: 47, chord: [59, 62, 66] }
const Fm: Omit<Bar, 'melody'> = { bass: 42, chord: [57, 61, 66] }
const G: Omit<Bar, 'melody'> = { bass: 43, chord: [59, 62, 67] }
const Gm: Omit<Bar, 'melody'> = { bass: 43, chord: [58, 62, 67] }
const Em: Omit<Bar, 'melody'> = { bass: 40, chord: [59, 64, 67] }
const C: Omit<Bar, 'melody'> = { bass: 48, chord: [60, 64, 67] }

const played = (voice: NonNullable<Bar['voice']>, list: Bar[]) =>
  list.map((bar): Bar => ({ ...bar, voice }))

export const bars: Bar[] = [
  // The harp sets the scene.
  { ...D, melody: rest },
  { ...G, melody: rest },
  ...played('ocarina', [
    { ...D, melody: [78, _, _, 76, 74, _, 69, _] },
    { ...A, melody: [76, _, _, _, 73, _, 76, _] },
    { ...Bm, melody: [74, _, _, 78, 81, _, 78, _] },
    { ...Fm, melody: [76, _, _, _, _, _, _, _] },
    { ...G, melody: [79, _, _, 78, 76, _, 74, _] },
    { ...DonF, melody: [78, _, _, 74, 69, _, _, _] },
    { ...Em, melody: [71, _, 74, _, 76, _, 79, _] },
    { ...A, melody: [76, _, _, _, _, _, _, _] },
    { ...D, melody: [78, _, _, 76, 74, _, 69, _] },
    { ...A, melody: [76, _, _, _, 73, _, 76, _] },
    { ...Bm, melody: [74, _, 78, _, 83, _, 81, _] },
    { ...Fm, melody: [78, _, _, _, _, _, _, _] },
    { ...G, melody: [79, _, _, 81, 83, _, 79, _] },
    { ...Gm, melody: [82, _, _, 79, 74, _, _, _] },
    { ...A, melody: [76, _, 79, _, 78, _, 76, _] },
    { ...D, melody: [74, _, _, _, _, _, _, _] },
  ]),
  { ...C, melody: rest },
  { ...G, melody: rest },
  ...played('flute', [
    { ...Bm, melody: [83, _, _, _, 81, _, 78, _] },
    { ...G, melody: [79, _, _, _, 74, _, _, _] },
    { ...D, melody: [78, _, _, 79, 81, _, 78, _] },
    { ...A, melody: [76, _, _, _, _, _, _, _] },
    { ...Bm, melody: [83, _, _, 85, 86, _, 83, _] },
    { ...C, melody: [84, _, _, 79, 76, _, _, _] },
    { ...G, melody: [79, _, 78, _, 76, _, 74, _] },
    { ...A, melody: [76, _, _, _, _, _, _, _] },
  ]),
  { ...G, melody: rest },
  { ...DonF, melody: rest },
  { ...Em, melody: rest },
  { ...A, melody: rest },
]

const frequency = (note: number) => 440 * 2 ** ((note - 69) / 12)

export function playNote(
  context: BaseAudioContext,
  output: AudioNode,
  note: number,
  start: number,
  volume: number,
  length: number,
) {
  const envelope = context.createGain()
  envelope.gain.setValueAtTime(0.0001, start)
  envelope.gain.exponentialRampToValueAtTime(volume, start + 0.012)
  envelope.gain.exponentialRampToValueAtTime(0.0001, start + length)
  envelope.connect(output)

  // A round tone with a short bright strike sounds like a wooden xylophone.
  for (const [ratio, level, seconds] of [
    [1, 1, length],
    [4, 0.16, 0.12],
  ] as const) {
    const tone = context.createOscillator()
    const strength = context.createGain()
    tone.type = 'sine'
    tone.frequency.value = frequency(note) * ratio
    strength.gain.setValueAtTime(level, start)
    strength.gain.linearRampToValueAtTime(0, start + seconds)
    tone.connect(strength).connect(envelope)
    tone.start(start)
    tone.stop(start + seconds + 0.02)
  }
}

/** A string that is plucked, and rings for a long time. */
function pluck(
  context: BaseAudioContext,
  output: AudioNode,
  note: number,
  start: number,
  volume: number,
) {
  const length = 2.6
  for (const [ratio, level, seconds] of [
    [1, 1, length],
    [2, 0.28, 1.1],
    [3, 0.1, 0.5],
  ] as const) {
    const string = context.createOscillator()
    const strength = context.createGain()
    string.type = ratio === 1 ? 'triangle' : 'sine'
    string.frequency.value = frequency(note) * ratio
    strength.gain.setValueAtTime(0.0001, start)
    strength.gain.exponentialRampToValueAtTime(volume * level, start + 0.008)
    strength.gain.exponentialRampToValueAtTime(0.0001, start + seconds)
    string.connect(strength).connect(output)
    string.start(start)
    string.stop(start + seconds + 0.02)
  }
}

/** A long, breathy note that starts softly and then trembles a little. */
function blow(
  context: BaseAudioContext,
  output: AudioNode,
  note: number,
  start: number,
  seconds: number,
  volume: number,
  overtone: number,
) {
  const end = start + seconds
  const strength = context.createGain()
  strength.gain.setValueAtTime(0, start)
  strength.gain.linearRampToValueAtTime(volume, start + 0.09)
  strength.gain.linearRampToValueAtTime(volume * 0.72, end - 0.12)
  strength.gain.linearRampToValueAtTime(0, end + 0.14)
  strength.connect(output)

  const tremble = context.createOscillator()
  const depth = context.createGain()
  tremble.frequency.value = 4.8
  depth.gain.setValueAtTime(0, start)
  depth.gain.linearRampToValueAtTime(
    frequency(note) * 0.006,
    start + Math.min(0.9, seconds),
  )
  tremble.connect(depth)
  tremble.start(start)
  tremble.stop(end + 0.16)

  for (const [ratio, level] of [
    [1, 1],
    [2, overtone],
    [3, 0.05],
  ] as const) {
    const tone = context.createOscillator()
    const part = context.createGain()
    tone.type = 'sine'
    tone.frequency.value = frequency(note) * ratio
    part.gain.value = level
    depth.connect(tone.frequency)
    tone.connect(part).connect(strength)
    tone.start(start)
    tone.stop(end + 0.16)
  }
}

/** A quiet chord underneath, like strings far away. */
function hum(
  context: BaseAudioContext,
  output: AudioNode,
  notes: number[],
  start: number,
) {
  const strength = context.createGain()
  strength.gain.setValueAtTime(0, start)
  strength.gain.linearRampToValueAtTime(0.045, start + 1.2)
  strength.gain.linearRampToValueAtTime(0, start + BAR_SECONDS + 0.7)
  strength.connect(output)
  for (const note of notes)
    for (const detune of [0.998, 1.002]) {
      const tone = context.createOscillator()
      tone.type = 'sine'
      tone.frequency.value = frequency(note) * detune
      tone.connect(strength)
      tone.start(start)
      tone.stop(start + BAR_SECONDS + 0.72)
    }
}

/** Sends the music through a large, soft room. Connect instruments to it. */
export function createRoom(context: BaseAudioContext, output: AudioNode) {
  const room = context.createGain()
  room.connect(output)
  const seconds = 2.4
  const length = Math.round(context.sampleRate * seconds)
  const echo = context.createBuffer(2, length, context.sampleRate)
  for (const side of [0, 1]) {
    const samples = echo.getChannelData(side)
    let smooth = 0
    for (let index = 0; index < length; index += 1) {
      // Mixing neighbours makes the echo warm, not hissy.
      smooth += (Math.random() * 2 - 1 - smooth) * 0.35
      samples[index] = smooth * (1 - index / length) ** 3
    }
  }
  const reverb = context.createConvolver()
  reverb.buffer = echo
  const amount = context.createGain()
  amount.gain.value = 0.5
  room.connect(reverb).connect(amount).connect(output)
  return room
}

// The harp climbs through the chord and comes back down.
const HARP = [0, 1, 2, 3, 4, 3, 2, 1]

export function playBar(
  context: BaseAudioContext,
  output: AudioNode,
  index: number,
  start: number,
) {
  const bar = bars[index % bars.length]
  if (!bar) return
  const { bass, chord, melody, voice } = bar
  const step = BAR_SECONDS / 8
  const strings = [bass, bass + 12, ...chord]
  const solo = !voice

  hum(context, output, chord, start)
  HARP.forEach((string, count) => {
    const note = strings[string]
    if (note)
      pluck(
        context,
        output,
        note + (string > 1 && solo ? 12 : 0),
        start + step * count,
        (string === 0 ? 0.2 : 0.1) * (solo ? 1.25 : 1),
      )
  })
  melody.forEach((note, count) => {
    if (!note) return
    const next = melody.findIndex((item, place) => place > count && item)
    const steps = (next < 0 ? 8 : next) - count
    const flute = voice === 'flute'
    blow(
      context,
      output,
      note,
      start + step * count,
      step * steps - 0.05,
      flute ? 0.13 : 0.17,
      flute ? 0.22 : 0.07,
    )
  })
}
