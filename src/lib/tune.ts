/** An original tune for IB Quest, written as MIDI note numbers. */
export const BAR_SECONDS = 2.7

const _ = null
type Bar = { bass: number; chord: number[]; melody: (number | null)[] }

const C = { bass: 48, chord: [60, 64, 67] }
const G = { bass: 43, chord: [59, 62, 67] }
const Am = { bass: 45, chord: [60, 64, 69] }
const F = { bass: 41, chord: [60, 65, 69] }

export const bars: Bar[] = [
  { ...C, melody: [76, _, 79, _, 81, 79, 76, _] },
  { ...G, melody: [74, _, 79, _, 71, _, 74, _] },
  { ...Am, melody: [72, _, 76, _, 81, _, 79, 76] },
  { ...F, melody: [77, _, 81, _, 79, 77, 72, _] },
  { ...C, melody: [76, 79, _, 84, _, 79, 76, _] },
  { ...Am, melody: [69, _, 72, 76, _, 74, 72, _] },
  { ...F, melody: [69, 72, _, 77, _, 76, 72, _] },
  { ...G, melody: [74, _, 71, _, 67, _, _, _] },
  // A calmer second half, so the loop does not feel busy.
  { ...F, melody: [81, _, _, _, 79, _, 77, _] },
  { ...C, melody: [79, _, _, _, 76, _, _, _] },
  { ...Am, melody: [76, _, _, _, 74, _, 72, _] },
  { ...G, melody: [74, _, _, _, _, _, _, _] },
  { ...F, melody: [72, _, _, 74, _, _, 77, _] },
  { ...C, melody: [76, _, _, 72, _, _, 67, _] },
  { ...G, melody: [71, _, 74, _, 79, _, 77, _] },
  { ...C, melody: [76, _, 72, _, _, _, _, _] },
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

export function playBar(
  context: BaseAudioContext,
  output: AudioNode,
  index: number,
  start: number,
) {
  const bar = bars[index % bars.length]
  if (!bar) return
  const beat = BAR_SECONDS / 8

  playNote(context, output, bar.bass, start, 0.3, 1.5)
  playNote(context, output, bar.bass + 7, start + beat * 4, 0.18, 1.2)
  for (let step = 1; step < 8; step += 2) {
    const note = bar.chord[((step - 1) / 2) % bar.chord.length]
    if (note) playNote(context, output, note, start + beat * step, 0.1, 0.8)
  }
  bar.melody.forEach((note, step) => {
    if (note) playNote(context, output, note, start + beat * step, 0.22, 1.1)
  })
}
